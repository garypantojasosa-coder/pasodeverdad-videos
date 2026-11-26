import json, sys
from faster_whisper import WhisperModel
m = WhisperModel("small", device="cpu", compute_type="int8")
import numpy as np; a = np.fromfile(sys.argv[1], dtype=np.float32)
segs, _ = m.transcribe(a, language="es", word_timestamps=True, beam_size=5)
out = [{"text": w.word.strip(), "start": round(w.start,3), "end": round(w.end,3)} for s in segs for w in s.words]
json.dump(out, open(sys.argv[2], "w"), ensure_ascii=False); print(len(out), out[-1])
