from engine import *
from chars import *
from props import *
from lprops import _palm
import os
COVER = os.environ.get("NOCAP") == "1"

POON = dict(DEF_LOOK); POON.update(hair=(26, 24, 26), hair_style="short", shirt=(244, 242, 234), shirt_d=(214, 212, 204), pants=(50, 54, 66),
                                   belt=(40, 40, 44), collar=(255, 255, 255), skin=(232, 192, 150), cheeks=False, boot=(30, 30, 34))
POON_T = dict(POON); POON_T.update(shirt=(206, 196, 176), shirt_d=(180, 170, 150), collar=None, belt=None, pants=(110, 96, 80), hair=(36, 32, 30))
FISH1 = dict(DEF_LOOK); FISH1.update(hat="straw" if False else "cap", hat_col=(230, 210, 150), shirt=(240, 200, 60), shirt_d=(210, 170, 40), pants=(70, 90, 130),
                                     skin=(196, 140, 100), hair=(30, 24, 20), mustache=True, belt=None)
FISH2 = dict(DEF_LOOK); FISH2.update(shirt=(70, 160, 110), shirt_d=(50, 130, 86), pants=(90, 80, 70), skin=(176, 120, 84), hair=(24, 20, 18), belt=None, collar=None)
SEA = (40, 104, 150); SEA_D = (22, 64, 104)

# ------------------------------------------------------------------ sprites
@cached
def raft(w=560):
    def dr(c):
        for i in range(7): c.rect((i*w/7 + 2, 30, (i + 1)*w/7 - 4, 96), (166 - i % 2*16, 118 - i % 2*12, 70), 8)
        c.rect((0, 40, w, 58), (120, 84, 50), 6); c.rect((0, 72, w, 88), (120, 84, 50), 6)
        for x in (60, w - 60): c.rect((x - 10, 30, x + 10, 96), (200, 180, 130), 4)
    return paper_sprite(w, 110, dr)

@cached
def freighter(sc=1.0, col=(70, 70, 78)):
    w, h = int(1000*sc), int(400*sc)
    def dr(c):
        k = sc
        c.poly([(0, 230*k), (1000*k, 210*k), (930*k, 390*k), (70*k, 390*k)], col)
        c.rect((60*k, 330*k, 950*k, 352*k), (170, 50, 40))
        c.rect((560*k, 110*k, 820*k, 232*k), (236, 232, 220), 8*k); c.rect((600*k, 60*k, 780*k, 116*k), (226, 222, 210), 8*k)
        for i in range(5): c.rect(((600 + i*40)*k, 140*k, (624 + i*40)*k, 166*k), (60, 80, 110))
        c.rect((660*k, 0, 720*k, 64*k), (190, 60, 40)); c.rect((660*k, 0, 720*k, 16*k), (30, 30, 30))
        c.rect((160*k, 60*k, 176*k, 232*k), (90, 80, 70)); c.line([(168*k, 70*k), (420*k, 220*k)], (90, 80, 70), 6*k)
        c.rect((220*k, 170*k, 480*k, 232*k), (150, 110, 70), 6*k)
    return paper_sprite(w, h, dr)

@cached
def submarine(sc=1.0):
    w, h = int(760*sc), int(260*sc)
    def dr(c):
        k = sc; g = (96, 104, 110)
        c.ell((0, 90*k, 760*k, 250*k), g); c.rect((300*k, 20*k, 450*k, 120*k), (80, 88, 94), 18*k)
        c.rect((380*k, 0, 394*k, 30*k), (60, 66, 70)); c.rect((40*k, 160*k, 720*k, 176*k), (78, 84, 90))
        for i in range(6): c.circ((140 + i*90)*k, 140*k, 10*k, (60, 66, 72))
    return paper_sprite(w, h, dr)

