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

def text_block(d, small,big,sub, y0=55):
    bf=FB(32); bb=d.textbbox((0,0),small,font=bf); bw,bh=bb[2]-bb[0]+60,bb[3]-bb[1]+28
    bx=(W-bw)//2; by=y0
    d.rounded_rectangle([bx,by,bx+bw,by+bh],radius=28,outline=ORANGE,width=3)
    d.text((W//2,by+bh//2),small,font=bf,fill=ORANGE,anchor='mm')
    bfont=FB(60); y=by+105
    for ln in big.split('\n'):
        d.text((W//2,y),ln,font=bfont,fill=CREAM,anchor='ma')
        bb2=d.textbbox((0,0),ln,font=bfont); y+= (bb2[3]-bb2[1])+8
    d.rounded_rectangle([W//2-70,y+10,W//2+70,y+20],radius=8,fill=ORANGE)
    sf=FR(36); sy=y+48
    for para in sub.split('\n'):
        words=para.split(' '); cur=''
        for w in words:
            test=(cur+' '+w).strip(); tb=d.textbbox((0,0),test,font=sf)
            if tb[2]-tb[0]<=920 or not cur: cur=test
            else: d.text((W//2,sy),cur,font=sf,fill=PEACH,anchor='ma'); sy+=42; cur=w
        if cur: d.text((W//2,sy),cur,font=sf,fill=PEACH,anchor='ma'); sy+=42

def main():
    cat_dir=Path(r'D:\Projetos\agente-gatinho\assets\svg\characters\cat')
    human_dir=Path(r'D:\Projetos\agente-gatinho\assets\svg\characters\human')
    fx_dir=Path(r'D:\Projetos\agente-gatinho\assets\svg\fx')
    room_dir=Path(r'D:\Projetos\agente-gatinho\assets\svg\rooms')
    prop_dir=Path(r'D:\Projetos\agente-gatinho\assets\svg\props')

    room_kitchen = scale(render_svg(room_dir/'kitchen/room_kitchen_base.svg', ASSETS/'room_kitchen.png', 1000), 1080)
    room_living = scale(render_svg(room_dir/'living_room/room_living_room_base.svg', ASSETS/'room_living.png', 1000), 1080)
    room_litter = scale(render_svg(room_dir/'bathroom/room_litter_corner_base.svg', ASSETS/'room_litter.png', 1000), 1080)
    room_bedroom = scale(render_svg(room_dir/'bedroom/room_bedroom_base.svg', ASSETS/'room_bed.png', 1000), 1080)
    owner_sit = scale(render_svg(human_dir/'owner_front_sit.svg', ASSETS/'owner_sit.png', 1000), 1080)
    owner_look = scale(render_svg(human_dir/'owner_front_looking_down.svg', ASSETS/'owner_look.png', 1000), 1080)
    owner_laugh = scale(render_svg(human_dir/'owner_front_laughing.svg', ASSETS/'owner_laugh.png', 1000), 1080)

    cat_walk=scale(render_svg(cat_dir/'cat_walk_side_v2.svg', ASSETS/'cat_walk.png', 800), 380)
    cat_ref=scale(render_svg(cat_dir/'cat_ref_base_side.svg', ASSETS/'cat_ref.png', 800), 360)
    cat_sit=scale(render_svg(cat_dir/'cat_sit_side.svg', ASSETS/'cat_sit.png', 800), 360)
    cat_meow=scale(render_svg(cat_dir/'cat_meow_front.svg', ASSETS/'cat_meow.png', 800), 340)
    cat_ref_f=cat_ref.transpose(Image.FLIP_LEFT_RIGHT)
    cat_sit_f=cat_sit.transpose(Image.FLIP_LEFT_RIGHT)

    bowl_empty=scale(render_svg(prop_dir/'prop_food_bowl_empty.svg', ASSETS/'bowl_empty.png', 500), 150)
    bowl_full=scale(render_svg(prop_dir/'prop_food_bowl_full.svg', ASSETS/'bowl_full.png', 500), 150)
    phone=scale(render_svg(prop_dir/'prop_smartphone.svg', ASSETS/'phone.png', 500), 120)
    book=scale(render_svg(prop_dir/'prop_open_book.svg', ASSETS/'book.png', 500), 170)
    cushion=scale(render_svg(prop_dir/'prop_cushion.svg', ASSETS/'cushion.png', 500), 150)

    music=scale(render_svg(fx_dir/'fx_music_notes.svg', ASSETS/'music.png', 600), 180)
    question=scale(render_svg(fx_dir/'fx_question.svg', ASSETS/'question.png', 500), 130)
    exclam=scale(render_svg(fx_dir/'fx_exclamation.svg', ASSETS/'exclam.png', 500), 120)
    hearts=scale(render_svg(fx_dir/'fx_hearts.svg', ASSETS/'hearts.png', 600), 190)

    probe = subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',str(PUBLIC/'narracao.mp3')], capture_output=True,text=True)
    duration=float(probe.stdout.strip() or 50)
    total=int(duration*FPS)

    segs=[
        (0,4.5,'COMPORTAMENTO FELINO','O miado do seu gato\nmuda?','Nem todo "miau" é igual.'),
        (4.5,10,'NÃO É TUDO IGUAL','Cada miado\npode ter um motivo','Comida, atenção, porta, cumprimento...'),
        (10,24,'CONTEXTOS DIFERENTES','Fome, atenção,\nporta fechada','Muitos gatos miam mais com humanos\ndo que com outros gatos.'),
        (24,36,'PRESTE ATENÇÃO','Som + momento\n= mensagem','O miado da comida é igual\n ao de quando quer carinho?'),
        (36,46,'VOCÊ ENTENDE MAIS','Quando você\nrepara','Começa a entender melhor\no que ele quer dizer.'),
        (46,duration,'COMENTA AQUI','Comenta\n"MIAU"','Quer entender o que seu gato\nestá tentando te dizer?'),
    ]

    scene_y=620; sf=1080/800
    floor_y=int(scene_y+560*sf)
    lap_x=int(255*sf); lap_y=int(scene_y+450*sf)

    for i in range(total):
        t=i/FPS
        frame=Image.new('RGBA',(W,H),(245,228,190,255))
        d=ImageDraw.Draw(frame)
        d.rectangle([0,0,W,620], fill=(60,45,30))

        if t < 10: scene=room_kitchen
        elif t < 24: scene=room_living
        elif t < 36: scene=room_litter
        elif t < 46: scene=room_bedroom
        else: scene=owner_laugh
        paste_rgba(frame, scene, (0,scene_y))

        # Props
        if t < 10:
            paste_rgba(frame, bowl_empty, (int(220*sf), int(scene_y+520*sf)))
            paste_rgba(frame, bowl_full, (int(360*sf), int(scene_y+520*sf)))
        elif t < 24:
            paste_rgba(frame, cushion, (int(160*sf), int(scene_y+520*sf)))
            paste_rgba(frame, book, (int(480*sf), int(scene_y+500*sf)))
        elif t < 36:
            paste_rgba(frame, phone, (int(560*sf), int(scene_y+520*sf)))
        elif t < 46:
            paste_rgba(frame, cushion, (int(420*sf), int(scene_y+500*sf)))
            paste_rgba(frame, book, (int(180*sf), int(scene_y+520*sf)))
        else:
            paste_rgba(frame, cushion, (int(470*sf), int(scene_y+430*sf)))

        # Cat
        if t < 4.5:
            bob=int(math.sin(t*3)*4)
            cat_img=cat_meow; cx,cy=int(380*sf), floor_y-int(cat_meow.size[1]*0.78)+bob
            paste_rgba(frame, music, (int(440*sf), int(scene_y+250*sf)))
        elif t < 10:
            bob=int(math.sin(t*4)*4)
            cat_img=cat_meow; cx,cy=int(300*sf), floor_y-int(cat_meow.size[1]*0.78)+bob
            paste_rgba(frame, exclam, (int(360*sf), int(scene_y+250*sf)))
        elif t < 24:
            # walk to sofa / ask attention
            if t < 17:
                x=int(lerp(120*sf, 350*sf, (t-10)/7))
                bob=int(math.sin(t*8)*5)
                cat_img=cat_walk; cx,cy=x, floor_y-int(cat_walk.size[1]*0.85)+bob
            else:
                bob=int(math.sin(t*3)*4)
                cat_img=cat_meow; cx,cy=int(340*sf), floor_y-int(cat_meow.size[1]*0.78)+bob
                paste_rgba(frame, music, (int(400*sf), int(scene_y+250*sf)))
        elif t < 36:
            bob=int(math.sin(t*2)*3)
            cat_img=cat_sit; cx,cy=int(350*sf), floor_y-int(cat_sit.size[1]*0.82)+bob
            paste_rgba(frame, question, (int(390*sf), int(scene_y+260*sf)))
        elif t < 46:
            bob=int(math.sin(t*1.8)*3)
            cat_img=cat_ref_f; cx,cy=int(340*sf), floor_y-int(cat_ref_f.size[1]*0.82)+bob
            if int(t*2)%2==0: paste_rgba(frame, hearts, (int(390*sf), int(scene_y+280*sf)))
        else:
            bob=int(math.sin(t*2)*3)
            cat_img=cat_ref_f; cx,cy=lap_x, lap_y-int(cat_ref_f.size[1]*0.75)+bob
            ctext='COMENTA “MIAU”'; cf=FB(50)
            cb=d.textbbox((0,0),ctext,font=cf); cw2,ch2=cb[2]-cb[0]+70,cb[3]-cb[1]+44
            bx,by=(W-cw2)//2,560
            d.rounded_rectangle([bx,by,bx+cw2,by+ch2],radius=36,fill=ORANGE)
            d.text((W//2,by+ch2//2),ctext,font=cf,fill=(40,30,20),anchor='mm')
            paste_rgba(frame, hearts, (lap_x+140, lap_y-250))

        paste_rgba(frame, cat_img, (cx,cy))
        for s,e,small,big,sub in segs:
            if s <= t < e:
                text_block(d,small,big,sub,55)
                break
        d.text((W//2,H-40),'Agente do Gatinho • O que seu gato está tentando te dizer',font=FR(24),fill=(90,70,50),anchor='mm')
        frame.convert('RGB').save(FRAMES/f'frame_{i:05d}.jpg', quality=92)
        if i % 90 == 0: print('frame',i,'/',total)

    narr=PUBLIC/'narracao.mp3'; amb=PUBLIC/'ambiente.wav'; purr=PUBLIC/'sfx_purr.wav'; pop=PUBLIC/'sfx_pop.wav'; meow=PUBLIC/'sfx_meow.wav'
    mixed=PUBLIC/'mix.m4a'
    af=(" [1:a]atrim=0:{dur},volume=0.12[amb];"
        " [2:a]adelay=15000|15000,volume=0.20,aloop=loop=8:size=110250[purr];"
        " [3:a]adelay=500|500,volume=0.25[pop];"
        " [4:a]adelay=4500|4500,volume=0.28[meow];"
        " [0:a][amb][purr][pop][meow]amix=inputs=5:duration=first:dropout_transition=2[a]").format(dur=int(duration)+1)
    subprocess.run(['ffmpeg','-y','-i',str(narr),'-i',str(amb),'-i',str(purr),'-i',str(pop),'-i',str(meow),
                    '-filter_complex',af,'-map','[a]','-c:a','aac','-b:a','192k',str(mixed)], check=True, capture_output=True, text=True)
    out=OUT/'008_mia_diferente.mp4'
    subprocess.run(['ffmpeg','-y','-framerate',str(FPS),'-i',str(FRAMES/'frame_%05d.jpg'),'-i',str(mixed),
                    '-vf','scale=1080:1920,format=yuv420p','-c:v','libx264','-preset','medium','-crf','20',
                    '-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',str(out)], check=True, capture_output=True, text=True)
    print('DONE',out)

if __name__=='__main__':
    main()