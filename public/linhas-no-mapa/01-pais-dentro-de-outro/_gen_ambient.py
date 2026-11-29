import numpy as np, wave, os
sr=44100; dur=56
N=int(sr*dur); t=np.arange(N)/sr
def env_fade(x,fi=2,fo=3):
    e=np.ones_like(x); a=int(sr*fi); b=int(sr*fo); e[:a]=np.linspace(0,1,a); e[-b:]=np.linspace(1,0,b); return x*e
def osc(freq,kind='sine'):
    ph=2*np.pi*freq*t
    if kind=='sine': return np.sin(ph)
    if kind=='tri': return 2*np.arcsin(np.sin(ph))/np.pi
    return np.sin(ph)
def pad(chord,amp=0.08):
    s=np.zeros(N)
    for i,f in enumerate(chord):
        det=(i-1)*0.12
        s+=osc(f+det,'sine')+0.35*osc((f+det)*2,'sine')+0.08*osc((f+det)*3,'sine')
    return s*amp/ max(1,len(chord))
# progression (Am, F, C, G) repeating
prog=[ [130.81,164.81,196.00,261.63],[87.31,130.81,174.61,220.00],[130.81,164.81,196.00,261.63],[98.00,146.83,196.00,246.94] ]
seg=int(N/8)
sig=np.zeros(N)
for i in range(8):
    s=i*seg; e=N if i==7 else (i+1)*seg
    tt=np.arange(e-s)/sr
    chord=prog[i%4]
    block=np.zeros(e-s)
    for j,f in enumerate(chord):
        det=(j-1)*0.12
        ph=2*np.pi*(f+det)*tt
        block+=np.sin(ph)+0.35*np.sin(2*ph)+0.08*np.sin(3*ph)
        # gentle arpeggio shimmer
        arp_f=f*2
        block+=0.06*np.sin(2*np.pi*arp_f*tt + 0.4*np.sin(2*np.pi*0.18*tt))
    # local swell
    lfo=0.6+0.4*(0.5+0.5*np.sin(2*np.pi*tt/(6.5+0.5*i)))
    block=block*lfo
    # crossfade edges
    cf=min(int(sr*0.8),(e-s)//2)
    env=np.ones(e-s); env[:cf]=np.linspace(0,1,cf); env[-cf:]=np.linspace(1,0,cf)
    sig[s:e]+=block*env
# slow global movement
sig=sig*(0.7+0.3*(0.5+0.5*np.sin(2*np.pi*t/11)))
# lowpass
S=np.fft.rfft(sig); freqs=np.fft.rfftfreq(len(sig),1/sr)
cut=1400 + 600*(0.5+0.5*np.sin(2*np.pi*t[:1]/20)) # static approx
S=S*(1/(1+(freqs/1600)**4))
sig=np.fft.irfft(S,n=len(sig))
sig=env_fade(sig,2,3)
sig=sig/np.max(np.abs(sig))*0.09
stereo=np.stack([sig,sig*0.98],axis=1)
pcm=(np.clip(stereo,-1,1)*32767).astype(np.int16)
out=r'C:\Users\Pichau\cartoon-short\jimi-broom-short\public\linhas-no-mapa\01-pais-dentro-de-outro\ambient.wav'
with wave.open(out,'wb') as wf:
    wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(sr); wf.writeframes(pcm.tobytes())
print('ok')
