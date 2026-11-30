"""python3 audio.py VID TITLE_SAFE NUM -> final mp4"""
import sys, json, wave, subprocess, os, numpy as np
VID = sys.argv[1]; D = os.path.dirname(os.path.abspath(__file__)); Wd = f"{D}/work/{VID}"
tl = json.load(open(f"{Wd}/timeline.json")); DUR = tl["dur"]; SR = 44100; N = int(SR*DUR); T = np.arange(N)/SR
R = np.random.default_rng(abs(hash(VID)) % 2**32)
def lp(x, k): kk = np.exp(-np.arange(max(2, int(k*4)))/k); kk /= kk.sum(); return np.convolve(x, kk, "same")
def hp(x, k): return x - lp(x, k)
def seg(d): return np.arange(int(d*SR))/SR
def env(a, att, dec): return np.minimum(1, a/max(att, 1e-4))*np.exp(-a/dec)
def add(buf, t0, s, g=1.0):
    i = int(t0*SR)
    if i >= N or i + len(s) <= 0: return
    j0 = max(0, -i); i = max(0, i); s = s[j0:j0 + N - i]; buf[i:i + len(s)] += s*g
def sine(f, a): return np.sin(2*np.pi*f*a)
def noise(d): return R.normal(0, 1, int(d*SR))

# ------------------------------------------------------------------ sfx library (soft, varied)
def sx(kind):
    k, _, arg = kind.partition(":"); d = float(arg) if arg else 0
    if k == "whoosh":
        L = R.uniform(.28, .45); a = seg(L); n = noise(L); cut = R.uniform(15, 40)
        e = np.sin(np.pi*np.clip(a/L, 0, 1))**2; return hp(lp(n, cut), 400)*e*R.uniform(.9, 1.3)*1.4
    if k == "whoosh_long":
        a = seg(1.2); e = np.sin(np.pi*a/1.2)**2; return lp(noise(1.2), 12)*e*2.2
    if k == "pop":
        a = seg(.12); f = R.choice([520, 600, 680, 760, 880]); return sine(f*(1 + 1.2*np.exp(-a*40)), a)*env(a, .002, .035)*.55
    if k == "ding":
        a = seg(1.2); f = R.choice([1046.5, 1174.7, 1318.5]); return (sine(f, a) + .4*sine(f*2.01, a) + .2*sine(f*3.0, a))*env(a, .003, .35)*.22
    if k == "ding2":
        a = seg(1.0); return (sine(1318.5, a)*env(a, .003, .25) + np.concatenate([np.zeros(int(.09*SR)), (sine(1760, a)*env(a, .003, .3))[:-int(.09*SR)]]))*.2
    if k == "roll":
        out = np.zeros(int((d + .2)*SR)); t = 0
        while t < d: add_local(out, t, sine(2200, seg(.02))*env(seg(.02), .001, .005)*.18); t += .06
        return out
    if k == "buzz":
        a = seg(.32); return np.sign(sine(110, a))*env(a, .005, .12)*.12 + sine(220, a)*env(a, .005, .1)*.1
    if k == "stamp":
        a = seg(.5); return sine(70, a)*env(a, .002, .09)*.42 + lp(noise(.5), 6)*env(a, .001, .04)*.45
    if k == "thud":
        a = seg(.5); return sine(60*(1 + .5*np.exp(-a*20)), a)*env(a, .002, .12)*.38 + lp(noise(.5), 10)*env(a, .001, .03)*.3
    if k == "boom":
        a = seg(1.6); return sine(48, a)*env(a, .01, .45)*.55 + lp(noise(1.6), 60)*env(a, .01, .35)*1.5
    if k == "boom_soft":
        a = seg(2.6); return sine(42, a)*env(a, .15, .9)*.35 + lp(noise(2.6), 120)*env(a, .2, .8)*3.0
    if k == "shine" or k == "sparkle":
        out = np.zeros(int(1.2*SR))
        for i, f in enumerate([1568, 1976, 2349, 3136]): a = seg(.6); add_local(out, i*.06, sine(f, a)*env(a, .002, .18)*.09)
        return out
    if k == "thunder":
        a = seg(2.4); n = lp(noise(2.4), 40); crack = hp(noise(2.4), 3)*env(a, .001, .05)*.3
        return n*env(a, .03, .7)*1.5*(1 + .4*np.sin(a*9)) + crack*.6
    if k == "crackle":
        out = np.zeros(int(.6*SR))
        for _ in range(26): add_local(out, R.uniform(0, .5), hp(noise(.008), 2)*.25)
        return out
    if k == "alarm":
        a = seg(d); f = np.where((a*2.5) % 1 < .5, 880, 660); return sine(f, a)*.035*np.minimum(1, a/.1)*np.minimum(1, (d - a)/.2)
    if k == "rain":
        a = seg(d); return hp(lp(noise(d), 3), 30)*.22*np.minimum(1, a/.4)*np.minimum(1, (d - a)/.4)
    if k == "wind":
        a = seg(d); return lp(noise(d), 30)*(.55 + .25*np.sin(a*3))*np.minimum(1, a/.3)*np.minimum(1, (d - a)/.3)
    if k == "riser":
        a = seg(d); f = 200 + 900*(a/d)**2; ph = 2*np.pi*np.cumsum(f)/SR
        return (np.sin(ph)*.05 + hp(lp(noise(d), 8), 60)*.25)*(a/d)**1.5
    if k == "tick":
        out = np.zeros(int((d + .1)*SR)); t = 0; hi = True
        while t < d: add_local(out, t, sine(2600 if hi else 2000, seg(.025))*env(seg(.025), .001, .006)*.2); t += .5; hi = not hi
        return out
    if k == "coin":
        a = seg(.6); return (sine(988, a)*env(a, .002, .06) + np.concatenate([np.zeros(int(.07*SR)), (sine(1318.5, a)*env(a, .002, .25))[:-int(.07*SR)]]))*.22
    if k == "shutter":
        out = np.zeros(int(.3*SR)); add_local(out, 0, hp(noise(.02), 2)*.5); add_local(out, .09, hp(noise(.03), 2)*.4); return out
    if k == "rattle":
        out = np.zeros(int(.9*SR))
        for i in range(12): add_local(out, i*.065, (lp(noise(.04), 4)*.6 + sine(90, seg(.04))*.3)*env(seg(.04), .001, .015))
        return out
    if k == "clank":
        a = seg(.6); return sum(sine(f, a)*env(a, .001, .12) for f in (523, 811, 1244, 1797))*.08
    if k == "typing":
        out = np.zeros(int((d + .1)*SR)); t = 0
        while t < d: add_local(out, t, hp(noise(.015), 2)*.22); t += R.uniform(.06, .16)
        return out
    if k == "morse":
        out = np.zeros(int((d + .2)*SR)); t = 0
        while t < d: L = R.choice([.06, .18]); add_local(out, t, sine(780, seg(L))*.05); t += L + .08
        return out
    if k == "beep":
        a = seg(.14); return sine(1050, a)*np.minimum(1, a/.005)*np.minimum(1, (.14 - a)/.01)*.09
    return np.zeros(10)
