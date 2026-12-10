"""Mezcla de audio y montaje final de un video toon.
Uso: python3 mix.py DIR N MOOD SALIDA.mp4
 - voz: DIR/voz/N.mp3 acelerada a TEMPO (dataN.js)
 - música sintetizada (sin derechos) a ~-22 dB bajo la voz con ducking
 - efectos suaves en cada cambio de escena, golpes, cierre
 - normaliza a -14 LUFS (loudnorm I=-14:TP=-1.5:LRA=11)"""
import numpy as np, subprocess, wave, json, sys, os, re, asyncio
from playwright.async_api import async_playwright
SR = 44100
HERE = os.path.dirname(os.path.abspath(__file__))
d, n, mood, outmp4 = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
rng = np.random.default_rng(int(n))

async def times():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto(f"file://{HERE}/player.html?d={d}&v={n}")
        await pg.wait_for_function("window.READY===true")
        r = await pg.evaluate("({cuts:SCENES.map(s=>s.at),shakes:SHAKES.map(s=>s[0]),vend:WORDS[WORDS.length-1].e+.25,dur:DUR,tempo:TEMPO})")
        await b.close(); return r
TM = asyncio.run(times())
DUR = TM['dur']; N = int(DUR * SR); t = np.arange(N) / SR

def lp(x, a):
    y = np.empty_like(x); s = 0.0
    for i in range(len(x)): s += a * (x[i] - s); y[i] = s
    return y
def lpf(x, k):  # media móvil rápida
    c = np.cumsum(np.insert(x, 0, 0)); y = (c[k:] - c[:-k]) / k
    return np.concatenate([y, np.zeros(k - 1)])
def note(m): return 440 * 2 ** ((m - 69) / 12)

# ---- voz
vw = f"{HERE}/{d}/voz/{n}_v.wav"
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f"{HERE}/{d}/voz/{n}.mp3", "-af",
                f"atempo={TM['tempo']},highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=90",
                "-ar", str(SR), "-ac", "1", vw], check=True)
with wave.open(vw) as w: v = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768
voice = np.zeros(N); voice[:min(N, len(v))] = v[:N]
vrms = np.sqrt(np.mean(voice[np.abs(voice) > 0.02] ** 2))

# ---- música
MOODS = {
    'lab':   dict(root=50, prog=[[0,3,7],[-4,0,3],[-2,2,5],[-5,-1,2]], bpm=96, bright=.5),
    'war':   dict(root=45, prog=[[0,3,7],[1,5,8],[-2,1,5],[0,3,7]], bpm=88, bright=.35),
    'ice':   dict(root=52, prog=[[0,3,7],[-4,0,3],[-7,-3,0],[-2,2,5]], bpm=80, bright=.6),
    'spy':   dict(root=48, prog=[[0,3,7],[0,3,8],[-2,2,5],[-1,3,6]], bpm=100, bright=.45),
}
M = MOODS[mood]; beat = 60 / M['bpm']; bar = beat * 4
pad = np.zeros(N); bass = np.zeros(N); pulse = np.zeros(N)
nb = int(DUR / bar) + 1
for b in range(nb):
    ch = M['prog'][b % len(M['prog'])]; st = b * bar; i0 = int(st * SR); i1 = min(N, int((st + bar) * SR))
    if i0 >= N: break
    tt = t[i0:i1] - st
    env = np.minimum(1, tt / .3) * np.minimum(1, (bar - tt) / .3)
    for k in ch:
        f = note(M['root'] + 12 + k)
        pad[i0:i1] += (np.sin(2*np.pi*f*tt) + .3*np.sin(2*np.pi*f*2.003*tt) + .25*np.sin(2*np.pi*f*.5*tt+1)) * env
    fb = note(M['root'] - 12 + ch[0])
    for q in range(4):
        j0 = int((st + q*beat) * SR); j1 = min(N, j0 + int(beat*.9*SR))
        if j0 >= N: break
        u = np.arange(j1 - j0) / SR
        bass[j0:j1] += np.sin(2*np.pi*fb*u) * np.exp(-u*3)
        # pulso tipo bombo suave + hi-hat
        k0 = min(N, j0 + int(.16*SR)); uu = np.arange(k0 - j0) / SR
        pulse[j0:k0] += np.sin(2*np.pi*(50 + 50*np.exp(-uu*30))*uu) * np.exp(-uu*20) * (1 if q % 2 == 0 else .5)
        h0 = int((st + q*beat + beat/2) * SR); h1 = min(N, h0 + int(.05*SR))
        if h0 < N: pulse[h0:h1] += rng.standard_normal(h1-h0) * np.exp(-np.arange(h1-h0)/SR*80) * .25
