# PROMPT TERRY — v2 (estilo Chester V1)

> **Referência de estilo:** `D:\cartoon-short-assets\characters\chester\v1-original\chester-original-v1.png`
> **Design:** foto que o usuário vai enviar (preencher os campos `{...}`)
> **Uso:** imagem de referência de design. A produção final será no componente de código `TerryV1.tsx`, no mesmo traço do Chester V1.
> **Saída:** `sheet_terry.png` → salvar em `public/terry-bogard-sf1/raw/`

---

## 1) BLOCO DE ESTILO (copiar igual em todos os prompts)

> **Estilo:** cartoon 2D flat estilo sticker/vector, personagem de videogame anos 90, **de frente**, simétrico, corpo inteiro.
> **Proporção:** cabeça grande e arredondada (formato de quadrado com cantos bem arredondados), ocupando cerca de 1/3 da altura total; corpo pequeno e estreito; braços e pernas finos e retos; pés com tênis chunky.
> **Traço:** contorno grosso e uniforme, cor marrom-escuro quase preto `#241A16`, em todas as formas; cantos arredondados; sem hachura, sem linha fina.
> **Cor:** 100% chapada, sem gradiente, sem textura, sem ruído, sem brilho realista; no máximo uma sombra interna sutil (1 tom) na roupa.
> **Rosto:** olhos grandes e ovais com esclera branca e contorno grosso, pupila pequena escura centralizada; sobrancelhas grossas e curtas; nariz pequeno feito com traço simples em "U"; boca em linha curva simples; orelhas grandes e arredondadas nas laterais.
> **Mãos:** formato de luva arredondada, sem dedos separados.
> **Fundo:** magenta puro `#FF00FF`, totalmente liso, sem cenário, sem sombra no chão.
> **Proibido:** realismo, 3D, textura de pele, degradê, cenário, texto, letras, números, logo escrito, marca d'água, moldura.

---

## 2) FICHA DE EXTRAÇÃO DA FOTO (eu preencho quando você mandar)

### Cabeça e rosto
- Formato do rosto: `{...}`
- Tom de pele: `{#hex}`
- Sobrancelhas: `{cor, espessura, inclinação}`
- Olhos: `{formato, cor da íris, tamanho}`
- Nariz: `{formato}`
- Boca: `{formato, expressão}`
- Orelhas: `{tamanho, brincos}`
- Barba/bigode: `{nenhum / cavanhaque / ...}`

### Cabelo
- Cor: `{#hex}`
- Comprimento: `{...}`
- Direção das mechas: `{...}`
- Franja: `{formato e altura}`
- Laterais/nuca: `{...}`

### Boné
- Cor: `{#hex}`
- Modelo: `{virado para trás / para frente / aba reta}`
- Emblema: `{forma genérica, SEM texto}`
- Alça: `{...}`

### Jaqueta
- Tipo: `{jeans sem mangas / ...}`
- Cor: `{#hex}`
- Gola: `{...}`
- Mangas: `{arrancadas / barra crua}`
- Bolsos: `{quantos, posição}`
- Costuras: `{cor}`
- Emblema nas costas: `{estrela / ...}`
- Pins: `{...}`

### Camiseta
- Cor: `{#hex}` · Gola: `{...}` · Estampa: `{nenhuma / ...}`

### Luvas
- Tipo: `{sem dedos / ...}` · Cor: `{#hex}` · Detalhes: `{...}`

### Calça
- Cor: `{#hex}` · Modelo: `{...}` · Barra: `{...}` · Cinto: `{...}`

### Tênis
- Cor: `{#hex}` · Modelo: `{...}` · Sola: `{cor}` · Cadarços: `{cor}`

### Silhueta
- Proporção cabeça:corpo: `{ex: 1:3}`
- Ombros: `{...}` · Postura: `{...}`

---

## 3) PROMPT FINAL (PT-BR)

> Character sheet de **um único personagem**, grade **3x2 com 6 poses completas**, mesmo personagem, mesmo rosto e mesma roupa em todas as poses, todas **de frente**, mesma escala.
>
> **Personagem:** lutador jovem de fliperama. Pele `{tom}`. Rosto `{formato}`, sobrancelhas `{...}`, olhos `{...}`, nariz `{...}`, boca `{...}`, `{barba: nenhuma}`. Cabelo `{cor}`, `{comprimento}`, `{direção das mechas}`, franja `{...}`. Boné `{cor}`, `{modelo}`, emblema `{forma genérica, sem texto}`. Jaqueta `{tipo}` `{cor}`, gola `{...}`, mangas `{...}`, bolsos `{...}`, costuras `{...}`, emblema `{forma}`. Camiseta `{cor}` `{gola}`. Luvas `{tipo}` `{cor}`. Calça `{cor}` `{modelo}`, barra `{...}`. Tênis `{cor}` com sola `{cor}`.
>
> **Poses (mesma escala, todas de frente):**
> 1. Neutro em pé, braços levemente afastados do corpo, expressão calma.
> 2. Apontando para a câmera com o braço direito, tronco levemente inclinado.
> 3. Braços cruzados, sorriso confiante.
> 4. Surpreso: olhos arregalados, sobrancelhas altas, boca aberta pequena.
> 5. Joinha com a mão direita, sorriso aberto.
> 6. Pose de luta: base aberta, joelhos flexionados, punhos para cima.
>
> **Estilo:** [BLOCO DE ESTILO DA SEÇÃO 1]
>
> **Composição:** fundo magenta puro `#FF00FF`; personagem inteiro, corpo todo visível, centralizado em cada célula; margem de 8%; sem sobreposição entre poses; grade alinhada; **sem nenhum texto, letra, número ou logo escrito**.

### Negative prompt
> realista, fotorrealista, 3D render, textura de pele, fundo cinza, fundo branco, fundo com cenário, sombra no chão, degradê, brilho, texto, letras, números, logotipo escrito, marca d'água, assinatura, membros extras, mãos deformadas, dedos a mais, poses cortadas, personagem diferente entre células, roupa diferente entre células, ângulo de lado, costas

---

## 4) PARÂMETROS

- **Aspect ratio:** 1:1
- **Resolução:** máxima (≥1024)
- **Anexar junto:** `chester-original-v1.png` (referência de estilo)
- **Instrução extra:** "copie o **design** (cores, roupas, silhueta) da foto; **não copie** o traço, o fundo nem a pose da foto — use o traço flat do arquivo de referência"

---

## 5) PÓS-PROCESSAMENTO (eu faço)

1. Chroma key do magenta → alfa
2. Fatiar as 6 poses
3. Padronizar 1024x1024, margem 8%
4. Nomear: `terry.png`, `terry_point.png`, `terry_crossed.png`, `terry_surprised.png`, `terry_cta.png`, `terry_fight.png`
5. QA: mãos, pés, contorno, escala, consistência de rosto
6. Converter o design aprovado para o componente `TerryV1.tsx` (versão final animável)
