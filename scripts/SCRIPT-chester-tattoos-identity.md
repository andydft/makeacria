# SCRIPT — Chester Bennington: tatuagens como “diário visual” (PT-BR)

- **Slug:** `chester-tattoos-identity`
- **Banda/artista:** Linkin Park (foco em Chester Bennington)
- **Tema:** tatuagens como parte da identidade de Chester e “diário visual” da vida dele
- **Idioma:** pt-BR
- **Tom:** curioso, respeitoso, envolvente, narrativo
- **Duração alvo:** ~60–70 s (ajustar no roteiro)
- **Formato alvo:** 1080x1920, 30fps, 9:16 (pipeline Remotion)

## Hook (primeiros 3s)
“No palco ele gritava com tudo… mas no corpo dele também havia uma história.”

## Fatos (usar com cuidado)
- Chester Bennington tinha muitas tatuagens pelo corpo (informação pública/geral).
- Para ele, as tatuagens faziam parte da identidade e podiam carregar significados pessoais (família, fases difíceis, homenagens) — tratado aqui como curiosidade/visão geral, sem inventar significados específicos não confirmados.

## Roteiro de narração (sugestão)
1. **Hook:** “No palco ele gritava com tudo… mas no corpo dele também havia uma história.”
2. **Cena/contexto:** “Chester Bennington virou uma das vozes mais marcantes do rock. Mas, fora dos holofotes, as tatuagens dele contavam outra camada da vida.”
3. **Diário visual:** “Muitas tatuagens espalhadas pelo corpo. Não eram só desenho: viraram quase um diário visual, parte da identidade que o público via em cada show.”
4. **Significados gerais (sem inventar):** “Algumas lembravam família. Outras carregavam fases difíceis. E muitas funcionavam como homenagens. Cada traço podia guardar um capítulo.”
5. **No palco:** “No meio da luz, do som e da energia, aquelas marcas completavam a imagem de um artista intenso — que mostrava força, mas também carregava memórias.”
6. **Fecho/CTA:** “As tatuagens não explicavam tudo, mas ajudavam a entender que havia muita história por trás da voz. Se curtiu, segue o canal: vem mais curiosidade de música por aí.”

## Ideias visuais (estilo jimi-3d-short-v2 + SVG base Chester)
- Cenário 1 (hook): bastidor/ensaio escuro com luz de cortina, Chester SVG em pose pensativa/calma antes do show (cenário rico: cabos, microfone em pedestal ao fundo, caixas, pôsteres discretos).
- Cenário 2: estúdio ou quarto estilizado com detalhes (guitarra no suporte, amplificador, quadros/fotos sugeridas) — foco no personagem, close seguro no rosto/corpo (sem close extremo na boca).
- Cenário 3: palco iluminado (luzes coloridas, refletores, público sugerido em silhueta ao fundo) — Chester em performance/pose forte, cenário detalhado.
- Regras: fundos sempre compostos; props com função; personagem principal sempre legível e em destaque nas cenas importantes; boca só animada em diálogo (aqui é narração off, então expressão neutra/sutil); piscar ok; braços/pernas/bob prontos para movimento leve.

## Notas de produção
- Narração: Edge TTS `pt-BR-AntonioNeural`, `rate=+8%` (ajustar se necessário), gerar `voice.wav` + `words.json`.
- Música/SFX: CC0/sintético discreto, sem música comercial protegida; mix voz dominante.
- Assets em `public/chester-tattoos-identity/` (quando implementar).
- Composição sugerida: `src/videos/chesterTattoosIdentity/ChesterTattoosIdentity.tsx`, registro em `src/Root.tsx`.

## Checklist rápido (antes de render)
- [ ] Hook nos primeiros 3s
- [ ] Fatos não inventados
- [ ] Cenários ricos em todas as cenas
- [ ] Personagem principal sempre visível/legível
- [ ] Boca só em diálogo (narração off => neutra/sutil)
- [ ] CTA final presente