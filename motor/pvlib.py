"""PASÓ DE VERDAD — librería de dibujo (estilo de la muestra violet.py)."""
import math, random
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

import os as _os
LAND = _os.environ.get("PV_FMT") == "land"
W, H, FPS = (1920, 1080, 30) if LAND else (1080, 1920, 30)
MF = "/usr/share/fonts/truetype/google-fonts/ofl/montserrat/Montserrat[wght].ttf"
_FC = {}
def font(size, wt="Bold"):
    size = max(12, int(size)); k = (size, wt)
    if k not in _FC:
        f = ImageFont.truetype(MF, size); f.set_variation_by_name(wt); _FC[k] = f
    return _FC[k]

def ease(x): x = max(0., min(1., x)); return x*x*(3-2*x)
def back(x):
    x = max(0., min(1., x)); c = 1.9; return 1 + (c+1)*(x-1)**3 + c*(x-1)**2
def clamp(x, a=0., b=1.): return max(a, min(b, x))

SKIN, SKIN_D = (240, 196, 164), (214, 160, 128)
HAIR, HAIR_D = (120, 72, 40), (90, 52, 28)
GREY, GREY_D = (196, 196, 204), (160, 160, 172)
NAVY, NAVY_D = (38, 52, 96), (26, 36, 70)
WHITE = (250, 248, 242); YEL = (255, 206, 60); ORANGE, ORANGE_D = (246, 112, 42), (206, 80, 28)
RED = (226, 64, 60); GREEN = (70, 190, 110); DARK = (20, 20, 26)

