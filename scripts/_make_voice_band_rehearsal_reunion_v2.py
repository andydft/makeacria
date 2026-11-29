"""Gera voice.wav + words.json para Band Rehearsal Reunion V2."""
import asyncio, json, os, subprocess, tempfile
import edge_tts

BASE = r"C:\Users\Pichau\cartoon-short\jimi-broom-short\public\band-rehearsal-reunion-v2"
VOICE = "pt-BR-AntonioNeural"
RATE = "+8%"
DURATION = 98.0

SENTENCES = [
    "Às vezes uma banda não nasce num plano perfeito. Ela nasce por acaso, numa sala de ensaio.",
    "Se você curte história de música, já deixa o like, segue e compartilha.",
    "O baixista e o guitarrista já tinham tocado juntos anos antes, em jams de garagem e ensaios sem compromisso.",
    "Com o tempo, cada um foi pra um lado. Trabalho, rotina, e a música ficou em segundo plano.",
    "Anos depois, eles se reencontraram por acaso no mesmo estúdio, tentando reservar uma sala no mesmo horário.",
    "Em vez de disputar a sala, eles decidiram fazer um som rápido, só pra matar a saudade.",
    "Na sala ao lado, um DJ estava testando batidas sozinho. Ele ouviu o som, bateu na porta e perguntou se podia experimentar junto.",
    "O primeiro ensaio foi estranho. O tempo não batia, a guitarra entrava forte demais, e a batida do DJ não encaixava fácil.",
    "Em vez de desistir, eles conversaram. O baixista segurou o groove, o guitarrista abriu mais espaço, e o DJ simplificou a batida.",
    "No ensaio seguinte, a música começou a respirar. Cada um tinha seu lugar, sem precisar atropelar o outro.",
    "Depois de algumas semanas, eles marcaram uma apresentação pequena num evento local, só pra testar a ideia ao vivo.",
    "Não era a banda perfeita. Mas era real, feita de reencontro, ajuste e vontade de tocar junto. Você já montou uma banda com amigos?",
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
