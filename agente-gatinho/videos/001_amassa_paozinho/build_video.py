import json, os, subprocess, math, textwrap
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

BASE = Path(__file__).parent
PUBLIC = BASE / 'public'
ASSETS = BASE / 'assets'
OUT = BASE / 'out'
ASSETS.mkdir(exist_ok=True)
OUT.mkdir(exist_ok=True)

W,H = 1080,1920
FONT_B = 'C:/Windows/Fonts/arialbd.ttf'
FONT_R = 'C:/Windows/Fonts/arial.ttf'

def font(path, size):
    try: return ImageFont.truetype(path, size)
    except: return ImageFont.load_default()

FB = lambda s: font(FONT_B, s)
FR = lambda s: font(FONT_R, s)

# Palette
BG1=(28,20,16)
BG2=(60,40,28)
CREAM=(255,244,225)
ORANGE=(255,176,92)
PEACH=(255,214,170)
BROWN=(90,58,40)
WHITE=(255,255,255)

SCENES = [
    {
        'dur': 5.5,
        'small': 'COMPORTAMENTO FELINO',
        'big': 'Seu gato amassa\nvocê com as patinhas?',
        'sub': 'Ele não tá só sendo fofo…',
        'accent': ORANGE,
    },
    {
        'dur': 6.0,
        'small': 'COMEÇA NO FILHOTE',
        'big': 'Isso vem lá\nda amamentação',
        'sub': 'Quando filhote, ele amassava\na barriga da mãe.',
        'accent': PEACH,
    },
    {
        'dur': 7.5,
        'small': 'NA CABEÇA DELE',
        'big': '“Tô seguro aqui”',
        'sub': 'Amassar ajudava a estimular o leite\ne trazia conforto.',
        'accent': ORANGE,
    },
    {
        'dur': 7.0,
        'small': 'ANOS DEPOIS…',
        'big': 'Ele faz isso\ncom você',
        'sub': 'Sobe no colo, amassa e ronrona.\nÉ um gesto que voltou.',
        'accent': PEACH,
    },
    {
        'dur': 8.0,
        'small': 'O QUE SIGNIFICA',
        'big': 'Conforto.\nConfiança.\nVínculo.',
        'sub': 'Ele tá repetindo um gesto que,\npra ele, significa segurança.',
        'accent': ORANGE,
    },
    {
        'dur': 7.0,
        'small': 'O QUE FAZER',
        'big': 'Coloca uma\ncoberta no colo',
        'sub': 'Deixa ele amassar à vontade\ne repara como ele relaxa.',
        'accent': PEACH,
    },
    {
        'dur': 7.0,
        'small': 'DESCOBERTA',
        'big': 'Você é o lugar\nseguro dele',
        'sub': 'Parabéns! Você acabou de descobrir\npor que seu gato faz pãozinho.',
        'accent': ORANGE,
    },
    {
        'dur': 8.0,
        'small': 'COMENTA AQUI',
        'big': 'Comenta\n“PÃOZINHO”',
        'sub': 'Se você quer entender o que seu gato\ntá tentando te dizer.',
        'accent': ORANGE,
        'cta': True,
    },
]


def wrap(draw, text, font, max_w):
    lines=[]
    for para in text.split('\n'):
        words=para.split(' ')
        cur=''
        for w in words:
            test=(cur+' '+w).strip()
            bbox=draw.textbbox((0,0), test, font=font)
            if bbox[2]-bbox[0] <= max_w or not cur:
                cur=test
            else:
                lines.append(cur); cur=w
        if cur: lines.append(cur)
    return lines


