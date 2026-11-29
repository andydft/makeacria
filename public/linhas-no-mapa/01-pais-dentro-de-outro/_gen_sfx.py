import numpy as np, wave
sr=44100; dur=0.7; N=int(sr*dur); t=np.arange(N)/sr
noise=np.random.RandomState(7).randn(N)
# sweep bandpass by simple fft filter
S=np.fft.rfft(noise); freqs=np.fft.rfftfreq(N,1/sr)
# dynamic cutoff
env=np.sin(np.pi*t/dur)**0.8
sig=np.zeros(N)
# create sweeping filtered noise by windowed chunks
chunk=int(sr*0.02); hop=int(sr*0.01)
for i in range(0,N-chunk,hop):
    tt=i/sr
    c=noise[i:i+chunk]*np.hanning(chunk)
    C=np.fft.rfft(c); f=np.fft.rfftfreq(chunk,1/sr)
    center=300+2500*(tt/dur)
    bw=500+800*(tt/dur)
    bp=np.exp(-0.5*((f-center)/bw)**2)
    y=np.fft.irfft(C*bp,n=chunk)
    sig[i:i+chunk]+=y
sig=sig/(np.max(np.abs(sig))+1e-6)*0.18
sig=sig*env
# add subtle low thump
sig+=0.03*np.sin(2*np.pi*90*t)*np.exp(-t*8)
sig=sig/(np.max(np.abs(sig))+1e-6)*0.18
stereo=np.stack([sig,sig],axis=1)
pcm=(np.clip(stereo,-1,1)*32767).astype(np.int16)
out=r'C:\Users\Pichau\cartoon-short\jimi-broom-short\public\linhas-no-mapa\01-pais-dentro-de-outro\whoosh.wav'
with wave.open(out,'wb') as wf:
    wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(sr); wf.writeframes(pcm.tobytes())
print('ok')
