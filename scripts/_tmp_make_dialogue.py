import subprocess, os, json, re, wave, struct, shutil, tempfile, math

BASE = r"C:\Users\Pichau\cartoon-short\jimi-broom-short\public\linkin-park-anthem-v2-svg"
TMP = os.path.join(tempfile.gettempdir(), "lpav2_dialogue")
os.makedirs(TMP, exist_ok=True)

# (speaker, voice, rate, pitch, text)
lines = [
    ("narrator","pt-BR-AntonioNeural","+8%","+0Hz","O Chester não queria uma das músicas que transformaria o Linkin Park em uma lenda."),
    ("mike","pt-BR-AntonioNeural","+8%","+0Hz","Quando eu comecei a criar In the End, eu misturei piano melancólico, rap e um refrão que explodia por dentro."),
    ("chester","pt-BR-AntonioNeural","+5%","-12Hz","Mas eu preferia o som mais pesado da banda. Aquilo parecia diferente demais."),
    ("chester","pt-BR-AntonioNeural","+5%","-12Hz","Eu cheguei a dizer que nem queria aquela música no álbum."),
    ("mike","pt-BR-AntonioNeural","+8%","+0Hz","Mas eu acreditava nela. Tinha algo naquela melodia que a gente não podia ignorar."),
    ("chester","pt-BR-AntonioNeural","+5%","-12Hz","Anos depois, eu tive que admitir... eu estava errado."),
    ("mike","pt-BR-AntonioNeural","+8%","+0Hz","E In the End virou um dos maiores hinos da história do Linkin Park."),
    ("chester","pt-BR-AntonioNeural","+5%","-12Hz","Às vezes, nem a gente enxerga o tamanho de uma música antes do mundo ouvir."),
    ("mike","pt-BR-AntonioNeural","+8%","+0Hz","Se In the End marcou sua vida, compartilha esse vídeo com alguém que ama Linkin Park."),
    ("chester","pt-BR-AntonioNeural","+5%","-12Hz","E segue a página, porque a história dessa banda ainda tem muito mais."),
]

def parse_ts(t):
    t=t.strip().replace(',','.')
    p=t.split(':')
    if len(p)==3: h,m,s=p
    elif len(p)==2: h,m,s='0',p[0],p[1]
    else: return 0.0
    return int(h)*3600+int(m)*60+float(s)

cues_all = []
segments = []
words_all = []
cur = 0.0
wav_parts = []
silence = 0.18

for i,(speaker,voice,rate,pitch,text) in enumerate(lines):
    base = os.path.join(TMP, f"line_{i:02d}")
    wav = base+".wav"
    vtt = base+".vtt"
    txt = base+".txt"
    with open(txt,"w",encoding="utf-8") as f: f.write(text)
    subprocess.run(["python","-m","edge_tts","--voice",voice,f"--rate={rate}",f"--pitch={pitch}","--file",txt,"--write-media",wav,"--write-subtitles",vtt], check=True)
    # ensure real wav (edge-tts may write mp3)
    try:
        with wave.open(wav,'rb') as wf: pass
    except Exception:
        wav2 = base+"_c.wav"
        subprocess.run(["ffmpeg","-y","-i",wav,"-ar","24000","-ac","1","-c:a","pcm_s16le",wav2], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        shutil.move(wav2, wav)
    with wave.open(wav,'rb') as wf:
        dur = wf.getnframes()/wf.getframerate()
    # parse vtt
    vtt_text=open(vtt,'r',encoding='utf-8',errors='ignore').read().replace('\r\n','\n')
    blocks=re.split(r'\n\s*\n', vtt_text.strip())
    line_cues=[]
    for b in blocks:
        ls=[l.strip() for l in b.splitlines() if l.strip()]
        tline=None; tparts=[]
        for l in ls:
            if '-->' in l: tline=l
            elif l.upper()=='WEBVTT' or re.match(r'^\d+$',l): continue
            else: tparts.append(l)
        if tline and tparts:
            m=re.match(r'([0-9:,.]+)\s*-->\s*([0-9:,.]+)',tline)
            if m:
                s,e=parse_ts(m.group(1)),parse_ts(m.group(2))
                line_cues.append((cur+s, cur+e, ' '.join(tparts)))
    if not line_cues:
        line_cues=[(cur, cur+dur, text)]
    cues_all.extend(line_cues)
    seg_start = line_cues[0][0]
    seg_end = line_cues[-1][1]
    # pad to wav dur
    if seg_end < cur+dur: seg_end = cur+dur
    segments.append({"id":f"seg{i}","start":round(seg_start,3),"end":round(seg_end,3),"text":text,"speaker":speaker})
    # words from cues
    for s,e,t in line_cues:
        parts=t.split()
        if not parts: continue
        total=sum(len(p) for p in parts) or 1
        cc=s; span=max(0.01,e-s)
        for j,p in enumerate(parts):
            wdur=span*(len(p)/total)
            wend=cc+wdur
            if j==len(parts)-1: wend=e
            words_all.append({"word":p,"start":round(cc,3),"end":round(wend,3)})
            cc=wend
    wav_parts.append((wav, dur))
    cur += dur + silence

# concatenate wavs with silence
out_wav = os.path.join(BASE, "voice.wav")
params = None
all_frames = b""
for idx,(wav,dur) in enumerate(wav_parts):
    with wave.open(wav,'rb') as wf:
        if params is None:
            params = (wf.getnchannels(), wf.getsampwidth(), wf.getframerate())
        frames = wf.readframes(wf.getnframes())
        all_frames += frames
    if idx < len(wav_parts)-1:
        nchan, sw, fr = params
        ns = int(fr*silence)
        all_frames += (b"\x00"*sw*nchan)*ns

with wave.open(out_wav,'wb') as out:
    out.setnchannels(params[0]); out.setsampwidth(params[1]); out.setframerate(params[2])
    out.writeframes(all_frames)

total_dur = len(all_frames)/(params[0]*params[1]*params[2])

# write words.json
out_json = {
    "language":"pt-BR","duration":round(total_dur,3),"voice":"mixed","rate":"+8%",
    "segments": segments,
    "cues":[{"start":round(s,3),"end":round(e,3),"text":t} for s,e,t in cues_all],
    "words": words_all
}
with open(os.path.join(BASE,"words.json"),"w",encoding="utf-8") as f:
    json.dump(out_json,f,ensure_ascii=False,indent=2)
# also write simple vtt
with open(os.path.join(BASE,"words_raw.vtt"),"w",encoding="utf-8") as f:
    f.write("WEBVTT\n\n")
    for i,(s,e,t) in enumerate(cues_all):
        def fmt(x):
            h=int(x//3600); m=int((x%3600)//60); sec=x%60
            return f"{h:02d}:{m:02d}:{sec:06.3f}"
        f.write(f"{fmt(s)} --> {fmt(e)}\n{t}\n\n")

print("DUR", round(total_dur,3))
for s in segments:
    print(s["speaker"], s["start"], s["end"], s["text"][:60])
