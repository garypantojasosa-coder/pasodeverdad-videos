"""Personaje articulado de papel recortado."""
import math, functools
from PIL import Image, ImageDraw
from engine import Canvas, cutout, tex, clamp, ease, lerp, put

RW, RH = 760, 1150; HIPX, HIPY = 380, 640
DEF_LOOK = dict(skin=(236, 184, 146), shirt=(156, 124, 72), shirt_d=(128, 100, 58), pants=(92, 80, 56), boot=(54, 40, 30),
                hair=(70, 46, 32), hair_style="short", hat=None, hat_col=(178, 126, 62), mustache=False, beard=False,
                glasses=False, tie=None, lapels=None, dress=None, belt=(80, 60, 40), collar=(236, 226, 200), suspenders=None,
                cheeks=True, sideburns=False, bandage=False, eyepatch=False, medals=0, epaulets=None, sash=None)
DEF_POSE = dict(dx=0, bob=0, lean=0, tilt=0, spike=0, blink=False, eyes="open", look=(0, 0), brow=0, mouth="smile",
                hat_on=True, t=0, soot=0, lf=(.1, -.05), lb=(-.1, -.05), af=(.16, -.12), ab=(-.16, .12), eyel=None, bruise=0,
                wink=False, hand_f=None, hand_b=None, arm_len=1.0)

def mk(**k):
    p = dict(DEF_POSE); p.update(k); return p

def walk(t, speed=1.7, amp=1.0):
    ph = round(t*speed*16)/16*2*math.pi; s = math.sin(ph)
    return dict(lf=(.42*s*amp, -.05 - .35*max(0, -s)*amp), lb=(-.42*s*amp, -.05 - .35*max(0, s)*amp),
                af=(-.5*s*amp, .25), ab=(.5*s*amp, .25), bob=-abs(math.cos(ph))*14*amp, lean=-.04)

def idle(t, seed=0):
    b = math.sin(t*2.2 + seed)*4
    blink = (t*0.35 + seed*.13) % 1 < .04
    return dict(bob=b, blink=blink)

def talk(t, seed=0):
    m = "talk" if (math.sin(t*13 + seed) + math.sin(t*7.3 + seed)) > -.3 else "smile"
    g = round(math.sin(t*3.1 + seed)*4)/4
    return dict(mouth=m, af=(.35 + g*.12, 2.0 + g*.45), tilt=round(math.sin(t*2.3 + seed)*4)/100)

def _limb(c, p0, a1, l1, a2, l2, w1, w2, col, col2=None):
    x1 = p0[0] + math.sin(a1)*l1; y1 = p0[1] + math.cos(a1)*l1
    x2 = x1 + math.sin(a1 + a2)*l2; y2 = y1 + math.cos(a1 + a2)*l2
    c.cap(p0, (x1, y1), w1, col); c.cap((x1, y1), (x2, y2), w2, col2 or col)
    return (x2, y2)