# ---------------------------------------------------------------- sprites
S = 3
class Pen:
    def __init__(self, w, h): self.im = Image.new("RGBA", (w*S, h*S), (0,0,0,0)); self.d = ImageDraw.Draw(self.im)
    def e(self, b, c): self.d.ellipse([v*S for v in b], fill=c)
    def r(self, b, rad, c): self.d.rounded_rectangle([v*S for v in b], rad*S, fill=c)
    def p(self, pts, c): self.d.polygon([(x*S, y*S) for x, y in pts], fill=c)
    def l(self, pts, c, w): self.d.line([(x*S, y*S) for x, y in pts], fill=c, width=int(w*S), joint="curve")
    def a(self, b, s0, s1, c, w): self.d.arc([v*S for v in b], s0, s1, fill=c, width=int(w*S))
    def done(self): return self.im.resize((self.im.width//S, self.im.height//S), Image.LANCZOS)

def with_shadow(spr, off=(0, 18), blur=18, alpha=90):
    a = spr.split()[3].point(lambda v: v*alpha//255)
    sh = Image.new("RGBA", spr.size, (0, 20, 30, 0)); sh.putalpha(a)
    pad = blur*3; base = Image.new("RGBA", (spr.width+pad*2, spr.height+pad*2), (0,0,0,0))
    base.paste(sh, (pad+off[0], pad+off[1]), sh); base = base.filter(ImageFilter.GaussianBlur(blur))
    base.alpha_composite(spr, (pad, pad)); return base

def face(p, cx, cy, r, eyes="closed", hair=(HAIR, HAIR_D), mouth="smile", bun=True):
    hc, hd = hair
    p.e([cx-r*1.08, cy-r*1.05, cx+r*1.08, cy+r*.55], hd)
    p.e([cx-r, cy-r, cx+r, cy+r], SKIN)
    p.e([cx-r*.95, cy-r*.15, cx+r*.95, cy+r], SKIN_D); p.e([cx-r*.93, cy-r*.98, cx+r*.93, cy+r*.9], SKIN)
    p.e([cx-r*1.02, cy-r*1.08, cx+r*1.02, cy-r*.15], hc)
    if bun:
        p.e([cx-r*.45, cy-r*1.55, cx+r*.45, cy-r*.75], hc)
        p.e([cx-r*.3, cy-r*1.45, cx+r*.1, cy-r*1.15], tuple(min(255, v+30) for v in hc))
    if eyes == "closed":
        for sx in (-1, 1): p.a([cx+sx*r*.42-r*.2, cy-r*.02, cx+sx*r*.42+r*.2, cy+r*.28], 200, 340, (60, 35, 25), r*.08)
    elif eyes == "sad":
        for sx in (-1, 1): p.a([cx+sx*r*.42-r*.2, cy+r*.02, cx+sx*r*.42+r*.2, cy+r*.3], 20, 160, (60, 35, 25), r*.08)
    else:
        for sx in (-1, 1):
            p.e([cx+sx*r*.4-r*.12, cy-r*.05, cx+sx*r*.4+r*.12, cy+r*.22], (45, 30, 25))
            p.e([cx+sx*r*.4-r*.02, cy-r*.02, cx+sx*r*.4+r*.06, cy+r*.06], (255, 255, 255))
    for sx in (-1, 1): p.e([cx+sx*r*.58-r*.17, cy+r*.28, cx+sx*r*.58+r*.17, cy+r*.42], (240, 140, 130, 150))
    if mouth == "smile": p.a([cx-r*.28, cy+r*.25, cx+r*.28, cy+r*.62], 20, 160, (150, 60, 50), r*.08)
    elif mouth == "flat": p.l([(cx-r*.18, cy+r*.55), (cx+r*.18, cy+r*.55)], (150, 60, 50), r*.07)
    elif mouth == "o": p.e([cx-r*.1, cy+r*.45, cx+r*.1, cy+r*.68], (130, 50, 45))
    elif mouth == "worried": p.a([cx-r*.22, cy+r*.5, cx+r*.22, cy+r*.8], 200, 340, (150, 60, 50), r*.07)

def violet_floating(buoy=True, arms_up=False):
    w, h = 560, 760; p = Pen(w, h); cx = w/2
    for sx in (-1, 1):
        if arms_up:
            p.l([(cx+sx*70, 300), (cx+sx*150, 170), (cx+sx*170, 60)], NAVY_D, 46); p.e([cx+sx*170-30, 30, cx+sx*170+30, 90], SKIN)
        else:
            p.l([(cx+sx*70, 300), (cx+sx*190, 220), (cx+sx*250, 150)], NAVY_D, 46); p.e([cx+sx*250-30, 120, cx+sx*250+30, 180], SKIN)
    p.p([(cx-85, 260), (cx+85, 260), (cx+150, 600), (cx-150, 600)], NAVY_D)
    p.p([(cx-80, 255), (cx+80, 255), (cx+140, 590), (cx-140, 590)], NAVY)
    p.p([(cx-55, 330), (cx+55, 330), (cx+85, 560), (cx-85, 560)], WHITE)
    p.r([cx-60, 255, cx+60, 300], 16, WHITE)
    for sx in (-1, 1): p.r([cx+sx*55-22, 590, cx+sx*55+22, 690], 12, SKIN); p.r([cx+sx*55-28, 670, cx+sx*55+28, 712], 14, (40, 30, 28))
    if buoy:
        p.e([cx-175, 345, cx+175, 505], ORANGE_D); p.e([cx-170, 335, cx+170, 492], ORANGE)
        p.e([cx-105, 370, cx+105, 455], (0, 0, 0, 0))
        for ang in (35, 145, 215, 325):
            a = math.radians(ang); x = cx+math.cos(a)*138; y = 414+math.sin(a)*62
            p.e([x-24, y-20, x+24, y+20], WHITE)
        p.p([(cx-80, 380), (cx+80, 380), (cx+95, 455), (cx-95, 455)], NAVY)
        p.p([(cx-50, 380), (cx+50, 380), (cx+60, 455), (cx-60, 455)], WHITE)
    face(p, cx, 175, 92)
    return p.done()

def portrait(kind="maid", eyes="open", mouth="smile", hair=(HAIR, HAIR_D), arms=None):
    w, h = 900, 1000; p = Pen(w, h); cx = w/2
    dress, dress_d = (NAVY, NAVY_D) if kind != "nurse" else ((236, 236, 230), (200, 204, 200))
    p.p([(cx-330, 1000), (cx-250, 640), (cx+250, 640), (cx+330, 1000)], dress_d)
    p.p([(cx-315, 1000), (cx-240, 655), (cx+240, 655), (cx+315, 1000)], dress)
    if kind == "nurse":
        p.p([(cx-130, 650), (cx, 770), (cx+130, 650)], (90, 110, 150))
        p.r([cx-26, 820, cx+26, 930], 6, RED); p.r([cx-55, 849, cx+55, 901], 6, RED)
    else:
        p.p([(cx-120, 650), (cx, 760), (cx+120, 650)], WHITE)
        p.e([cx-40, 735, cx+40, 800], (200, 40, 50)); p.e([cx-16, 750, cx+16, 785], (240, 90, 90))
    p.r([cx-60, 560, cx+60, 680], 30, SKIN_D)
    if kind == "nurse":   # veil behind head
        p.p([(cx-250, 260), (cx+250, 260), (cx+290, 700), (cx-290, 700)], (244, 244, 240))
    face(p, cx, 400, 230, eyes=eyes, mouth=mouth, hair=hair, bun=(kind != "nurse"))
    if kind == "nurse":
        p.r([cx-245, 150, cx+245, 250], 40, (250, 250, 248))
        p.r([cx-16, 168, cx+16, 232], 4, RED); p.r([cx-32, 184, cx+32, 216], 4, RED)
    if arms == "baby":
        p.e([cx-230, 700, cx+170, 960], (250, 246, 236)); p.e([cx-210, 715, cx+150, 940], (236, 228, 214))
        p.e([cx-170, 720, cx-20, 850], SKIN); p.a([cx-140, 770, cx-110, 790], 200, 340, (70, 40, 30), 5)
        p.a([cx-80, 770, cx-50, 790], 200, 340, (70, 40, 30), 5); p.e([cx-150, 805, cx-120, 825], (240, 150, 140, 160))
        p.l([(cx-300, 820), (cx-100, 930), (cx+160, 880)], dress_d, 80); p.e([cx+130, 840, cx+210, 910], SKIN)
    if arms == "brush":
        p.l([(cx+330, 1000), (cx+330, 820), (cx+300, 640)], dress_d, 90)
        p.e([cx+250, 580, cx+350, 680], SKIN)
    return p.done()

def toothbrush(sc=1.0):
    w, h = 520, 140; p = Pen(w, h)
    p.r([20, 55, 380, 95], 20, (90, 170, 230)); p.r([30, 62, 370, 74], 6, (160, 210, 245))
    p.r([370, 60, 500, 90], 10, (90, 170, 230))
    for x in range(385, 495, 14): p.r([x, 14, x+10, 64], 4, WHITE)
    return p.done()

def liner(kind="olympic"):
    w, h = 1500, 520; p = Pen(w, h)
    white_hull = kind == "britannic"
    for i, x in enumerate((470, 650, 830, 1010)):
        p.p([(x, 70), (x+95, 70), (x+105, 250), (x-10, 250)], (222, 170, 90))
        p.p([(x, 70), (x+95, 70), (x+97, 105), (x-2, 105)], (25, 22, 24))
        if i < 3: p.p([(x+60, 70), (x+95, 70), (x+105, 250), (x+70, 250)], (190, 140, 70))
    p.r([280, 240, 1260, 330], 10, (238, 234, 222)); p.r([280, 300, 1260, 330], 0, (210, 205, 190))
    hull = (240, 238, 230) if white_hull else (24, 22, 26)
    p.p([(60, 320), (1440, 320), (1395, 470), (130, 470)], hull)
    p.p([(110, 430), (1415, 430), (1395, 470), (130, 470)], (150, 36, 32))
    if white_hull:
        p.p([(80, 395), (1425, 395), (1418, 415), (90, 415)], (50, 150, 80))
        for x in (420, 1080):
            p.r([x-16, 335, x+16, 425], 4, RED); p.r([x-45, 364, x+45, 396], 4, RED)
    else:
        p.l([(70, 328), (1430, 328)], (240, 236, 226), 6)
    r = random.Random(4)
    for row, y in enumerate((262, 290, 360, 395)):
        if white_hull and row >= 2: continue
        for x in range(320 if row < 2 else 170, 1240 if row < 2 else 1370, 34):
            if r.random() < .8: p.e([x-7, y-7, x+7, y+7], (255, 214, 110))
    p.l([(560, 70), (300, 0), (1240, 0), (1080, 70)], (60, 60, 70), 3)
    return p.done()

def warship():
    w, h = 1100, 380; p = Pen(w, h)
    for x in (430, 600):
        p.p([(x, 60), (x+70, 60), (x+76, 220), (x-6, 220)], (92, 98, 108)); p.p([(x, 60), (x+70, 60), (x+71, 85), (x-1, 85)], (30, 30, 34))
    p.l([(330, 20), (330, 220)], (70, 74, 84), 8); p.l([(780, 30), (780, 220)], (70, 74, 84), 8)
    p.r([300, 200, 820, 260], 8, (150, 156, 166))
    p.p([(20, 250), (1000, 250), (1080, 330), (960, 350), (90, 350)], (112, 118, 130))
    p.p([(30, 300), (1040, 300), (1080, 330), (960, 350), (90, 350)], (84, 88, 100))
    for x in range(140, 920, 60): p.e([x-6, 268, x+6, 280], (40, 44, 52))
    p.r([220, 232, 300, 258], 6, (70, 74, 84)); p.l([(240, 236), (150, 226)], (70, 74, 84), 10)
    return p.done()

def iceberg():
    w, h = 520, 600; p = Pen(w, h)
    p.p([(20, 600), (120, 230), (210, 120), (300, 40), (390, 210), (500, 600)], (196, 226, 240))
    p.p([(300, 40), (390, 210), (500, 600), (300, 600), (330, 300)], (150, 196, 222))
    p.p([(120, 230), (210, 120), (230, 300), (140, 420)], (232, 246, 252))
    return p.done()

def lifeboat(baby=False):
    w, h = 820, 420; p = Pen(w, h)
    for i, x in enumerate((210, 330, 560, 650)):
        if x == 330: continue
        p.e([x-48, 90, x+48, 186], (54, 50, 62)); p.r([x-60, 170, x+60, 280], 30, (44, 42, 54))
    pv = Pen(1, 1)  # placeholder
    p.r([350, 175, 470, 300], 30, NAVY); p.p([(370, 175), (410, 230), (450, 175)], WHITE)
    face(p, 410, 120, 62)
    if baby:
        p.e([330, 205, 470, 275], (250, 246, 236)); p.e([342, 212, 392, 258], SKIN)
    p.p([(20, 230), (800, 230), (720, 380), (100, 380)], (236, 230, 214))
    p.p([(20, 230), (800, 230), (792, 252), (28, 252)], (170, 120, 70))
    p.p([(70, 330), (750, 330), (720, 380), (100, 380)], (196, 188, 170))
    f = font(70, "Black"); d = ImageDraw.Draw(p.im); d.text((560*S, 255*S), "16", font=font(70*S, "Black"), fill=(170, 120, 70))
    return p.done()

def mine():
    w, h = 420, 640; p = Pen(w, h); cx, cy = 210, 210
    p.l([(cx, cy+150), (cx, 640)], (40, 50, 56), 8)
    for k in range(10):
        a = k*math.pi*2/10; x, y = cx+math.cos(a)*150, cy+math.sin(a)*150
        p.l([(cx+math.cos(a)*110, cy+math.sin(a)*110), (x, y)], (50, 56, 62), 18); p.e([x-18, y-18, x+18, y+18], (70, 76, 84))
    p.e([cx-130, cy-130, cx+130, cy+130], (46, 52, 58)); p.e([cx-100, cy-110, cx-20, cy-40], (90, 100, 108))
    return p.done()

def propeller():
    w = 760; p = Pen(w, w); c = w/2
    for k in range(3):
        a = k*2*math.pi/3
        pts = [(c + math.cos(a + s*0.55)*rr, c + math.sin(a + s*0.55)*rr) for s, rr in ((-1, 60), (-0.9, 250), (-0.4, 360), (0.3, 365), (0.8, 260), (1, 60))]
        p.p(pts, (184, 130, 64))
        pts2 = [(c + math.cos(a + s*0.4)*rr, c + math.sin(a + s*0.4)*rr) for s, rr in ((-0.6, 90), (-0.4, 330), (0.2, 340), (0.5, 100))]
        p.p(pts2, (214, 164, 92))
    p.e([c-80, c-80, c+80, c+80], (120, 86, 44)); p.e([c-40, c-40, c+40, c+40], (160, 116, 60))
    return p.done()

def skull():
    w, h = 560, 680; p = Pen(w, h); cx = 280
    col = (222, 238, 250, 235)
    p.e([40, 20, 520, 500], col)
    p.r([130, 380, 430, 560], 60, col); p.r([150, 520, 410, 640], 40, col)
    for sx in (-1, 1): p.e([cx+sx*110-75, 250, cx+sx*110+75, 380], (30, 52, 86))
    p.p([(cx, 390), (cx-34, 460), (cx+34, 460)], (30, 52, 86))
    for x in range(180, 400, 44): p.r([x, 560, x+30, 620], 8, (30, 52, 86, 120))
    return p.done()

def sheep():
    w, h = 220, 160; p = Pen(w, h)
    for (x, y) in ((70, 70), (110, 55), (150, 70), (90, 95), (135, 95)): p.e([x-45, y-35, x+45, y+35], (248, 246, 238))
    p.e([150, 40, 210, 100], (60, 50, 50)); p.e([182, 56, 194, 68], WHITE)
    for x in (80, 140): p.r([x-6, 110, x+6, 155], 5, (60, 50, 50))
    return p.done()

def house():
    w, h = 360, 300; p = Pen(w, h)
    p.r([40, 120, 320, 290], 6, (246, 222, 180)); p.p([(20, 130), (180, 20), (340, 130)], (190, 80, 60))
    p.r([150, 190, 210, 290], 6, (120, 72, 40)); p.r([70, 160, 120, 210], 4, (255, 214, 110)); p.r([240, 160, 290, 210], 4, (255, 214, 110))
    p.r([250, 30, 285, 100], 4, (150, 70, 50))
    return p.done()

def kid_bed(eyes="closed", mouth="worried", sitting=False):
    w, h = 900, 700; p = Pen(w, h)
    p.r([40, 140, 110, 650], 20, (150, 100, 60)); p.r([790, 300, 860, 650], 20, (150, 100, 60))
    p.r([60, 420, 840, 560], 20, (180, 124, 78))
    p.r([110, 300, 380, 420], 60, WHITE)
    fy = 250 if sitting else 330; fx = 250 if not sitting else 290
    if sitting:
        p.r([200, 300, 380, 480], 50, (180, 210, 240))
    face(p, fx, fy, 95, eyes=eyes, mouth=mouth)
    p.r([300 if not sitting else 180, 370 if not sitting else 420, 820, 470], 50, (120, 170, 220))
    for x in range(360, 800, 70): p.e([x, 395, x+26, 421], (170, 205, 240))
    if not sitting:
        for (x, y) in ((150, 265), (345, 290)): p.p([(x, y), (x-12, y+26), (x+12, y+26)], (130, 190, 240)); p.e([x-12, y+16, x+12, y+40], (130, 190, 240))
    return p.done()

def xray_box():
    w, h = 760, 900; p = Pen(w, h)
    p.r([0, 0, 760, 900], 40, (60, 66, 80)); p.r([30, 30, 730, 870], 26, (36, 70, 120)); p.r([50, 50, 710, 850], 20, (52, 96, 156))
    return p.done()

# ---------------------------------------------------------------- backgrounds
def grad(top, bot, w=W, h=H):
    a = np.linspace(0, 1, h)[:, None, None]
    return Image.fromarray(np.repeat((np.array(top)*(1-a) + np.array(bot)*a), w, 1).astype(np.uint8))

def stars(img, t, seed=9, n=140, ymax=1000):
    d = ImageDraw.Draw(img, "RGBA"); r = random.Random(seed)
    for _ in range(n):
        x, y, s, ph = r.uniform(0, W), r.uniform(0, ymax), r.uniform(1.5, 4), r.uniform(0, 6)
        a = int(140 + 110*math.sin(t*3 + ph)); d.ellipse([x-s, y-s, x+s, y+s], fill=(255, 255, 240, max(0, a)))

def sea(img, t, y0=1300, top=(40, 70, 120), base=(14, 30, 64), rows=9, speed=60, line=(120, 150, 200, 160)):
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle([0, y0, W, H], fill=base + (255,))
    for k in range(rows):
        y = y0 + k*70; off = (t*speed*(1+k*.2)) % 160
        for x in range(-160, W+160, 160): d.ellipse([x+off-90, y-18, x+off+90, y+18], fill=top + (max(0, 200 - k*14),))
    d.rectangle([0, y0, W, y0+12], fill=line)

def rays(img, cx, cy, t, col=(255, 240, 200, 26), n=16):
    d = ImageDraw.Draw(img, "RGBA")
    for k in range(n):
        a0 = k*360/n + t*8; d.pieslice([cx-1600, cy-1600, cx+1600, cy+1600], a0, a0+360/n*.45, fill=col)

def bubbles(img, t, seed=3, n=40, x0=0, x1=W, col=(220, 250, 255)):
    d = ImageDraw.Draw(img, "RGBA"); r = random.Random(seed)
    for _ in range(n):
        x = r.uniform(x0, x1); sp = r.uniform(120, 300); s = r.uniform(6, 22); ph = r.uniform(0, H)
        y = H - ((t*sp + ph) % (H+100)); x += math.sin(t*2 + ph)*14
        d.ellipse([x-s, y-s, x+s, y+s], outline=col + (150,), width=3); d.ellipse([x-s*.5, y-s*.6, x-s*.1, y-s*.2], fill=col + (160,))

# ---------------------------------------------------------------- UI
f_cap = font(62, "Medium"); f_capb = font(66, "ExtraBold"); f_pill = font(40, "ExtraBold")
f_small = font(34, "Bold"); f_logo = font(32, "ExtraBold")

def pill(img, x, y, text, fnt, bg=(20, 20, 26, 225), fg=WHITE, pad=(28, 14), scale=1.0):
    if scale <= 0.02: return
    d = ImageDraw.Draw(img, "RGBA"); tw = d.textlength(text, font=fnt); th = fnt.size
    w = (tw + pad[0]*2)*scale; h = (th + pad[1]*2 + 8)*scale; x0 = x - w/2
    d.rounded_rectangle([x0, y-h/2, x0+w, y+h/2], int(h/2), fill=bg)
    if scale > .5:
        f2 = font(max(10, int(fnt.size*scale)), "ExtraBold"); tw2 = d.textlength(text, font=f2)
        d.text((x0 + (w-tw2)/2, y - f2.size*.62), text, font=f2, fill=fg)

def popin(t, t0, dur=.3): return back(clamp((t - t0)/dur)) if t >= t0 else 0

def tag(img, t, t0, x, y, text, tgt=None, fg=YEL, fnt=None, bg=(20, 20, 26, 235)):
    if t < t0: return
    a = clamp((t - t0)/.25); d = ImageDraw.Draw(img, "RGBA")
    if tgt:
        ex, ey = x + (tgt[0]-x)*ease(a), y + (tgt[1]-y)*ease(a)
        d.line([(x, y), (ex, ey)], fill=(255, 255, 255, 230), width=5); d.ellipse([ex-10, ey-10, ex+10, ey+10], fill=WHITE)
    pill(img, x, y, text, fnt or f_small, bg=bg, fg=fg, scale=.6 + .4*back(a))

def big_card(img, t, t0, y, title, sub=None, col=YEL, size=96, wt="Black"):
    if t < t0: return
    d = ImageDraw.Draw(img, "RGBA")
    while size > 30 and d.textlength(title, font=font(size, wt)) > W - 180: size -= 4
    sc = back(clamp((t - t0)/.3)); fn = font(max(12, int(size*sc)), wt)
    tw = d.textlength(title, font=fn); hh = fn.size + 46 + (52 if sub else 0)
    d.rounded_rectangle([W/2 - tw/2 - 44, y, W/2 + tw/2 + 44, y + hh], 28, fill=(20, 20, 26, 235))
    d.text((W/2 - tw/2, y + 16), title, font=fn, fill=col)
    if sub and sc > .7:
        ss = 36
        while ss > 20 and d.textlength(sub, font=font(ss, "Bold")) > max(tw, 500) + 60: ss -= 2
        fs = font(ss, "Bold"); sw = d.textlength(sub, font=fs); d.text((W/2 - sw/2, y + fn.size + 34), sub, font=fs, fill=(210, 214, 222))

def check(img, cx, cy, r, a, col=GREEN):
    if a <= 0: return
    d = ImageDraw.Draw(img, "RGBA"); rr = r*back(a)
    d.ellipse([cx-rr, cy-rr, cx+rr, cy+rr], fill=col + (255,))
    pts = [(cx-rr*.45, cy+rr*.02), (cx-rr*.1, cy+rr*.35), (cx+rr*.5, cy-rr*.35)]
    d.line(pts, fill=WHITE, width=max(2, int(rr*.2)), joint="curve")

def brand(img):
    d = ImageDraw.Draw(img, "RGBA")
    oy = -72 if LAND else 0
    d.rounded_rectangle([56, 118 + oy, 108, 170 + oy], 13, fill=YEL); d.text((82 - d.textlength("PV", font=f_logo)/2, 125 + oy), "PV", font=f_logo, fill=DARK)
    d.text((122, 125 + oy), "PASÓ DE VERDAD", font=f_logo, fill=(255, 255, 255, 230))

def make_groups(words):
    groups, cur = [], []
    for w in words:
        cur.append(w)
        if len(cur) == 4 or w["text"].endswith((".", ",", "…", "...", ":", "?")): groups.append(cur); cur = []
    if cur: groups.append(cur)
    return groups

KEYWORDS = set()
def _kn(s):
    import unicodedata, re
    s = unicodedata.normalize("NFD", s.lower()); return re.sub(r"[^a-z0-9ñ]", "", "".join(c for c in s if unicodedata.category(c) != "Mn"))
def captions(img, t, groups, vend):
    d = ImageDraw.Draw(img, "RGBA")
    for gi, g in enumerate(groups):
        nxt = groups[gi+1][0]["start"] if gi+1 < len(groups) else vend + .8
        if g[0]["start"] - .05 <= t < nxt:
            shown = [w for w in g if w["start"] - .05 <= t]
            toks = [w["text"].replace("...", "…") for w in shown]
            fonts = []; ws_ = []
            for w, tk in zip(shown, toks):
                cur_w = w["start"] - .05 <= t < w["end"] + .1 or w is shown[-1]
                fn = f_capb if cur_w else f_cap; fonts.append((fn, cur_w)); ws_.append(d.textlength(tk, font=fn))
            full = [d.textlength(w["text"], font=f_capb) for w in g]
            lines = [[]]; lw = 0
            for i in range(len(toks)):
                if lw + full[i] > (1300 if LAND else W - 200) and lines[-1]: lines.append([]); lw = 0
                lines[-1].append(i); lw += full[i] + 20
            for li, idx in enumerate(lines):
                tot = sum(ws_[i] for i in idx) + 20*(len(idx)-1); x = (W - tot)/2; y = (H - 90 - 84*len(lines) + li*84) if LAND else 540 + li*84
                if LAND and li == 0:
                    mw = max(sum(full[i] for i in ix) + 20*(len(ix)-1) for ix in lines)
                    d.rounded_rectangle(((W - mw)/2 - 34, y - 14, (W + mw)/2 + 34, y + 84*len(lines) + 4), 26, fill=(14, 14, 20, 150))
                for i in idx:
                    fn, cw = fonts[i]
                    col = (255, 255, 255, 255) if cw else (235, 235, 235, 150)
                    if KEYWORDS and _kn(toks[i]) in KEYWORDS:
                        d.rounded_rectangle((x - 10, y - 4, x + ws_[i] + 10, y + 74), 12, fill=(255, 206, 40, 240))
                        d.text((x, y), toks[i], font=fn, fill=(20, 20, 26, 255)); x += ws_[i] + 20; continue
                    d.text((x+3, y+4), toks[i], font=fn, fill=(0, 0, 0, 110))
                    d.text((x, y), toks[i], font=fn, fill=col); x += ws_[i] + 20
            break

def paste(base, spr, cx, cy, ang=0, sc=1.0, fast=True):
    s = spr if abs(sc-1) < 1e-3 else spr.resize((max(1, int(spr.width*sc)), max(1, int(spr.height*sc))), Image.BILINEAR if fast else Image.LANCZOS)
    if ang: s = s.rotate(ang, resample=Image.BICUBIC, expand=True)
    base.paste(s, (int(cx - s.width/2), int(cy - s.height/2)), s)

def camera(img, z=1.0, dx=0, dy=0):
    if abs(z-1) < 1e-3 and dx == 0 and dy == 0: return img
    if dx or dy: z = max(z, 1.0 + 2.2*max(abs(dx)/W, abs(dy)/H) + .004)
    cw, ch = W/z, H/z; x0 = clamp((W - cw)/2 + dx, 0, W - cw); y0 = clamp((H - ch)/2 + dy, 0, H - ch)
    return img.resize((W, H), Image.BILINEAR, box=(x0, y0, x0+cw, y0+ch))