def add_local(buf, t0, s):
    i = int(t0*SR); s = s[:max(0, len(buf) - i)]; buf[i:i + len(s)] += s


_sx_old = sx
def sx(kind):
    k = kind.partition(":")[0]
    if k == "swish":
        L = .3; a = seg(L); e = np.sin(np.pi*a/L)**2; return hp(lp(noise(L), 25), 600)*e*.8
    if k == "zap":
        a = seg(.6); return (np.sign(sine(120, a))*.4 + hp(noise(.6), 2)*.5)*env(a, .002, .2)*.35
    if k == "crack":
        a = seg(.3); return hp(noise(.3), 2)*env(a, .001, .04)*.9
    if k == "sand":
        a = seg(.8); return hp(lp(noise(.8), 2), 20)*np.sin(np.pi*a/.8)*.18
    if k == "crowd":
        a = seg(2.5); return lp(noise(2.5), 18)*(.5 + .3*np.sin(a*7))*np.sin(np.pi*a/2.5)*.7
    if k == "camflash":
        a = seg(.5); return hp(noise(.5), 2)*env(a, .001, .02)*.5 + sine(3000*(1 - a), a)*env(a, .01, .2)*.05
    if k == "fire":
        a = seg(1.5); return lp(noise(1.5), 8)*np.sin(np.pi*a/1.5)*1.2
    return _sx_old(kind)

sfx = np.zeros(N)
for t0, kind, g in tl["sfx"]:
    try: add(sfx, t0, sx(kind), g)
    except Exception as e: print("sfx fail", kind, e)
