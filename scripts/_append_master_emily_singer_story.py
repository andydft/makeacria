# -*- coding: utf-8 -*-
path = r"C:\Users\Pichau\cartoon-short\PROMPT_MESTRE_VIDEOS_MUSICAIS.txt"
entry = """

---

# PROMPT SALVO — 2026-11-23 — emily-singer-story-v2-svg

## Pedido do usuário
História da Emily como cantora até chegar no Linkin Park, no novo modelo SVG. Hook em 3 segundos, menção de curtir/seguir logo no início, destacar potência da voz e posição que ela ocupa.

## Direção
- Nova composição: `EmilySingerStoryV2Short` (`src/videos/emilySingerStoryV2/EmilySingerStoryV2.tsx`)
- Usar SVG de referência novo da Emily.
- Hook 3s com CTA de curtir/seguir no início.
- Foco: trajetória musical, potência vocal, chegada ao Linkin Park como co-vocalista.
- Regras: cenários ricos, piscar ok, braços/pernas articulados, boca só em diálogo entre personagens.
"""
with open(path, "a", encoding="utf-8") as f:
    f.write(entry)
print("ok")
