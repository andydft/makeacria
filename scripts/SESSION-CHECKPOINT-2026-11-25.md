# Session Checkpoint — 2026-11-25

## Escopo da sessão
Continuação do projeto `jimi-broom-short` (Remotion/Three.js, shorts 9:16, 30fps, H264 CRF 22), com foco em demos 3D de personagens e produção de vídeos.

## Ambiente / padrões
- Repo: `C:\Users\Pichau\cartoon-short\jimi-broom-short` (branch `master`)
- Chrome: `C:\Program Files\Google\Chrome\Application\chrome.exe`
- Render tmp: `REMOTION_TMP=TEMP=TMP=C:\remotion-tmp`
- Entregáveis copiados para `D:\cartoon-short-assets\...`; limpar `out/` local após copiar (C: quase cheio)
- TTS padrão: Edge TTS `pt-BR-AntonioNeural`; saída `voice.wav` + `words.json`
- Sem música comercial com copyright; áudio original/sintético

## Trabalho realizado

### 1) Chester 3D Chibi Demo — ajustes
- Arquivo: `src/videos/chester3dChibiDemo/Chester3dChibiDemo.tsx`
- Usuário forneceu versões atualizadas do componente; foram aplicadas e renderizadas.
- Ajuste final: boca mais discreta/proporcional (menos “bocuda”).
- Render entregue: `D:\cartoon-short-assets\videos\chester-3d-chibi-demo\chester-3d-chibi-demo.mp4`
- Commit: `a447444` — “Update Chester 3D chibi demo with new character model”
- Commit: `8afa601` — “Add Mike 3D chibi demo and update Chester mouth” (incluiu ajuste do Chester)

### 2) Mike 3D Chibi Demo — criado
- Arquivo: `src/videos/mike3dChibiDemo/Mike3dChibiDemo.tsx`
- Registrado em `src/Root.tsx` como `Mike3dChibiDemo`.
- Personagem procedural low-poly (R3F/Three.js) no estilo do Chester: cabelo azul espetado, cavanhaque, brincos, microfone, animação rítmica.
- Render entregue: `D:\cartoon-short-assets\videos\mike-3d-chibi-demo\mike-3d-chibi-demo.mp4`
- Commit: `8afa601`

### 3) Linkin Park — A História de uma Geração (78s)
- Composição: `LinkinParkHistoriaGeracao` em `src/Root.tsx`
- Código: `src/videos/linkinParkHistoriaGeracao/LinkinParkHistoriaGeracao.tsx`
- Assets: `public/linkin-park-historia-geracao/voice.wav`, `words.json`, `bgm.wav`
- Scripts: `scripts/_make_voice_linkin_park_historia_geracao.py`, `scripts/_make_bgm_lp_historia.py`
- Copy: `scripts/COPY-linkin-park-historia-geracao.md`
- Narração: `pt-BR-AntonioNeural`, rate `-12%` (ajustado para ~70s), 142 palavras.
- BGM: pad atmosférico sintético original.
- Visual: cenas 3D estilizadas usando o **Mike 3D chibi** como personagem principal, com textos/cenas do roteiro fornecido.
- Render entregue: `D:\cartoon-short-assets\videos\linkin-park-historia-geracao\linkin-park-historia-geracao.mp4`
- Commit/push: `217f769` — “Add Linkin Park historia de uma geracao (3D Mike)”
- Feedback do usuário: “ficou horrível, boneco ficou o tempo todo dançando igual”; usuário pediu parar e fazer outra coisa. Ajuste parcial de modos de animação foi iniciado no código, mas não re-renderizado/entregue.

### 4) Galinheiro Seguro 3D (~103s)
- Prompt fornecido pelo usuário: vídeo vertical 9:16, 1080x1920, 30fps, ~107s, estilo fazenda 3D low-poly, narração pt-BR masculina, legendas, 10 cenas (fazenda, galinhas, galinheiro, interior, poleiros, ninhos, gambá, cavando, proteção com tela enterrada, resultado final).
- Composição: `GalinheiroSeguro3d` em `src/Root.tsx`
- Código: `src/videos/galinheiroSeguro3d/GalinheiroSeguro3d.tsx`
- Assets: `public/galinheiro-seguro-3d/voice.wav`, `words.json`, `bgm.wav`
- Scripts: `scripts/_make_voice_galinheiro_seguro_3d.py`, `scripts/_make_bgm_galinheiro_seguro_3d.py`
- Copy: `scripts/COPY-galinheiro-seguro-3d.md`
- Narração: `pt-BR-AntonioNeural`, rate final `-4%`, 239 palavras, ~100.7s.
- BGM: rural/acústico sintético original.
- Implementação: procedural Three.js/R3F low-poly (sem GLBs externos). Inclui casa vermelha, colinas, árvores, cercas de pedra, galinheiro com base de pedra/rampa, poleiros, ninhos com palha/ovos, galinhas, gambá, cerca de arame, cena noturna, corte subterrâneo e tela metálica enterrada.
- Correções aplicadas após feedback:
  - Cenas noturnas clareadas (ambient/directional/point lights, fog, cores do céu/chão/colinas).
  - Legendas sem acentos (normalização NFD removendo diacríticos), conforme pedido.
  - Voz mais natural (-15% -> -4%) e timing reescalado (3420 -> 3090 frames).
  - Galinhas e gambá remodelados para visual mais fofo/legível.
- Render entregue: `D:\cartoon-short-assets\videos\galinheiro-seguro-3d\galinheiro-seguro-3d.mp4`
- Commits/push:
  - `8d3cac8` — “Add Galinheiro Seguro 3D farm short”
  - `8fff85a` — “Fix night lighting and strip accents in Galinheiro Seguro 3D”
  - `af728c0` — “Improve galinheiro 3D: natural voice, cuter animals, timing”

## Bibliotecas/assets 3D gratuitos avaliados
- **Quaternius** (CC0, bom para low-poly/GLB): Farm Buildings Bundle (galinheiro, cercas, celeiros), Farm Animal Pack/animais (Chicken/Fox), Ultimate/Stylized Nature packs.
- **Kenney** (CC0), **Poly Pizza** (agregar; checar licença por modelo), **Sketchfab** (filtrar downloadable/CC).
- Para Three.js/R3F preferir `.glb/.gltf`. Projeto atualmente sem `@react-three/drei` (tem `@react-three/fiber`, `@remotion/three`, `three`).
- Usuário demonstrou interesse em usar Quaternius para vídeos tipo “galinhas/raposa/galinheiro seguro”; integração com GLBs fica como próximo passo opcional.

## Pendências / próximos passos sugeridos
- **Galinheiro Seguro 3D:** se quiser qualidade visual maior, baixar GLBs CC0 do Quaternius e substituir modelos procedurais; opcionalmente reescrever o roteiro se as frases ainda parecerem estranhas (texto atual segue o prompt fornecido).
- **Linkin Park História de uma Geração:** recebeu feedback negativo (dança repetitiva); precisa revisão de animação/cenas antes de reentrega.
- **Série Goku origem:** próximo passo anterior era confirmar Parte 5 ou outra direção.
- **Chester 3D demo:** possível evolução para likeness/Mixamo pipeline.
- **Fresno Song 3:** bloqueado por falta de nome/timing/lineup/detalhes.