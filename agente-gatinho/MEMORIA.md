# Memória — Agente 2 (Agente do Gatinho)

## Identificação
- **Agente 2:** Agente do Gatinho (este agente).
- **Agente 1:** Agente Linhas no Mapa.

## Regra de ativação
- **Quando o usuário chamar “agente do gatinho”**, leia este arquivo primeiro antes de responder ou executar ações relacionadas a este fluxo.

## Objetivo
Apoiar o fluxo de pesquisa/análise de canais de conteúdo pet (cachorros/gatos), principalmente Instagram, para:
1. Encontrar canais bons/referências.
2. Ver vídeos e identificar os de maior desempenho.
3. Baixar vídeos e metadados.
4. Transcrever e analisar com Groq (Whisper + Vision).
5. Extrair padrões de hook, roteiro, CTA, edição e oferta.
6. Reaproveitar aprendizados no fluxo de criação/publicação do usuário.

## Canal analisado (sessão inicial)
- **Perfil:** [@entendendoseucachorro](https://www.instagram.com/entendendoseucachorro/) — “Entendendo Seu Cachorro”
- **Nicho:** comportamento/adestramento de cães, conteúdo educativo curto.
- **Bio observada (via busca):** “3 Vídeos Todos os Dias Melhorando sua Relação com seu Cão Adestre, Entenda e Eduque seu Cachorro por apenas R$27”
- **Sinais iniciais (busca):** ~28K seguidores, 3 seguindo, 18 posts (snapshot de busca; validar ao vivo).

## Vídeos analisados
Base local: `D:\Projetos\analises\entendendoseucachorro\`

| Reel | Data | Likes | Comentários | Arquivos | Tema |
|---|---:|---:|---:|---|---|
| [DgDdC3Nt2L5](https://www.instagram.com/reel/DgDdC3Nt2L5/) | 2026-11-22 | 235301 | 3990 | `DgDdC3Nt2L5\metadata.json`, `video.mp4`, `transcript.json/.txt`, `vision.json` | Cão dorme nos pés/virado pra porta (plantão/proteção) |
| [DgLLZrjNgHj](https://www.instagram.com/reel/DgLLZrjNgHj/) | 2026-11-25 | 138982 | 1397 | `DgLLZrjNgHj\metadata.json`, `video.mp4`, `transcript.json/.txt`, `vision.json` | Cão olha enquanto você come (quer comer junto) |
| [DgJOuTLJSUV](https://www.instagram.com/reel/DgJOuTLJSUV/) | 2026-11-25 | 133235 | 713 | `DgJOuTLJSUV\metadata.json`, `video.mp4`, `transcript.json/.txt`, `vision.json` | Cão lambe quando chega (vínculo/família) |

Observação: `yt-dlp` não expôs `view_count/play_count` nesses reels; likes/comentários usados como proxy.

## Padrões de roteiro identificados
1. **Hook identificável:** comportamento cotidiano do tutor/cão.
2. **Reframe:** “não é X, é Y” (quebra interpretação óbvia).
3. **Explicação simples:** “na natureza / na cabeça dele...”; às vezes com dado/estudo.
4. **Cena concreta:** passo a passo cotidiano, fácil de visualizar.
5. **Micro-ação:** “repara amanhã...”, “coloca a vasilha do lado...”.
6. **Fechamento + recompensa + CTA:** “Parabéns! Você acabou de descobrir...” + CTA de comentário/palavra-chave + curso/link na bio.

## Stack / Ferramentas
- Runtime/gerenciador: Node.js (npm), Python 3
- Video/animação: Remotion 4.x (`remotion`, `@remotion/cli`, `@remotion/media`)
- Frontend/composição: React 19, TypeScript
- 3D (quando aplicável): Three.js, @react-three/fiber, @remotion/three, postprocessing
- Validação/schema: Zod
- Narração/TTS: edge-tts (gera mp3 + vtt/words.json)
- Áudio/vídeo utilitários: ffmpeg / ffprobe
- Download/análise: yt-dlp, Groq Whisper (`whisper-large-v3-turbo`), Groq Vision
- Render: `npx remotion render <CompositionId> out/<arquivo>.mp4 --log=error`
- Still/QA rápido: `npx remotion still <CompositionId> out/<arquivo>.png --frame=<n> --log=error`
- Preview: `npm run dev` (Remotion Studio)
- Lint/typecheck: `npm run lint` (eslint + tsc)
- Versionamento: git (commit/push no GitHub quando aplicável)
- Assets: SVGs em public/, cenas por vídeo, narracao.mp3, narracao.vtt, words.json
- Formato de entrega comum: 1080x1920 (9:16), 30fps, legendas legíveis no mobile

## Pipeline técnico usado (reproduzível)
- **Download/metadados:** `yt-dlp --dump-json URL` e `yt-dlp -f "bv*[ext=mp4]+ba[ext=m4a]/b[ext=mp4]/bv*+ba/b" --merge-output-format mp4 ...`
- **Transcrição Groq Whisper:** script `D:\Projetos\analises\entendendoseucachorro\transcribe_groq.py` (modelo `whisper-large-v3-turbo`, `language=pt`, `verbose_json`).
- **Visão Groq por frames:** script base `D:\projetos ia make a core\paulinho-corte\vision_score.py`; versão com retry/backoff criada em `D:\Projetos\analises\entendendoseucachorro\vision_score_retry.py`.
- **Credencial:** `GROQ_API_KEY` via variável de ambiente (não hardcodar).
- **Dependências observadas:** `yt-dlp`, `ffmpeg`, `python`.

## Status de visão (Groq Vision)
- `DgJOuTLJSUV\vision.json`: concluído (20 frames, 20 ok, 0 erro).
- `DgLLZrjNgHj\vision.json`: concluído (27 frames, 27 ok, 0 erro).
- `DgDdC3Nt2L5\vision.json`: parcial (26 frames, 13 ok, 13 err) — falhas por limite diário de tokens Groq (TPD). Reexecutar/retry dos frames com erro após ~15 minutos ou quando a cota resetar.

## Biblioteca de assets SVG
- **Personagem dona/vovó:** `assets/svg/characters/human/` — `owner_grandma_sofa.svg` (referência base), `owner_front_sit.svg`, `owner_front_looking_down.svg`, `owner_front_petting.svg`, `owner_front_holding_lap.svg`, `owner_front_laughing.svg`, `owner_front_surprised.svg`. Estilo: cartoon flat, contorno `#54381E`, cardigan roxo, cabelo branco, óculos.
- **Gato laranja gordo:** `assets/svg/characters/cat/` — `cat_ref_base_side.svg` (âncora de estilo), walk/sit/lick_paw/headbutt/pee/crouch/meow/cuddle etc.
- **Cenários:** `assets/svg/rooms/` — `living_room/room_living_room_base.svg`, `bedroom/room_bedroom_base.svg`, `kitchen/room_kitchen_base.svg`, `bathroom/room_litter_corner_base.svg`.
- **Props:** `assets/svg/props/` — `prop_cat_bed_empty.svg`, `prop_food_bowl_full.svg`, `prop_food_bowl_empty.svg`, `prop_water_bowl_full.svg`, `prop_water_bowl_empty.svg`, `prop_litter_box_clean.svg`, `prop_litter_box_used.svg`, `prop_scratching_post.svg`, `prop_cardboard_box.svg`, `prop_cat_ball.svg`, `prop_toy_mouse.svg`, `prop_feather_wand.svg`, `prop_cat_blanket.svg`, `prop_cat_pouch.svg`, `prop_smartphone.svg`, `prop_tv_remote.svg`, `prop_open_book.svg`, `prop_mug_cup.svg`, `prop_cushion.svg`.
- **FX:** `assets/svg/fx/` — `fx_hearts.svg`, `fx_zzz.svg`, `fx_question.svg`, `fx_exclamation.svg`, `fx_motion_lines.svg`, `fx_sparkles.svg`, `fx_music_notes.svg`.
- **Nota:** props/FX têm fundo transparente; para remover fundo das cenas da vovó, apagar `<rect width="800" height="800" fill="#FFF8EE"/>` em `<g id="bg">`.

## Diretrizes de qualidade (feedback do usuário)
- **Mais movimento:** evitar vídeos "parados"; animar entradas/saídas, caminhada, pulos, reações, transições entre cenas.
- **Mais props por cena:** usar pelo menos 2-3 props relevantes por cena quando possível (ex.: cobertor, almofada, tigela, brinquedo, celular, xícara, livro), além do cenário.
- **Mais cenários/variação:** nunca usar apenas o sofá com a vovó sentada; alternar cômodos/ângulos (sala, quarto, cozinha, canto da caixa de areia) e composições dentro do mesmo vídeo, com mudanças visíveis de ambiente.
- **Mais expressões/poses:** trocar poses da vovó e do gato com frequência para acompanhar a narração (surpresa, rindo, carinho, olhando para baixo, etc.).
- **Mais FX:** usar corações, brilho, interrogação, linhas de movimento, notas, zzz quando fizer sentido.
- **Regra prática:** cada bloco de roteiro deve ter ação visual clara (quem entra, quem se move, qual prop aparece, qual reação acontece).

## Produção de vídeos (canal gatos / livro comportamento felino)
- **Série:** "O que seu gato está tentando te dizer"
- **Vídeo 001 — Por que o gato "amassa pãozinho" em você**
  - v4: `D:\Projetos\agente-gatinho\videos\001_amassa_paozinho_v4\out\001_amassa_paozinho_v4.mp4` (vovó no sofá, cenário, gato animado, narração+ambiente+SFX)
  - Render: 1080x1920, 30fps, ~50.6s, H.264+AAC, ~2.90MB
  - Narração: voz masculina `pt-BR-AntonioNeural`, português revisado
  - CTA: "Comenta PÃOZINHO" | Status: v4 atualizado (voz masculina)

- **Vídeo 002 — Por que seu gato pisca devagar pra você?**
  - Pasta: `D:\Projetos\agente-gatinho\videos\002_pisca_devagar\`
  - Saída: `D:\Projetos\agente-gatinho\videos\002_pisca_devagar\out\002_pisca_devagar.mp4`
  - Render: 1080x1920, 30fps, ~47.6s, H.264+AAC, ~2.36MB
  - Narração: voz masculina `pt-BR-AntonioNeural`, português revisado
  - CTA: "Comenta PISCA" | Status: v1 atualizado

- **Vídeo 003 — Por que seu gato esfrega a cabeça em você?**
  - Pasta: `D:\Projetos\agente-gatinho\videos\003_cabecada\`
  - Saída: `D:\Projetos\agente-gatinho\videos\003_cabecada\out\003_cabecada.mp4`
  - Render: 1080x1920, 30fps, ~54.6s, H.264+AAC, ~2.90MB
  - Narração: voz masculina `pt-BR-AntonioNeural`, português revisado
  - CTA: "Comenta CABEÇADA" | Status: v1 atualizado

- **Vídeo 004 — Por que seu gato te segue até o banheiro?**
  - Pasta: `D:\Projetos\agente-gatinho\videos\004_segue_banheiro\`
  - Saída: `D:\Projetos\agente-gatinho\videos\004_segue_banheiro\out\004_segue_banheiro.mp4`
  - Render: 1080x1920, 30fps, ~59.0s, H.264+AAC, ~3.49MB
  - Narração: voz masculina `pt-BR-AntonioNeural`, português revisado
  - CTA: "Comenta BANHEIRO" | Status: v1 atualizado

- **Vídeo 005 — Por que seu gato levanta o rabinho quando te vê?**
  - Saída: `D:\Projetos\agente-gatinho\videos\005_rabinho_levantado\out\005_rabinho_levantado.mp4`
  - Render: 1080x1920, 30fps, ~51.2s, ~3.13MB | CTA: "Comenta RABINHO" | Status: v1 gerado
  - Nota: cenários variados (cozinha/sala/quarto), props e FX.

- **Vídeo 006 — Por que seu gato mostra a barriga pra você?**
  - Saída: `D:\Projetos\agente-gatinho\videos\006_mostra_barriga\out\006_mostra_barriga.mp4`
  - Render: 1080x1920, 30fps, ~51.4s, ~2.63MB | CTA: "Comenta BARRIGA" | Status: v1 gerado
  - Nota: cenários variados (quarto/sala/cozinha), props e FX.

- **Vídeo 007 — Por que seu gato traz “presentes” ou brinquedos?**
  - Saída: `D:\Projetos\agente-gatinho\videos\007_traz_presentes\out\007_traz_presentes.mp4`
  - Render: 1080x1920, 30fps, ~51.0s, ~3.07MB | CTA: "Comenta PRESENTE" | Status: v1 gerado
  - Nota: cenários variados (sala/quarto/cozinha), props e FX.

- **Vídeo 008 — Por que seu gato mia diferente com você?**
  - Saída: `D:\Projetos\agente-gatinho\videos\008_mia_diferente\out\008_mia_diferente.mp4`
  - Render: 1080x1920, 30fps, ~47.1s, ~2.81MB | CTA: "Comenta MIAU" | Status: v1 gerado
  - Nota: cenários variados (cozinha/sala/canto da areia/quarto), props e FX.

- **Vídeo 009 — Por que seu gato arranha o sofá?**
  - Saída: `D:\Projetos\agente-gatinho\videos\009_arranha_sofa\out\009_arranha_sofa.mp4`
  - Render: 1080x1920, 30fps, ~44.6s, ~2.51MB | CTA: "Comenta SOFÁ" | Status: v1 gerado

- **Vídeo 010 — Por que seu gato corre do nada pela casa?**
  - Saída: `D:\Projetos\agente-gatinho\videos\010_zoomies\out\010_zoomies.mp4`
  - Render: 1080x1920, 30fps, ~50.9s, ~4.04MB | CTA: "Comenta ZOOMIES" | Status: v1 gerado

- **Vídeo 011 — Por que seu gato fica encarando você?**
  - Saída: `D:\Projetos\agente-gatinho\videos\011_encara_voce\out\011_encara_voce.mp4`
  - Render: 1080x1920, 30fps, ~50.8s, ~2.58MB | CTA: "Comenta OLHAR" | Status: v1 gerado

- **Vídeo 012 — Por que seu gato dorme em cima das suas coisas?**
  - Saída: `D:\Projetos\agente-gatinho\videos\012_dorme_suas_coisas\out\012_dorme_suas_coisas.mp4`
  - Render: 1080x1920, 30fps, ~50.6s, ~2.52MB | CTA: "Comenta CHEIRO" | Status: v1 gerado

## Como atualizar esta memória
- Ao analisar novos canais/vídeos nesse contexto, acrescentar:
  - canal, data, links, métricas, arquivos gerados;
  - padrões de roteiro/edição/CTA;
  - hipóteses de por que performou;
  - aprendizados reutilizáveis para o fluxo do usuário.