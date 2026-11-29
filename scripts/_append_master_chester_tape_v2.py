# -*- coding: utf-8 -*-
path = r"C:\Users\Pichau\cartoon-short\PROMPT_MESTRE_VIDEOS_MUSICAIS.txt"
entry = """

---

# PROMPT SALVO — 2026-11-23 — linkin-park-chester-tape-v2-svg

## Pedido do usuário
Fazer uma história de como Chester entrou na banda com os SVGs novos. Nova versão, sem substituir a antiga.

## Direção
- Base: história Chester tape / entrada no Linkin Park (mesmo texto/narração do Chester tape existente, se compatível).
- Nova composição: `LinkinParkChesterTapeV2Short` (`src/videos/linkinParkChesterTapeV2/LinkinParkChesterTapeV2.tsx`)
- Reutilizar narração existente: `public/linkin-park-chester-tape/voice.wav` + `words.json`
- Usar SVGs de referência novos (Chester/Mike) adaptados para animação.
- Regras: cenários ricos, piscar ok, braços/pernas articulados, boca só em diálogo entre personagens.
"""
with open(path, "a", encoding="utf-8") as f:
    f.write(entry)
print("ok")
