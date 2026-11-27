"""PASÓ DE VERDAD v2 — motor de animación estilo papel recortado.
Uso: una historia define SHOTS = [(beat_idx, draw_fn), ...]; render.py los monta con voz, captions y sonido."""
import math, random, json, os, sys, functools
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops

import os as _os
LAND = _os.environ.get("PV_FMT") == "land"
W, H, FPS = (1920, 1080, 30) if LAND else (1080, 1920, 30)
GF = "/usr/share/fonts/truetype/google-fonts/ofl/"
_F = {}
def anton(s):
    k = ("a", s)
    if k not in _F: _F[k] = ImageFont.truetype(GF + "anton/Anton-Regular.ttf", int(s))
    return _F[k]
def mont(s, wt="Bold"):
    k = ("m", s, wt)
    if k not in _F:
        f = ImageFont.truetype(GF + "montserrat/Montserrat[wght].ttf", int(s)); f.set_variation_by_name(wt); _F[k] = f
    return _F[k]
def serif(s):
    k = ("s", s)
    if k not in _F:
        f = ImageFont.truetype(GF + "bitter/Bitter[wght].ttf", int(s))
        try: f.set_variation_by_name("Bold")
        except Exception: pass
        _F[k] = f
    return _F[k]

def clamp(x, a=0., b=1.): return max(a, min(b, x))
def ease(x): x = clamp(x); return x*x*(3-2*x)
def eout(x): x = clamp(x); return 1 - (1-x)**3
def back(x):
    x = clamp(x); c = 1.7; return 1 + (c+1)*(x-1)**3 + c*(x-1)**2
def lerp(a, b, k): return a + (b-a)*k
def pop(lt, t0, d=.3): return back((lt - t0)/d) if lt >= t0 else 0.
def wob(t, f=1.0, a=1.0, ph=0): return math.sin(t*f*2*math.pi + ph)*a

