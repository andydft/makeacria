# -*- coding: utf-8 -*-
path = r"C:\Users\Pichau\cartoon-short\PROMPT_MESTRE_VIDEOS_MUSICAIS.txt"
entry = """

---

# PROMPT SALVO — 2026-11-23 — one-more-light-tribute-v2-svg

## Pedido do usuário
Vídeo sobre One More Light, que foi o que mais deu certo. Emocionante, bonito, nada genérico. Usar SVGs que façam sentido e deixar muito bonito. Final com pergunta para interação.

## Direção
- Nova composição: `OneMoreLightTributeV2Short` (`src/videos/oneMoreLightTributeV2/OneMoreLightTributeV2.tsx`)
- Tom respeitoso e emocional; fatos reais (2017, significado, homenagem a Chris Cornell, fãs acendendo luzes).
- Mesma voz, boca só no falante; cenários ricos, luzes bonitas, sem música protegida.
- Gerar copy+hashtags.
"""
with open(path, "a", encoding="utf-8") as f:
    f.write(entry)
print("ok")
