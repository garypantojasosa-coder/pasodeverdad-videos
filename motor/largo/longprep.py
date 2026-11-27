import json, subprocess, numpy as np, os, re, unicodedata, difflib
SR = 44100; D = "/home/claude/pv2"; VID = "20_largo"
parts = json.load(open("parts.json"))
GAPS = [4.5, 2.0, 2.0, 2.0, 2.0, 2.0, 0]  # silence after each part
segs = []; offs = []; t = 0.0
for i in range(7):
    y = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", f"v/p{i}.mp3", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
    nz = np.where(np.abs(y) > 0.003)[0]; y = y[max(0, nz[0] - int(.05*SR)): nz[-1] + int(.3*SR)]
    offs.append(t); segs.append(y); t += len(y)/SR
    g = np.zeros(int(GAPS[i]*SR), np.float32); segs.append(g); t += GAPS[i]
full = np.concatenate(segs)
FX = "highpass=f=70,equalizer=f=170:t=q:w=1:g=1.5,deesser=i=0.25,acompressor=threshold=-21dB:ratio=2:attack=10:release=150:makeup=1.5,loudnorm=I=-16:TP=-1.5"
os.makedirs(f"{D}/work/{VID}", exist_ok=True); vw = f"{D}/work/{VID}/voice.wav"
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", FX, "-ar", str(SR), "-c:a", "pcm_s16le", vw], input=full.tobytes(), check=True)
dur = len(full)/SR
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", vw, "-ac", "1", "-ar", "16000", "-f", "f32le", f"/tmp/{VID}.f32"], check=True)
subprocess.run(["python3", f"{D}/wh.py", f"/tmp/{VID}.f32", f"/tmp/{VID}_wh.json"], check=True, capture_output=True)
wh = json.load(open(f"/tmp/{VID}_wh.json"))
beats_txt = [b for p in parts for b in p]
sw = [w for b in beats_txt for w in b.split()]
def n(s): s = unicodedata.normalize("NFD", s.lower()); return re.sub(r"[^a-z0-9ñ]", "", "".join(c for c in s if unicodedata.category(c) != "Mn"))
A = [n(x) for x in sw]; B = [n(x["text"]) for x in wh]; T = [None]*len(sw)
for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, A, B, autojunk=False).get_opcodes():
    if tag == "equal":
        for k in range(i2 - i1): T[i1 + k] = (wh[j1 + k]["start"], wh[j1 + k]["end"])
    elif tag == "replace" and j2 > j1:
        t0, t1 = wh[j1]["start"], wh[j2 - 1]["end"]; L = i2 - i1
        for k in range(L): T[i1 + k] = (t0 + (t1 - t0)*k/L, t0 + (t1 - t0)*(k + 1)/L)
for i in range(len(T)):
    if T[i] is None:
        p = T[i - 1][1] if i else 0; j = i
        while j < len(T) and T[j] is None: j += 1
        nx = T[j][0] if j < len(T) else dur; T[i] = (p, nx)
words = [{"text": w, "start": round(float(s), 3), "end": round(float(e), 3)} for w, (s, e) in zip(sw, T)]
beats, k = [], 0; part_of = []
for pi, p in enumerate(parts):
    for b in p:
        nw = len(b.split()); beats.append({"text": b, "start": words[k]["start"], "end": words[k + nw - 1]["end"], "part": pi}); k += nw
json.dump({"beats": beats, "dur": round(dur, 2), "words": words, "part_start": offs}, open(f"{D}/timings/{VID}.json", "w"), ensure_ascii=False)
print("dur", round(dur, 1), "beats", len(beats), "parts", [round(o, 1) for o in offs])
