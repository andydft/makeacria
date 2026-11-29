# -*- coding: utf-8 -*-
path = r"C:\Users\Pichau\cartoon-short\PROMPT_MESTRE_VIDEOS_MUSICAIS.txt"
entry = """

---

# PROMPT SALVO — 2026-11-23 — mike-more-than-rapper-v2-svg

## Pedido do usuário
Vídeo sobre Mike Shinoda: muito mais que rapper do Linkin Park; multi-instrumentista/compositor/produtor; estudou arte/design e participou da identidade visual. Hook primeiro, depois pedir curtir/compartilhar/seguir. Usar SVG próprio do Mike.

## Direção
- Nova composição: `MikeMoreThanRapperV2Short` (`src/videos/mikeMoreThanRapperV2/MikeMoreThanRapperV2.tsx`)
- Usar `public/reference/mike-shinoda-svg-reference.svg` adaptado.
- Regras: hook 3s, CTA depois; cenários ricos; piscar ok; braços/pernas articulados; boca só em diálogo.
- Gerar copy+hashtags.
"""
with open(path, "a", encoding="utf-8") as f:
    f.write(entry)
print("ok")