@cached
def torpedo():
    def dr(c): c.rect((0, 6, 200, 40), (60, 62, 66), 18); c.poly([(0, 0), (24, 23), (0, 46)], (40, 40, 44)); c.rect((150, 6, 200, 40), (200, 60, 50), 18)
    return paper_sprite(200, 46, dr, border=4, shadow=(4, 6))

@cached
def shark(sc=1.0, belly_up=False):
    w, h = int(640*sc), int(280*sc)
    def dr(c):
        k = sc; g = (106, 120, 140); b = (236, 236, 232)
        c.poly([(40*k, 150*k), (160*k, 70*k), (420*k, 60*k), (560*k, 120*k), (620*k, 150*k), (560*k, 190*k), (300*k, 220*k), (120*k, 200*k)], g)
        c.poly([(120*k, 170*k), (300*k, 200*k), (560*k, 175*k), (520*k, 210*k), (300*k, 228*k), (150*k, 205*k)], b)
        c.poly([(300*k, 66*k), (360*k, 0), (400*k, 64*k)], g)
        c.poly([(60*k, 150*k), (0, 60*k), (30*k, 150*k), (0, 240*k)], g)
        c.poly([(330*k, 200*k), (300*k, 270*k), (380*k, 200*k)], g)
        if belly_up:
            c.line([(500*k, 110*k), (530*k, 130*k)], (30, 30, 34), 6*k); c.line([(530*k, 110*k), (500*k, 130*k)], (30, 30, 34), 6*k)
        else:
            c.circ(515*k, 120*k, 12*k, (20, 20, 24)); c.circ(519*k, 116*k, 4*k, (255, 255, 255))
        for i in range(4): c.poly([((520 + i*16)*k, 170*k), ((528 + i*16)*k, 184*k), ((536 + i*16)*k, 170*k)], (255, 255, 255))
        for i in range(3): c.line([((450 + i*18)*k, 110*k), ((444 + i*18)*k, 150*k)], (80, 92, 110), 4*k)
    return paper_sprite(w, h, dr)

@cached
def fin():
    def dr(c): c.poly([(0, 150), (70, 0), (160, 150)], (96, 110, 130))
    return paper_sprite(160, 150, dr)

@cached
def fish(col=(240, 170, 60)):
    def dr(c): c.ell((30, 0, 170, 70), col); c.poly([(40, 35), (0, 0), (0, 70)], col); c.circ(140, 28, 7, (20, 20, 24))
    return paper_sprite(170, 70, dr, border=4, shadow=(4, 6))

@cached
def tin(col=(200, 60, 50)):
    def dr(c): c.rect((0, 10, 120, 130), (190, 190, 196), 10); c.rect((0, 40, 120, 100), col); c.ell((0, 0, 120, 26), (220, 220, 226))
    return paper_sprite(120, 130, dr, border=4, shadow=(4, 6))

@cached
def flashlight():
    def dr(c): c.rect((0, 30, 300, 100), (60, 90, 150), 20); c.poly([(300, 10), (390, 0), (390, 130), (300, 120)], (200, 200, 210)); c.rect((80, 20, 120, 40), (220, 60, 50), 6)
    return paper_sprite(390, 130, dr)

@cached
def nail():
    def dr(c): c.rect((0, 0, 70, 24), (150, 150, 160), 6); c.poly([(25, 24), (45, 24), (40, 300), (30, 300)], (170, 170, 180))
    return paper_sprite(70, 300, dr, border=4)

@cached
def hook():
    def dr(c):
        c.line([(100, 0), (100, 220)], (170, 170, 184), 16); c.arc((20, 140, 180, 300), 0, 180, (170, 170, 184), 16); c.poly([(20, 220), (8, 190), (44, 210)], (170, 170, 184))
        c.circ(100, 10, 18, (170, 170, 184)); c.circ(100, 10, 7, (0, 0, 0, 0))
    return paper_sprite(200, 310, dr)

@cached
def wire():
    def dr(c): c.line([(0, 20 + 20*math.sin(i)) if False else (i*20, 20 + 14*math.sin(i*1.2)) for i in range(16)], (200, 140, 60), 8)
    return paper_sprite(320, 50, dr, border=3)

