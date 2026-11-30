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
def paste_rgba(bg, fg, pos): bg.paste(fg,pos,fg)

def text_block(d, small,big,sub, y0=60):
    bf=FB(34); bb=d.textbbox((0,0),small,font=bf); bw,bh=bb[2]-bb[0]+60,bb[3]-bb[1]+30
    bx=(W-bw)//2; by=y0
    d.rounded_rectangle([bx,by,bx+bw,by+bh],radius=28,outline=ORANGE,width=3)
    d.text((W//2,by+bh//2),small,font=bf,fill=ORANGE,anchor='mm')
    bfont=FB(68); y=by+110
    for ln in big.split('\n'):
        d.text((W//2,y),ln,font=bfont,fill=CREAM,anchor='ma')
        bb2=d.textbbox((0,0),ln,font=bfont); y+= (bb2[3]-bb2[1])+8
    d.rounded_rectangle([W//2-70,y+10,W//2+70,y+20],radius=8,fill=ORANGE)
    sf=FR(38); sy=y+50
    for para in sub.split('\n'):
        words=para.split(' '); cur=''
        for w in words:
            test=(cur+' '+w).strip(); tb=d.textbbox((0,0),test,font=sf)
            if tb[2]-tb[0]<=920 or not cur: cur=test
            else: d.text((W//2,sy),cur,font=sf,fill=PEACH,anchor='ma'); sy+=44; cur=w
        if cur: d.text((W//2,sy),cur,font=sf,fill=PEACH,anchor='ma'); sy+=44

def main():
    cat_dir=Path(r'D:\Projetos\agente-gatinho\assets\svg\characters\cat')
    human_dir=Path(r'D:\Projetos\agente-gatinho\assets\svg\characters\human')
    fx_dir=Path(r'D:\Projetos\agente-gatinho\assets\svg\fx')

    # scene bases (grandma poses include sofa/bg)
    scene_sit = scale(render_svg(human_dir/'owner_front_sit.svg', ASSETS/'owner_sit.png', 1000), 1080)
    scene_look = scale(render_svg(human_dir/'owner_front_looking_down.svg', ASSETS/'owner_look.png', 1000), 1080)
    scene_laugh = scale(render_svg(human_dir/'owner_front_laughing.svg', ASSETS/'owner_laugh.png', 1000), 1080)

    cat_ref=scale(render_svg(cat_dir/'cat_ref_base_side.svg', ASSETS/'cat_ref.png', 800), 360)
    cat_sit=scale(render_svg(cat_dir/'cat_sit_side.svg', ASSETS/'cat_sit.png', 800), 360)
    cat_lick=scale(render_svg(cat_dir/'cat_lick_paw_side.svg', ASSETS/'cat_lick.png', 800), 360)
    cat_ref_f=cat_ref.transpose(Image.FLIP_LEFT_RIGHT)
    cat_sit_f=cat_sit.transpose(Image.FLIP_LEFT_RIGHT)
    cat_lick_f=cat_lick.transpose(Image.FLIP_LEFT_RIGHT)

    hearts=scale(render_svg(fx_dir/'fx_hearts.svg', ASSETS/'fx_hearts.png', 600), 220)
    sparkles=scale(render_svg(fx_dir/'fx_sparkles.svg', ASSETS/'fx_sparkles.png', 600), 180)

    # get audio duration
    import json, shlex
    probe = subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',str(PUBLIC/'narracao.mp3')], capture_output=True,text=True)
    duration=float(probe.stdout.strip() or 55)
    total=int(duration*FPS)

    segs=[
        (0,4.5,'COMPORTAMENTO FELINO','Seu gato pisca\ndevagar pra você?','Esse olhar tem um significado.'),
        (4.5,9.5,'NÃO É SONO','Ele não tá\ncom sono','É outra coisa acontecendo.'),
        (9.5,20,'O QUE SIGNIFICA','Confiança.\nTranquilidade.','Muitos gatos piscam devagar\nquando se sentem seguros.'),
        (20,32,'UM GESTO FOFO','Ele tá dizendo:\n"tô de boa com você"','É um dos sinais mais bonitos\nde confiança felina.'),
        (32,45,'TENTA ISSO','Pisca devagar\nde volta','Olha com carinho e repara\nse ele responde.'),
        (45,duration,'COMENTA AQUI','Comenta\n"PISCA"','Quer entender o que seu gato\ntá tentando te dizer?'),
    ]

    scene_y=620
    sf=1080/800
    lap_x=int(255*sf); lap_y=int(scene_y+450*sf)
    floor_y=int(scene_y+560*sf)

    for i in range(total):
        t=i/FPS
        frame=Image.new('RGBA',(W,H),(245,228,190,255))
        d=ImageDraw.Draw(frame)
        d.rectangle([0,0,W,620], fill=(60,45,30))

        # choose scene base by time
        if t < 20: scene=scene_sit
        elif t < 32: scene=scene_look
        elif t < 45: scene=scene_look
        else: scene=scene_laugh
        paste_rgba(frame, scene, (0,scene_y))

        # cat animation on lap
        phase=math.sin(t*2.2)
        blink = (math.sin(t*0.8) > 0.95)  # occasional blink moment
        if t < 4.5:
            bob=int(math.sin(t*2)*3)
            cat_img=cat_sit_f; cx,cy=lap_x, lap_y-int(cat_sit_f.size[1]*0.75)+bob
        elif t < 20:
            bob=int(math.sin(t*1.6)*4)
            # simulate slow blink by slightly squashing - use sit/ref alternate subtly
            cat_img = cat_ref_f if phase>0 else cat_sit_f
            cx,cy=lap_x+int(phase*2), lap_y-int(cat_img.size[1]*0.75)+bob
            if 10 < t < 18 and int(t*3)%4==0:
                paste_rgba(frame, sparkles, (lap_x+180, lap_y-280))
        elif t < 32:
            bob=int(math.sin(t*1.2)*3)
            cat_img=cat_ref_f
            cx,cy=lap_x, lap_y-int(cat_ref_f.size[1]*0.75)+bob
            if int(t*2)%2==0:
                paste_rgba(frame, hearts, (lap_x+150, lap_y-260))
        elif t < 45:
            bob=int(math.sin(t*1.5)*3)
            cat_img=cat_lick_f if math.sin(t*1.2)>0 else cat_ref_f
            cx,cy=lap_x, lap_y-int(cat_img.size[1]*0.75)+bob
        else:
            bob=int(math.sin(t*2)*3)
            cat_img=cat_ref_f; cx,cy=lap_x, lap_y-int(cat_ref_f.size[1]*0.75)+bob
            ctext='COMENTA “PISCA”'; cf=FB(50)
            cb=d.textbbox((0,0),ctext,font=cf); cw2,ch2=cb[2]-cb[0]+70,cb[3]-cb[1]+44
            bx,by=(W-cw2)//2,560
            d.rounded_rectangle([bx,by,bx+cw2,by+ch2],radius=36,fill=ORANGE)
            d.text((W//2,by+ch2//2),ctext,font=cf,fill=(40,30,20),anchor='mm')
            paste_rgba(frame, hearts, (lap_x+150, lap_y-260))

        paste_rgba(frame, cat_img, (cx,cy))

        for s,e,small,big,sub in segs:
            if s <= t < e:
                text_block(d,small,big,sub,60)
                break
        d.text((W//2,H-40),'Agente do Gatinho • O que seu gato está tentando te dizer',font=FR(24),fill=(90,70,50),anchor='mm')
        frame.convert('RGB').save(FRAMES/f'frame_{i:05d}.jpg', quality=92)
        if i % 90 == 0: print('frame',i,'/',total)

    narr=PUBLIC/'narracao.mp3'; amb=PUBLIC/'ambiente.wav'; purr=PUBLIC/'sfx_purr.wav'; pop=PUBLIC/'sfx_pop.wav'; meow=PUBLIC/'sfx_meow.wav'
    mixed=PUBLIC/'mix.m4a'
    af=(" [1:a]atrim=0:{dur},volume=0.12[amb];"
        " [2:a]adelay=8000|8000,volume=0.28,aloop=loop=8:size=110250[purr];"
        " [3:a]adelay=500|500,volume=0.25[pop];"
        " [4:a]adelay=45000|45000,volume=0.22[meow];"
        " [0:a][amb][purr][pop][meow]amix=inputs=5:duration=first:dropout_transition=2[a]").format(dur=int(duration)+1)
    subprocess.run(['ffmpeg','-y','-i',str(narr),'-i',str(amb),'-i',str(purr),'-i',str(pop),'-i',str(meow),
                    '-filter_complex',af,'-map','[a]','-c:a','aac','-b:a','192k',str(mixed)], check=True, capture_output=True, text=True)
    out=OUT/'002_pisca_devagar.mp4'
    subprocess.run(['ffmpeg','-y','-framerate',str(FPS),'-i',str(FRAMES/'frame_%05d.jpg'),'-i',str(mixed),
                    '-vf','scale=1080:1920,format=yuv420p','-c:v','libx264','-preset','medium','-crf','20',
                    '-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',str(out)], check=True, capture_output=True, text=True)
    print('DONE',out)

if __name__=='__main__':
    main()