def _head(L, p):
    c = Canvas(440, 480); ox, oy = 220, 260
    sk = L["skin"]; skd = tuple(int(v*.88) for v in sk)
    if p["spike"] > 0:
        for i in range(9):
            a = -math.pi/2 + (i-4)*.25; Ln = 70 + 60*p["spike"] + (i % 2)*18; bx = ox + (i-4)*16
            c.poly([(bx-14, oy-70), (bx+14, oy-70), (ox + math.cos(a)*(90+Ln), oy-20 + math.sin(a)*(90+Ln))], L["hair"])
    hs = L["hair_style"]
    if hs in ("bun", "curly", "long"):
        for (dx, dy, r) in ((-80, -60, 46), (80, -60, 46), (-60, -100, 50), (0, -112, 54), (60, -100, 50), (-96, 0, 40), (96, 0, 40)) + (((-96, 50, 40), (96, 50, 40)) if hs == "long" else ()):
            c.circ(ox+dx, oy+dy, r, L["hair"])
    c.ell((ox-86, oy-98, ox+86, oy+86), sk)
    c.ell((ox-102, oy-14, ox-70, oy+30), sk); c.ell((ox+70, oy-14, ox+102, oy+30), sk)
    if p["spike"] <= 0:
        if hs in ("short", "slick"):
            c.chord((ox-90, oy-106, ox+90, oy+40), 180, 360, L["hair"])
            if hs == "slick": c.line([(ox-30, oy-100), (ox-40, oy-40)], tuple(int(v*.7) for v in L["hair"]), 5)
        elif hs in ("bun", "curly", "long"):
            c.chord((ox-90, oy-106, ox+90, oy+20), 180, 360, L["hair"])
            for dx in (-60, -20, 20, 60): c.circ(ox+dx, oy-62, 26, L["hair"])
        elif hs == "bald":
            c.chord((ox-90, oy-40, ox+90, oy+40), 180, 220, L["hair"]); c.chord((ox-90, oy-40, ox+90, oy+40), 320, 360, L["hair"])
    if L["sideburns"]:
        c.rect((ox-88, oy-40, ox-70, oy+30), L["hair"], 6); c.rect((ox+70, oy-40, ox+88, oy+30), L["hair"], 6)
    if p["soot"]:
        for (a_, b_, r_) in ((-52, -60, 16), (40, -70, 12), (58, 40, 10), (-60, 44, 9)): c.circ(ox+a_, oy+b_, r_, (60, 50, 45, int(120*p["soot"])))
    ey = oy - 6; lx, ly = p["look"]
    for side, ex in ((0, ox-34), (1, ox+34)):
        closed = p["blink"] or (p["wink"] and side == 1) or (p["eyel"] == "closed" and side == 0)
        if L["eyepatch"] and side == 0:
            c.circ(ex, ey, 24, (30, 30, 30)); c.line([(ox-90, oy-50), (ox+90, oy-10)], (30, 30, 30), 6); continue
        if closed:
            c.arc((ex-17, ey-10, ex+17, ey+12), 10, 170, (40, 30, 28), 6)
        elif p["eyes"] == "spiral":
            for k in range(3): c.arc((ex-6-k*6, ey-6-k*6, ex+6+k*6, ey+6+k*6), k*60 + p["t"]*900 % 360, k*60 + 250 + p["t"]*900 % 360, (40, 30, 28), 4)
        elif p["eyes"] == "sleep":
            c.arc((ex-17, ey-12, ex+17, ey+8), 10, 170, (40, 30, 28), 6)
        else:
            r_ = 23 if p["eyes"] == "wide" else 17
            c.ell((ex-r_, ey-r_*1.15, ex+r_, ey+r_*1.15), (255, 255, 255))
            pr = 9 if p["eyes"] == "wide" else 9
            c.ell((ex-pr+lx*8, ey-pr+ly*9, ex+pr+lx*8, ey+pr+ly*9), (34, 28, 26))
            c.circ(ex-pr*.3+lx*8+3, ey-pr*.4+ly*9, 3, (255, 255, 255))
            if p["eyes"] == "angry": c.poly([(ex-26, ey-28), (ex+26, ey-28), (ex+26, ey-6 if side == 0 else ey-20), (ex-26, ey-20 if side == 0 else ey-6)], sk)
    if L["glasses"]:
        for ex in (ox-34, ox+34): c.arc((ex-28, ey-26, ex+28, ey+26), 0, 360, (40, 40, 44), 6)
        c.line([(ox-6, ey), (ox+6, ey)], (40, 40, 44), 6)
    bl = p["brow"]; hb = tuple(int(v*.8) for v in L["hair"]) if L["hair_style"] != "bald" else (90, 70, 60)
    if p["eyes"] == "angry":
        c.line([(ox-56, ey-46), (ox-14, ey-30)], hb, 9); c.line([(ox+14, ey-30), (ox+56, ey-46)], hb, 9)
    else:
        c.line([(ox-54, ey-36-bl), (ox-16, ey-40-bl*1.4)], hb, 8); c.line([(ox+16, ey-40-bl*1.4), (ox+54, ey-36-bl)], hb, 8)
    c.ell((ox-12, oy+6, ox+12, oy+30), skd)  # nose
    if L["cheeks"]: c.ell((ox-72, oy+18, ox-42, oy+38), (240, 140, 120, 120)); c.ell((ox+42, oy+18, ox+72, oy+38), (240, 140, 120, 120))
    if L["beard"]: c.chord((ox-86, oy-20, ox+86, oy+100), 0, 180, L["hair"])
    m = p["mouth"]; mc = (110, 40, 40)
    if m == "o": c.ell((ox-18, oy+38, ox+18, oy+76), mc)
    elif m == "grin":
        c.chord((ox-40, oy+22, ox+40, oy+74), 0, 180, mc); c.rect((ox-30, oy+48, ox+30, oy+56), (255, 255, 255))
    elif m == "talk": c.ell((ox-20, oy+42, ox+20, oy+64), mc)
    elif m == "wobble":
        c.line([(ox-30 + i*6, oy+52 + math.sin(i*1.3 + p["t"]*20)*5) for i in range(11)], mc, 6)
    elif m == "sad": c.arc((ox-26, oy+48, ox+26, oy+76), 200, 340, mc, 6)
    elif m == "flat": c.line([(ox-22, oy+56), (ox+22, oy+56)], mc, 6)
    elif m == "yawn": c.ell((ox-24, oy+36, ox+24, oy+90), mc)
    else: c.arc((ox-26, oy+28, ox+26, oy+60), 20, 160, mc, 6)
    if L["mustache"]:
        c.chord((ox-44, oy+22, ox, oy+50), 180, 360, L["hair"]); c.chord((ox, oy+22, ox+44, oy+50), 180, 360, L["hair"])
    if L["bandage"]:
        c.rect((ox-96, oy-80, ox+96, oy-46), (250, 250, 244), 10); c.circ(ox-40, oy-64, 10, (220, 120, 110))
    hat = L["hat"]
    if hat and p["hat_on"]:
        hc = L["hat_col"]; hd = tuple(int(v*.78) for v in hc)
        if hat == "ranger":
            c.rect((ox-130, oy-92, ox+130, oy-70), hc, 10)
            c.poly([(ox-70, oy-90), (ox-58, oy-170), (ox, oy-150), (ox+58, oy-170), (ox+70, oy-90)], hc); c.rect((ox-68, oy-112, ox+68, oy-92), hd)
        elif hat == "fedora":
            c.ell((ox-140, oy-100, ox+140, oy-62), hc)
            c.poly([(ox-78, oy-84), (ox-70, oy-160), (ox, oy-140), (ox+70, oy-160), (ox+78, oy-84)], hc); c.rect((ox-76, oy-108, ox+76, oy-86), hd)
        elif hat == "cap":
            c.chord((ox-92, oy-128, ox+92, oy-20), 180, 360, hc); c.rect((ox-10, oy-84, ox+130, oy-66), hd, 8)
        elif hat == "peaked":  # military
            c.rect((ox-96, oy-150, ox+96, oy-96), hc, 16); c.ell((ox-110, oy-168, ox+110, oy-120), hc)
            c.rect((ox-96, oy-108, ox+96, oy-90), hd); c.chord((ox-60, oy-104, ox+100, oy-56), 180, 360, (30, 30, 30))
        elif hat == "helmet":
            c.chord((ox-112, oy-150, ox+112, oy+10), 180, 360, hc); c.rect((ox-120, oy-76, ox+120, oy-58), hd, 8)
        elif hat == "police":
            c.rect((ox-90, oy-140, ox+90, oy-86), hc, 10); c.chord((ox-60, oy-100, ox+100, oy-56), 180, 360, (20, 20, 20)); c.circ(ox, oy-112, 14, (230, 200, 80))
        elif hat == "crown":
            c.poly([(ox-90, oy-86), (ox-96, oy-170), (ox-48, oy-120), (ox, oy-186), (ox+48, oy-120), (ox+96, oy-170), (ox+90, oy-86)], (240, 196, 60))
            for dx in (-50, 0, 50): c.circ(ox+dx, oy-100, 10, (200, 40, 50))
        elif hat == "top":
            c.ell((ox-120, oy-96, ox+120, oy-66), hc); c.rect((ox-74, oy-230, ox+74, oy-80), hc); c.rect((ox-74, oy-110, ox+74, oy-90), (160, 40, 40))
    return c.im, (ox, oy)

