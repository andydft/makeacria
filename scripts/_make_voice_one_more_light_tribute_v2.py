"""Gera voice.wav + words.json para One More Light Tribute V2."""
import asyncio, json, os, subprocess, tempfile
import edge_tts

BASE = r"C:\Users\Pichau\cartoon-short\jimi-broom-short\public\one-more-light-tribute-v2"
VOICE = "pt-BR-AntonioNeural"
RATE = "+0%"
DURATION = 75.0

SENTENCES = [
    "Tem músicas que não são só músicas. São um abraço pra quem ficou.",
    "Se essa história tocar você, já deixa o like, segue e compartilha.",
    "Em 2017, o Linkin Park lançou One More Light, uma música diferente de tudo que muita gente esperava da banda.",
    "Chester Bennington contou que ela nasceu da dor de perder alguém querido. Era um lembrete de que cada vida importa.",
    "Quando Chris Cornell morreu, Chester cantou One More Light em homenagem a ele. A voz tremia, mas a mensagem ficou ainda mais forte.",
    "Pouco tempo depois, Chester também se foi. E a música ganhou um significado que ninguém queria entender daquele jeito.",
    "Fãs do mundo inteiro começaram a acender luzes por ele. Em shows, telas e homenagens, milhares de pessoas cantaram juntas.",
    "A mensagem continuou simples e poderosa: quando uma luz se apaga, alguém sente falta. E cada pessoa importa.",
    "Qual música do Linkin Park te ajudou em um momento difícil? Comenta aqui.",
]

TEXT = " ".join(SENTENCES)

def toks(s: str):
    return [w.strip('.,;:!?\"“”()') for w in s.split() if w.strip('.,;:!?\"“”()')]

async def main():
    os.makedirs(BASE, exist_ok=True)
    comm = edge_tts.Communicate(TEXT, VOICE, rate=RATE, boundary="WordBoundary")
    audio = bytearray()
    wb = []
    async for chunk in comm.stream():
        if chunk["type"] == "audio":
            audio.extend(chunk["data"])
        elif chunk["type"] == "WordBoundary":
            wb.append({"word": chunk["text"], "start": round(chunk["offset"] / 1e7, 3), "end": round((chunk["offset"] + chunk["duration"]) / 1e7, 3)})

    expected = sum(len(toks(s)) for s in SENTENCES)
    print("WORD BOUNDARIES", len(wb), "EXPECTED", expected, flush=True)

    with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as f:
        mp3 = f.name
        f.write(audio)
    wav = os.path.join(BASE, "voice.wav")
    subprocess.run(["ffmpeg", "-y", "-i", mp3, "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", wav], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    os.unlink(mp3)

    words, cues, idx = [], [], 0
    for sent in SENTENCES:
        want = len(toks(sent))
        chunk = wb[idx:idx + want]
        if len(chunk) < want and idx < len(wb):
            chunk = wb[idx:]
            idx = len(wb)
        else:
            idx += want
        if not chunk:
            continue
        s, e = chunk[0]["start"], chunk[-1]["end"]
        cues.append({"start": s, "end": e, "text": sent})
        words.extend(chunk)
    if idx < len(wb):
        words.extend(wb[idx:])
        cues[-1]["end"] = wb[-1]["end"]

    duration = max(DURATION, (words[-1]["end"] + 2.5) if words else DURATION)
    out = {"language": "pt-BR", "duration": round(duration, 3), "voice": VOICE, "rate": RATE, "cues": cues, "words": words}
    with open(os.path.join(BASE, "words.json"), "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
    with open(os.path.join(BASE, "narration.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(SENTENCES))
    print("DURATION", round(duration, 3), "CUES", len(cues), "WORDS", len(words), flush=True)

asyncio.run(main())
