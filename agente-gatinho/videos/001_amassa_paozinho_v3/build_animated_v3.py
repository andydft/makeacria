import subprocess, math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

BASE=Path(__file__).parent
PUBLIC=BASE/'public'; ASSETS=BASE/'assets'; OUT=BASE/'out'; FRAMES=BASE/'frames'
for p in [PUBLIC,ASSETS,OUT,FRAMES]: p.mkdir(exist_ok=True)
W,H=1080,1920; FPS=30
EDGE=r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
FONT_B='C:/Windows/Fonts/arialbd.ttf'; FONT_R='C:/Windows/Fonts/arial.ttf'
def font(p,s):
    try: return ImageFont.truetype(p,s)
    except: return ImageFont.load_default()
FB=lambda s: font(FONT_B,s); FR=lambda s: font(FONT_R,s)
BG1=(28,20,16); CREAM=(255,244,225); ORANGE=(255,176,92); PEACH=(255,214,170)

def render_svg(svg, out_png, size=1200):
    if out_png.exists(): return Image.open(out_png).convert('RGBA')
    cmd=[EDGE,'--headless=new','--disable-gpu',f'--screenshot={str(out_png)}',f'--window-size={size},{size}',Path(svg).resolve().as_uri()]
    subprocess.run(cmd,capture_output=True,text=True)
    img=Image.open(out_png).convert('RGBA')
    data=img.getdata(); new=[]
    for px in data:
        if px[0]>245 and px[1]>245 and px[2]>245: new.append((255,255,255,0))
        else: new.append(px)
    img.putdata(new); bb=img.getbbox();
    if bb: img=img.crop(bb)
    img.save(out_png)
    return img

def lerp(a,b,t): return a+(b-a)*t
def clamp(x,a,b): return max(a,min(b,x))

