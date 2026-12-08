# PROMPT RYU — v2 (estilo Chester V1)

> **Referência de estilo:** `D:\cartoon-short-assets\characters\chester\v1-original\chester-original-v1.png`
> **Uso:** imagem de referência de design. Produção final no componente de código `RyuV1.tsx`.
> **Saída:** `sheet_ryu.png` → salvar em `public/terry-bogard-sf1/raw/`

---

## 1) BLOCO DE ESTILO (igual ao do Terry)

> **Estilo:** cartoon 2D flat estilo sticker/vector, personagem de videogame anos 90, **de frente**, simétrico, corpo inteiro.
> **Proporção:** cabeça grande e arredondada (quadrado de cantos bem arredondados), ~1/3 da altura; corpo pequeno e estreito; braços e pernas finos e retos; pés com tênis/sapatos chunky.
> **Traço:** contorno grosso e uniforme, marrom-escuro quase preto `#241A16`, em todas as formas; cantos arredondados; sem hachura, sem linha fina.
> **Cor:** 100% chapada, sem gradiente, sem textura, sem ruído, sem brilho realista; no máximo 1 sombra interna sutil na roupa.
> **Rosto:** olhos grandes e ovais com esclera branca e contorno grosso, pupila pequena escura centralizada; sobrancelhas grossas e curtas; nariz pequeno em traço simples de "U"; boca em linha curva simples; orelhas grandes e arredondadas.
> **Mãos:** formato de luva arredondada, sem dedos separados.
> **Fundo:** magenta puro `#FF00FF`, liso, sem cenário, sem sombra no chão.
> **Proibido:** realismo, 3D, textura de pele, degradê, cenário, texto, letras, números, logo escrito, marca d'água, moldura.

---

## 2) DESIGN DO PERSONAGEM (preencher/confirmar)

- **Pele:** `{tom}`
- **Cabelo:** castanho-escuro `{#hex}`, curto, franja reta na testa
- **Faixa na cabeça:** vermelha `{#hex}`, com duas pontas soltas atrás
- **Gi (quimono):** branco `{#hex}`, gola e barra com acabamento, mangas até o meio do antebraço
- **Faixa da cintura:** preta `{#hex}`, nó na frente com pontas
- **Luvas:** vermelhas `{#hex}`, sem dedos
- **Pés:** descalços, com bandagem simples nos tornozelos `{cor}`
- **Detalhes:** sem estampa, sem logo, sem texto

---

## 3) PROMPT FINAL (PT-BR)

> Character sheet de **um único personagem**, grade **2x2 com 4 poses completas**, mesmo personagem, mesmo rosto e mesma roupa em todas as poses, todas **de frente**, mesma escala.
>
> **Personagem:** lutador japonês de artes marciais. Pele `{tom}`. Cabelo castanho-escuro curto com franja reta. Faixa vermelha amarrada na cabeça, com pontas soltas atrás. Gi de karatê branco com gola reforçada, mangas até o meio do antebraço. Faixa preta na cintura com nó na frente. Luvas vermelhas sem dedos. Pés descalços com bandagem simples nos tornozelos. Sem estampa, sem logo, sem texto.
>
> **Poses (mesma escala, todas de frente):**
> 1. Neutro em pé, braços relaxados ao lado do corpo, expressão séria e calma.
> 2. Guarda de luta: punhos na altura do peito, base aberta, joelhos levemente flexionados.
> 3. Braços cruzados, expressão concentrada.
> 4. Surpreso: olhos arregalados, sobrancelhas altas, boca aberta pequena.
>
> **Estilo:** [BLOCO DE ESTILO DA SEÇÃO 1]
>
> **Composição:** fundo magenta puro `#FF00FF`; personagem inteiro, corpo todo visível, centralizado em cada célula; margem de 8%; sem sobreposição; grade alinhada; **sem nenhum texto, letra, número ou logo escrito**.

### Negative prompt
> realista, fotorrealista, 3D render, textura de pele, fundo cinza, fundo branco, fundo com cenário, sombra no chão, degradê, brilho, texto, letras, números, logotipo escrito, marca d'água, assinatura, membros extras, mãos deformadas, dedos a mais, poses cortadas, personagem diferente entre células, roupa diferente entre células, ângulo de lado, costas, faixa na cabeça faltando, gi colorido

---

## 4) PARÂMETROS

- **Aspect ratio:** 1:1
- **Resolução:** máxima (≥1024)
- **Anexar junto:** `chester-original-v1.png`
- **Instrução extra:** "use o traço flat do arquivo de referência; ignore o fundo e a pose dele"

---

## 5) PÓS-PROCESSAMENTO (eu faço)

1. Chroma key do magenta → alfa
2. Fatiar as 4 poses
3. Padronizar 1024x1024, margem 8%
4. Nomear: `ryu.png`, `ryu_guard.png`, `ryu_crossed.png`, `ryu_surprised.png`
5. QA: mãos, pés, contorno, escala
6. Converter para `RyuV1.tsx` (versão final animável)