# ------------------------------------------------------------------ paper look
PAPER = (255, 251, 240)
def cutout(layer, border=6, shadow=(10, 14), blur=9, salpha=95):
    a = layer.split()[3]
    b = a.filter(ImageFilter.MaxFilter(border*2+1)) if border > 0 else a
    out = Image.new("RGBA", (layer.width + 40, layer.height + 40), (0, 0, 0, 0))
    if salpha:
        sh = Image.new("RGBA", layer.size, (50, 30, 15, 0)); sh.putalpha(b.point(lambda v: v*salpha//255))
        out.alpha_composite(sh.filter(ImageFilter.GaussianBlur(blur)) if blur else sh, (20 + shadow[0], 20 + shadow[1]))
    wb = Image.new("RGBA", layer.size, PAPER + (0,)); wb.putalpha(b); out.alpha_composite(wb, (20, 20))
    out.alpha_composite(layer, (20, 20))
    return out
_NZ = {}
def tex(im, amt=18, seed=3):
    key = (im.size, seed)
    if key not in _NZ:
        rng = np.random.default_rng(seed)
        n = rng.normal(0, 1, (im.height//4+1, im.width//4+1))
        _NZ[key] = ((np.asarray(Image.fromarray(np.uint8(np.clip(128 + n*40, 0, 255))).resize(im.size, Image.BICUBIC)).astype(np.int16) - 128))
    arr = np.asarray(im).copy().astype(np.int16)
    arr[..., :3] = np.clip(arr[..., :3] + (_NZ[key]*amt//128)[..., None], 0, 255)
    return Image.fromarray(arr.astype(np.uint8), "RGBA")

class Canvas:
    """supersampled drawing canvas; coordinates in output px."""
    def __init__(s, w, h, ss=2): s.w, s.h, s.k = w, h, ss; s.im = Image.new("RGBA", (int(w*ss), int(h*ss))); s.d = ImageDraw.Draw(s.im)
    def P(s, pts): return [(x*s.k, y*s.k) for x, y in pts]
    def B(s, b): return [v*s.k for v in b]
    def ell(s, b, c): s.d.ellipse(s.B(b), fill=c)
    def circ(s, x, y, r, c): s.d.ellipse(s.B((x-r, y-r, x+r, y+r)), fill=c)
    def rect(s, b, c, r=0):
        if r: s.d.rounded_rectangle(s.B(b), r*s.k, fill=c)
        else: s.d.rectangle(s.B(b), fill=c)
    def poly(s, pts, c): s.d.polygon(s.P(pts), fill=c)
    def line(s, pts, c, w): s.d.line(s.P(pts), fill=c, width=max(1, int(w*s.k)), joint="curve")
    def cap(s, a, b, w, c):
        s.line([a, b], c, w); s.circ(a[0], a[1], w/2, c); s.circ(b[0], b[1], w/2, c)
    def arc(s, b, a0, a1, c, w): s.d.arc(s.B(b), a0, a1, fill=c, width=max(1, int(w*s.k)))
    def chord(s, b, a0, a1, c): s.d.chord(s.B(b), a0, a1, fill=c)
    def text(s, xy, txt, f, c, anchor="la"):
        f2 = f.font_variant(size=int(f.size*s.k)) if hasattr(f, "font_variant") else f
        s.d.text((xy[0]*s.k, xy[1]*s.k), txt, font=f2, fill=c, anchor=anchor)
    def done(s): return s.im.resize((int(s.w), int(s.h)), Image.LANCZOS) if s.k != 1 else s.im

_CACHE = {}
def cached(fn):
    @functools.wraps(fn)
    def w(*a, **k):
        key = (fn.__name__, a, tuple(sorted(k.items())))
        if key not in _CACHE: _CACHE[key] = fn(*a, **k)
        return _CACHE[key]
    return w

def paper_sprite(w, h, draw, border=6, shadow=(10, 14), seed=1, texamt=16, salpha=95):
    c = Canvas(w, h); draw(c); return cutout(tex(c.done(), texamt, seed), border, shadow, salpha=salpha)

def put(img, spr, x, y, sc=1.0, rot=0, alpha=1.0, anchor="c"):
    """paste sprite centered (anchor c) or bottom-centered (anchor b) at x,y."""
    if spr is None: return
    if sc != 1.0:
        if sc <= 0.01: return
        spr = spr.resize((max(1, int(spr.width*sc)), max(1, int(spr.height*sc))), Image.BILINEAR)
    if rot: spr = spr.rotate(rot, expand=True, resample=Image.BICUBIC)
    if alpha < 1:
        if alpha <= 0: return
        a = spr.split()[3].point(lambda v: int(v*alpha)); spr = spr.copy(); spr.putalpha(a)
    ox = int(x - spr.width/2); oy = int(y - spr.height/2) if anchor == "c" else int(y - spr.height + 20)
    img.alpha_composite(spr, (ox, oy)) if (0 <= ox and 0 <= oy and ox + spr.width <= img.width and oy + spr.height <= img.height) else _paste_clip(img, spr, ox, oy)
def _paste_clip(img, spr, ox, oy):
    x0, y0 = max(0, ox), max(0, oy); x1, y1 = min(img.width, ox + spr.width), min(img.height, oy + spr.height)
    if x1 <= x0 or y1 <= y0: return
    img.alpha_composite(spr.crop((x0-ox, y0-oy, x1-ox, y1-oy)), (x0, y0))

# ------------------------------------------------------------------ backgrounds
@cached
def grad(top, bot, w=W, h=H):
    a = np.linspace(0, 1, h)[:, None, None]
    g = (np.array(top)[None, None] + (np.array(bot) - np.array(top))[None, None]*a).repeat(w, 1)
    return Image.fromarray(g.astype(np.uint8)).convert("RGBA")

@cached
def cloud(sc=1.0, col=(240, 240, 248), seed=1):
    r = random.Random(seed); w, h = int(520*sc), int(260*sc)
    def dr(c):
        for _ in range(7):
            cx = r.uniform(.2, .8)*w; cy = r.uniform(.45, .7)*h; rr = r.uniform(.16, .26)*w
            c.ell((cx-rr, cy-rr*.75, cx+rr, cy+rr*.75), col)
        c.rect((.12*w, .55*h, .88*w, .88*h), col, 50*sc)
    return paper_sprite(w, h, dr, seed=seed, texamt=12)

@cached
def hills(col, base, amp, n, ph, seed, extra=500):
    ww = W + extra*2
    def dr(c):
        pts = [(0, H)]
        for i in range(n*4+1):
            x = ww*i/(n*4); u = i/4
            pts.append((x, base - amp*.5*math.sin(u*1.7 + ph) - amp*.5*math.cos(u*.9 + ph*2)))
        pts.append((ww, H)); c.poly(pts, col)
    c = Canvas(ww, H, 1); dr(c); return cutout(tex(c.done(), 16, seed), 6, (0, -8), blur=12, salpha=60)

@cached
def tree(h, col=(46, 96, 62), seed=1):
    w = int(h*.56)
    def dr(c):
        c.rect((w*.44, h*.78, w*.56, h), (96, 66, 42))
        for i in range(3):
            y0 = h*(.04 + i*.22); y1 = h*(.44 + i*.2); hw = w*(.28 + i*.11)
            c.poly([(w/2, y0), (w/2-hw, y1), (w/2+hw, y1)], col)
    return paper_sprite(w, h, dr, seed=seed)

@cached
def bush(w, col=(70, 130, 70), seed=1):
    h = int(w*.5)
    def dr(c):
        for i in range(5): c.circ(w*(.18 + i*.16), h*.62 - (i % 2)*h*.12, w*.17, col)
        c.rect((w*.05, h*.6, w*.95, h), col, 20)
    return paper_sprite(w, h, dr, seed=seed)

@cached
def stars_layer(seed=4, n=150):
    im = Image.new("RGBA", (W, H)); d = ImageDraw.Draw(im); r = random.Random(seed)
    for _ in range(n):
        x, y, s = r.uniform(0, W), r.uniform(0, H), r.uniform(1.5, 4.5)
        d.ellipse((x-s, y-s, x+s, y+s), fill=(255, 250, 220, r.randint(120, 255)))
    return im

def sky(img, top=(120, 180, 230), bot=(220, 236, 245)): img.alpha_composite(grad(top, bot))

def landscape(img, pan=0, t=0, sky_cols=((120, 180, 230), (225, 238, 240)), green=True, clouds=True, trees=True):
    sky(img, *sky_cols)
    if clouds:
        for i, (x, y, sc, sp) in enumerate(((60, 220, 1.0, 8), (640, 330, .8, 12), (980, 160, .7, 6))):
            put(img, cloud(sc, (248, 248, 252), i+1), (x + t*sp + pan*.1) % (W + 500) - 250, y)
    cols = ((150, 180, 140), (110, 160, 90), (86, 140, 70)) if green else ((190, 170, 140), (170, 140, 110), (150, 120, 90))
    put(img, hills(cols[0], 1180, 150, 5, .3, 11), W/2 + pan*.25, H/2)
    if trees:
        for i, (x, y, h) in enumerate(((120, 1230, 330), (900, 1260, 280), (1280, 1300, 240), (-200, 1300, 300))):
            put(img, tree(h, (52, 100, 66), 21+i), x + pan*.5, y, anchor="b")
    put(img, hills(cols[1], 1400, 110, 4, 1.4, 12), W/2 + pan*.5, H/2)

def ground(img, pan=0, col=(86, 140, 70), y=1640):
    put(img, hills(col, y, 70, 6, 2.2, 13), W/2 + pan*1.0, H/2)

@cached
def room_bg(wall=(236, 214, 178), floor=(160, 112, 76), win=True, frame=True, seed=1):
    im = Image.new("RGBA", (W, H)); im.alpha_composite(grad(wall, tuple(int(v*.88) for v in wall)))
    d = ImageDraw.Draw(im)
    for x in range(0, W, 120): d.rectangle((x, 0, x+56, 1380), fill=tuple(int(v*.96) for v in wall) + (255,))  # wallpaper stripes
    fl = paper_sprite(W+40, 600, lambda c: c.rect((0, 0, W+40, 600), floor), border=0, shadow=(0, -6), seed=seed+5)
    im.alpha_composite(fl, (-40, 1340))
    d.rectangle((0, 1330, W, 1356), fill=(120, 84, 56, 255))
    if win:
        def dw(c):
            c.rect((0, 0, 360, 420), (110, 80, 56)); c.rect((22, 22, 338, 398), (170, 210, 235))
            c.rect((172, 22, 188, 398), (110, 80, 56)); c.rect((22, 202, 338, 218), (110, 80, 56))
        im.alpha_composite(paper_sprite(360, 420, dw, seed=seed+6), (640, 640))
        def cu(c):
            c.poly([(0, 0), (90, 0), (70, 470), (0, 470)], (200, 70, 60)); c.poly([(380, 0), (470, 0), (470, 470), (400, 470)], (200, 70, 60))
        im.alpha_composite(paper_sprite(470, 470, cu, seed=seed+7), (590, 610))
    if frame:
        def fr(c): c.rect((0, 0, 220, 170), (150, 110, 60)); c.rect((16, 16, 204, 154), (140, 190, 160)); c.poly([(16, 154), (90, 70), (150, 130), (204, 80), (204, 154)], (80, 130, 90))
        im.alpha_composite(paper_sprite(220, 170, fr, seed=seed+8), (150, 760))
    return im

def rain(img, t, n=90, seed=5, a=90):
    r = random.Random(seed); d = ImageDraw.Draw(img, "RGBA")
    for _ in range(n):
        x, y, v = r.uniform(0, W*1.3), r.uniform(0, H), r.uniform(900, 1300)
        yy = (y + t*v) % (H + 100) - 50; xx = (x - t*v*.18) % (W*1.3) - 100
        d.line((xx, yy, xx-8, yy+34), fill=(210, 220, 240, a), width=3)

# ------------------------------------------------------------------ overlays
@cached
def label(text, fg=(206, 50, 40), size=110, bg=PAPER, pad=36, rot=-2, font="anton"):
    f = anton(size) if font == "anton" else mont(size, "Black")
    tw = int(ImageDraw.Draw(Image.new("RGB", (1, 1))).textlength(text, font=f))
    w = min(1000, tw + pad*2)
    if tw + pad*2 > 1000:
        size = int(size*(1000 - pad*2)/tw); f = anton(size) if font == "anton" else mont(size, "Black"); tw = 1000 - pad*2
    h = int(size*1.25 + pad*.9)
    im = Image.new("RGBA", (w, h), bg + (255,)); d = ImageDraw.Draw(im)
    d.text((w/2, h/2 + size*.02), text, font=f, fill=fg, anchor="mm")
    s = cutout(tex(im, 10, 2), 0, (10, 14), 10)
    return s.rotate(rot, expand=True, resample=Image.BICUBIC) if rot else s

def show_label(img, lt, t0, text, x, y, fg=(206, 50, 40), size=110, rot=-2, t1=None, bg=PAPER, font="anton"):
    if lt < t0: return
    k = pop(lt, t0, .32)
    if t1 is not None and lt > t1: k *= max(0, 1 - (lt - t1)/.2)
    put(img, label(text, fg, size, bg, rot=rot, font=font), x, y, sc=k)

@cached
def stamp_spr(text="VERIFICADO", col=(200, 30, 30)):
    f = anton(120); tw = int(ImageDraw.Draw(Image.new("RGB", (1, 1))).textlength(text, font=f))
    im = Image.new("RGBA", (tw + 90, 200)); d = ImageDraw.Draw(im)
    d.rounded_rectangle((8, 8, tw + 82, 192), 22, outline=col + (235,), width=12)
    d.text(((tw + 90)/2, 100), text, font=f, fill=col + (235,), anchor="mm")
    # worn ink
    a = np.asarray(im).copy(); m = np.random.default_rng(3).random(a.shape[:2]) < .12; a[m, 3] = a[m, 3]//3
    return Image.fromarray(a).rotate(-12, expand=True, resample=Image.BICUBIC)

def show_stamp(img, lt, t0, x, y, text="VERIFICADO", col=(200, 30, 30)):
    if lt < t0: return
    k = clamp((lt - t0)/.18); sc = lerp(2.2, 1.0, eout(k))
    put(img, stamp_spr(text, col), x, y, sc=sc, alpha=k)

def counter_label(img, lt, t0, t1, v0, v1, x, y, fmt="{:,}", suffix="", size=120, fg=(206, 50, 40)):
    if lt < t0: return
    k = ease((lt - t0)/max(.01, t1 - t0)); v = v0 + (v1 - v0)*k
    txt = fmt.format(int(round(v))).replace(",", ".") + suffix
    s = pop(lt, t0, .3)
    put(img, label(txt, fg, size), x, y, sc=s)

@cached
def bubble_spr(text, size=64, w=None):
    f = mont(size, "ExtraBold"); tw = int(ImageDraw.Draw(Image.new("RGB", (1, 1))).textlength(text, font=f))
    bw = (w or tw + 80); bh = int(size*1.9)
    def dr(c):
        c.rect((0, 0, bw, bh), (255, 255, 255), bh//2); c.poly([(bw*.22, bh-4), (bw*.16, bh+50), (bw*.36, bh-4)], (255, 255, 255))
        c.text((bw/2, bh/2), text, f, (30, 30, 34), anchor="mm")
    return paper_sprite(bw, bh + 54, dr, border=4, shadow=(6, 8), texamt=6)

def show_bubble(img, lt, t0, text, x, y, size=64, t1=None):
    if lt < t0: return
    k = pop(lt, t0, .28)
    if t1 is not None and lt > t1: k *= max(0, 1 - (lt - t1)/.2)
    put(img, bubble_spr(text, size), x, y, sc=k)

@cached
def pin_spr(col=(220, 50, 45)):
    def dr(c): c.circ(40, 40, 36, col); c.poly([(10, 58), (70, 58), (40, 110)], col); c.circ(40, 40, 14, (255, 255, 255))
    return paper_sprite(80, 112, dr, border=4, shadow=(5, 7))

def location_card(img, lt, t0, place, sub=None, y=820):
    show_label(img, lt, t0, place, W/2, y, fg=(30, 30, 36), size=96, rot=-2)
    if sub: show_label(img, lt, t0 + .25, sub, W/2 + 80, y + 140, fg=(206, 50, 40), size=86, rot=2)

def name_card(img, lt, t0, name, sub=None, y=1560):
    show_label(img, lt, t0, name, W/2, y, fg=(30, 30, 36), size=92, rot=-1)
    if sub: show_label(img, lt, t0 + .2, sub, W/2, y + 130, fg=(206, 50, 40), size=70, rot=1)

# ------------------------------------------------------------------ FX
class Particles:
    def __init__(s): s.p = []
    def emit(s, x, y, n, sp, col, life, g=0, size=(6, 14), seed=0, ang=(0, 2*math.pi), grow=False):
        r = random.Random(seed)
        for _ in range(n):
            a = r.uniform(*ang); v = r.uniform(*sp)
            s.p.append([x, y, math.cos(a)*v, math.sin(a)*v, 0, life*r.uniform(.6, 1.2), col, g, r.uniform(*size), grow])
    def step(s, dt):
        for q in s.p: q[0] += q[2]*dt; q[1] += q[3]*dt; q[3] += q[7]*dt; q[4] += dt
        s.p = [q for q in s.p if q[4] < q[5]]
    def draw(s, img):
        d = ImageDraw.Draw(img, "RGBA")
        for x, y, vx, vy, age, life, col, g, sz, grow in s.p:
            k = 1 - age/life; r = sz*(1 + age*2.2) if grow else sz*max(.2, k)
            d.ellipse((x-r, y-r, x+r, y+r), fill=col[:3] + (int(col[3]*k),))

def burst(img, x, y, r, k, cols=((255, 210, 60), (255, 140, 40), (230, 60, 40)), n=14, seed=1):
    """paper explosion star; k 0..1 growth."""
    if k <= 0: return
    rr = random.Random(seed)
    for ci, col in enumerate(cols):
        R = r*k*(1 - ci*.25); pts = []
        for i in range(n*2):
            a = i*math.pi/n + rr.uniform(-.1, .1); q = R if i % 2 == 0 else R*.55
            pts.append((x + math.cos(a)*q, y + math.sin(a)*q))
        d = ImageDraw.Draw(img, "RGBA"); d.polygon(pts, fill=col + (255,))
        if ci == 0: d.line(pts + [pts[0]], fill=PAPER + (255,), width=8)

def flash(img, a, col=(255, 255, 250)):
    if a > 0: img.alpha_composite(Image.new("RGBA", (W, H), col + (int(255*clamp(a)),)))

def speedlines(img, t, cx, cy, a=1.0, n=40, seed=2):
    r = random.Random(seed); d = ImageDraw.Draw(img, "RGBA")
    for i in range(n):
        ang = r.uniform(0, 2*math.pi); r0 = r.uniform(380, 620) + (t*900 + i*37) % 200
        d.line((cx + math.cos(ang)*r0, cy + math.sin(ang)*r0, cx + math.cos(ang)*(r0+260), cy + math.sin(ang)*(r0+260)), fill=(255, 255, 255, int(140*a)), width=5)

def vignette(img, a=150):
    v = _vig()
    blk = Image.new("RGBA", (W, H), (0, 0, 0, 0)); blk.putalpha(v.point(lambda x: x*a//255)); img.alpha_composite(blk)
@functools.lru_cache(None)
def _vig():
    m = Image.new("L", (W, H), 0); ImageDraw.Draw(m).ellipse((-250, -150, W+250, H+150), fill=255)
    return ImageChops.invert(m.filter(ImageFilter.GaussianBlur(180)))

def bolt_pts(x0, y0, x1, y1, seed, n=10, amp=60):
    r = random.Random(seed)
    return [(x0 + (x1-x0)*i/n + (0 if i in (0, n) else r.uniform(-amp, amp)), y0 + (y1-y0)*i/n) for i in range(n+1)]

def dashed(img, p0, p1, k, col=(206, 50, 40), w=10, dash=34):
    d = ImageDraw.Draw(img, "RGBA"); L = math.hypot(p1[0]-p0[0], p1[1]-p0[1]); n = int(L*k/dash)
    for i in range(0, n, 2):
        a, b = i/ (L/dash), min(k, (i+1)/(L/dash))
        d.line((p0[0] + (p1[0]-p0[0])*a, p0[1] + (p1[1]-p0[1])*a, p0[0] + (p1[0]-p0[0])*b, p0[1] + (p1[1]-p0[1])*b), fill=col + (255,), width=w)

def arrow(img, p0, p1, k, col=(206, 50, 40), w=26):
    if k <= 0: return
    x1, y1 = lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k); a = math.atan2(y1 - p0[1], x1 - p0[0])
    c = Canvas(W, H, 1)
    c.cap(p0, (x1 - math.cos(a)*30, y1 - math.sin(a)*30), w, col + (255,))
    hx = [(x1 + math.cos(a)*30, y1 + math.sin(a)*30), (x1 + math.cos(a+2.4)*60, y1 + math.sin(a+2.4)*60), (x1 + math.cos(a-2.4)*60, y1 + math.sin(a-2.4)*60)]
    c.poly(hx, col + (255,))
    img.alpha_composite(cutout(c.done(), 5, (6, 8), 6), (-20, -20))
