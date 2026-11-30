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
CREAM=(255,244,225); ORANGE=(255,176,92); PEACH=(255,214,170)

def render_svg(svg, out_png, size=1200):
    if out_png.exists(): return Image.open(out_png).convert('RGBA')
    cmd=[EDGE,'--headless=new','--disable-gpu',f'--screenshot={str(out_png)}',f'--window-size={size},{size}',Path(svg).resolve().as_uri()]
    subprocess.run(cmd,capture_output=True,text=True)
    img=Image.open(out_png).convert('RGBA')
    data=img.getdata(); new=[]
    for px in data:
        if px[0]>245 and px[1]>245 and px[2]>245: new.append((255,255,255,0))
        else: new.append(px)
    img.putdata(new); bb=img.getbbox()
    if bb: img=img.crop(bb)
    img.save(out_png); return img

def lerp(a,b,t): return a+(b-a)*t
def clamp(x,a,b): return max(a,min(b,x))
def scale(img,w): r=w/img.size[0]; return img.resize((w,int(img.size[1]*r)), Image.LANCZOS)

def text_block(d, small,big,sub, y0=90):
    bf=FB(34); bb=d.textbbox((0,0),small,font=bf); bw,bh=bb[2]-bb[0]+60,bb[3]-bb[1]+30
    bx=(W-bw)//2; by=y0
    d.rounded_rectangle([bx,by,bx+bw,by+bh],radius=28,outline=ORANGE,width=3)
    d.text((W//2,by+bh//2),small,font=bf,fill=ORANGE,anchor='mm')
    bfont=FB(72); y=by+110
    for ln in big.split('\n'):
        d.text((W//2,y),ln,font=bfont,fill=CREAM,anchor='ma')
        bb2=d.textbbox((0,0),ln,font=bfont); y+= (bb2[3]-bb2[1])+10
    d.rounded_rectangle([W//2-70,y+10,W//2+70,y+20],radius=8,fill=ORANGE)
    sf=FR(38); sy=y+50
    for para in sub.split('\n'):
        words=para.split(' '); cur=''
        for w in words:
            test=(cur+' '+w).strip(); tb=d.textbbox((0,0),test,font=sf)
            if tb[2]-tb[0]<=920 or not cur: cur=test
            else: d.text((W//2,sy),cur,font=sf,fill=PEACH,anchor='ma'); sy+=44; cur=w
        if cur: d.text((W//2,sy),cur,font=sf,fill=PEACH,anchor='ma'); sy+=44

def paste_rgba(bg, fg, pos): bg.paste(fg,pos,fg)

def main():
    cat_dir=Path(r'D:\Projetos\agente-gatinho\assets\svg\characters\cat')
    human_dir=Path(r'D:\Projetos\agente-gatinho\assets\svg\characters\human')
    # Scene base is the grandma+sofa+room reference (800x800) -> scale to 1080 width and place in lower part
    scene = render_svg(human_dir/'owner_grandma_sofa.svg', ASSETS/'scene.png', 1000)
    scene = scale(scene, 1080)
    # cat poses
    cat_walk=scale(render_svg(cat_dir/'cat_walk_side_v2.svg', ASSETS/'cat_walk.png', 800), 420)
    cat_sit=scale(render_svg(cat_dir/'cat_sit_side.svg', ASSETS/'cat_sit.png', 800), 380)
    cat_ref=scale(render_svg(cat_dir/'cat_ref_base_side.svg', ASSETS/'cat_ref.png', 800), 380)
    cat_lick=scale(render_svg(cat_dir/'cat_lick_paw_side.svg', ASSETS/'cat_lick.png', 800), 380)
    # flipped versions (face left, toward owner)
    cat_walk_f=cat_walk.transpose(Image.FLIP_LEFT_RIGHT)
    cat_sit_f=cat_sit.transpose(Image.FLIP_LEFT_RIGHT)
    cat_ref_f=cat_ref.transpose(Image.FLIP_LEFT_RIGHT)
    cat_lick_f=cat_lick.transpose(Image.FLIP_LEFT_RIGHT)

    duration=55.7; total=int(duration*FPS)
    segs=[
        (0,5.5,'COMPORTAMENTO FELINO','Seu gato amassa\nvocê com as patinhas?','Ele não tá só sendo fofo…'),
        (5.5,12,'COMEÇA NO FILHOTE','Isso vem lá\nda amamentação','Quando filhote, ele amassava\na barriga da mãe.'),
        (12,20,'ANOS DEPOIS…','Ele faz isso\ncom você','Sobe no colo, amassa e ronrona.'),
        (20,34,'O QUE SIGNIFICA','Conforto.\nConfiança.\nVínculo.','Ele repete um gesto que\nsignifica segurança.'),
        (34,45,'DESCOBERTA','Você é o lugar\nseguro dele','Coloca uma coberta no colo\ne repara como ele relaxa.'),
        (45,55.7,'COMENTA AQUI','Comenta\n“PÃOZINHO”','Quer entender o que seu gato\ntá tentando te dizer?'),
    ]

    scene_y = 620  # place 1080x1080 scene in lower area
    # sofa/lap approx in scene coords: x~250,y~430 in 800x800 -> scaled
    # after scaling 800->1080 factor 1.35, scene placed at scene_y
    sf = 1080/800
    lap_x = int(235*sf); lap_y = int(scene_y + 445*sf)  # closer to owner, on lap
    floor_y = int(scene_y + 560*sf)

    for i in range(total):
        t=i/FPS
        frame=Image.new('RGBA',(W,H),(245,228,190,255))
        # top text background
        d=ImageDraw.Draw(frame)
        d.rectangle([0,0,W,620], fill=(60,45,30))
        # place scene
        paste_rgba(frame, scene, (0,scene_y))

        cat_img=cat_ref; cat_pos=(100,floor_y-200)
        if t < 5.5:
            x=int(lerp(-150, 260*sf, clamp(t/5.0,0,1)))
            bob=int(math.sin(t*8)*5)
            cat_img=cat_walk; cat_pos=(x, floor_y-int(cat_walk.size[1]*0.85)+bob)
        elif t < 12:
            bob=int(math.sin(t*2)*3)
            cat_img=cat_sit_f; cat_pos=(int(280*sf), floor_y-int(cat_sit_f.size[1]*0.82)+bob)
        elif t < 20:
            jt=clamp((t-12)/2.2,0,1)
            x=int(lerp(280*sf, lap_x, jt))
            y=int(lerp(floor_y-int(cat_sit_f.size[1]*0.82), lap_y-int(cat_ref_f.size[1]*0.75), jt) - math.sin(jt*math.pi)*120)
            cat_img=cat_walk_f if jt<0.6 else cat_ref_f
            cat_pos=(x,y)
        elif t < 34:
            phase=math.sin(t*6)
            x=lap_x+int(phase*3)
            y=lap_y-int(cat_ref_f.size[1]*0.75)+int(abs(phase)*3)
            cat_img = cat_ref_f if phase>0 else cat_sit_f
            cat_pos=(x,y)
            if int(t*2)%2==0:
                d.text((int(lap_x+160), int(lap_y-170)),'❤', font=FB(34), fill=(255,143,163,230))
        elif t < 45:
            bob=int(math.sin(t*1.5)*3)
            cat_img=cat_lick_f; cat_pos=(lap_x, lap_y-int(cat_lick_f.size[1]*0.75)+bob)
        else:
            bob=int(math.sin(t*2)*3)
            cat_img=cat_ref_f; cat_pos=(lap_x, lap_y-int(cat_ref_f.size[1]*0.75)+bob)
            ctext='COMENTA “PÃOZINHO”'; cf=FB(46)
            cb=d.textbbox((0,0),ctext,font=cf); cw2,ch2=cb[2]-cb[0]+70,cb[3]-cb[1]+44
            cx,cy=(W-cw2)//2,560
            d.rounded_rectangle([cx,cy,cx+cw2,cy+ch2],radius=36,fill=ORANGE)
            d.text((W//2,cy+ch2//2),ctext,font=cf,fill=(40,30,20),anchor='mm')

        paste_rgba(frame, cat_img, cat_pos)
        for s,e,small,big,sub in segs:
            if s <= t < e:
                text_block(d,small,big,sub,60)
                break
        d.text((W//2,H-40),'Agente do Gatinho • O que seu gato está tentando te dizer',font=FR(24),fill=(90,70,50),anchor='mm')
        frame.convert('RGB').save(FRAMES/f'frame_{i:05d}.jpg', quality=92)
        if i % 90 == 0: print('frame',i,'/',total)

    narr=PUBLIC/'narracao.mp3'; amb=PUBLIC/'ambiente.wav'; purr=PUBLIC/'sfx_purr.wav'; pop=PUBLIC/'sfx_pop.wav'; meow=PUBLIC/'sfx_meow.wav'
    mixed=PUBLIC/'mix.m4a'
    af=("[1:a]atrim=0:60,volume=0.12[amb];"
        "[2:a]adelay=12000|12000,volume=0.30,aloop=loop=8:size=110250[purr];"
        "[3:a]adelay=500|500,volume=0.25[pop];"
        "[4:a]adelay=38000|38000,volume=0.28[meow];"
        "[0:a][amb][purr][pop][meow]amix=inputs=5:duration=first:dropout_transition=2[a]")
    subprocess.run(['ffmpeg','-y','-i',str(narr),'-i',str(amb),'-i',str(purr),'-i',str(pop),'-i',str(meow),
                    '-filter_complex',af,'-map','[a]','-c:a','aac','-b:a','192k',str(mixed)], check=True, capture_output=True, text=True)
    out=OUT/'001_amassa_paozinho_v4.mp4'
    subprocess.run(['ffmpeg','-y','-framerate',str(FPS),'-i',str(FRAMES/'frame_%05d.jpg'),'-i',str(mixed),
                    '-vf','scale=1080:1920,format=yuv420p','-c:v','libx264','-preset','medium','-crf','20',
                    '-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',str(out)], check=True, capture_output=True, text=True)
    print('DONE',out)

if __name__=='__main__':
    main()
