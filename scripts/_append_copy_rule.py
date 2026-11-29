# -*- coding: utf-8 -*-
path = r"C:\Users\Pichau\cartoon-short\PROMPT_MESTRE_VIDEOS_MUSICAIS.txt"
entry = """

## Copy / publicação
- Sempre que gerar um vídeo, criar também um arquivo de **copy + hashtags** (sugestão: `scripts/COPY-<slug>.md`) com legenda pronta, CTA e hashtags; avisar o caminho e abrir quando útil.
"""
with open(path, "a", encoding="utf-8") as f:
    f.write(entry)
print("ok")
