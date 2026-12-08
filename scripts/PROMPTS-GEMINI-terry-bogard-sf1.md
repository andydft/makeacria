# PROMPTS GEMINI — terry-bogard-sf1

> 3 imagens para gerar. **Salvar em:** `public/terry-bogard-sf1/raw/`
> Nomes: `sheet_terry.png`, `sheet_ryu.png`, `sheet_misterioso.png`
> Referência de estilo: `public/reference/chester-referencia.png` (anexar junto no Gemini)

---

## BLOCO DE ESTILO (usar em todos os prompts)

**PT:**
> Estilo cartoon 2D chibi de fliperama anos 90, personagem com cabeça grande (cerca de 1/3 do corpo), corpo pequeno e proporcional, olhos grandes com esclera branca e pupila escura, contorno grosso preto-azulado, cores chapadas com sombreamento cel-shading em 2 tons, sem textura realista, sem gradientes suaves, sem ruído. Traço limpo, estilo sticker/vector, alta legibilidade em tela pequena. Fundo liso magenta puro #FF00FF, sem sombra projetada, sem cenário, sem texto, sem letras, sem molduras, sem marca d'água. Personagem inteiro, corpo todo visível, centralizado, margem de 8%.

**EN (se preferir):**
> 2D chibi cartoon style of a 90s arcade fighting game, big head (about 1/3 of the body), small proportional body, large eyes with white sclera and dark pupil, thick dark-blue outline, flat colors with 2-tone cel shading, no realistic texture, no soft gradients, no noise. Clean vector sticker look, highly readable at small size. Solid pure magenta background #FF00FF, no cast shadow, no scenery, no text, no letters, no frames, no watermark. Full body, centered, 8% margin.

---

## 1) SHEET DO TERRY — `sheet_terry.png`

> Character sheet de **UM único personagem**, 6 poses lado a lado numa grade 3x2, mesmo personagem em todas, mesmo rosto e mesmas roupas:
> lutador jovem loiro de fliperama, cabelo loiro espetado, **boné vermelho virado para trás**, **jaqueta jeans azul aberta sem mangas**, camiseta branca, calça jeans, tênis vermelho e branco, luvas sem dedos escuras.
> Poses: (1) neutro em pé, (2) pose heroica apontando para a câmera, (3) braços cruzados confiante, (4) surpreso com olhos arregalados, (5) sorriso confiante com joinha, (6) pose de luta agachado.
> + BLOCO DE ESTILO.
> Sem texto, sem nomes, sem rótulos nas poses.

**Dica:** se o Gemini cortar poses, peça "6 poses separadas em uma grade, todas completas, sem sobreposição".

---

## 2) SHEET DO RYU — `sheet_ryu.png`

> Character sheet de **UM único personagem**, 4 poses em grade 2x2, mesmo personagem em todas:
> lutador japonês de artes marciais, cabelo curto castanho, faixa vermelha na cabeça, **gi/karatê branco**, faixa preta na cintura, luvas de luta vermelhas, pés descalços.
> Poses: (1) neutro em pé, (2) guarda de luta, (3) braços cruzados, (4) surpreso.
> + BLOCO DE ESTILO.
> Sem texto, sem nomes, sem rótulos.

---

## 3) HOMEM MISTERIOSO DO SF1 — `sheet_misterioso.png`

> Character sheet de **UM único personagem masculino**, 2 poses em grade 1x2, mesmo personagem:
> homem adulto caucasiano, cabelo curto castanho, **jaqueta de couro marrom sem texto nas costas**, calça jeans escura, botas.
> Pose A: **socando uma parede de tijolos** com o punho direito, corpo em 3/4, impacto simples (sem efeitos exagerados).
> Pose B: **de costas**, parado, jaqueta lisa (sem nenhum texto ou logo nas costas).
> + BLOCO DE ESTILO.
> Sem texto, sem logos, sem letras na jaqueta.

> ⚠️ O texto "STREET FIGHTER" nas costas é aplicado **por mim em SVG**, não pela IA.

---

## Parâmetros do Gemini

- **Aspect ratio:** 1:1 (quadrado) — facilita o recorte e o grid.
- **Resolução:** a maior disponível (≥1024).
- **Referência de estilo:** anexar `chester-referencia.png`.
- Se vier com fundo xadrez/fantasma, repetir: "fundo magenta puro #FF00FF, sem transparência simulada".

## Pós-processamento (eu faço, não precisa se preocupar)

1. Chroma key do magenta → alfa
2. Corte de cada pose em PNG 1024x1024
3. Limpeza de borda (1px) e correção de halo
4. Nomeação conforme `ASSETS_INDEX-terry-bogard-sf1.md`
5. QA visual: mãos, pés, contorno, escala

## Se o Gemini falhar

Alternativa: eu gero as sheets com a ferramenta de imagem daqui, usando o `chester-referencia.png` como referência — mesmo resultado, sem sair da sessão.
