# -*- coding: utf-8 -*-
path = r"C:\Users\Pichau\cartoon-short\PROMPT_MESTRE_VIDEOS_MUSICAIS.txt"
entry = """

---

# REGRAS ATUALIZADAS — 2026-11-23 — cenário/boca/movimento/svg

## Cenário
- Sempre avaliar o que pode ser incluído no cenário; evitar cenários vazios.
- Adicionar props, ambientação, profundidade, luzes práticas, detalhes de fundo e objetos de contexto quando fizer sentido, sem poluir ou esconder personagens.

## Personagens / animação
- Piscar é permitido.
- Deixar articulação pronta para braços/pernas/caminhada/bob quando útil.
- **Boca abrindo/fechando não deve ficar constante.** Usar boca animada/fala somente quando os personagens estiverem conversando entre si. Fora diálogo direto, preferir expressão neutra/sutil.

## Estilo
- Priorizar nova versão com personagens SVG/base reutilizável no estilo 2D cartoon em mundo 3D, quando estiver refazendo vídeos antigos.
"""
with open(path, "a", encoding="utf-8") as f:
    f.write(entry)
print("ok")
