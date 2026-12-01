"""Efectos de sonido suaves sintetizados + cama musical + mezcla"""
import numpy as np, subprocess, wave

SR = 44100
rng = np.random.default_rng(9)


def env(n, a=0.01, r=0.2):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / max(r, 1e-4))
    return e


def lowpass(x, k):
    # media móvil simple como filtro
    if k <= 1:
        return x
    c = np.cumsum(np.insert(x, 0, 0))
    y = (c[k:] - c[:-k]) / k
    return np.concatenate([y, np.zeros(k - 1)])


def whoosh(d=0.45):
    n = int(SR * d)
    noise = rng.normal(0, 1, n)
    t = np.linspace(0, 1, n)
    e = np.sin(np.pi * t) ** 2
    y = lowpass(noise, 18) * e
    return y / (np.abs(y).max() + 1e-9) * 0.35


def pop():
    n = int(SR * 0.12)
    t = np.arange(n) / SR
    f = 520 + 380 * np.exp(-t * 40)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.035)
    return y * 0.32


def thud():
    n = int(SR * 0.35)
    t = np.arange(n) / SR
    f = 120 * np.exp(-t * 6) + 50
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.09)
    y += lowpass(rng.normal(0, 1, n), 6) * env(n, 0.001, 0.02) * 0.3
    return y * 0.55


def beep():
    n = int(SR * 0.25)
    t = np.arange(n) / SR
    y = np.sin(2 * np.pi * 1320 * t) * env(n, 0.003, 0.08)
    return y * 0.16


def tick():
    n = int(SR * 0.08)
    t = np.arange(n) / SR
    y = np.sin(2 * np.pi * 1800 * t) * env(n, 0.001, 0.012) + lowpass(rng.normal(0, 1, n), 3) * env(n, 0.001, 0.006) * 0.5
    return y * 0.35


def ding():
    n = int(SR * 1.2)
    t = np.arange(n) / SR
    y = (np.sin(2 * np.pi * 880 * t) + 0.5 * np.sin(2 * np.pi * 1320 * t) + 0.25 * np.sin(2 * np.pi * 1760 * t)) * env(n, 0.003, 0.35)
    return y * 0.14


def paper():
    n = int(SR * 0.4)
    y = rng.normal(0, 1, n)
    y = y - lowpass(y, 8)
    mod = (rng.random(n // 400 + 1) > 0.5).repeat(400)[:n] * 0.7 + 0.3
    return y * mod * env(n, 0.02, 0.15) * 0.25


def typing():
    out = np.zeros(int(SR * 0.9))
    for k in range(9):
        s = int(SR * (k * 0.09 + rng.uniform(0, 0.02)))
        c = tick() * 0.7
        out[s:s + len(c)] += c[: len(out) - s]
    return out


def ring():
    n = int(SR * 0.9)
    t = np.arange(n) / SR
    gate = ((t * 20) % 1 < 0.5).astype(float)
    y = (np.sin(2 * np.pi * 900 * t) + np.sin(2 * np.pi * 1100 * t)) * gate * env(n, 0.01, 0.5)
    return y * 0.06


FX = {"whoosh": whoosh, "pop": pop, "thud": thud, "beep": beep, "tick": tick, "ding": ding, "paper": paper, "type": typing, "ring": ring}


def bed(kind, dur):
    n = int(SR * dur)
    t = np.arange(n) / SR
    if kind == "wind":
        x = lowpass(rng.normal(0, 1, n), 40)
        lfo = 0.6 + 0.4 * np.sin(2 * np.pi * 0.13 * t) * np.sin(2 * np.pi * 0.05 * t + 1)
        y = x * lfo
        y = y / (np.abs(y).max() + 1e-9) * 0.10
        base = 0
    else:
        y = np.zeros(n)
    chords = {
        "mystery": [(110, 130.8, 164.8), (98, 116.5, 146.8), (87.3, 103.8, 130.8), (98, 123.5, 146.8)],
        "tense": [(73.4, 87.3, 110), (69.3, 82.4, 103.8), (65.4, 77.8, 98), (69.3, 87.3, 103.8)],
        "light": [(130.8, 164.8, 196), (110, 138.6, 164.8), (116.5, 146.8, 174.6), (98, 123.5, 146.8)],
        "wind": [(73.4, 110, 146.8), (65.4, 98, 130.8)],
    }[kind]
    seg = 4.0
    pad = np.zeros(n)
    for i in range(int(dur / seg) + 1):
        ch = chords[i % len(chords)]
        s0 = int(i * seg * SR)
        m = min(n - s0, int(seg * 1.25 * SR))
        if m <= 0:
            break
        tt = np.arange(m) / SR
        e = np.minimum(1, tt / 1.2) * np.minimum(1, (seg * 1.25 - tt) / 1.2)
        w = sum(np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * 2 * f * tt + 0.5) for f in ch)
        pad[s0:s0 + m] += w * e
    pad = pad / (np.abs(pad).max() + 1e-9) * (0.05 if kind != "wind" else 0.035)
    if kind == "light":
        # pulso suave
        pulse = np.sin(2 * np.pi * 523 * t) * (np.exp(-((t % 0.5) / 0.05))) * 0.012
        pad += pulse
    y = y + pad
    fade = np.minimum(1, np.minimum(t / 1.0, (dur - t) / 1.5))
    return y * fade


def read_wav(path):
    with wave.open(path) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
        if w.getnchannels() == 2:
            a = a.reshape(-1, 2).mean(1)
    return a


def mix(voice_mp3, tempo, sfx, kind, dur, out_wav):
    tmp = out_wav + ".voice.wav"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", voice_mp3, "-af",
                    f"atempo={tempo},highpass=f=70,acompressor=threshold=-18dB:ratio=3:attack=5:release=80,loudnorm=I=-15:TP=-1.5:LRA=9",
                    "-ar", str(SR), "-ac", "1", tmp], check=True)
    v = read_wav(tmp)
    n = int(SR * dur)
    out = np.zeros(n)
    out[: min(n, len(v))] += v[:n] * 1.0
    b = bed(kind, dur)
    # ducking: baja la música cuando hay voz
    ve = np.abs(np.concatenate([v, np.zeros(max(0, n - len(v)))]))[:n]
    ve = lowpass(ve, 4410)
    duck = 1 - 0.45 * np.clip(ve / (ve.max() + 1e-9) * 3, 0, 1)
    out += b * duck
    last = {}
    for name, t in sfx:
        if t is None or t < 0 or t >= dur:
            continue
        if name in last and t - last[name] < 0.15:
            continue
        last[name] = t
        y = FX[name]()
        s = int(t * SR)
        m = min(len(y), n - s)
        out[s:s + m] += y[:m] * 0.85
    peak = np.abs(out).max()
    if peak > 0.97:
        out *= 0.97 / peak
    with wave.open(out_wav, "w") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((out * 32767).astype(np.int16).tobytes())
