import numpy as np, json, subprocess, wave
import os
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR=44100
TL=json.load(open(f'{S}/build/timeline.json')); SFX=json.load(open(f'{S}/build/sfx.json'))
T=TL['total']; N=int(T*SR)+SR
rs=np.random.RandomState(7)
def env(n,a=0.005,d=None,rel=0.05):
    t=np.arange(n)/SR; e=np.minimum(1,t/max(a,1e-4))
    if d: e*=np.exp(-t/d)
    r=int(rel*SR); 
    if r>0 and r<n: e[-r:]*=np.linspace(1,0,r)
    return e
def bandnoise(n,lo,hi):
    x=rs.randn(n); F=np.fft.rfft(x); f=np.fft.rfftfreq(n,1/SR); F[(f<lo)|(f>hi)]=0; y=np.fft.irfft(F,n); return y/ (np.abs(y).max()+1e-9)
def sine(f,n,ph=0): t=np.arange(n)/SR; return np.sin(2*np.pi*f*t+ph)
def mtof(m): return 440*2**((m-69)/12)
def add(buf,x,t,g=1.0,pan=0.0):
    i=int(t*SR)
    if i>=len(buf): return
    if i<0: x=x[-i:]; i=0
    j=min(len(buf),i+len(x)); x=x[:j-i]
    buf[i:j,0]+=x*g*(1-pan)*0.5*2**0.5; buf[i:j,1]+=x*g*(1+pan)*0.5*2**0.5
# ---------------- music
mus=np.zeros((N,2))
bpm=104; beat=60/bpm; bar=4*beat
prog=[[48,52,55,60],[43,47,50,55],[45,48,52,57],[41,45,48,53]] # C G Am F
vaT=TL["scenes"][13]  # end card (drums drop out just before it)
nbars=int(T/bar)+1
for b in range(nbars):
    t0=b*bar; ch=prog[b%4]
    if t0>T-0.2: break
    # pad
    n=int(bar*SR)+int(.3*SR)
    pad=sum(sine(mtof(m+12),n)*0.6+sine(mtof(m+12)*1.003,n)*0.4 for m in ch[1:])/3
    e=np.minimum(1,np.arange(n)/(.4*SR))*np.minimum(1,(n-np.arange(n))/(.4*SR))
    add(mus,pad*e,t0,0.09,0)
    # bass
    for k,(off,ln) in enumerate([(0,1.5),(1.5,.5),(2,1.5),(3.5,.5)]):
        nb=int(ln*beat*SR); f=mtof(ch[0]-12+(0 if k%2==0 else 7 if k==1 else 12))
        x=np.tanh(2*sine(f,nb))*env(nb,.005,.5*beat*ln+0.05,.03)
        add(mus,x,t0+off*beat,0.20,0)
    # marimba arpeggio 8ths
    pat=[0,1,2,3,2,1,2,3]
    for k in range(8):
        m=ch[pat[k]]+24 if k%4!=3 else ch[pat[k]]+12+12
        nn=int(.5*SR); f=mtof(m)
        x=(sine(f,nn)+0.25*sine(4*f,nn)*np.exp(-np.arange(nn)/SR/.03))*np.exp(-np.arange(nn)/SR/.18)
        x*=np.minimum(1,np.arange(nn)/(.002*SR))
        add(mus,x,t0+k*beat/2,0.085,(-.4 if k%2 else .4))
    # drums (skip intro first bar half, break before VA)
    for k in range(4):
        tb=t0+k*beat
        if tb<0.4 or (vaT-2.2<tb<vaT) or tb>T-1.5: continue
        nk=int(.35*SR); tt=np.arange(nk)/SR; f=55+90*np.exp(-tt/.04)
        kick=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt/.12); add(mus,kick,tb,0.35)
        if k%2==1:
            nc=int(.2*SR); clap=bandnoise(nc,900,6000)*np.exp(-np.arange(nc)/SR/.05); add(mus,clap,tb,0.13)
        for h in range(4):
            nh=int(.05*SR); hat=bandnoise(nh,7000,16000)*np.exp(-np.arange(nh)/SR/.012); add(mus,hat,tb+h*beat/4,0.05 if h%2 else 0.08,(.3 if h%2 else -.2))
