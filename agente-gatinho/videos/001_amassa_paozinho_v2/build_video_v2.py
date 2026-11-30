import os, subprocess, textwrap
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

BASE = Path(__file__).parent
PUBLIC = BASE / 'public'
ASSETS = BASE / 'assets'
OUT = BASE / 'out'
for p in [PUBLIC,ASSETS,OUT]: p.mkdir(exist_ok=True)

W,H=1080,1920
EDGE=r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
FONT_B='C:/Windows/Fonts/arialbd.ttf'
FONT_R='C:/Windows/Fonts/arial.ttf'

def font(path,size):
    try: return ImageFont.truetype(path,size)
    except: return ImageFont.load_default()
FB=lambda s: font(FONT_B,s)
FR=lambda s: font(FONT_R,s)

BG1=(28,20,16); BG2=(60,40,28); CREAM=(255,244,225); ORANGE=(255,176,92); PEACH=(255,214,170)

SCENES = [
    {'dur':5.5,'small':'COMPORTAMENTO FELINO','big':'Seu gato amassa\nvocê com as patinhas?','sub':'Ele não tá só sendo fofo…','cat':'cat_ref_base_side.svg','cat_size':520,'cat_pos':(280,980)},
    {'dur':6.0,'small':'COMEÇA NO FILHOTE','big':'Isso vem lá\nda amamentação','sub':'Quando filhote, ele amassava\na barriga da mãe.','cat':'cat_sit_side.svg','cat_size':500,'cat_pos':(290,990)},
    {'dur':7.5,'small':'NA CABEÇA DELE','big':'“Tô seguro aqui”','sub':'Amassar ajudava a estimular o leite\ne trazia conforto.','cat':'cat_cuddle_owner.svg','cat_size':560,'cat_pos':(260,950)},
    {'dur':7.0,'small':'ANOS DEPOIS…','big':'Ele faz isso\ncom você','sub':'Sobe no colo, amassa e ronrona.\nÉ um gesto que voltou.','cat':'cat_ref_base_side.svg','cat_size':520,'cat_pos':(280,980)},
    {'dur':8.0,'small':'O QUE SIGNIFICA','big':'Conforto.\nConfiança.\nVínculo.','sub':'Ele tá repetindo um gesto que,\npra ele, significa segurança.','cat':'cat_lick_paw_side.svg','cat_size':520,'cat_pos':(280,980)},
    {'dur':7.0,'small':'O QUE FAZER','big':'Coloca uma\ncoberta no colo','sub':'Deixa ele amassar à vontade\ne repara como ele relaxa.','cat':'cat_sit_side.svg','cat_size':500,'cat_pos':(290,990)},
    {'dur':7.0,'small':'DESCOBERTA','big':'Você é o lugar\nseguro dele','sub':'Parabéns! Você acabou de descobrir\npor que seu gato faz pãozinho.','cat':'cat_headbutt_side.svg','cat_size':520,'cat_pos':(280,980)},
    {'dur':8.0,'small':'COMENTA AQUI','big':'Comenta\n“PÃOZINHO”','sub':'Se você quer entender o que seu gato\ntá tentando te dizer.','cat':'cat_meow_front.svg','cat_size':480,'cat_pos':(300,990),'cta':True},
]

def render_svg_to_png(svg_path: Path, out_png: Path, size=512):
    cmd = [EDGE,'--headless=new','--disable-gpu',f'--screenshot={str(out_png)}',f'--window-size={size},{size}',svg_path.resolve().as_uri()]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if not out_png.exists():
        raise RuntimeError(r.stderr[-500:] + r.stdout[-500:])
    img = Image.open(out_png).convert('RGBA')
    # remove near-white background
    datas = img.getdata()
    newData=[]
    for item in datas:
        if item[0]>245 and item[1]>245 and item[2]>245:
            newData.append((255,255,255,0))
        else:
            newData.append(item)
    img.putdata(newData)
    bbox = img.getbbox()
    if bbox: img = img.crop(bbox)
    return img

def wrap(draw, text, font, max_w):
    lines=[]
    for para in text.split('\n'):
        words=para.split(' '); cur=''
        for w in words:
            test=(cur+' '+w).strip()
            bb=draw.textbbox((0,0),test,font=font)
            if bb[2]-bb[0] <= max_w or not cur: cur=test
            else: lines.append(cur); cur=w
        if cur: lines.append(cur)
    return lines

