import numpy as np, wave
SR=44100; D=15.0; N=int(SR*D); t=np.arange(N)/SR
rng=np.random.default_rng(3)
out=np.zeros(N)
def lp(x,a):  # one-pole lowpass
    y=np.empty_like(x); s=0.0
    for i in range(len(x)): s+=a*(x[i]-s); y[i]=s
    return y
def env(n,a,r):
    e=np.ones(n); A=int(a*SR); R=int(r*SR)
    if A: e[:A]=np.linspace(0,1,A)
    if R: e[-R:]*=np.linspace(1,0,R)**2
    return e
def add(sig,at,g):
    i=int(at*SR); j=min(N,i+len(sig)); out[i:j]+=sig[:j-i]*g
# music bed: D minor pad + soft pulse
def note(f): return 440*2**((f-69)/12)
chords=[(0,[50,53,57]),(3.6,[46,50,53]),(7.4,[48,52,55]),(11.2,[45,49,52]),(13.6,[50,53,57,62])]
pad=np.zeros(N)
for k,(st,ns) in enumerate(chords):
    en=chords[k+1][0] if k+1<len(chords) else D
    i,j=int(st*SR),int(en*SR); tt=t[i:j]
    s=sum(np.sin(2*np.pi*note(n)*tt)+.35*np.sin(2*np.pi*note(n)*2.003*tt)+.2*np.sin(2*np.pi*note(n)*.5*tt) for n in ns)
    pad[i:j]+=s*env(j-i,.25,.3)
pad=lp(pad,0.08)
add(pad/np.max(abs(pad)),0,0.16)
# pulse (heartbeat-ish) from 7.4 to 13.6
for b in np.arange(7.4,13.6,0.5):
    n=int(.18*SR); tt=np.arange(n)/SR; k=np.sin(2*np.pi*(55+40*np.exp(-tt*30))*tt)*np.exp(-tt*18)
    add(k,b,0.35)
# ocean ambience scenes 1-2
noise=rng.standard_normal(N); sea=lp(noise,0.02)
lfo=0.55+0.45*np.sin(2*np.pi*0.35*t)
m=np.zeros(N); m[:int(7.4*SR)]=1; m=lp(m,0.0005)
add(sea/np.max(abs(sea))*lfo*m,0,0.22)
def whoosh(dur,up=True):
    n=int(dur*SR); x=rng.standard_normal(n); a=np.linspace(.01,.25,n) if up else np.linspace(.25,.01,n)
    y=np.empty(n); s=0.0
    for i in range(n): s+=a[i]*(x[i]-s); y[i]=s
    return y/np.max(abs(y))*np.sin(np.linspace(0,np.pi,n))
def splash(dur=.6):
    n=int(dur*SR); x=lp(rng.standard_normal(n),.3); return x/np.max(abs(x))*np.exp(-np.arange(n)/SR*7)
def pop(f0=300,f1=900,dur=.18):
    n=int(dur*SR); tt=np.arange(n)/SR; f=np.linspace(f0,f1,n); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*14)
def boing(dur=.5):
    n=int(dur*SR); tt=np.arange(n)/SR; f=220+90*np.sin(2*np.pi*12*tt)*np.exp(-tt*5); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*6)
def boom(dur=1.4):
    n=int(dur*SR); tt=np.arange(n)/SR; k=np.sin(2*np.pi*(45+60*np.exp(-tt*8))*tt)*np.exp(-tt*3.5)
    nz=lp(rng.standard_normal(n),.05)*np.exp(-tt*5); return k+0.4*nz/np.max(abs(nz))
def chime(f=1320,dur=.8):
    n=int(dur*SR); tt=np.arange(n)/SR; return (np.sin(2*np.pi*f*tt)+.4*np.sin(2*np.pi*f*2.01*tt))*np.exp(-tt*5)
def rustle(dur=.5):
    n=int(dur*SR); x=rng.standard_normal(n); g=(rng.random(n)<.02).astype(float); g=lp(g,.05)*40
    y=x*g; y=y-lp(y,.2); return y/np.max(abs(y))
add(whoosh(1.2),0.3,0.30)            # sub rises
add(splash(.9),0.9,0.22)
add(splash(.7),2.6,0.28)              # body slides in
for c in (3.6,7.4,11.2): add(whoosh(.45),c-.25,0.30)
add(pop(260,700),4.0,0.12)            # fisherman steps
add(boing(),5.1,0.25)                 # shock
add(chime(1568),5.15,0.10)
add(rustle(.6),7.45,0.22)             # paper
add(pop(500,1400,.12),8.6,0.18); add(chime(1046),8.62,0.10)
add(whoosh(.7),11.35,0.22); add(whoosh(.7),11.65,0.20)
add(whoosh(.5),13.05,0.25)
add(boom(),13.7,0.55); add(chime(784,1.2),13.72,0.12); add(chime(1175,1.2),13.75,0.08)
out*=np.minimum(1,np.minimum(t/0.15,(D-t)/0.4))
out=out/np.max(abs(out))*0.8
w=wave.open('audio.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
