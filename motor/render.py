"""python3 render.py VID [preview t1 t2 ...] | [part N M]   -> work/VID/shot_XX.mp4 (+ preview jpgs)"""
import sys, os, json, math, random, importlib, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); pass
from PIL import Image
from engine import W, H, FPS, clamp, ease, eout, Particles, flash
from pvlib import make_groups, captions, brand

D = os.path.dirname(os.path.abspath(__file__))
VID = sys.argv[1]
TM = json.load(open(f"{D}/timings/{VID}.json"))
story = importlib.import_module("story_" + VID.split("_", 1)[1])
WORDS = TM["words"]; BEATS = TM["beats"]; DUR = TM["dur"] + getattr(story, "TAIL", 1.0)
GROUPS = make_groups(WORDS)
import pvlib as _pv
_pv.KEYWORDS = set(_pv._kn(k) for k in getattr(story, 'KEYWORDS', []))
NOCAP = os.environ.get("NOCAP") == "1"

def shot_spans():
    spans = []
    for i, sh in enumerate(story.SHOTS):
        b = sh["beat"]; t0 = 0.0 if i == 0 else BEATS[b]["start"] - .12
        if "at" in sh: t0 = sh["at"]
        spans.append(t0)
    out = []
    for i, sh in enumerate(story.SHOTS):
        t1 = spans[i+1] if i+1 < len(spans) else DUR
        out.append((spans[i], t1, sh))
    return out
SPANS = shot_spans()

class Ctx:
    def __init__(s, sh, t0, t1):
        s.sh, s.t0, s.t1, s.T = sh, t0, t1, t1 - t0; s.store = {}
        s.bw = [x for x in WORDS if t0 - .25 <= x["start"] < t1]
    def w(s, k, end=False):
        """time (local to shot) of k-th word of this beat (negative k from end)."""
        x = s.bw[k]; return (x["end"] if end else x["start"]) - s.t0
    def wf(s, frag, end=False, nth=0):
        """local time of first word containing fragment."""
        c = 0
        for x in s.bw:
            if frag.lower() in x["text"].lower():
                if c == nth: return (x["end"] if end else x["start"]) - s.t0
                c += 1
        raise KeyError(frag)
    def P(s, name):
        if name not in s.store: s.store[name] = Particles()
        return s.store[name]

def camera(img, z, fx, fy, sx=0, sy=0):
    if z <= 1.001 and not sx and not sy: return img
    z = max(1.0, z); cw, ch = W/z, H/z
    x0 = clamp(fx - cw/2 + sx, 0, W - cw); y0 = clamp(fy - ch/2 + sy, 0, H - ch)
    return img.crop((int(x0), int(y0), int(x0 + cw), int(y0 + ch))).resize((W, H), Image.BILINEAR)

def frame(ctx, lt):
    img = Image.new("RGBA", (W, H), (0, 0, 0, 255))
    ctx.lt = lt; ctx.t = ctx.t0 + lt; ctx.cam = [1.0 + .05*lt/max(1, ctx.T), W/2, H/2]; ctx.shake = 0
    ctx.sh["draw"](img, ctx, lt)
    z, fx, fy = ctx.cam
    cut = ctx.sh.get("cut", "punch")
    if cut == "punch": z += .07*math.exp(-lt*9)
    sh = ctx.shake; sx, sy = (random.uniform(-sh, sh), random.uniform(-sh, sh)) if sh else (0, 0)
    img = camera(img, z, fx, fy, sx, sy)
    if cut == "flash": flash(img, .85*math.exp(-lt*10))
    if cut == "white": flash(img, 1 - clamp(lt/.25))
    if not NOCAP and getattr(story, "HOOK", None):
        from extra import hook_overlay
        hook_overlay(img, ctx.t, story.HOOK)
    if not NOCAP and ctx.t > getattr(story, "HOOK_T", 0): captions(img, ctx.t, GROUPS, TM["dur"])
    brand(img)
    return img.convert("RGB")

def render_shot(i):
    t0, t1, sh = SPANS[i]; ctx = Ctx(sh, t0, t1)
    n0 = round(t0*FPS); n1 = round(t1*FPS)
    out = f"{D}/work/{VID}/shot_{i:02d}.mp4"; tmp = out[:-4] + "_tmp.mp4"
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                          "-c:v", "libx264", "-preset", "veryfast", "-crf", "19", "-pix_fmt", "yuv420p", tmp], stdin=subprocess.PIPE)
    for n in range(n0, n1):
        lt = n/FPS - t0
        p.stdin.write(frame(ctx, lt).tobytes())
        for ps in ctx.store.values():
            if isinstance(ps, Particles): ps.step(1/FPS)
    p.stdin.close(); p.wait(); os.replace(tmp, out)
    print("shot", i, "done", flush=True)

if __name__ == "__main__":
    os.makedirs(f"{D}/work/{VID}", exist_ok=True)
    mode = sys.argv[2] if len(sys.argv) > 2 else "all"
    if mode == "preview":
        ts = [float(x) for x in sys.argv[3:]]; ims = []
        for t in ts:
            i = max(k for k, (a, b, s) in enumerate(SPANS) if a <= t)
            a, b, sh = SPANS[i]; ctx = Ctx(sh, a, b)
            # warm particles
            for n in range(round(a*FPS), round(t*FPS)):
                ctx.lt = n/FPS - a; ctx.t = n/FPS
                for ps in ctx.store.values(): ps.step(1/FPS)
            ims.append(frame(ctx, t - a))
        tw, th = (W//4, H//4) if W > H else (360, 640); cols = min(4 if W > H else 6, len(ims)); rows = (len(ims) + cols - 1)//cols
        sheet = Image.new("RGB", (cols*tw, rows*th))
        for k, im in enumerate(ims): sheet.paste(im.resize((tw, th)), ((k % cols)*tw, (k//cols)*th))
        sheet.save(f"/tmp/prev_{VID}.jpg"); print("preview ok")
    elif mode == "part":
        N, M = int(sys.argv[3]), int(sys.argv[4])
        for i in range(len(SPANS)):
            if i % M == N: render_shot(i)
    elif mode == "shots":
        for i in sys.argv[3:]: render_shot(int(i))
    else:
        for i in range(len(SPANS)): render_shot(i)
    sfx = []
    for k, (a, b, sh) in enumerate(SPANS):
        cx = Ctx(sh, a, b)
        if k: sfx.append([a, "swish", .5])
        for x in sh.get("sfx", lambda c: [])(cx): sfx.append([a + x[0], x[1], x[2] if len(x) > 2 else 1.0])
    json.dump({"dur": DUR, "mood": getattr(story, "MOOD", "mystery"), "shots": [[a, b] for a, b, s in SPANS], "sfx": sfx},
              open(f"{D}/work/{VID}/timeline.json", "w"))
