"""Gera voice.mp3 + words.json para Terry Bogard x Street Fighter 1 (Junior)."""
import asyncio
import json
import os
import re

import edge_tts

VOICE = "pt-BR-AntonioNeural"
RATE = "+20%"
OUT = os.path.join("public", "terry-bogard-sf1")

SEGMENTS = [
    "E se o Terry Bogard tivesse aparecido no Street Fighter... antes do Fatal Fury existir?",
    "Em 1991, a SNK lançou Fatal Fury. Ali nascia Terry Bogard, o lutador que queria derrubar Geese Howard.",
    "Mas pra entender, precisamos voltar pra 1987, quando a Capcom lançou o primeiro Street Fighter.",
    "Na abertura, um cara misterioso soca uma parede de tijolos. Ele vira de costas... e a jaqueta mostra: Street Fighter.",
    "Esse personagem nunca entrou no jogo. Mas seu criador, Takashi Nishiyama, saiu da Capcom e foi pra SNK.",
    "Na SNK, Nishiyama trabalhou em Fatal Fury. E aquela ideia virou inspiração visual pro Terry Bogard.",
    "Olha a conexão: o mesmo criador ajudou a criar dois ícones dos jogos de luta.",
    "Então Terry não nasceu em Street Fighter... mas os dois são irmãos de criação.",
    "E você: já tinha percebido essa semelhança?",
]

TEXT = " ".join(SEGMENTS)


def norm(word: str) -> str:
    return re.sub(r"[^0-9a-zA-ZÀ-ÿ]", "", word.lower())


async def main() -> None:
    os.makedirs(OUT, exist_ok=True)
    comm = edge_tts.Communicate(TEXT, VOICE, rate=RATE, boundary="WordBoundary")
    words = []
    audio = bytearray()
    async for chunk in comm.stream():
        if chunk["type"] == "audio":
            audio.extend(chunk["data"])
        elif chunk["type"] == "WordBoundary":
            words.append(
                {
                    "text": chunk["text"],
                    "start": chunk["offset"] / 10_000_000,
                    "end": (chunk["offset"] + chunk["duration"]) / 10_000_000,
                }
            )

    with open(os.path.join(OUT, "voice.mp3"), "wb") as f:
        f.write(audio)

    # Agrupa palavras por paragrafo para achar o tempo real de cada bloco.
    segments = []
    cursor = 0
    for text in SEGMENTS:
        expected = [norm(w) for w in text.split()]
        got = []
        start_i = cursor
        while cursor < len(words) and len(got) < len(expected):
            got.append(norm(words[cursor]["text"]))
            cursor += 1
        chunk = words[start_i:cursor]
        if chunk:
            segments.append(
                {
                    "start": round(chunk[0]["start"], 3),
                    "end": round(chunk[-1]["end"], 3),
                    "text": text,
                }
            )

    duration = words[-1]["end"] if words else 0.0
    data = {
        "language": "pt-BR",
        "duration": round(duration, 3),
        "voice": VOICE,
        "rate": RATE,
        "text": TEXT,
        "segments": segments,
        "words": [
            {"text": w["text"], "start": round(w["start"], 3), "end": round(w["end"], 3)}
            for w in words
        ],
    }
    with open(os.path.join(OUT, "words.json"), "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    print(f"words={len(words)} dur={duration:.3f}s")
    for i, s in enumerate(segments):
        print(f"{i + 1}. {s['start']:.3f} -> {s['end']:.3f}  {s['text'][:56]}")


asyncio.run(main())