pad = lpf(pad, 12 if M['bright'] > .5 else 20)
music = pad / (np.abs(pad).max() + 1e-9) * .55 + bass / (np.abs(bass).max() + 1e-9) * .35 + pulse / (np.abs(pulse).max() + 1e-9) * .3
# entra suave, sube un poco hacia el final de la voz
music *= np.clip(t / 1.0, 0, 1) * (0.85 + 0.15 * np.clip((t - 5) / (TM['vend'] - 5), 0, 1))
music[t > DUR - 0.6] *= np.linspace(1, 0, (t > DUR - 0.6).sum())

# ---- ducking y nivel: música ~ -22 dB bajo la voz
venv = lpf(np.abs(voice), 2205); venv = venv / (venv.max() + 1e-9)
duck = 1 - 0.5 * np.clip(venv * 4, 0, 1)   # -6 dB extra con voz
mrms = np.sqrt(np.mean(music ** 2)) + 1e-9
music = music / mrms * vrms * 10 ** (-16.5 / 20) * duck
fin = t >= TM['vend']; music[fin] *= 10 ** (8 / 20)   # el cierre de Pepe, sin voz, la música sube

# ---- efectos
def whoosh(dur=.45):
    k = int(dur*SR); x = rng.standard_normal(k); y = lpf(x, 14) * np.sin(np.linspace(0, np.pi, k)) ** 2
    return y / (np.abs(y).max() + 1e-9)
def boom(dur=1.0):
    k = int(dur*SR); u = np.arange(k)/SR
    y = np.sin(2*np.pi*(42 + 50*np.exp(-u*9))*u) * np.exp(-u*4) + .25*lpf(rng.standard_normal(k), 30)*np.exp(-u*6)
    return y / (np.abs(y).max() + 1e-9)
def chime(f=1320, dur=.7):
    k = int(dur*SR); u = np.arange(k)/SR
    y = (np.sin(2*np.pi*f*u) + .4*np.sin(2*np.pi*f*2.01*u)) * np.exp(-u*6); return y / (np.abs(y).max() + 1e-9)
def pop(dur=.14):
    k = int(dur*SR); u = np.arange(k)/SR; f = 400 + 700*u/dur
    y = np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-u*18); return y / (np.abs(y).max() + 1e-9)
sfx = np.zeros(N)
def add(sig, at, g):
    i = int(at*SR)
    if i < 0 or i >= N: return
    j = min(N, i + len(sig)); sfx[i:j] += sig[:j-i] * g
for k, c in enumerate(TM['cuts'][1:]):
    add(whoosh(.4 + .1*(k % 3)), c - .2, .55 if k % 2 else .45)
    add(pop(), c + .35, .25)
for s in TM['shakes']: add(boom(.9), s, .6)
add(whoosh(.6), TM['vend'] - .25, .5); add(chime(1046), TM['vend'] + 1.05, .45); add(boom(.7), TM['vend'] + 1.05, .45)
add(whoosh(.8), 0.0, .35)
# efectos a -10 dB de pico por debajo del pico de la voz y sin picos
vpk = np.percentile(np.abs(voice), 99.9)
sfx = sfx / (np.abs(sfx).max() + 1e-9) * vpk * 10 ** (-8 / 20)

mix = voice + music + sfx
mix = mix / max(1.0, np.abs(mix).max() / 0.95)
raw = f"{HERE}/{d}/voz/{n}_mix.wav"
with wave.open(raw, "w") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
# niveles medidos
def db(x): return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-12)
vm = np.abs(voice) > 0.02
print(f"voz RMS {db(voice[vm]):.1f} dB · música RMS (con voz) {db(music[vm]):.1f} dB → diferencia {db(voice[vm]) - db(music[vm]):.1f} dB · pico efectos {20*np.log10(np.abs(sfx).max()):.1f} dBFS")
# loudnorm en dos pasadas → -14 LUFS
r1 = subprocess.run(["ffmpeg", "-i", raw, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
mj = json.loads(r1[r1.rindex('{'):r1.rindex('}')+1])
norm_wav = raw.replace('_mix.wav', '_norm.wav')
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-af",
    f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={mj['input_i']}:measured_TP={mj['input_tp']}:measured_LRA={mj['input_lra']}:measured_thresh={mj['input_thresh']}:offset={mj['target_offset']}:linear=true,aresample=44100",
    "-ar", "44100", norm_wav], check=True)
raw = norm_wav
# montaje
fr = f"{HERE}/{d}/frames{n}/f%05d.jpg"
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", "30", "-i", fr, "-i", raw,
                "-vf", "noise=alls=3:allf=t,format=yuv420p", "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-maxrate", "4M", "-bufsize", "8M",
                "-c:a", "aac", "-b:a", "192k", "-ac", "2",
                "-shortest", "-movflags", "+faststart", outmp4], check=True)
r = subprocess.run(["ffmpeg", "-i", outmp4, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
print('\n'.join(r.strip().splitlines()[-12:]))