def _pc(dst, src, ox, oy):
    from engine import _paste_clip
    _paste_clip(dst, src, ox, oy)

def figure(L, p, pose_key=None):
    c = Canvas(RW, RH)
    hx, hy = HIPX + p["dx"], HIPY + p["bob"]
    sx_, sy_ = hx + math.sin(p["lean"])*-230, hy - math.cos(p["lean"])*230
    dress = L["dress"]
    for k in ("lb", "lf"):
        a1, a2 = p[k]
        col = L["skin"] if dress else L["pants"]
        foot = _limb(c, (hx + (14 if k == "lf" else -14), hy), a1, 150, a2, 150, 50 if dress else 58, 44 if dress else 52, col)
        c.rect((foot[0]-26, foot[1]-14, foot[0]+50, foot[1]+20), L["boot"], 14)
    hb = _limb(c, (sx_ - 52, sy_ + 24), p["ab"][0], 120*p["arm_len"], p["ab"][1], 110*p["arm_len"], 44, 40, L["shirt_d"])
    c.circ(hb[0], hb[1], 24, L["skin"])
    if p["hand_b"]: p["hand_b"](c, hb)
    # torso
    t = Canvas(280, 330); sh, shd = L["shirt"], L["shirt_d"]
    if dress:
        t.poly([(60, 10), (220, 10), (270, 320), (10, 320)], dress); t.rect((60, 10, 220, 150), sh, 40)
        t.rect((50, 150, 230, 168), L["belt"] or shd)
    else:
        t.rect((30, 10, 250, 300), sh, 60)
        if L["belt"]: t.rect((30, 238, 250, 270), L["belt"]); t.rect((122, 236, 158, 272), (210, 180, 70), 6)
    if L["lapels"]:
        t.poly([(140, 14), (90, 14), (120, 150)], L["lapels"]); t.poly([(140, 14), (190, 14), (160, 150)], L["lapels"])
    if L["collar"]: t.poly([(108, 12), (140, 72), (172, 12)], L["collar"])
    if L["tie"]: t.poly([(132, 40), (148, 40), (156, 180), (140, 200), (124, 180)], L["tie"])
    if L["suspenders"]:
        t.rect((76, 10, 96, 240), L["suspenders"]); t.rect((184, 10, 204, 240), L["suspenders"])
    if L["sash"]: t.poly([(40, 30), (80, 10), (250, 230), (230, 262)], L["sash"])
    if L["epaulets"]:
        t.rect((22, 12, 92, 36), L["epaulets"], 8); t.rect((188, 12, 258, 36), L["epaulets"], 8)
    if not L["tie"] and not L["lapels"] and not dress:
        for y in (80, 130, 180): t.circ(140, y + 6, 6, shd)
    for i in range(L["medals"]):
        mx = 190 - i*40; t.rect((mx-10, 80, mx+10, 110), (40, 80, 160)); t.circ(mx, 122, 16, (230, 190, 70))
    tor = t.im.rotate(math.degrees(p["lean"]), resample=Image.BICUBIC, expand=True)
    cx, cy = (hx + sx_)/2, (hy + sy_)/2 + 10
    c.im.alpha_composite(tor, (int(cx*c.k - tor.width/2), int(cy*c.k - tor.height/2)))
    if p["bruise"]:
        c.circ(hx + 70, hy - 10, 44*p["bruise"], (130, 70, 150, 230)); c.circ(hx + 70, hy - 10, 26*p["bruise"], (90, 50, 120, 230))
    # head
    tilt = p["tilt"]; hcx, hcy = sx_ + math.sin(tilt)*-95, sy_ - math.cos(tilt)*95 - 10
    hd, (ox, oy) = _head(L, p)
    hd = hd.rotate(math.degrees(tilt), resample=Image.BICUBIC, center=(ox*c.k, (oy + 80)*c.k))
    _pc(c.im, hd, int((hcx - ox)*c.k), int((hcy - oy)*c.k))
    hf = _limb(c, (sx_ + 52, sy_ + 24), p["af"][0], 120*p["arm_len"], p["af"][1], 110*p["arm_len"], 44, 40, L["shirt"])
    c.circ(hf[0], hf[1], 25, L["skin"])
    if p["hand_f"]: p["hand_f"](c, hf)
    im = cutout(tex(c.done(), 12, 7), 5, (12, 16), 9)
    return im, (hcx + 20, hcy + 20), (hf[0] + 20, hf[1] + 20)