# outro fade
fo=int(2.0*SR); end=int((T)*SR); mus[end-fo:end]*=np.linspace(1,0,fo)[:,None]; mus[end:]=0
# ---------------- VO
vo=np.zeros((N,2)); voenv=np.zeros(N)
for i,seg in enumerate(TL['vo'],1):
    raw=subprocess.check_output(['ffmpeg','-v','error','-i',f'{S}/{TL["vodir"]}/seg{i}.wav','-af',f'atempo={TL["tempo"]},highpass=f=75,equalizer=f=180:t=q:w=1:g=1.5,equalizer=f=3500:t=q:w=1.2:g=2,acompressor=threshold=-20dB:ratio=3:attack=8:release=120:makeup=2','-ar',str(SR),'-ac','1','-f','f32le','-'])
    x=np.frombuffer(raw,np.float32).astype(np.float64)
    add(vo,x,seg['start'],1.0)
    a=int(seg['start']*SR); voenv[a:a+len(x)]=1
# duck envelope smoothing
k=int(.25*SR); ker=np.ones(k)/k; duck=np.convolve(voenv,ker,'same')
mgain=0.48-0.36*duck
mus*=mgain[:,None]
# ---------------- SFX
sfx=np.zeros((N,2))
def S_whoosh():
    n=int(.6*SR); x=rs.randn(n); F=np.fft.rfft(x); f=np.fft.rfftfreq(n,1/SR); F*=np.exp(-((np.log(f+1)-np.log(1800))**2)/1.2); y=np.fft.irfft(F,n); y/=np.abs(y).max()
    e=np.sin(np.linspace(0,np.pi,n))**2; return y*e
def S_pop():
    n=int(.15*SR); t=np.arange(n)/SR; f=600+900*np.exp(-t/.02); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/.04)
def S_ding(f0=1568):
    n=int(1.2*SR); t=np.arange(n)/SR; return (sine(f0,n)+.4*sine(f0*2.76,n)*np.exp(-t/.2)+.2*sine(f0*5.4,n)*np.exp(-t/.08))*np.exp(-t/.45)
def S_cash():
    out=np.zeros(int(1.0*SR)); 
    for k,(f,dt) in enumerate([(2093,0),(2637,.08)]):
        x=S_ding(f)[:len(out)-int(dt*SR)]; out[int(dt*SR):int(dt*SR)+len(x)]+=x*.6
    n=int(.12*SR); out[:n]+=bandnoise(n,2000,9000)*np.exp(-np.arange(n)/SR/.03)*.5; return out
def S_boing():
    n=int(.5*SR); t=np.arange(n)/SR; f=200+120*np.sin(2*np.pi*9*t)*np.exp(-t/.2)+t*200; return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/.18)
def S_hit():
    n=int(.8*SR); t=np.arange(n)/SR; f=45+120*np.exp(-t/.05); x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/.3); x+=bandnoise(n,200,4000)*np.exp(-t/.06)*.4; return np.tanh(1.5*x)
def S_shimmer():
    n=int(2.2*SR); out=np.zeros(n); r=np.random.RandomState(3)
    for k in range(26):
        f=mtof(r.choice([84,88,91,96,100,103])); st=int(r.rand()*1.6*SR); m=int(.5*SR); x=sine(f,m)*np.exp(-np.arange(m)/SR/.15); out[st:st+m]+=x[:len(out[st:st+m])]*.3
    return out*np.sin(np.linspace(0,np.pi,n))
def S_beep(): n=int(.12*SR); return (sine(1760,n)*.6+sine(2640,n)*.2)*env(n,.003,None,.03)
def S_tick(): n=int(.25*SR); return S_ding(2349)[:n]*np.linspace(1,0,n)*.7
def S_notif():
    out=np.zeros(int(.5*SR)); 
    for f,dt in[(1318,0),(1976,.09)]: m=int(.3*SR); i=int(dt*SR); out[i:i+m]+=sine(f,m)*np.exp(-np.arange(m)/SR/.08)
    return out
