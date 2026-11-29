# -*- coding: utf-8 -*-
path = r"C:\Users\Pichau\cartoon-short\PROMPT_MESTRE_VIDEOS_MUSICAIS.txt"
entry = """

---

# PROMPT SALVO — 2026-11-23 — chester-accident-prone-v2

## Pedido do usuário
Vídeo sobre Chester ser propenso a acidentes (aranha Ozzfest 2001, costas carregando bagagem, ligamento mão jogando basquete, pulso quebrado no palco 2007). Voltar ao estilo/gráficos de OneStepCloserNaruto. Mostrar aranha, basquete, palco etc., deixar interessante. Hook, CTA cedo, pergunta final.

## Direção
- Nova composição: `ChesterAccidentProneV2Short` (`src/videos/chesterAccidentProneV2/ChesterAccidentProneV2.tsx`)
- Estilo visual tipo OneStepCloserNaruto (3D + cards SVG).
- Boca só em diálogo; sem música protegida.
- Gerar copy+hashtags.
"""
with open(path, "a", encoding="utf-8") as f:
    f.write(entry)
print("ok")
