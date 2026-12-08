# ASSETS INDEX — terry-bogard-sf1

> **Vídeo:** Terry Bogard × Street Fighter 1 — Junior (curiosidades de games)
> **Formato:** 1080x1920 (9:16) · 30fps · ~50s
> **Roteiro:** `scripts/SCRIPT-terry-bogard-sf1.md`
> **Criado:** 2026-12-07 · **Atualizado:** 2026-12-08

---

## Regra de ouro deste vídeo

- **Personagens = SVG/código** (gerados por `scripts/gen_junior_chars.py`, traço flat do Chester V1). O Gemini foi aposentado para personagem: truncou o Ryu e errou o design do Terry.
- **Todo o resto = código** (3D do pipeline `jimi3d` + SVG/props animados).
- **Texto na tela = sempre código.** Nunca pedir texto para a IA.
- **Nada de redesenhar personagem em "boneco palito".** Se o SVG não servir, corrige o gerador — não degrada.

---

## 1) Personagens — SVG paramétrico (FEITO)

Gerador único: `scripts/gen_junior_chars.py` → `D:\projetos\junior\svgs\fixed\`
Cópia versionada: `public/terry-bogard-sf1/raw/svg/`
PNGs com alfa (3x): `public/terry-bogard-sf1/raw/*.png`
Script de PNG: `scripts/render_char_pngs.py`

**Padrão de traço:** contorno `#241A16`, cores chapadas, cabeça ~40% da altura, mãos em luva, olhos quadrados arredondados com pupila, sem texto gerado.

| Personagem | Poses (SVG + PNG) | Detalhes |
|---|---|---|
| `char_terry` | `terry_neutral`, `terry_point`, `terry_crossed`, `terry_surprised`, `terry_cta`, `terry_fight` | boné vermelho com estrela branca, cabelo loiro comprido, colete vermelho sobre camiseta branca, luva preta, jeans, tênis vermelho |
| `char_ryu` | `ryu_neutral`, `ryu_guard`, `ryu_crossed`, `ryu_surprised` | gi branco, faixa vermelha com pontas, faixa preta, mãos e pés descalços, cabelo escuro espetado |
| `char_misterioso` | `misterioso_soco`, `misterioso_costas` | mesma pele/proporção do Terry, sem boné, cabelo castanho penteado pra trás, jaqueta de couro com mangas, bota; costas com "STREET FIGHTER" em código |

**Folhas de contato:** `terry_sheet.svg`, `ryu_sheet.svg`, `misterioso_sheet.svg` (grade + fundo magenta, prontas para chroma key).

**Spec do recorte (feito):**
- Render 3x via Edge headless + chroma key do magenta → PNG com alfa
- Personagem inteiro, corpo todo, margem de 4%
- Sem sombra projetada, sem cenário, sem texto

---

## 2) Cenários — 100% código

| ID | Cenário | Técnica | Cenas |
|---|---|---|---|
| `bg_hook` | Fundo escuro com glitch/velocidade | 3D + pós-processamento | 0:00–0:02 |
| `bg_south_town` | Skyline estilizado + mapa simplificado | SVG + 3D | 0:02–0:07 |
| `bg_fliperama_1987` | Sala de fliperama anos 80, cabinet iluminado | 3D (primitivas) | 0:07–0:13 |
| `bg_parede_tijolos` | Parede de tijolos com iluminação dramática | 3D/textura procedural | 0:13–0:19 |
| `bg_split` | Moldura de comparação (divisória + rótulos) | SVG/UI | 0:25–0:33 |
| `bg_timeline` | Palco escuro com linha do tempo 1987→1991 | SVG + 3D | 0:33–0:50 |

## 3) Props / infográficos — 100% código

| ID | Prop | Observação |
|---|---|---|
| `prop_fliperama` | Cabinet arcade com tela | 3D |
| `prop_jaqueta_texto` | Costas da jaqueta com "STREET FIGHTER" | já embutido no SVG do misterioso |
| `prop_mapa_south_town` | Mapa/planta simplificada | SVG |
| `prop_timeline` | Nós 1987 → Nishiyama → 1991 | SVG animado |
| `prop_selo_nishiyama` | Selo/badge "TAKASHI NISHIYAMA" | SVG |
| `prop_split_labels` | "STREET FIGHTER (1987)" × "TERRY (1991)" | SVG |
| `prop_badge_1987` / `prop_badge_1991` | Etiquetas de ano | SVG |
| `prop_seta_destaque` | Setas de destaque (jaqueta, cabelo, silhueta) | SVG animado |
| `prop_cta` | Moldura de CTA "COMENTA AÍ" | SVG |
| `prop_logo_canal` | Assinatura do canal | SVG |

## 4) FX — 100% código

| ID | FX |
|---|---|
| `fx_glitch` | Glitch/scanline no hook |
| `fx_impacto` | Flash + linhas de impacto do soco |
| `fx_linhas_velocidade` | Speed lines nas transições |
| `fx_particulas` | Poeira/faíscas no soco |
| `fx_wipe` | Transição timeline |
| `fx_brilho` | Bloom nas telas do fliperama |

## 5) Áudio

| Item | Fonte |
|---|---|
| Narração | `edge-tts` pt-BR-AntonioNeural (+8%) → `voice.wav` + `words.json` |
| SFX | Impacto, whoosh, moeda/arcade, glitch — gerados/ffmpeg |
| Música | **Sem música protegida.** Base synthwave/8-bit própria, low volume |

---

## 6) Checklist de aceite (QA)

- [x] Personagem legível em tela de celular (silhueta reconhecível a 1x)
- [x] Nenhum "boneco palito" — personagem com mãos, pés e contorno
- [x] Contorno e paleta iguais entre Terry, Ryu e misterioso
- [x] Nenhum texto gerado por IA (todo texto é código)
- [ ] Split screen com os dois personagens no mesmo enquadramento/escala
- [ ] Timeline legível: 1987 → Nishiyama → 1991
- [ ] Hook resolve em 2s e a promessa é entregue
- [ ] CTA final visível e sem corte abrupto
- [ ] 4 stills de QA aprovados antes do render final

---

## 7) Contagem final

| Categoria | Qtd |
|---|---|
| Personagens em SVG (poses) | **12** |
| Cenários em código | 6 |
| Props/infográficos | 10 |
| FX | 6 |
| **Total de arquivos** | **~34** (12 SVG/PNG + ~22 em código) |

> 34 elementos com índice fechado = zero confusão. O que dá errado é asset sem dono e sem nome.
