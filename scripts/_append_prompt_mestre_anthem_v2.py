from pathlib import Path
import subprocess
p = Path(r"C:\Users\Pichau\cartoon-short\PROMPT_MESTRE_VIDEOS_MUSICAIS.txt")
entry = """

---

# PROMPT SALVO — 2026-11-26 — linkin-park-anthem-v2-svg

## Pedido do usuário
Refazer o vídeo `linkin-park-anthem` ("In The End quase foi descartada pela gravadora") com os personagens novos, mantendo a mesma história/força, mas mudando as palavras da narração.

## Direção
- Nova composição: `LinkinParkAnthemV2SvgShort` (`src/videos/linkinParkAnthemV2Svg/LinkinParkAnthemV2Svg.tsx`)
- Slug: `linkin-park-anthem-v2-svg`
- Reescrever narração (mesma história/força), gerar nova `voice.wav` + `words.json` em `public/linkin-park-anthem-v2-svg/`.
- Usar personagens SVG/base reutilizável no estilo 2D cartoon em mundo 3D (Chester, Mike, Executivo), cenários ricos, boca só no falante.
- Sem música protegida; narração pt-BR-AntonioNeural (+8%).
- Não sobrescrever o vídeo antigo `LinkinParkAnthemShort`.
- Gerar copy+hashtags.
"""
with p.open("a", encoding="utf-8") as f:
    f.write(entry)
subprocess.Popen(["notepad.exe", str(p)])
print("ok")