_FC = {}
_AC = {}
def figure_c(L, p, key):
    """cached figure for static background characters."""
    if key not in _FC: _FC[key] = figure(L, p)
    return _FC[key]

def draw_fig(img, L, p, x, floor, sc=1.0, flip=False, key=None, rot=0):
    """place figure so its feet stand on y=floor at x. returns head & hand positions in screen coords."""
    if key: spr, hp, fp = figure_c(L, p, key)
    else:
        bob = p.get("bob", 0); p0 = dict(p); p0["bob"] = 0
        if not (p0["eyes"] == "spiral" or p0["mouth"] == "wobble"): p0["t"] = 0
        ak = (id(L),) + tuple((k, round(v, 2) if isinstance(v, float) else (tuple(round(x, 2) for x in v) if isinstance(v, tuple) else (id(v) if callable(v) else v))) for k, v in sorted(p0.items()))
        if ak not in _AC:
            if len(_AC) > 700: _AC.pop(next(iter(_AC)))
            _AC[ak] = figure(L, p0)
        spr, hp, fp = _AC[ak]
        floor = floor + bob*sc
    if flip: spr = spr.transpose(Image.FLIP_LEFT_RIGHT); hp = (spr.width - hp[0], hp[1]); fp = (spr.width - fp[0], fp[1])
    # feet at about y = HIPY + 300 + 20 (canvas) + 20 pad
    fy = HIPY + 320 + 20
    ox, oy = x - (HIPX + 20)*sc, floor - fy*sc
    if sc != 1: spr = spr.resize((int(spr.width*sc), int(spr.height*sc)), Image.BILINEAR)
    if rot:
        spr = spr.rotate(rot, expand=True, resample=Image.BICUBIC)
    from engine import _paste_clip
    _paste_clip(img, spr, int(ox), int(oy))
    return (ox + hp[0]*sc, oy + hp[1]*sc), (ox + fp[0]*sc, oy + fp[1]*sc)