def S_msg(): n=int(.18*SR); t=np.arange(n)/SR; f=900+700*t/.18; return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/.06)
def S_click(): n=int(.05*SR); return bandnoise(n,1500,8000)*np.exp(-np.arange(n)/SR/.006)
def S_step(i): n=int(.35*SR); t=np.arange(n)/SR; f=mtof([60,64,67,72][i]+12); return (sine(f,n)+.3*sine(2*f,n))*np.exp(-t/.12)+np.sin(2*np.pi*np.cumsum(80+100*np.exp(-t/.03))/SR)*np.exp(-t/.08)*.6
def S_riser():
    n=int(1.6*SR); t=np.arange(n)/SR; x=bandnoise(n,300,9000)*(t/t[-1])**2; f=200+800*(t/t[-1])**2; x+=np.sin(2*np.pi*np.cumsum(f)/SR)*(t/t[-1])**2*.3; return x
def S_impact():
    n=int(2.5*SR); t=np.arange(n)/SR; x=np.sin(2*np.pi*np.cumsum(38+90*np.exp(-t/.08))/SR)*np.exp(-t/.7); x+=bandnoise(n,100,6000)*np.exp(-t/.25)*.5
    # chord stab C major
    for m in [60,64,67,72,76]: x+=sine(mtof(m),n)*np.exp(-t/.9)*.12
    return np.tanh(1.3*x)
def S_cheer():
    n=int(2.0*SR); t=np.arange(n)/SR; x=bandnoise(n,400,5000)*np.sin(np.linspace(0,np.pi,n))**.7; am=1+.3*np.sin(2*np.pi*7*t); return x*am*.5
def S_lid():
    n=int(.5*SR); t=np.arange(n)/SR; x=sum(sine(f,n)*np.exp(-t/d) for f,d in[(620,.25),(1430,.15),(2710,.08)]); return x*.5+bandnoise(n,1500,7000)*np.exp(-t/.03)*.3
def S_stamp():
    n=int(.35*SR); t=np.arange(n)/SR; return np.tanh(2*(np.sin(2*np.pi*np.cumsum(70+160*np.exp(-t/.03))/SR)*np.exp(-t/.09)+bandnoise(n,300,3000)*np.exp(-t/.02)*.6))
def S_scoot():
    n=int(1.6*SR); t=np.arange(n)/SR; f=70+30*t/t[-1]; x=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.3+bandnoise(n,100,900)*.4; return x*np.sin(np.linspace(0,np.pi,n))*.6
def S_key(): n=int(.04*SR); return bandnoise(n,2000,9000)*np.exp(-np.arange(n)/SR/.005)
gen={'lid':(S_lid,.25),'stamp':(S_stamp,.35),'scoot':(S_scoot,.3),'key':(S_key,.18),'whoosh':(S_whoosh,.35),'swoosh2':(S_whoosh,.25),'pop':(S_pop,.35),'cash':(S_cash,.3),'boing':(S_boing,.3),'hit':(S_hit,.35),'shimmer':(S_shimmer,.35),'ding':(S_ding,.22),
 'beep':(S_beep,.12),'tick':(S_tick,.25),'notif':(S_notif,.25),'msg':(S_msg,.2),'click':(S_click,.35),'riser':(S_riser,.22),'impact':(S_impact,.5),'cheer':(S_cheer,.2)}
for i in range(4): gen[f'step{i}']=((lambda i=i:S_step(i)),.3)
for e in SFX:
    fn,g=gen[e['n']]; x=fn(); add(sfx,x,e['t'],g,0)
a,b=int(2*SR),int(5*SR); print('rms mus',np.sqrt((mus[a:b]**2).mean()),'vo',np.sqrt((vo[a:b]**2).mean()))
mix=mus+vo*1.0+sfx*0.9
mix=mix[:int((T)*SR)]
mix=np.tanh(mix*1.1)/np.tanh(1.1)
pk=np.abs(mix).max(); mix*=0.95/pk
pcm=(mix*32767).astype('<i2')
with wave.open(f'{S}/build/mix.wav','wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('ok',T,pk)
