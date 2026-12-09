# ASSETS INDEX - terry-bogard-sf1

> **Video:** Terry Bogard x Street Fighter 1 - Junior (curiosidades de games)
> **Formato:** 1080x1920 (9:16) | 30fps | 53.6s (1608 frames)
> **Roteiro:** `scripts/SCRIPT-terry-bogard-sf1.md`
> **Criado:** 2026-12-07 | **Atualizado:** 2026-12-08

---

## Regra de ouro deste video

- **Personagens = SVG/codigo** (gerados por `scripts/gen_junior_chars.py`, traco flat do Chester V1). Gemini foi aposentado para personagem.
- **Cenas = 2D SVG/DOM em Remotion** (motion graphics flat, coerente com a arte dos personagens). Nao usar 3D primitivas para este video.
- **Texto na tela = sempre codigo.** Nunca pedir texto para a IA.
- **Nada de redesenhar personagem em "boneco palito".** Se o SVG nao servir, corrige o gerador.

---

## 1) Personagens - SVG parametrico (FEITO)

- Gerador unico: `scripts/gen_junior_chars.py` -> `D:\projetos\junior\svgs\fixed\`
- Copia versionada: `public/terry-bogard-sf1/raw/svg/`
- PNGs com alfa (3x): `public/terry-bogard-sf1/raw/*.png`
- Render PNG: `scripts/render_char_pngs.py`

| Personagem | Poses (SVG + PNG) | Detalhes |
|---|---|---|
| `char_terry` | `terry_neutral`, `terry_point`, `terry_crossed`, `terry_surprised`, `terry_cta`, `terry_fight` | bone vermelho com estrela branca, cabelo loiro comprido, colete vermelho sobre camiseta branca, luva preta, jeans, tenis vermelho |
| `char_ryu` | `ryu_neutral`, `ryu_guard`, `ryu_crossed`, `ryu_surprised` | gi branco, faixa vermelha com pontas, faixa preta, maos e pes descalcos, cabelo escuro espetado |
| `char_misterioso` | `misterioso_soco`, `misterioso_costas` | mesma pele/proporcao do Terry, sem bone, cabelo castanho penteado para tras, jaqueta de couro com mangas, bota; costas com "STREET FIGHTER" em codigo |

Folhas de contato: `terry_sheet.svg`, `ryu_sheet.svg`, `misterioso_sheet.svg` (fundo magenta para chroma key).

---

## 2) Cenas / composicao (FEITO)

| Arquivo | Janela | Funcao |
|---|---:|---|
| `src/videos/terryBogardSf1/theme.tsx` | - | Paleta, helpers, BigText, Char, FX (halftone, scanlines, vignette, grain, speedlines, burst, arrow, cut flash) |
| `src/videos/terryBogardSf1/scenes/Hook.tsx` | 0.00-4.30 | Hook/pergunta |
| `src/videos/terryBogardSf1/scenes/SouthTown.tsx` | 4.30-13.35 | 1991 Fatal Fury / South Town / Geese |
| `src/videos/terryBogardSf1/scenes/Arcade.tsx` | 13.35-19.54 | Rewind 1987 / arcade / SF1 |
| `src/videos/terryBogardSf1/scenes/BrickWall.tsx` | 19.54-27.17 | Misterioso soca parede / vira de costas |
| `src/videos/terryBogardSf1/scenes/Nishiyama.tsx` | 27.17-34.24 | Nao jogavel / Nishiyama / Capcom->SNK |
| `src/videos/terryBogardSf1/scenes/Idea.tsx` | 34.24-40.90 | SNK+Fatal Fury / split inspiracao visual |
| `src/videos/terryBogardSf1/scenes/Timeline.tsx` | 40.90-45.76 | Timeline 1987-1991 / Ryu-Terry |
| `src/videos/terryBogardSf1/scenes/Brothers.tsx` | 45.76-49.89 | Irmaos de criacao |
| `src/videos/terryBogardSf1/scenes/Cta.tsx` | 49.89-53.60 | CTA/comentario/assinatura |
| `src/videos/terryBogardSf1/TerryBogardSf1.tsx` | 0.00-53.60 | Composicao mestre + audio/SFX |
| `src/Root.tsx` | - | Registro da composicao `TerryBogardSf1` |

## 3) Audio (FEITO)

| Item | Arquivo | Obs |
|---|---|---|
| Narracao | `public/terry-bogard-sf1/voice.mp3` | edge-tts `pt-BR-AntonioNeural`, rate `+20%`, 52.167s |
| Timestamps | `public/terry-bogard-sf1/words.json` | 137 palavras, 9 segmentos |
| Gerador voz | `scripts/_make_voice_terry_bogard_sf1.py` | Regeravel |
| Musica (original) | `public/terry-bogard-sf1/music.wav` | Synthwave/8-bit proprio, ~ -26 dB mean |
| SFX (originais) | `public/terry-bogard-sf1/sfx_*.wav` | whoosh/impact/coin/rewind/pop/ding |
| Gerador audio | `scripts/_make_audio_terry_bogard_sf1.py` | Regeravel (numpy) |

## 4) Render (FEITO)

- Comando: `npx remotion render TerryBogardSf1 out/terry-bogard-sf1.mp4 --codec=h264 --crf=18 --audio-codec=aac --audio-bitrate=192k`
- Saida: `out/terry-bogard-sf1.mp4` (53.61s, 1080x1920, 30fps, ~33.9 MB)

---

## 5) Checklist de aceite (QA)

- [x] Personagem legivel em tela de celular (silhueta reconhecivel)
- [x] Nenhum "boneco palito" - personagem com maos, pes e contorno
- [x] Contorno e paleta iguais entre Terry, Ryu e misterioso
- [x] Nenhum texto gerado por IA (todo texto e codigo)
- [x] Split screen com os dois personagens no mesmo enquadramento/escala
- [x] Timeline legivel: 1987 -> Nishiyama -> 1991
- [x] Hook resolve em 2s e a promessa e entregue
- [x] CTA final visivel e sem corte abrupto
- [x] Stills de QA renderizados + render final concluido

---

## 6) Contagem final

| Categoria | Qtd |
|---|---:|
| Personagens em SVG (poses) | 12 |
| PNGs transparentes de personagem | 12 |
| Cenas React/TSX | 9 |
| Tema/composicao/registro | 3 |
| Audio (voz+timestamps+musica+SFX) | 9 |
| Scripts de geracao | 4 |
| **Total (artefatos do projeto)** | **49** |
