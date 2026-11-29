"""prep_voice.py VID : cut story from the long voice, humanize, fit to <=73 s, transcribe, align to script -> final_timings/VID.json + workf/VID/voice.wav"""
import sys, os, json, re, random, subprocess, unicodedata, difflib, numpy as np
VID = sys.argv[1]; L = "/home/claude/lv"; D = os.path.dirname(os.path.abspath(__file__)); SR = 44100
TARGET = float(json.load(open(f"{D}/scripts.json"))[VID].get("target", 54.0))
SRC = f"{D}/voice/{VID}.mp3"
os.makedirs(f"{D}/work/{VID}", exist_ok=True); os.makedirs(f"{D}/timings", exist_ok=True)
y = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", SRC, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
nz = np.where(np.abs(y) > 0.003)[0]; y = y[max(0, nz[0] - int(.05*SR)): nz[-1] + int(.3*SR)]
MINT = float(json.load(open(f"{D}/scripts.json"))[VID].get("min_tempo", 1.0))
tempo = max(MINT, min(1.12, (len(y)/SR)/TARGET))
FX = (f"atempo={tempo:.4f},highpass=f=70,equalizer=f=170:t=q:w=1:g=1.5,"
      "deesser=i=0.25,acompressor=threshold=-21dB:ratio=2:attack=10:release=150:makeup=1.5,loudnorm=I=-16:TP=-1.5")
vw = f"{D}/work/{VID}/voice.wav"
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", FX, "-ar", str(SR), "-c:a", "pcm_s16le", vw], input=y.tobytes(), check=True)
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", vw], capture_output=True, text=True).stdout)
# transcribe final voice
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", vw, "-ac", "1", "-ar", "16000", "-f", "f32le", f"/tmp/{VID}.f32"], check=True)
try:
    subprocess.run(["python3", f"{D}/wh.py", f"/tmp/{VID}.f32", f"/tmp/{VID}_wh.json"], check=True, capture_output=True, timeout=900)
    wh = json.load(open(f"/tmp/{VID}_wh.json"))
except Exception as e:  # fallback sin whisper: reparte palabras por longitud dentro de los tramos con voz
    print("whisper no disponible, uso reparto aproximado:", e)
    a = np.fromfile(f"/tmp/{VID}.f32", dtype=np.float32); fr = 160; en = np.sqrt(np.convolve(a**2, np.ones(fr)/fr, "same")[::fr])
    voiced = en > max(0.01, en.max()*0.06); t = np.arange(len(voiced))*fr/16000
    sw0 = [w for b in json.load(open(f"{D}/scripts.json"))[VID]["beats"] for w in b.split()]
    tv = t[voiced]; L = np.array([len(w) + 2 for w in sw0], float); cum = np.concatenate([[0], np.cumsum(L)])/L.sum()
    idx = (cum*(len(tv) - 1)).astype(int); wh = [{"text": w, "start": float(tv[idx[i]]), "end": float(tv[max(idx[i], idx[i+1] - 1)])} for i, w in enumerate(sw0)]
script = json.load(open(f"{D}/scripts.json"))[VID]
sw = [t for b in script["beats"] for t in b.split()]
def n(s): s = unicodedata.normalize("NFD", s.lower()); return re.sub(r"[^a-z0-9ñ]", "", "".join(c for c in s if unicodedata.category(c) != "Mn"))
A = [n(x) for x in sw]; B = [n(x["text"]) for x in wh]; T = [None]*len(sw)
for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, A, B, autojunk=False).get_opcodes():
    if tag == "equal":
        for k in range(i2 - i1): T[i1 + k] = (wh[j1 + k]["start"], wh[j1 + k]["end"])
    elif tag == "replace" and j2 > j1:
        t0, t1 = wh[j1]["start"], wh[j2 - 1]["end"]; Ln = i2 - i1
        for k in range(Ln): T[i1 + k] = (t0 + (t1 - t0)*k/Ln, t0 + (t1 - t0)*(k + 1)/Ln)
for i in range(len(T)):
    if T[i] is None:
        p = T[i - 1][1] if i else 0; j = i
        while j < len(T) and T[j] is None: j += 1
        nx = T[j][0] if j < len(T) else dur; T[i] = (p, nx)
words = [{"text": t, "start": round(float(s), 3), "end": round(float(e), 3)} for t, (s, e) in zip(sw, T)]
beats, k = [], 0
for b in script["beats"]:
    nwd = len(b.split()); beats.append({"text": b, "start": words[k]["start"], "end": words[k + nwd - 1]["end"]}); k += nwd
json.dump({"beats": beats, "dur": round(dur, 2), "words": words}, open(f"{D}/timings/{VID}.json", "w"), ensure_ascii=False)
print(VID, "tempo %.3f" % tempo, "voice %.1fs" % dur)