@cached
def jacket():
    def dr(c):
        o = (246, 120, 40)
        c.poly([(40, 0), (130, 30), (130, 340), (0, 340), (0, 60)], o); c.poly([(280, 0), (190, 30), (190, 340), (320, 340), (320, 60)], o)
        for y in (110, 220): c.rect((0, y, 320, y + 26), (240, 240, 230))
    return paper_sprite(320, 340, dr)

@cached
def canvas_bowl():
    def dr(c): c.chord((0, -60, 420, 160), 0, 180, (236, 226, 196)); c.rect((0, 40, 420, 56), (200, 186, 150), 6)
    return paper_sprite(420, 160, dr)

@cached
def fishing_boat():
    def dr(c):
        c.poly([(0, 300), (640, 300), (580, 420), (60, 420)], (170, 100, 60)); c.rect((0, 296, 640, 316), (240, 220, 160), 6)
        c.rect((316, 0, 332, 300), (110, 80, 50)); c.poly([(336, 20), (336, 280), (560, 280)], (250, 246, 230)); c.poly([(312, 40), (312, 280), (130, 280)], (240, 200, 120))
    return paper_sprite(640, 420, dr)

# ------------------------------------------------------------------ scenes
def sea(img, lt, hz=1000, sky_cols=((150, 200, 236), (232, 240, 240)), water=SEA, clouds=True, sun=True):
    img.alpha_composite(grad(*sky_cols))
    if sun:
        g = Image.new("RGBA", (W, H)); ImageDraw.Draw(g).ellipse((700, 300, 960, 560), fill=(255, 236, 150, 200)); img.alpha_composite(g.filter(ImageFilter.GaussianBlur(30)))
    if clouds:
        for i, (x, y, s) in enumerate(((150, 260, .9), (700, 180, .7), (1000, 420, .8))):
            put(img, cloud(s, (250, 250, 252) if sun else (110, 116, 140), i + 3), (x + lt*14) % (W + 600) - 300, y)
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, hz, W, H), fill=water + (255,))
    for i in range(10):
        y = hz + 20 + i*i*12; ph = lt*1.6 + i
        d.line([(x, y + math.sin(x/(50 + i*8) + ph)*(5 + i*1.5)) for x in range(0, W + 20, 20)], fill=(255, 255, 255, 70 + i*6), width=4 + i//2)

def waterline(img, y, lt, col=SEA, a=255):
    d = ImageDraw.Draw(img, "RGBA")
    pts = [(x, y + math.sin(x/60 + lt*3)*10) for x in range(0, W + 20, 20)]
    d.polygon(pts + [(W, H), (0, H)], fill=col + (a,))
    d.line(pts, fill=(255, 255, 255, 160), width=6)

def on_raft(img, lt, x, y, L=POON, p=None, sc=.72, rsc=1.0, flip=False):
    bob = math.sin(lt*2.2)*10; rot = math.sin(lt*1.7)*2.5
    if p is not None: draw_fig(img, L, p, x, y - 30 + bob, sc=sc, flip=flip)
    put(img, raft(int(560*rsc)), x, y + bob, rot=rot)
    return bob

def s0(img, c, lt):
    sea(img, lt, 1250)
    on_raft(img, lt, 540, 1700, p=mk(**idle(lt), t=lt, look=(.5, -.3), mouth="flat"), sc=.58, rsc=.9)
    waterline(img, 1740, lt, SEA, 200)
    P = c.P("spl")
    if lt < 1/30 + .001: P.emit(540, 1720, 40, (300, 900), (255, 255, 255, 230), 1.0, g=1400, size=(12, 26), ang=(-2.8, -.3))
    P.draw(img)
    counter_label(img, lt, .05, c.wf("días", end=True), 0, 133, 540, 800, "{:d}", " DÍAS", 150)
    show_label(img, lt, c.wf("solo"), "SOLO EN EL MAR", 540, 990, fg=(30, 30, 36), size=96, rot=2)
    c.shake = 18*max(0, 1 - lt/.5)
    c.cam = [1.12 - .08*ease(lt/c.T), 540, 1250]
S0SFX = lambda c: [(0, "boom_soft"), (0, "wind:4", .5), (.05, "riser:1.5", .5), (c.wf("días"), "pop"), (c.wf("solo"), "thud", .7)]

def s1(img, c, lt):
    sea(img, lt, 1250)
    put(img, freighter(.9), 1100 - lt*70, 1180)
    waterline(img, 1290, lt, SEA, 120)
    put(img, calendar("23", "NOV", "1942"), 820, 960, sc=pop(lt, c.wf("Noviembre")), rot=6)
    tp = c.wf("Poon")
    k = ease((lt - tp + .3)/.7)
    if k > 0:
        p = mk(**idle(lt), t=lt, mouth="smile", af=(.4, 1.9) if lt > c.wf("camarero") else (.16, -.12))
        draw_fig(img, POON, p, lerp(-250, 240, k), 1900, sc=.78)
    show_label(img, lt, tp, "POON LIM", 700, 1440, fg=(30, 30, 36), size=110, rot=-2)
    show_label(img, lt, c.wf("camarero"), "CAMARERO", 700, 1580, size=86, rot=2)
    show_label(img, lt, c.wf("británico"), "MARINA MERCANTE", 700, 1720, fg=(30, 30, 36), size=60, rot=-1)
    c.cam = [1.0 + .05*ease(lt/c.T), 540, 1200]
S1SFX = lambda c: [(0, "wind:5", .4), (c.wf("Noviembre"), "pop"), (c.wf("Poon") - .3, "whoosh"), (c.wf("Poon"), "pop"), (c.wf("camarero"), "pop")]

def s2(img, c, lt):
    hz = 1000
    img.alpha_composite(grad((120, 130, 150), (200, 200, 206)))
    tt = c.wf("torpedeó"); th = c.wf("hundió")
    hit = tt + 1.1
    sink = clamp((lt - hit)/(c.T - hit + .01))
    put(img, freighter(.8), 560, 860 + 520*ease(sink)**1.5, rot=-18*ease(sink))
    u = Image.new("RGBA", (W, H)); ImageDraw.Draw(u).rectangle((0, hz, W, H), fill=(20, 60, 96, 235)); img.alpha_composite(u)
    d = ImageDraw.Draw(img, "RGBA"); d.line([(x, hz + math.sin(x/60 + lt*3)*8) for x in range(0, W + 20, 20)], fill=(200, 230, 250, 200), width=6)
    for i in range(14):
        r = random.Random(i); bx = r.uniform(0, W); by = (r.uniform(hz, H) - lt*120*r.uniform(.5, 1.5)) % (H - hz) + hz
        d.ellipse((bx - 8, by - 8, bx + 8, by + 8), outline=(200, 230, 250, 120), width=3)
    put(img, submarine(.9), 300 + lt*20, 1600)
    if tt < lt < hit:
        k = (lt - tt)/(hit - tt); x, y = lerp(560, 640, k), lerp(1560, 1110, k)
        put(img, torpedo(), x, y, rot=math.degrees(math.atan2(450, 80)) - 90 + 180 if False else 80)
        for j in range(6): d.ellipse((x - 10 - j*6, y + 40 + j*40, x + 10 + j*6, y + 60 + j*40), outline=(220, 240, 255, 150), width=3)
    if lt > hit:
        burst(img, 640, 1060, 320, clamp((lt - hit)/.5), n=16)
        if lt - hit < .12: flash(img, .9)
        c.shake = 26*max(0, 1 - (lt - hit)/.6)
    show_label(img, lt, c.wf("submarino"), "SUBMARINO ALEMÁN", 540, 1820, fg=(30, 30, 36), size=80, rot=-2) if False else None
    show_label(img, lt, c.wf("submarino"), "¡TORPEDO!", 760, 1380, size=110, rot=3, t1=hit + .2)
    show_label(img, lt, th, "HUNDIDO", 540, 760, fg=(30, 30, 36), size=110, rot=-3)
S2SFX = lambda c: [(0, "riser:1.5", .5), (c.wf("torpedeó"), "whoosh_long"), (c.wf("torpedeó") + 1.1, "boom"), (c.wf("hundió"), "crack", .6), (c.wf("hundió") + .3, "boom_soft", .7)]

def s3(img, c, lt):
    sea(img, lt, 1100)
    tn = c.wf("Nadó"); tb = c.wf("balsa")
    on_raft(img, lt, 720, 1500, p=mk(**idle(lt), t=lt, mouth="o") if lt > tb + .2 else None, sc=.62, rsc=.9)
    if lt < tb + .2:
        k = ease((lt - tn + .6)/(tb - tn + .8)); x = lerp(180, 560, k)
        sw = math.sin(lt*9)
        draw_fig(img, POON, mk(t=lt, mouth="o", af=(2.4 + sw*.6, .3), ab=(-2.0 - sw*.6, -.3), tilt=.1*sw), x, 1930, sc=.62)
        waterline(img, 1640, lt)
    else:
        waterline(img, 1590, lt, SEA, 180)
    show_label(img, lt, c.wf("único"), "ÚNICO SUPERVIVIENTE", 540, 820, size=96, rot=-2)
    tm = c.wf("metros")
    if lt > tm:
        dashed(img, (470, 1640), (970, 1640), ease((lt - tm)/.5), (255, 255, 255), 10)
        show_label(img, lt, tm + .2, "2 METROS", 720, 1760, fg=(30, 30, 36), size=80, rot=2)
    c.cam = [1.02 + .05*ease(lt/c.T), 540, 1300]
S3SFX = lambda c: [(c.wf("único"), "stamp"), (c.wf("Nadó"), "swish"), (c.wf("Nadó") + .5, "swish", .6), (c.wf("balsa") + .2, "thud", .6), (c.wf("metros"), "pop")]

def s4(img, c, lt):
    sea(img, lt, 1100, sky_cols=((200, 160, 120), (240, 210, 170)))
    ta = c.wf("acabó"); ts = c.wf("solo")
    on_raft(img, lt, 540, 1550, p=mk(**idle(lt), t=lt, mouth="sad" if lt > ta else "flat", look=(.6, .6), tilt=.08 if lt > ta else 0), sc=.66)
    for i in range(4):
        tg = ta + i*.12
        if lt < tg: put(img, tin(((200, 60, 50), (60, 120, 180), (220, 170, 50), (90, 150, 90))[i]), 330 + i*130, 1450 + math.sin(lt*2.2)*10)
        elif lt < tg + .3: put(img, tin(), 330 + i*130, 1450 - 200*(lt - tg), alpha=1 - (lt - tg)/.3, sc=1 + (lt - tg))
    waterline(img, 1600, lt, SEA, 180)
    show_label(img, lt, c.wf("comida"), "SIN COMIDA", 540, 800, size=110, rot=-2)
    show_stamp(img, lt, ts, 600, 1000, "SOLO", (40, 40, 50))
S4SFX = lambda c: [(c.wf("comida"), "pop")] + [(c.wf("acabó") + i*.12, "pop", .5) for i in range(4)] + [(c.wf("solo"), "stamp")]

def s5(img, c, lt):
    sea(img, lt, 1100, sky_cols=((70, 76, 100), (140, 140, 160)), water=(36, 80, 116), sun=False)
    rain(img, lt, 120, 7, 120)
    tc = c.wf("chaleco")
    p = mk(**idle(lt), t=lt, look=(0, -1), mouth="grin" if lt > c.wf("lluvia") + .6 else "o", af=(2.6, .2), ab=(-2.6, -.2))
    on_raft(img, lt, 540, 1560, p=p, sc=.66)
    put(img, canvas_bowl() if lt < tc else jacket(), 540, 960 + math.sin(lt*2.2)*10, sc=.8 if lt < tc else pop(lt, tc)*.7, rot=0)
    D_ = c.P("drop")
    if int(lt*30) % 2 == 0: D_.emit(540 + random.uniform(-150, 150), 640, 1, (200, 300), (160, 200, 255, 220), .5, g=600, size=(8, 12), ang=(1.5, 1.64))
    D_.draw(img)
    waterline(img, 1610, lt, (36, 80, 116), 180)
    show_label(img, lt, c.wf("lluvia"), "AGUA DE LLUVIA", 540, 760, fg=(30, 60, 120), size=100, rot=-2)
    show_label(img, lt, tc, "CHALECO SALVAVIDAS", 540, 1180, size=70, rot=2)
S5SFX = lambda c: [(0, "rain:3.5", .9), (0, "thunder", .4), (c.wf("lluvia"), "pop"), (c.wf("chaleco"), "pop")]

def s6(img, c, lt):
    img.alpha_composite(grad((170, 128, 86), (130, 92, 60)))
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(9): d.rectangle((i*120, 0, i*120 + 112, H), fill=(150 + (i % 2)*16, 110 + (i % 2)*10, 70, 255))
    tl = c.wf("linterna"); tc = c.wf("clavo"); ta = c.wf("anzuelos")
    if lt < ta:
        put(img, flashlight(), 380, 1000, sc=pop(lt, tl - .3), rot=-10)
        if lt > tl + .3: put(img, wire(), lerp(380, 400, ease(lt - tl - .3)), lerp(1000, 1250, ease(lt - tl - .3)), sc=1.0)
        put(img, nail(), 800, 1300, sc=pop(lt, tc), rot=20)
    else:
        u = lt - ta
        if u < .25: flash(img, .6*(1 - u/.25))
        put(img, hook(), 400, 1250, sc=pop(lt, ta), rot=-8 + math.sin(lt*2)*4)
        put(img, hook(), 720, 1300, sc=pop(lt, ta + .15)*.8, rot=12 + math.sin(lt*2 + 1)*4)
        P = c.P("sp")
        if abs(u) < 1/30: P.emit(560, 1250, 24, (200, 500), (255, 230, 120, 255), .6, size=(4, 8))
        P.draw(img)
    show_label(img, lt, tl, "LINTERNA", 380, 800, fg=(30, 30, 36), size=80, rot=-3, t1=ta - .1)
    show_label(img, lt, tc, "CLAVO", 800, 1080, fg=(30, 30, 36), size=80, rot=3, t1=ta - .1)
    show_label(img, lt, ta, "ANZUELOS CASEROS", 540, 820, size=104, rot=-2)
    c.cam = [1.04, 540, 1150]
S6SFX = lambda c: [(c.wf("linterna") - .3, "pop"), (c.wf("linterna") + .3, "rattle", .6), (c.wf("clavo"), "clank"), (c.wf("anzuelos"), "sparkle"), (c.wf("anzuelos"), "ding", .6)]

def s7(img, c, lt):
    ti = c.wf("tiburón"); tv = c.wf("venció")
    sea(img, lt, 1100, sky_cols=((60, 70, 96), (150, 130, 130)), water=(30, 76, 110), sun=False)
    vignette(img, 120)
    if lt < ti:
        a = lt*1.6; put(img, fin(), 540 + math.cos(a)*380, 1470 + math.sin(a)*110)
    win = lt > tv
    p = mk(**idle(lt), t=lt, eyes="wide" if not win else "open", mouth="o" if not win else "grin", af=(2.7, .2) if win else (.9, -.6), ab=(-2.7, -.2) if win else (-.9, .6))
    on_raft(img, lt, 400, 1560, p=p, sc=.62, rsc=1.15)
    if lt > ti:
        k = clamp((lt - ti)/.6); x = lerp(1100, 700, eout(k)); y = 1500 - 300*math.sin(k*math.pi) + (0 if k < 1 else 0)
        put(img, shark(.85, belly_up=win), x, y + (40 if win else 0), rot=(180 if win else -20 + 20*k), sc=1.0)
        if abs(lt - ti - .6) < .1: c.shake = 20
        P = c.P("spl")
        if abs(lt - ti) < 1/30: P.emit(1000, 1600, 36, (300, 900), (255, 255, 255, 230), 1.0, g=1400, size=(12, 26), ang=(-2.8, -.3))
        P.draw(img)
    waterline(img, 1610, lt, (30, 76, 110), 190)
    if COVER: return
    show_label(img, lt, c.wf("increíble"), "LO MÁS LOCO...", 540, 760, fg=(30, 30, 36), size=90, rot=-2, t1=ti)
    show_label(img, lt, ti, "¡UN TIBURÓN!", 540, 800, size=120, rot=-3)
    show_stamp(img, lt, tv, 560, 1060, "¡LO VENCIÓ!", (40, 140, 70))
S7SFX = lambda c: [(0, "riser:1.5", .6), (c.wf("tiburón"), "boom_soft"), (c.wf("tiburón") + .6, "thud"), (c.wf("venció"), "stamp"), (c.wf("venció") + .2, "crowd", .5)]

def s8(img, c, lt):
    sea(img, lt, 1150)
    tl = c.wf("largo"); ta = c.wf("aguantando")
    put(img, freighter(.5), 300 + lt*150, 1110)
    wave = lt < ta
    p = mk(**idle(lt), t=lt, mouth="o" if wave else "flat", af=(2.6 + math.sin(lt*10)*.4, .2) if wave else (.16, -.12), ab=(-2.6 - math.sin(lt*10)*.4, -.2) if wave else (-.16, .12),
           look=(.6, -.2))
    on_raft(img, lt, 420, 1580, p=p, sc=.64)
    waterline(img, 1630, lt, SEA, 180)
    if wave: show_bubble(img, lt, .3, "¡AQUÍ!", 260, 860, 64, t1=tl)
    show_label(img, lt, tl, "PASÓ DE LARGO", 600, 800, size=110, rot=-2, t1=ta - .1)
    if lt > ta: counter_label(img, lt, ta, c.T, 30, 120, 540, 820, "DÍA {:d}", "", 130, (30, 30, 36))
    c.cam = [1.0 + .05*ease(lt/c.T), 540, 1250]
S8SFX = lambda c: [(0, "wind:4", .5), (.3, "pop"), (c.wf("largo"), "thud", .7), (c.wf("aguantando"), "tick:2", .8)]

def s9(img, c, lt):
    tb = c.wf("bajó")
    if lt < tb - .1:
        sea(img, lt, 1150, sky_cols=((140, 196, 236), (250, 230, 190)))
        te = c.wf("encontraron")
        k = ease((lt - c.wf("pescadores") + .5)/1.2)
        bx = lerp(1350, 700, k)
        draw_fig(img, FISH1, mk(**idle(lt, 2), t=lt, af=(2.5, .3), mouth="grin"), bx - 120, 1300, sc=.42, flip=True)
        draw_fig(img, FISH2, mk(**idle(lt, 4), t=lt, af=(1.2, .9), mouth="smile"), bx + 60, 1300, sc=.42, flip=True)
        put(img, fishing_boat(), bx, 1260 + math.sin(lt*2)*8, sc=.9)
        win = lt > te
        on_raft(img, lt, 300, 1600, p=mk(**idle(lt), t=lt, mouth="grin" if win else "flat", af=(2.6, .3) if win else (.16, -.12), ab=(-2.6, -.3) if win else (-.16, .12)), sc=.6)
        waterline(img, 1650, lt, SEA, 180)
        show_label(img, lt, .1, "ABRIL · 1943", 540, 780, fg=(30, 30, 36), size=110, rot=-2)
        show_label(img, lt, c.wf("pescadores"), "PESCADORES BRASILEÑOS", 600, 930, size=80, rot=2)
        c.cam = [1.0 + .05*ease(lt/c.T), 540, 1250]
    else:
        img.alpha_composite(grad((140, 196, 236), (250, 230, 190)))
        d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1150, W, 1380), fill=SEA + (255,))
        d.polygon([(0, 1380), (W, 1330), (W, H), (0, H)], fill=(236, 214, 160, 255))
        for i, x in enumerate((80, 960, 1060)): put(img, _palm(560 + i*60, i), x, 1500, anchor="b")
        k = clamp((lt - tb)/2.5)
        draw_fig(img, POON_T, mk(**walk(lt, 1.3), t=lt, mouth="grin"), lerp(200, 640, k), 1860, sc=.9)
        show_label(img, lt, c.wf("pie"), "¡POR SU PROPIO PIE!", 540, 900, fg=(40, 130, 70), size=100, rot=-3)
        show_label(img, lt, .05, "BRASIL", 540, 760, fg=(30, 30, 36), size=90, rot=2)
