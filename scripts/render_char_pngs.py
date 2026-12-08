# -*- coding: utf-8 -*-
"""Renderiza os SVGs das poses em PNG 2x, remove o magenta e recorta.

Entrada:  D:\\projetos\\junior\\svgs\\fixed\\*.svg
Saida:    <projeto>\\public\\terry-bogard-sf1\\raw\\<pose>.png
"""
import subprocess
import sys
from pathlib import Path

from PIL import Image

SRC = Path(r"D:\projetos\junior\svgs\fixed")
OUT = Path(r"D:\projetos\cartoon-short\jimi-broom-short\public\terry-bogard-sf1\raw")
TMP = Path(r"C:\Users\Pichau\AppData\Local\Temp\opencode\charrender")
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"

POSES = [
    "terry_neutral", "terry_point", "terry_crossed",
    "terry_surprised", "terry_cta", "terry_fight",
    "ryu_neutral", "ryu_guard", "ryu_crossed", "ryu_surprised",
    "misterioso_soco", "misterioso_costas",
]

OUT.mkdir(parents=True, exist_ok=True)
TMP.mkdir(parents=True, exist_ok=True)


def render(name, w=540, h=800, scale=3):
    png = TMP / (name + ".png")
    svg = SRC / (name + ".svg")
    txt = svg.read_text(encoding="utf-8")
    # injeta um fundo magenta para o chroma key (copia temporaria, nao mexe no original)
    txt = txt.replace("<svg ", '<svg ', 1)
    i = txt.index(">") + 1
    txt = txt[:i] + '<rect width="100%" height="100%" fill="#FF00FF"/>' + txt[i:]
    tmp_svg = TMP / (name + ".svg")
    tmp_svg.write_text(txt, encoding="utf-8")
    subprocess.run([
        EDGE, "--headless", "--disable-gpu", "--hide-scrollbars",
        "--force-device-scale-factor=%d" % scale,
        "--window-size=%d,%d" % (w, h),
        "--screenshot=%s" % png,
        "file:///" + str(tmp_svg).replace("\\", "/"),
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return png



def chroma(png, out):
    im = Image.open(png).convert("RGBA")
    px = im.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            # magenta puro #FF00FF (com tolerancia)
            if r > 235 and g < 40 and b > 235:
                px[x, y] = (0, 0, 0, 0)
            elif r > 200 and g < 90 and b > 200:
                # suaviza a borda
                px[x, y] = (r, g, b, 0)
    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    # margem de 4%
    pad = int(max(im.size) * 0.04)
    canvas = Image.new("RGBA", (im.width + pad * 2, im.height + pad * 2), (0, 0, 0, 0))
    canvas.paste(im, (pad, pad), im)
    canvas.save(out)
    return canvas.size


def main():
    for name in POSES:
        png = render(name)
        if not png.exists():
            print("FALHOU render:", name)
            continue
        size = chroma(png, OUT / (name + ".png"))
        print("%-22s %s" % (name, size))


if __name__ == "__main__":
    main()
