import sys, os, subprocess
from videos3 import *
import audiofx

n = int(sys.argv[1])
mode = sys.argv[2] if len(sys.argv) > 2 else "full"
toks, dur, scenes, sfx, kind = VIDEOS[n]()
subs = Subs(chunk_tokens(toks))
ov = None
if n in HOOK:
    subs.chunks = [c for c in subs.chunks if c['s'] >= HOOK[n]['t'] - 0.1]
    ov = hook_overlay(HOOK[n])
os.makedirs("out", exist_ok=True)
if mode == "stills":
    times = [float(x) for x in sys.argv[3].split(",")]
    ims = []
    for t in times:
        f = render_still(scenes, subs, t, chip=CHIP[n], overlay=ov)
        ims.append(f.convert("RGB").resize((360, 640)))
    sheet = Image.new("RGB", (360 * len(ims), 640))
    for i, im in enumerate(ims):
        sheet.paste(im, (360 * i, 0))
    sheet.save(f"out/stills{n}.jpg", quality=80)
    print("scenes", [(round(s.t0, 2)) for s in scenes], "dur", round(dur, 2))
    sys.exit()
# auto: whoosh en cada cambio de escena
for s in scenes[1:]:
    sfx.append(("whoosh", s.t0))
rc = render_video(f"v{n}", scenes, subs, dur, "out", chip=CHIP[n], overlay=ov)
assert rc == 0
audiofx.mix(f"audio/v{n}.mp3", TEMPO[n], sfx, kind, dur, f"out/v{n}.wav")
tmp = f"out/v{n}_final.tmp.mp4"
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f"out/v{n}_video.mp4", "-i", f"out/v{n}.wav", "-map", "0:v", "-map", "1:a",
                "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", tmp], check=True)
os.replace(tmp, f"out/v{n}_final.mp4")
print("OK", n)
