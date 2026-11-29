"""TTS - Linkin Park Anthem V2 SVG (mesma história, narração nova)."""
import asyncio, json, os, subprocess, edge_tts

VOICE = "pt-BR-AntonioNeural"
RATE = "+8%"
PITCH = "+0Hz"
SLUG = "linkin-park-anthem-v2-svg"
OUT = os.path.join("public", SLUG)
TEXT = (
    "A maior música do Linkin Park quase ficou de fora do álbum. "
    "Quando o Hybrid Theory estava sendo finalizado, a gravadora ouviu aquela mistura de rap, guitarra pesada e piano melancólico... e chamou de risco comercial. "
    "A sugestão foi direta: tira essa faixa do disco. "
    "Mas Chester Bennington e Mike Shinoda não recuaram. Eles confiavam na visão daquela música e sabiam que ela tinha algo diferente. "
    "Em vez de obedecer, eles bancaram a ideia, defenderam a faixa até o fim e lançaram In the End do jeito que acreditavam. "
    "O que aconteceu depois virou história: a música explodiu, marcou uma geração inteira e se transformou em um hino mundial do Linkin Park. "
    "Às vezes, a arte de verdade precisa coragem pra enfrentar quem só enxerga o seguro. "
    "Essa história te dá um arrepio? Comenta 'LP' e manda praquele amigo que ainda escuta In the End no volume máximo."
)

async def main():
    os.makedirs(OUT, exist_ok=True)
    comm = edge_tts.Communicate(TEXT, VOICE, rate=RATE, pitch=PITCH, boundary="WordBoundary")
    words = []
    audio = bytearray()
    async for chunk in comm.stream():
        if chunk["type"] == "audio":
            audio.extend(chunk["data"])
        elif chunk["type"] == "WordBoundary":
            words.append({"text": chunk["text"], "offset": chunk["offset"] / 10_000_000, "duration": chunk["duration"] / 10_000_000})
    mp3 = os.path.join(OUT, "voice.mp3")
    wav = os.path.join(OUT, "voice.wav")
    with open(mp3, "wb") as f:
        f.write(audio)
    subprocess.run(["ffmpeg", "-y", "-i", mp3, "-ar", "48000", "-ac", "1", wav], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    with open(os.path.join(OUT, "words.json"), "w", encoding="utf-8") as f:
        json.dump({"voice": VOICE, "rate": RATE, "pitch": PITCH, "text": TEXT, "words": words}, f, ensure_ascii=False, indent=2)
    dur = words[-1]["offset"] + words[-1]["duration"] if words else 0
    print(f"words={len(words)} dur={dur:.3f}s")

asyncio.run(main())