def draw_scene(idx, sc):
    img = Image.new('RGB',(W,H),BG1)
    d = ImageDraw.Draw(img)
    # gradient
    for y in range(H):
        t=y/H
        r=int(BG1[0]*(1-t)+BG2[0]*t)
        g=int(BG1[1]*(1-t)+BG2[1]*t)
        b=int(BG1[2]*(1-t)+BG2[2]*t)
        d.line([(0,y),(W,y)], fill=(r,g,b))
    # decorative circles
    d.ellipse([(-120,-120),(320,320)], outline=(255,176,92,80), width=6)
    d.ellipse([(W-260,H-260),(W+120,H+120)], outline=(255,176,92,60), width=6)
    # top badge
    badge=sc['small']
    bf=FB(34)
    bb=d.textbbox((0,0),badge,font=bf)
    bw,bh=bb[2]-bb[0]+60, bb[3]-bb[1]+30
    bx=(W-bw)//2; by=180
    d.rounded_rectangle([bx,by,bx+bw,by+bh], radius=28, fill=(255,176,92,30), outline=sc['accent'], width=3)
    d.text((W//2, by+bh//2), badge, font=bf, fill=sc['accent'], anchor='mm')
    # big text
    big=sc['big']
    bfont=FB(92)
    lines=big.split('\n')
    y=520
    for ln in lines:
        d.text((W//2,y), ln, font=bfont, fill=CREAM, anchor='ma')
        bb2=d.textbbox((0,0),ln,font=bfont)
        y += (bb2[3]-bb2[1]) + 18
    # accent line
    d.rounded_rectangle([W//2-80,y+20,W//2+80,y+30], radius=8, fill=sc['accent'])
    # sub
    sf=FR(46)
    sub=sc['sub']
    sy=y+90
    for ln in wrap(d, sub, sf, 900):
        d.text((W//2,sy), ln, font=sf, fill=PEACH, anchor='ma')
        bb3=d.textbbox((0,0),ln,font=sf)
        sy += (bb3[3]-bb3[1]) + 14
    # paw prints simple
    paw=FR(44)
    for px,py in [(90,1700),(180,1640),(W-120,1700),(W-210,1640)]:
        d.text((px,py),'🐾', font=paw, fill=(255,176,92), anchor='mm')
    # CTA button
    if sc.get('cta'):
        ctext='COMENTA “PÃOZINHO”'
        cf=FB(52)
        cb=d.textbbox((0,0),ctext,font=cf)
        cw,ch=cb[2]-cb[0]+80, cb[3]-cb[1]+50
        cx,cy=(W-cw)//2, 1420
        d.rounded_rectangle([cx,cy,cx+cw,cy+ch], radius=40, fill=sc['accent'])
        d.text((W//2, cy+ch//2), ctext, font=cf, fill=BG1, anchor='mm')
    # footer
    d.text((W//2, H-90), 'Agente do Gatinho • O que seu gato está tentando te dizer', font=FR(30), fill=(200,180,160), anchor='mm')
    path = ASSETS / f'scene_{idx+1:02d}.png'
    img.save(path)
    return path


def main():
    paths=[]
    for i,sc in enumerate(SCENES):
        p=draw_scene(i,sc)
        paths.append((p,sc['dur']))
        print('scene',i+1,p)
    # create concat file
    concat = BASE / 'concat.txt'
    with concat.open('w', encoding='utf-8') as f:
        for p,dur in paths:
            f.write(f"file '{p.as_posix()}'\n")
            f.write(f"duration {dur}\n")
        f.write(f"file '{paths[-1][0].as_posix()}'\n")
    audio = PUBLIC / 'narracao.mp3'
    out = OUT / '001_amassa_paozinho.mp4'
    cmd = [
        'ffmpeg','-y',
        '-f','concat','-safe','0','-i',str(concat),
        '-i',str(audio),
        '-vf','scale=1080:1920,format=yuv420p',
        '-c:v','libx264','-r','30','-preset','medium','-crf','20',
        '-c:a','aac','-b:a','192k',
        '-shortest','-movflags','+faststart',
        str(out)
    ]
    print('rendering...')
    r=subprocess.run(cmd,capture_output=True,text=True)
    if r.returncode!=0:
        print(r.stderr[-2000:])
        raise SystemExit(r.returncode)
    print('DONE', out)

if __name__ == '__main__':
    main()
