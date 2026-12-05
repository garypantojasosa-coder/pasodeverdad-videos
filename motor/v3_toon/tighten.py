"""Acorta los silencios largos de la voz (ritmo más rápido) y reajusta los tiempos de las palabras.
Uso: python3 tighten.py DIR N [max_pausa=0.28]  → DIR/voz/N.mp3 (original en N_orig.mp3) y DIR/wN.json (lista)"""
import sys, json, subprocess, re, os, wave, numpy as np
d, n = sys.argv[1], sys.argv[2]; MAXP = float(sys.argv[3]) if len(sys.argv) > 3 else 0.28
src = f"{d}/voz/{n}_orig.mp3"
if not os.path.exists(src): os.rename(f"{d}/voz/{n}.mp3", src)
r = subprocess.run(["ffmpeg", "-i", src, "-af", "silencedetect=noise=-38dB:d=0.22", "-f", "null", "-"], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", r)]; en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", r)]
SR = 44100; tmp = f"{d}/voz/{n}_t.wav"
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-ar", str(SR), "-ac", "1", tmp], check=True)
with wave.open(tmp) as w: a = np.frombuffer(w.readframes(w.getnframes()), np.int16)
cuts = []  # (inicio_corte, fin_corte) en segundos originales
for s, e in zip(st, en):
    if s < 0.05: continue
    L = e - s
    if L > MAXP: m = s + MAXP / 2; cuts.append((m, m + (L - MAXP)))
keep = []; t0 = 0.0
for c0, c1 in cuts: keep.append((t0, c0)); t0 = c1
keep.append((t0, len(a) / SR))
parts = []; fade = int(0.006 * SR)
for k0, k1 in keep:
    seg = a[int(k0 * SR):int(k1 * SR)].astype(float)
    if len(seg) > 2 * fade: seg[:fade] *= np.linspace(0, 1, fade); seg[-fade:] *= np.linspace(1, 0, fade)
    parts.append(seg)
out = np.concatenate(parts).astype(np.int16)
with wave.open(tmp, "w") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-b:a", "192k", f"{d}/voz/{n}.mp3"], check=True); os.remove(tmp)
def mp(t):
    sh = 0.0
    for c0, c1 in cuts:
        if t >= c1: sh += c1 - c0
        elif t > c0: return round(c0 - sh, 3)
    return round(t - sh, 3)
wj = json.load(open(f"{d}/w{n}.json")); words = wj['words'] if isinstance(wj, dict) else wj
words = [dict(text=w['text'], type='word', start=mp(w['start']), end=mp(w['end'])) for w in words if w.get('type', 'word') == 'word']
json.dump(words, open(f"{d}/w{n}.json", "w"), ensure_ascii=False)
print(n, f"cortes {len(cuts)}, ahorro {sum(c1-c0 for c0,c1 in cuts):.1f} s, nueva duración {len(out)/SR:.1f} s")
