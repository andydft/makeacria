# -*- coding: utf-8 -*-
path = r"C:\Users\Pichau\cartoon-short\PROMPT_MESTRE_VIDEOS_MUSICAIS.txt"
entry = """

---

# PROMPT SALVO — 2026-11-23 — band-rehearsal-reunion-v2-svg

## Pedido do usuário
História realista com mais de 1:30, com 3 personagens novos (guitarrista, baixista, DJ) dialogando entre si, mesma voz. Mostrar como se reuniram/formaram banda por acaso em estúdio de ensaio. Hook 3s, CTA curtir/seguir/compartilhar cedo.

## Direção
- Nova composição: `BandRehearsalReunionV2Short` (`src/videos/bandRehearsalReunionV2/BandRehearsalReunionV2.tsx`)
- Usar SVGs: `public/reference/guitarist-svg-reference.svg`, `public/reference/bassist-svg-reference.svg`, `public/reference/dj-svg-reference.svg`, instrumentos/palco refs.
- Mesma voz TTS para todos; animar boca apenas no personagem que fala no bloco.
- Regras: cenários ricos, piscar ok, braços/pernas articulados, sem boca constante, sem música protegida.
- Gerar copy+hashtags.
"""
with open(path, "a", encoding="utf-8") as f:
    f.write(entry)
print("ok")
