import re
path=r'public/linkin-park-anthem-v2-svg/words_raw.vtt'
text=open(path,'r',encoding='utf-8',errors='ignore').read().replace('\r\n','\n')
blocks=re.split(r'\n\s*\n', text.strip())
def parse_ts(t):
    t=t.strip().replace(',','.')
    p=t.split(':')
    if len(p)==3: h,m,s=p
    elif len(p)==2: h,m,s='0',p[0],p[1]
    else: return 0.0
    return int(h)*3600+int(m)*60+float(s)
cues=[]
for b in blocks:
    lines=[l.strip() for l in b.splitlines() if l.strip()]
    tline=None; tparts=[]
    for l in lines:
        if '-->' in l: tline=l
        elif l.upper()=='WEBVTT' or re.match(r'^\d+$',l): continue
        else: tparts.append(l)
    if tline and tparts:
        m=re.match(r'([0-9:,.]+)\s*-->\s*([0-9:,.]+)',tline)
        if m: cues.append((parse_ts(m.group(1)), parse_ts(m.group(2)), ' '.join(tparts)))
for i,(s,e,t) in enumerate(cues):
    print(f"{i}\t{s:.3f}\t{e:.3f}\t{t}")
print('TOTAL', cues[-1][1] if cues else 0)