# ------------------------------------------------------------------ music beds
MOODS = {
    "tense":   dict(bpm=100, root=110.0, prog=[(0, 3, 7), (-4, 0, 3), (-2, 2, 5), (-5, -1, 2)], arp=4, bass="pulse", perc="soft"),
    "somber":  dict(bpm=68, root=146.8, prog=[(0, 3, 7), (-4, 0, 3), (-7, -4, 0), (-2, 2, 5)], arp=2, bass="long", perc=None),
    "quirky":  dict(bpm=112, root=130.8, prog=[(0, 4, 7), (5, 9, 12), (7, 11, 14), (5, 9, 12)], arp=4, bass="bounce", perc="snap"),
    "mystery": dict(bpm=88, root=123.5, prog=[(0, 3, 7), (0, 5, 7), (-4, 0, 3), (-2, 2, 7)], arp=3, bass="long", perc="soft"),
    "epic":    dict(bpm=84, root=98.0, prog=[(0, 3, 7), (-4, 0, 3), (-2, 2, 5), (0, 3, 7)], arp=4, bass="long", perc="tom"),
    "spy":     dict(bpm=118, root=110.0, prog=[(0, 3, 7), (0, 3, 7), (1, 4, 8), (-1, 3, 6)], arp=2, bass="walk", perc="snap"),
}
M = MOODS[tl["mood"]]; beat = 60/M["bpm"]; bar = beat*4
def hz(root, semi): return root*2**(semi/12)
music = np.zeros(N); nbars = int(DUR/bar) + 1
for b in range(nbars):
    ch = M["prog"][b % 4]; t0 = b*bar
    # pad
    a = seg(bar + .5); e = np.minimum(1, a/.6)*np.minimum(1, np.clip((bar + .5 - a)/.6, 0, 1))
    for s in ch:
        f = hz(M["root"], s); add(music, t0, (sine(f, a) + sine(f*1.003, a) + .3*sine(f*2, a))*e*.012)
    # arp plucks
    steps = int(4*M["arp"]); notes = list(ch) + [ch[0] + 12, ch[1] + 12]
    for i in range(steps):
        if M["arp"] == 2 and i % 2: continue
        f = hz(M["root"]*2, notes[(i*2 + b) % len(notes)]); a = seg(.6)
        add(music, t0 + i*bar/steps, (sine(f, a) + .35*sine(2*f, a) + .1*sine(3*f, a))*env(a, .004, .16)*.05)
    # bass
    fb = hz(M["root"]/2, ch[0])
    if M["bass"] == "pulse":
        for i in range(8): a = seg(.25); add(music, t0 + i*beat/2, sine(fb, a)*env(a, .005, .09)*.09)
    elif M["bass"] == "bounce":
        for i, sm in enumerate((0, 7, 12, 7)): a = seg(.35); add(music, t0 + i*beat, sine(hz(fb, sm), a)*env(a, .005, .12)*.11)
    elif M["bass"] == "walk":
        for i, sm in enumerate((0, 3, 5, 6)): a = seg(.4); add(music, t0 + i*beat, (sine(hz(fb, sm), a) + .3*sine(hz(fb, sm)*2, a))*env(a, .005, .18)*.11)
    else:
        a = seg(bar); add(music, t0, sine(fb, a)*env(a, .05, 1.6)*.08)
    # percussion
    if M["perc"] == "snap":
        for i in (1, 3): a = seg(.15); add(music, t0 + i*beat, hp(noise(.15), 3)*env(a, .001, .025)*.10)
        for i in range(8): a = seg(.05); add(music, t0 + i*beat/2, hp(noise(.05), 1.5)*env(a, .001, .01)*.04)
    elif M["perc"] == "soft":
        for i in (0, 2): a = seg(.3); add(music, t0 + i*beat, sine(55*(1 + 2*np.exp(-a*30)), a)*env(a, .002, .1)*.16)
    elif M["perc"] == "tom":
        for i in (0, 2.5): a = seg(.6); add(music, t0 + i*beat, sine(80*(1 + .6*np.exp(-a*15)), a)*env(a, .003, .2)*.18)
music *= np.minimum(1, T/1.2)*np.clip((DUR - T)/1.2, 0, 1)
# light ducking under heavy sfx so effects read clearly
sfx_env = lp(np.abs(sfx), 3000); sfx_env /= sfx_env.max() + 1e-9
rms = np.sqrt(lp(sfx**2, 2200)) + 1e-9; ceil = 2.2*np.sqrt(np.median(lp(music**2, 2200)[music != 0]) + 1e-12)
sfx = sfx*np.minimum(1, ceil/rms)
mix = music*(1 - .3*np.clip(sfx_env*2, 0, 1)) + sfx*.8
mix *= np.clip((DUR - T)/.6, 0, 1); mix = np.tanh(mix*1.2)/1.2

# concat shots
with open(f"{Wd}/list.txt", "w") as f:
    for i in range(len(tl["shots"])): f.write(f"file 'shot_{i:02d}.mp4'\n")
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", f"{Wd}/list.txt", "-c", "copy", f"{Wd}/video.mp4"], check=True)
with wave.open(f"{Wd}/voice.wav") as wf: v = np.frombuffer(wf.readframes(wf.getnframes()), np.int16).astype(np.float32)/32768
voice = np.zeros(N); voice[:min(N, len(v))] = v[:N]
def rms_db(x): x = x[np.abs(x) > 1e-4]; return 20*np.log10(np.sqrt((x**2).mean()) + 1e-9)
vdb = rms_db(voice) if (np.abs(voice) > 1e-4).sum() > SR else -20.0  # borrador sin voz
bed = mix*10**((vdb - 13 - rms_db(mix))/20)
venv = lp(np.abs(voice), 3000); venv /= venv.max() + 1e-9
bed *= 1 - .3*np.clip(venv*3, 0, 1)
final = voice + bed; final /= max(1.0, np.abs(final).max()/0.95)
with wave.open(f"{Wd}/final.wav", "w") as wf:
    wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes((final*32767).astype(np.int16).tobytes())
os.makedirs(f"{D}/final", exist_ok=True); OUT = f"{D}/final/{sys.argv[2]}.mp4"
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f"{Wd}/video.mp4", "-i", f"{Wd}/final.wav", "-map", "0:v", "-map", "1:a", "-c:v", "copy",
                "-af", "loudnorm=I=-14:TP=-1.5:LRA=9", "-ar", "44100", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", OUT], check=True)
print("ok", OUT)
