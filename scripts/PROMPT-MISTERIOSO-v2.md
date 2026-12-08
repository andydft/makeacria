# PROMPT HOMEM MISTERIOSO DO SF1 — v2 (estilo Chester V1)

> **Referência de estilo:** `D:\cartoon-short-assets\characters\chester\v1-original\chester-original-v1.png`
> **Uso:** imagem de referência de design. Produção final no componente de código `MisteriosoSf1V1.tsx`.
> **Saída:** `sheet_misterioso.png` → salvar em `public/terry-bogard-sf1/raw/`

---

## 1) BLOCO DE ESTILO (igual ao do Terry)

> **Estilo:** cartoon 2D flat estilo sticker/vector, personagem de videogame anos 90, corpo inteiro, simétrico quando de frente.
> **Proporção:** cabeça grande e arredondada (quadrado de cantos bem arredondados), ~1/3 da altura; corpo pequeno e estreito; braços e pernas finos; botas chunky.
> **Traço:** contorno grosso e uniforme, marrom-escuro quase preto `#241A16`, em todas as formas; cantos arredondados; sem hachura, sem linha fina.
> **Cor:** 100% chapada, sem gradiente, sem textura, sem ruído, sem brilho realista; no máximo 1 sombra interna sutil na roupa.
> **Rosto:** olhos grandes e ovais com esclera branca e contorno grosso, pupila pequena escura centralizada; sobrancelhas grossas; nariz pequeno em traço simples de "U"; boca em linha curva; orelhas grandes e arredondadas.
> **Mãos:** formato de luva arredondada, sem dedos separados.
> **Fundo:** magenta puro `#FF00FF`, liso, sem cenário, sem sombra no chão.
> **Proibido:** realismo, 3D, textura de pele, degradê, cenário, texto, letras, números, logo escrito, marca d'água, moldura.

---

## 2) DESIGN DO PERSONAGEM (preencher/confirmar)

- **Pele:** `{tom}`
- **Cabelo:** castanho `{#hex}`, curto, penteado para trás
- **Jaqueta:** de couro `{#hex}`, **lisa nas costas** (o texto "STREET FIGHTER" entra depois, no código)
- **Camiseta:** `{#hex}` (por baixo, aparece na frente)
- **Calça:** jeans `{#hex}`
- **Botas:** `{#hex}`, cano médio
- **Detalhes:** sem emblema, sem logo, sem texto na roupa

---

## 3) PROMPT FINAL (PT-BR)

> Character sheet de **um único personagem masculino**, grade **2x1 com 2 poses completas**, mesmo personagem, mesmo rosto e mesma roupa em todas as poses, mesma escala.
>
> **Personagem:** homem adulto, **mesmo universo visual do Terry** (mesmo formato de rosto, mesmas proporções de corpo, mesma linguagem de roupa), porém como uma versão anterior dele. Pele `{tom}`. Cabelo castanho curto penteado para trás (**sem boné**). Jaqueta de couro `{#hex}` **com mangas** e **lisa, sem nenhum texto, logo ou emblema nas costas**. Camiseta `{#hex}` aparecendo na frente. Calça jeans `{#hex}`. Botas `{#hex}` de cano médio. **Sem luvas.**
>
> **Poses:**
> 1. **Socando uma parede de tijolos** com o punho direito, corpo em **3/4**, expressão determinada, impacto simples (sem efeitos exagerados). A parede aparece só como bloco de tijolos atrás do punho.
> 2. **De costas**, parado, braços ao lado do corpo, jaqueta completamente lisa (sem texto, sem logo).
>
> **Estilo:** [BLOCO DE ESTILO DA SEÇÃO 1]
>
> **Composição:** fundo magenta puro `#FF00FF`; personagem inteiro, corpo todo visível, centralizado em cada célula; margem de 8%; sem sobreposição; **sem nenhum texto, letra, número ou logo escrito**.

### Negative prompt
> realista, fotorrealista, 3D render, textura de pele, fundo cinza, fundo branco, cenário completo, sombra no chão, degradê, brilho, texto, letras, números, logotipo escrito, marca d'água, assinatura, membros extras, mãos deformadas, dedos a mais, poses cortadas, personagem diferente entre células, roupa diferente entre células, jaqueta com escrita nas costas, boné, cabelo loiro espetado, colete sem mangas, tênis

---

## 4) PARÂMETROS

- **Aspect ratio:** 1:1
- **Resolução:** máxima (≥1024)
- **Anexar junto:** `chester-original-v1.png` (estilo) **+ `sheet_terry.png` (referência cruzada de rosto/proporções)**
- **Instrução extra:** "mesmo formato de rosto, mesmas proporções e mesma linguagem de roupa do Terry de referência; mas sem boné, cabelo castanho penteado, jaqueta de couro com mangas, botas e sem luvas"

> ⚠️ Gerar o **Terry primeiro**. O sheet do Terry é a referência deste aqui.

---

## 5) PÓS-PROCESSAMENTO (eu faço)

1. Chroma key do magenta → alfa
2. Fatiar as 2 poses
3. Padronizar 1024x1024, margem 8%
4. Nomear: `misterioso_soco.png`, `misterioso_costas.png`
5. Aplicar o texto "STREET FIGHTER" nas costas em SVG (nunca pela IA)
6. QA: mãos, pés, contorno, escala
