# -*- coding: utf-8 -*-
path = r"C:\Users\Pichau\cartoon-short\PROMPT_MESTRE_VIDEOS_MUSICAIS.txt"
entry = """

---

# PROMPT SALVO — 2026-11-23 — emily-armstrong-linkin-park-origin-v2-svg

## Pedido do usuário
Refazer a origem da Emily na banda (EmilyArmstrongLinkinParkOrigin) em nova versão, sem substituir a antiga. Mesmo texto/narração, novo estilo com bonequinhos SVG/base reutilizável, cenários mais cheios.

## Direção
- Nova composição: `EmilyArmstrongLinkinParkOriginV2Short` (`src/videos/emilyArmstrongLinkinParkOriginV2/EmilyArmstrongLinkinParkOriginV2.tsx`)
- Reutilizar narração existente: `public/emily-armstrong-linkin-park-origin/voice.wav` + `words.json`
- Não substituir `EmilyArmstrongLinkinParkOriginShort` antiga.
- Aplicar regras novas: cenários ricos, piscar ok, braços/pernas articulados prontos, boca animada só em diálogo entre personagens (fora isso neutra/sutil).
"""
with open(path, "a", encoding="utf-8") as f:
    f.write(entry)
print("ok")
