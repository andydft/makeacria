# -*- coding: utf-8 -*-
path = r"C:\Users\Pichau\cartoon-short\PROMPT_MESTRE_VIDEOS_MUSICAIS.txt"
entry = """

---

# PROMPT SALVO — 2026-11-23 — linkin-park-formation-v2-svg

## Pedido do usuário
Refazer vídeo com pessoal do Linkin Park, nomes, explicar que banda era. Guitarrista sem fones no ouvido e cabelo cacheado. Final com pergunta para interação. História realista, >1:30, mesma voz, boca só no falante.

## Direção
- Nova composição: `LinkinParkFormationV2Short` (`src/videos/linkinParkFormationV2/LinkinParkFormationV2.tsx`)
- Usar/adaptar SVGs: Mike, Brad (guitarrista sem fones, cacheado), Phoenix (baixista), Joe Hahn (DJ), Chester; props refs.
- Fatos reais da formação do Linkin Park/Xero.
- Gerar copy+hashtags.
"""
with open(path, "a", encoding="utf-8") as f:
    f.write(entry)
print("ok")
