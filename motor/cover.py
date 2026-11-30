"""NOCAP=1 python3 cover.py VID t "LINEA1|LINEA2" "PALABRA AMARILLA" OUTNAME"""
import os, sys, subprocess
os.environ["NOCAP"] = "1"
VID, t, lines, hl, out = sys.argv[1], float(sys.argv[2]), sys.argv[3].split("|"), sys.argv[4].split(","), sys.argv[5]
PILL = sys.argv[6] if len(sys.argv) > 6 else "HISTORIA REAL"  # rótulo de sección
sys.argv = [sys.argv[0], VID]
import render
from PIL import Image, ImageDraw
from engine import anton, mont, W, H
i = max(k for k, (a, b, s) in enumerate(render.SPANS) if a <= t); a, b, sh = render.SPANS[i]
ctx = render.Ctx(sh, a, b); img = render.frame(ctx, t - a).convert("RGBA")
ov = Image.new("RGBA", (W, H)); d = ImageDraw.Draw(ov)
for y in range(0, 1000): d.line((0, y, W, y), fill=(10, 10, 20, int(200*(1 - y/1000)**1.4)))
img.alpha_composite(ov); d = ImageDraw.Draw(img)
y = 300; f = anton(150)
for ln in lines:
    words = ln.split(" "); size = 150
    while d.textlength(ln, font=anton(size)) > W - 120: size -= 6
    f = anton(size); x = (W - d.textlength(ln, font=f))/2
    for w in words:
        col = (255, 206, 40) if any(h.strip().lower() in w.lower() for h in hl if h.strip()) else (255, 255, 255)
        d.text((x, y), w, font=f, fill=col, stroke_width=8, stroke_fill=(20, 20, 26)); x += d.textlength(w + " ", font=f)
    y += int(size*1.12)
pf = mont(40, "Black"); tw = d.textlength(PILL, font=pf)
d.rounded_rectangle((W/2 - tw/2 - 30, y + 30, W/2 + tw/2 + 30, y + 100), 35, fill=(206, 50, 40))
d.text((W/2, y + 65), PILL, font=pf, fill=(255, 255, 255), anchor="mm")
os.makedirs(os.path.join(os.path.dirname(os.path.abspath(__file__)), "covers"), exist_ok=True)
img.convert("RGB").save(os.path.join(os.path.dirname(os.path.abspath(__file__)), "covers", out + ".jpg"), quality=92); print("cover ok")