def draw_scene(idx, sc, cat_cache):
    img=Image.new('RGB',(W,H),BG1)
    d=ImageDraw.Draw(img)
    for y in range(H):
        t=y/H
        r=int(BG1[0]*(1-t)+BG2[0]*t); g=int(BG1[1]*(1-t)+BG2[1]*t); b=int(BG1[2]*(1-t)+BG2[2]*t)
        d.line([(0,y),(W,y)], fill=(r,g,b))
    d.ellipse([(-120,-120),(320,320)], outline=ORANGE, width=6)
    d.ellipse([(W-260,H-260),(W+120,H+120)], outline=ORANGE, width=6)
    # badge
    bf=FB(34); badge=sc['small']
    bb=d.textbbox((0,0),badge,font=bf); bw,bh=bb[2]-bb[0]+60, bb[3]-bb[1]+30
    bx=(W-bw)//2; by=140
    d.rounded_rectangle([bx,by,bx+bw,by+bh], radius=28, outline=ORANGE, width=3)
    d.text((W//2,by+bh//2), badge, font=bf, fill=ORANGE, anchor='mm')
    # big
    bfont=FB(88); y=420
    for ln in sc['big'].split('\n'):
        d.text((W//2,y), ln, font=bfont, fill=CREAM, anchor='ma')
        bb2=d.textbbox((0,0),ln,font=bfont); y += (bb2[3]-bb2[1])+14
    d.rounded_rectangle([W//2-80,y+15,W//2+80,y+25], radius=8, fill=ORANGE)
    # sub
    sf=FR(42); sy=y+70
    for ln in wrap(d, sc['sub'], sf, 920):
        d.text((W//2,sy), ln, font=sf, fill=PEACH, anchor='ma')
        bb3=d.textbbox((0,0),ln,font=sf); sy += (bb3[3]-bb3[1])+12
    # cat
    cat_name=sc['cat']
    if cat_name not in cat_cache:
        src = Path(r'D:\Projetos\agente-gatinho\assets\svg\characters\cat')/cat_name
        tmp = ASSETS/(Path(cat_name).stem+'.png')
        cat_cache[cat_name]=render_svg_to_png(src,tmp,800)
    cat=cat_cache[cat_name].copy()
    cw=sc['cat_size']
    ratio=cw/cat.size[0]
    ch=int(cat.size[1]*ratio)
    cat=cat.resize((cw,ch), Image.LANCZOS)
    img.paste(cat,(sc['cat_pos'][0], sc['cat_pos'][1]),cat)
    # cta
    if sc.get('cta'):
        ctext='COMENTA “PÃOZINHO”'; cf=FB(50)
        cb=d.textbbox((0,0),ctext,font=cf); cw2,ch2=cb[2]-cb[0]+80, cb[3]-cb[1]+50
        cx,cy=(W-cw2)//2, 1520
        d.rounded_rectangle([cx,cy,cx+cw2,cy+ch2], radius=40, fill=ORANGE)
        d.text((W//2, cy+ch2//2), ctext, font=cf, fill=BG1, anchor='mm')
    d.text((W//2,H-70),'Agente do Gatinho • O que seu gato está tentando te dizer', font=FR(28), fill=(200,180,160), anchor='mm')
    out=ASSETS/f'scene_{idx+1:02d}.png'
    img.save(out)
    return out

def main():
    cat_cache={}
    paths=[]
    for i,sc in enumerate(SCENES):
        p=draw_scene(i,sc,cat_cache)
        paths.append((p,sc['dur']))
        print('scene',i+1)
    concat=BASE/'concat.txt'
    with concat.open('w',encoding='utf-8') as f:
        for p,dur in paths:
            f.write(f"file '{p.as_posix()}'\n")
            f.write(f"duration {dur}\n")
        f.write(f"file '{paths[-1][0].as_posix()}'\n")
    # mix audio: narration + ambient + sfx
    narr=PUBLIC/'narracao.mp3'; amb=PUBLIC/'ambiente.wav'; purr=PUBLIC/'sfx_purr.wav'; pop=PUBLIC/'sfx_pop.wav'; meow=PUBLIC/'sfx_meow.wav'
    mixed=PUBLIC/'mix.m4a'
    # ambient under narration, purr at 12s, pop at start, meow at 38s
    af = (
        f"[1:a]atrim=0:60,volume=0.12[amb];"
        f"[2:a]adelay=12000|12000,volume=0.35[purr];"
        f"[3:a]adelay=500|500,volume=0.3[pop];"
        f"[4:a]adelay=38000|38000,volume=0.3[meow];"
        f"[0:a][amb][purr][pop][meow]amix=inputs=5:duration=first:dropout_transition=2[a]"
    )
    cmd_mix=['ffmpeg','-y','-i',str(narr),'-i',str(amb),'-i',str(purr),'-i',str(pop),'-i',str(meow),'-filter_complex',af,'-map','[a]','-c:a','aac','-b:a','192k',str(mixed)]
    print('mixing audio...')
    r=subprocess.run(cmd_mix,capture_output=True,text=True)
    if r.returncode!=0:
        print(r.stderr[-1500:]); raise SystemExit(r.returncode)
    out=OUT/'001_amassa_paozinho_v2.mp4'
    cmd=['ffmpeg','-y','-f','concat','-safe','0','-i',str(concat),'-i',str(mixed),
         '-vf','scale=1080:1920,format=yuv420p','-c:v','libx264','-r','30','-preset','medium','-crf','20',
         '-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',str(out)]
    print('rendering...')
    r=subprocess.run(cmd,capture_output=True,text=True)
    if r.returncode!=0:
        print(r.stderr[-2000:]); raise SystemExit(r.returncode)
    print('DONE',out)

if __name__=='__main__':
    main()
