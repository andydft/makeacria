# -*- coding: utf-8 -*-
"""Monta uma prancha de apresentacao dos 3 personagens (fundo escuro)."""
from pathlib import Path

from PIL import Image

RAW = Path(r"D:\projetos\cartoon-short\jimi-broom-short\public\terry-bogard-sf1\raw")
OUT = Path(r"C:\Users\Pichau\AppData\Local\Temp\opencode\fixprev\apresentacao.png")

names = ["terry_neutral", "ryu_neutral", "misterioso_soco"]
H = 1400
imgs = []
for n in names:
    im = Image.open(RAW / (n + ".png")).convert("RGBA")
    w = int(im.width * H / im.height)
    imgs.append(im.resize((w, H), Image.LANCZOS))

gap = 60
W = sum(i.width for i in imgs) + gap * (len(imgs) + 1)
canvas = Image.new("RGBA", (W, H + 120), (27, 35, 51, 255))
x = gap
for im in imgs:
    canvas.alpha_composite(im, (x, 60))
    x += im.width + gap
canvas.convert("RGB").save(OUT, quality=95)
print(OUT, canvas.size)