def text_block(d, small,big,sub, y0=120):
    bf=FB(34); bb=d.textbbox((0,0),small,font=bf); bw,bh=bb[2]-bb[0]+60,bb[3]-bb[1]+30
    bx=(W-bw)//2; by=y0
    d.rounded_rectangle([bx,by,bx+bw,by+bh],radius=28,outline=ORANGE,width=3)
    d.text((W//2,by+bh//2),small,font=bf,fill=ORANGE,anchor='mm')
    bfont=FB(76); y=by+120
    for ln in big.split('\n'):
        d.text((W//2,y),ln,font=bfont,fill=CREAM,anchor='ma')
        bb2=d.textbbox((0,0),ln,font=bfont); y+= (bb2[3]-bb2[1])+10
    d.rounded_rectangle([W//2-70,y+10,W//2+70,y+20],radius=8,fill=ORANGE)
    sf=FR(40); sy=y+55
    for para in sub.split('\n'):
        words=para.split(' '); cur=''
        for w in words:
            test=(cur+' '+w).strip(); tb=d.textbbox((0,0),test,font=sf)
            if tb[2]-tb[0]<=920 or not cur: cur=test
            else:
                d.text((W//2,sy),cur,font=sf,fill=PEACH,anchor='ma'); sy+=48; cur=w
        if cur: d.text((W//2,sy),cur,font=sf,fill=PEACH,anchor='ma'); sy+=48

def paste_rgba(bg, fg, pos):
    bg.paste(fg,pos,fg)

def main():
    cat_dir=Path(r'D:\Projetos\agente-gatinho\assets\svg\characters\cat')
    human_dir=Path(r'D:\Projetos\agente-gatinho\assets\svg\characters\human')
    room_dir=Path(r'D:\Projetos\agente-gatinho\assets\svg\rooms\living_room')
    room=render_svg(room_dir/'room_living_room_day.svg', ASSETS/'room.png', 1080).resize((W,H),Image.LANCZOS)
    owner=render_svg(human_dir/'owner_sit.svg', ASSETS/'owner.png', 800)
    cat_walk=render_svg(cat_dir/'cat_walk_side_v2.svg', ASSETS/'cat_walk.png', 800)
    cat_sit=render_svg(cat_dir/'cat_sit_side.svg', ASSETS/'cat_sit.png', 800)
    cat_ref=render_svg(cat_dir/'cat_ref_base_side.svg', ASSETS/'cat_ref.png', 800)
    cat_lick=render_svg(cat_dir/'cat_lick_paw_side.svg', ASSETS/'cat_lick.png', 800)
    cat_head=render_svg(cat_dir/'cat_headbutt_side.svg', ASSETS/'cat_head.png', 800)

    # scale helpers
    def scale(img,w):
        r=w/img.size[0]; return img.resize((w,int(img.size[1]*r)), Image.LANCZOS)
    owner_s=scale(owner,320)
    walk_s=scale(cat_walk,360)
    sit_s=scale(cat_sit,340)
    ref_s=scale(cat_ref,340)
    lick_s=scale(cat_lick,340)
    head_s=scale(cat_head,360)

    duration=55.7
    total=int(duration*FPS)
    # segments with captions
    segs=[
        (0,5.5,'COMPORTAMENTO FELINO','Seu gato amassa\nvocê com as patinhas?','Ele não tá só sendo fofo…'),
        (5.5,12,'COMEÇA NO FILHOTE','Isso vem lá\nda amamentação','Quando filhote, ele amassava\na barriga da mãe.'),
        (12,20,'ANOS DEPOIS…','Ele faz isso\ncom você','Sobe no colo, amassa e ronrona.'),
        (20,34,'O QUE SIGNIFICA','Conforto.\nConfiança.\nVínculo.','Ele repete um gesto que\nsignifica segurança.'),
        (34,45,'DESCOBERTA','Você é o lugar\nseguro dele','Coloca uma coberta no colo\ne repara como ele relaxa.'),
        (45,55.7,'COMENTA AQUI','Comenta\n“PÃOZINHO”','Quer entender o que seu gato\ntá tentando te dizer?'),
    ]

    for i in range(total):
        t=i/FPS
        frame=room.copy().convert('RGBA')
        d=ImageDraw.Draw(frame)
        # darken top for text readability
        overlay=Image.new('RGBA',(W,700),(0,0,0,90))
        frame.alpha_composite(overlay,(0,0))
        # owner on sofa
        owner_pos=(380,1020)
        paste_rgba(frame, owner_s, owner_pos)
        # cat animation
        cat_img=ref_s; cat_pos=(100,1180)
        if t < 5.5:
            # walk in
            x=int(lerp(-200,250,clamp(t/5.0,0,1)))
            bob=int(math.sin(t*8)*6)
            cat_img=walk_s; cat_pos=(x,1180+bob)
        elif t < 12:
            # sit near sofa looking up
            bob=int(math.sin(t*2)*3)
            cat_img=sit_s; cat_pos=(260,1200+bob)
        elif t < 20:
            # jump onto lap
            jt=clamp((t-12)/2.0,0,1)
            x=int(lerp(260,430,jt))
            y=int(lerp(1200,1085,jt) - math.sin(jt*math.pi)*120)
            cat_img=walk_s if jt<0.7 else ref_s
            cat_pos=(x,y)
        elif t < 34:
            # kneading on lap - alternate slight bob/pose
            phase=math.sin(t*6)
            x=430+int(phase*4)
            y=1085+int(abs(phase)*3)
            cat_img = ref_s if phase>0 else sit_s
            cat_pos=(x,y)
            # purr hearts
            if int(t*2)%2==0:
                d.text((520,980),'❤', font=FB(36), fill=(255,143,163,220))
        elif t < 45:
            # cuddle/relaxed
            bob=int(math.sin(t*1.5)*4)
            cat_img=head_s; cat_pos=(400,1100+bob)
        else:
            # CTA pose
            bob=int(math.sin(t*2)*4)
            cat_img=ref_s; cat_pos=(430,1120+bob)
            # CTA button
            ctext='COMENTA “PÃOZINHO”'; cf=FB(50)
            cb=d.textbbox((0,0),ctext,font=cf); cw2,ch2=cb[2]-cb[0]+80,cb[3]-cb[1]+50
            cx,cy=(W-cw2)//2,700
            d.rounded_rectangle([cx,cy,cx+cw2,cy+ch2],radius=40,fill=ORANGE)
            d.text((W//2,cy+ch2//2),ctext,font=cf,fill=(40,30,20),anchor='mm')
        paste_rgba(frame, cat_img, cat_pos)
        # caption for current segment
        for s,e,small,big,sub in segs:
            if s <= t < e:
                text_block(d,small,big,sub,90)
                break
        d.text((W//2,H-60),'Agente do Gatinho • O que seu gato está tentando te dizer',font=FR(26),fill=(230,220,210),anchor='mm')
        frame.convert('RGB').save(FRAMES/f'frame_{i:05d}.jpg', quality=92)
        if i % 60 == 0: print('frame',i,'/',total)

    # mix audio
    narr=PUBLIC/'narracao.mp3'; amb=PUBLIC/'ambiente.wav'; purr=PUBLIC/'sfx_purr.wav'; pop=PUBLIC/'sfx_pop.wav'; meow=PUBLIC/'sfx_meow.wav'
    mixed=PUBLIC/'mix.m4a'
    af=("[1:a]atrim=0:60,volume=0.12[amb];"
        "[2:a]adelay=12000|12000,volume=0.30,aloop=loop=8:size=110250[purr];"
        "[3:a]adelay=500|500,volume=0.25[pop];"
        "[4:a]adelay=38000|38000,volume=0.28[meow];"
        "[0:a][amb][purr][pop][meow]amix=inputs=5:duration=first:dropout_transition=2[a]")
    subprocess.run(['ffmpeg','-y','-i',str(narr),'-i',str(amb),'-i',str(purr),'-i',str(pop),'-i',str(meow),'-filter_complex',af,'-map','[a]','-c:a','aac','-b:a','192k',str(mixed)], check=True, capture_output=True, text=True)
    out=OUT/'001_amassa_paozinho_v3.mp4'
    cmd=['ffmpeg','-y','-framerate',str(FPS),'-i',str(FRAMES/'frame_%05d.jpg'),'-i',str(mixed),
         '-vf','scale=1080:1920,format=yuv420p','-c:v','libx264','-preset','medium','-crf','20',
         '-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',str(out)]
    subprocess.run(cmd, check=True, capture_output=True, text=True)
    print('DONE',out)

if __name__=='__main__':
    main()