S9SFX = lambda c: [(.1, "pop"), (c.wf("pescadores") - .5, "whoosh_long", .6), (c.wf("pescadores"), "pop"), (c.wf("encontraron"), "ding", .6), (c.wf("bajó") - .1, "whoosh"), (c.wf("bajó"), "sand:2", .6), (c.wf("pie"), "stamp")]

def s10(img, c, lt):
    img.alpha_composite(grad((250, 214, 120), (240, 170, 80)))
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(18):
        a = i*math.pi/9 + lt*.15
        d.polygon([(540, 1250), (540 + math.cos(a)*1500, 1250 + math.sin(a)*1500), (540 + math.cos(a + .1)*1500, 1250 + math.sin(a + .1)*1500)], fill=(255, 255, 255, 40))
    te = c.wf("Espero")
    pp = mk(**talk(lt), t=lt) if lt > te else mk(**idle(lt), t=lt, mouth="grin", af=(2.6, .3))
    draw_fig(img, POON, pp, 540, 2300, sc=1.4)
    show_label(img, lt, .05, "133 DÍAS", 540, 780, size=150, rot=-2, t1=te - .1)
    if lt < te: show_stamp(img, lt, c.wf("récord"), 540, 1000, "RÉCORD MUNDIAL", (200, 30, 30))
    show_label(img, lt, te, "«ESPERO QUE NADIE", 540, 760, fg=(30, 30, 36), size=96, rot=-2)
    show_label(img, lt, te + .5, "TENGA QUE BATIRLO»", 540, 900, fg=(30, 30, 36), size=96, rot=2)
    c.cam = [1.0 + .05*ease(lt/c.T), 540, 1150]
S10SFX = lambda c: [(.05, "pop"), (c.wf("récord"), "stamp"), (c.wf("récord") + .3, "sparkle"), (c.wf("Espero"), "pop"), (c.wf("Espero") + .5, "pop")]

SHOTS = [dict(beat=0, draw=s0, sfx=S0SFX, cut="white"), dict(beat=1, draw=s1, sfx=S1SFX), dict(beat=2, draw=s2, sfx=S2SFX),
         dict(beat=3, draw=s3, sfx=S3SFX), dict(beat=4, draw=s4, sfx=S4SFX), dict(beat=5, draw=s5, sfx=S5SFX),
         dict(beat=6, draw=s6, sfx=S6SFX), dict(beat=7, draw=s7, sfx=S7SFX), dict(beat=8, draw=s8, sfx=S8SFX),
         dict(beat=9, draw=s9, sfx=S9SFX), dict(beat=10, draw=s10, sfx=S10SFX)]
MOOD = "epic"
