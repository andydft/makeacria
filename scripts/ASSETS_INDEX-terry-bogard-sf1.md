# ASSETS INDEX — terry-bogard-sf1

> **Vídeo:** Terry Bogard × Street Fighter 1 · Junior (curiosidades de games)
> **Formato:** 1080x1920 (9:16) · 30fps · ~50s
> **Roteiro:** `scripts/SCRIPT-terry-bogard-sf1.md`
> **Criado:** 2026-12-07

---

## Regra de ouro deste vídeo

- **Personagens = PNG gerado por IA** (character sheet com expressões, igual `public/reference/chester-referencia.png`).
- **Todo o resto = código** (3D do pipeline `jimi3d` + SVG/props animados).
- **Texto na tela = sempre código.** Nunca pedir texto para a IA.
- **Nada de redesenhar personagem em "boneco palito".** Se o PNG não servir, gera de novo — não degrada.

---

## 1) Personagens — 3 imagens para gerar (Gemini)

Formato de entrega: **1 character sheet por personagem**, fundo liso, 6 poses/expressões, sem texto.

| ID | Personagem | Poses necessárias | Arquivo final |
|---|---|---|---|
| `char_terry` | Terry (lutador loiro, boné vermelho, jaqueta) | neutro/heroico · apontando (hook) · braços cruzados · surpreso · sorriso confiante (CTA) · pose de luta | `terry.png` … `terry_cta.png` |
| `char_ryu` | Ryu (lutador de gi branco, faixa) | neutro · guarda de luta · braços cruzados · surpreso | `ryu.png` … `ryu_surprised.png` |
| `char_misterioso` | Homem misterioso do SF1 | socando parede de tijolos (3/4) · de costas (jaqueta lisa, texto entra no código) | `misterioso_soco.png`, `misterioso_costas.png` |

**Spec técnica do recorte (eu faço):**
- 1024x1024 PNG com alfa
- Personagem inteiro, corpo todo, margem de ~8%
- Fundo liso **magenta puro `#FF00FF`** (melhor para recorte por chroma key)
- Sem sombra projetada, sem cenário, sem texto, sem moldura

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
| `prop_jaqueta_texto` | Costas da jaqueta com "STREET FIGHTER" | SVG sobre o PNG `misterioso_costas` |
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

- [ ] Personagem legível em tela de celular (silhueta reconhecível a 1x)
- [ ] Nenhum "boneco palito" — personagem com mãos, pés e sombra
- [ ] Contorno e paleta iguais entre Terry, Ryu e misterioso
- [ ] Nenhum texto gerado por IA (todo texto é código)
- [ ] Split screen com os dois personagens no mesmo enquadramento/escala
- [ ] Timeline legível: 1987 → Nishiyama → 1991
- [ ] Hook resolve em 2s e a promessa é entregue
- [ ] CTA final visível e sem corte abrupto
- [ ] 4 stills de QA aprovados antes do render final

---

## 7) Contagem final

| Categoria | Qtd |
|---|---|
| Imagens de IA (character sheets) | **3** |
| Cenários em código | 6 |
| Props/infográficos | 10 |
| FX | 6 |
| **Total de arquivos** | **~25** (3 PNG + ~22 em código) |

> 25 elementos com índice fechado = zero confusão. O que dá errado é asset sem dono e sem nome.
