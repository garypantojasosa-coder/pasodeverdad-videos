"""python3 draft_timings.py VID [palabras_por_segundo]  -> timings/VID.json + work/VID/voice.wav en silencio.
BORRADOR SIN VOZ: reparte las palabras del guion con el ritmo medio de Marcos (~2,75 palabras/s) para poder
animar y enseñar el video antes de gastar créditos. Cuando se apruebe, generar la voz y pasar prep.py (sobrescribe)."""
import sys, os, json, wave, numpy as np
VID = sys.argv[1]; RATE = float(sys.argv[2]) if len(sys.argv) > 2 else 2.75
D = os.path.dirname(os.path.abspath(__file__)); S = json.load(open(f"{D}/scripts.json"))[VID]
words = [w for b in S["beats"] for w in b.split()]
units = [len(w) + 4 for w in words]; base = len(words)/RATE
pause = [(.45 if w[-1] in ".?!…" else .18 if w[-1] in ",:;" else 0) for w in words]
speak = base - sum(pause); k = speak/sum(units)
t = 0.0; out = []
for w, u, p in zip(words, units, pause):
    d = u*k; out.append({"text": w, "start": round(t, 3), "end": round(t + d*.92, 3)}); t += d + p
dur = round(t, 2)
beats, i = [], 0
for b in S["beats"]:
    n = len(b.split()); beats.append({"text": b, "start": out[i]["start"], "end": out[i + n - 1]["end"]}); i += n
os.makedirs(f"{D}/timings", exist_ok=True); os.makedirs(f"{D}/work/{VID}", exist_ok=True)
json.dump({"beats": beats, "dur": dur, "words": out, "draft": True}, open(f"{D}/timings/{VID}.json", "w"), ensure_ascii=False)
with wave.open(f"{D}/work/{VID}/voice.wav", "w") as wf:
    wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(44100); wf.writeframes(np.zeros(int(dur*44100), np.int16).tobytes())
print(VID, "borrador", len(words), "palabras", dur, "s")
