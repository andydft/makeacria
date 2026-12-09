# SCRIPT - Terry Bogard x Street Fighter 1

> **Slug:** `terry-bogard-sf1` | **Projeto:** Junior (curiosidades de games) | **Formato:** 1080x1920 (9:16), 30fps | **Duracao final:** 53.6s (1608 frames)
> **Criado:** 2026-12-07 | **Atualizado:** 2026-12-08 | **Base:** `D:\projetos\junior\roteiro-01-terry-bogard-sf1.md`

---

## 1. Checklist do projeto (aplicado)

- [x] **Sentido/fundamento:** ligacao real via Takashi Nishiyama + Hiroshi Matsumoto (conceito criado na Capcom para o SF1 1987 -> implementado na SNK em Fatal Fury 1991)
- [x] **Hook:** pergunta provocativa nos 2 primeiros segundos
- [x] **Inicio/meio/fim:** contexto SNK -> contexto Capcom -> imagem-chave -> virada -> comparacao -> fechamento
- [x] **Complemento:** timeline 1987->1991, split screen, nomes, datas, jogos
- [x] **Autenticidade:** nuance ("inspiracao visual apontada pelos criadores"), sem afirmar como canone literal
- [x] **Duracao alvo:** ~50s (final 52.2s de voz + respiro = 53.6s)
- [x] **CTA variado:** pergunta final + convite ao comentario

---

## 2. Roteiro final (tempo / narracao / texto na tela / cena)

| Janela | Narracao | Texto na tela | Cena / direcao visual |
|---|---|---|---|
| 0.00-4.30 | "E se o Terry Bogard tivesse aparecido no Street Fighter... antes do Fatal Fury existir?" | TERRY BOGARD / NO STREET FIGHTER? / ? | `Hook.tsx` - Terry em pose de luta, interrogacao gigante, burst/speedlines, selo do canal. |
| 4.30-13.35 | "Em 1991, a SNK lancou Fatal Fury. Ali nascia Terry Bogard, o lutador que queria derrubar Geese Howard." | 1991 / FATAL FURY / SNK / GEESE HOWARD = ALVO | `SouthTown.tsx` - skyline South Town, Terry apontando, alvo no Geese. |
| 13.35-19.54 | "Mas pra entender, precisamos voltar pra 1987, quando a Capcom lancou o primeiro Street Fighter." | 1987 (rewind) / STREET FIGHTER / CAPCOM / O PRIMEIRO STREET FIGHTER | `Arcade.tsx` - fliperama, rewind 1991->1987, gabinete SF1. |
| 19.54-27.17 | "Na abertura, um cara misterioso soca uma parede de tijolos. Ele vira de costas... e a jaqueta mostra: Street Fighter." | O CARA MISTERIOSO DA ABERTURA / O NOME NA JAQUETA | `BrickWall.tsx` - soco na parede (impacto ~21.14s), virada de costas (~23.16s), destaque na jaqueta. |
| 27.17-34.24 | "Esse personagem nunca entrou no jogo. Mas seu criador, Takashi Nishiyama, saiu da Capcom e foi pra SNK." | NAO JOGAVEL / TAKASHI NISHIYAMA / CRIADOR DO PRIMEIRO STREET FIGHTER / CAPCOM -> SNK | `Nishiyama.tsx` - personagem descartado (X) + reveal do nome + rota Capcom->SNK. |
| 34.24-40.90 | "Na SNK, Nishiyama trabalhou em Fatal Fury. E aquela ideia virou inspiracao visual pro Terry Bogard." | AGORA NA SNK / FATAL FURY / A IDEIA VIROU TERRY / JAQUETA / CABELO / MESMA SILHUETA | `Idea.tsx` - SNK/Fatal Fury + Terry, depois split misterioso SF1 x Terry. |
| 40.90-45.76 | "Olha a conexao: o mesmo criador ajudou a criar dois icones dos jogos de luta." | DOIS ICONES, UM CRIADOR / 1987 RYU / 1991 TERRY / MESMO CRIADOR | `Timeline.tsx` - timeline 1987->1991, cards Ryu/Terry, selo Nishiyama. |
| 45.76-49.89 | "Entao Terry nao nasceu em Street Fighter... mas os dois sao irmaos de criacao." | != / IRMAOS DE CRIACAO / TAKASHI NISHIYAMA | `Brothers.tsx` - Ryu x Terry frente a frente, virada para "irmaos de criacao". |
| 49.89-53.60 | "E voce: ja tinha percebido essa semelhanca?" | E VOCE? / COMENTA AI! / VOCE JA TINHA PERCEBIDO ESSA SEMELHANCA? | `Cta.tsx` - Terry CTA, card de comentario, assinatura do canal. |

---

## 3. Narracao final (TTS)

- **Voz:** `pt-BR-AntonioNeural` (edge-tts)
- **Rate:** `+20%`
- **Duracao:** 52.167s
- **Palavras:** 137
- **Arquivo:** `public/terry-bogard-sf1/voice.mp3`
- **Word timestamps:** `public/terry-bogard-sf1/words.json`

Texto limpo:

> "E se o Terry Bogard tivesse aparecido no Street Fighter... antes do Fatal Fury existir?
>
> Em 1991, a SNK lancou Fatal Fury. Ali nascia Terry Bogard, o lutador que queria derrubar Geese Howard.
>
> Mas pra entender, precisamos voltar pra 1987, quando a Capcom lancou o primeiro Street Fighter.
>
> Na abertura, um cara misterioso soca uma parede de tijolos. Ele vira de costas... e a jaqueta mostra: Street Fighter.
>
> Esse personagem nunca entrou no jogo. Mas seu criador, Takashi Nishiyama, saiu da Capcom e foi pra SNK.
>
> Na SNK, Nishiyama trabalhou em Fatal Fury. E aquela ideia virou inspiracao visual pro Terry Bogard.
>
> Olha a conexao: o mesmo criador ajudou a criar dois icones dos jogos de luta.
>
> Entao Terry nao nasceu em Street Fighter... mas os dois sao irmaos de criacao.
>
> E voce: ja tinha percebido essa semelhanca?"

---

## 4. Checagem factual

- **Fato central:** o design de Terry Bogard originou-se de um conceito criado por **Takashi Nishiyama e Hiroshi Matsumoto** na epoca do **Street Fighter (1987)**: um homem caucasiano de jaqueta que soca uma parede de tijolos na abertura. O conceito foi descartado em favor de Ryu e, apos a ida de Nishiyama para a SNK, foi implementado como Terry em **Fatal Fury: King of Fighters (1991)**.
- **Nuance obrigatoria:** "inspiracao visual apontada pelos criadores" - nao afirmar canone literal.
- **Sem material protegido:** arte propria (SVG flat/chibi), sem sprites/artes oficiais/logos/trilhas da Capcom/SNK.

---

## 5. Producao / entrega

- **Composicao:** `src/videos/terryBogardSf1/TerryBogardSf1.tsx` (`TerryBogardSf1`, 1080x1920, 30fps, 1608 frames)
- **Render:** `out/terry-bogard-sf1.mp4` (53.61s, h264+aac, ~33.9 MB)
- **Audio:** voz (`voice.mp3`) + bed synthwave/8-bit original (`music.wav`) + SFX originais (`sfx_*.wav`)
- **Personagens:** SVGs gerados por script Python (`scripts/gen_junior_chars.py`) + PNGs transparentes 3x (`scripts/render_char_pngs.py`)
