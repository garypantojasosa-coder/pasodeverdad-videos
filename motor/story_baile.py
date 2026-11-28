from engine import *
from chars import *
from props import *
from extra import pepe_finale, FINSFX
import os
COVER = os.environ.get("NOCAP") == "1"

TROF = dict(DEF_LOOK); TROF.update(hair_style="bun", hair=(120, 70, 40), dress=(160, 60, 60), shirt=(220, 200, 160), shirt_d=(196, 176, 136), belt=(90, 60, 40),
                                   collar=(250, 246, 230), boot=(80, 50, 30), skin=(240, 200, 170))
DOC = dict(DEF_LOOK); DOC.update(dress=(30, 30, 40), shirt=(30, 30, 40), shirt_d=(20, 20, 28), belt=None, collar=(250, 250, 250), beard=True, glasses=True,
                                 hair=(150, 150, 150), hat="top", hat_col=(30, 30, 36), boot=(20, 20, 20))
DOC2 = dict(DOC); DOC2.update(beard=False, mustache=True, glasses=False, hair=(90, 60, 40), dress=(80, 40, 60), shirt=(80, 40, 60), shirt_d=(60, 30, 46))
MUS = dict(DEF_LOOK); MUS.update(shirt=(40, 100, 160), shirt_d=(30, 80, 130), pants=(200, 180, 60), hat="cap", hat_col=(206, 50, 40), belt=(80, 60, 40), collar=None)
PRI = dict(DEF_LOOK); PRI.update(dress=(90, 60, 40), shirt=(90, 60, 40), shirt_d=(70, 46, 30), belt=(220, 200, 150), collar=None, hair_style="bald", hair=(120, 100, 80))
VILL = []
for i, (sh, pa, hr, dress) in enumerate((((90, 130, 80), (110, 90, 60), (60, 40, 30), None), ((200, 160, 80), (80, 70, 60), (160, 110, 60), (200, 160, 80)),
                                         ((140, 80, 120), (70, 70, 80), (40, 30, 26), (140, 80, 120)), ((100, 120, 170), (90, 80, 70), (200, 170, 110), None),
                                         ((180, 90, 60), (70, 60, 50), (90, 60, 40), None), ((120, 150, 130), (100, 90, 70), (30, 26, 24), (120, 150, 130)))):
    L = dict(DEF_LOOK); L.update(shirt=sh, shirt_d=tuple(int(v*.85) for v in sh), pants=pa, hair=hr, dress=dress, belt=(80, 60, 40), collar=None,
                                 hair_style="long" if dress else "short", hat="cap" if i == 4 else None, hat_col=(90, 70, 50))
    VILL.append(L)

def dance(t, seed=0, amp=1.0, wild=1.0):
    s = math.sin(t*7 + seed*1.7); c_ = math.cos(t*7 + seed*1.7)
    return dict(af=(2.2*wild + .6*s, .5 + .3*c_), ab=(-2.2*wild + .6*s, -.5 - .3*c_), lf=(.55*s*amp, -.05 - .4*max(0, s)*amp), lb=(-.4*s*amp, -.05 - .3*max(0, -s)*amp),
                tilt=.12*s, bob=-abs(c_)*22*amp, mouth="o" if (t*2 + seed) % 2 < 1 else "grin", eyes="wide")

def tired(t, seed=0):
    return dict(eyes="spiral", mouth="wobble", tilt=.2 + .05*math.sin(t*2 + seed), af=(.3, .2), ab=(-.3, -.2), lf=(.3, -.2), lb=(-.2, -.1), lean=.15)

# ------------------------------------------------------------------ sprites
@cached
def tudor(w=420, h=640, wall=(240, 226, 196), roof=(150, 70, 56), seed=1):
    def dr(c):
        bm = (100, 66, 44)
        c.rect((0, h*.32, w, h), wall); c.poly([(-10, h*.34), (w/2, 0), (w + 10, h*.34)], roof)
        for x in (0, w*.33, w*.66, w - 18): c.rect((x, h*.32, x + 18, h), bm)
        for y in (h*.32, h*.62, h - 18): c.rect((0, y, w, y + 18), bm)
        c.line([(0, h*.32), (w*.33, h*.62)], bm, 12); c.line([(w*.66, h*.32), (w, h*.62)], bm, 12)
        for x in (w*.08, w*.74): c.rect((x, h*.40, x + w*.17, h*.54), (150, 190, 210), 6)
        c.rect((w*.40, h*.72, w*.6, h), (110, 70, 44), 30)
    return paper_sprite(w, h, dr, seed=seed)

@cached
def cathedral():
    def dr(c):
        col = (196, 120, 110)
        c.rect((60, 300, 340, 900), col); c.poly([(150, 300), (200, 0), (250, 300)], col); c.rect((140, 260, 260, 320), col)
        c.circ(200, 420, 60, (240, 220, 150)); c.rect((170, 700, 230, 900), (110, 60, 50), 30)
        for x in (90, 290): c.rect((x - 16, 520, x + 16, 640), (110, 60, 50), 14)
    return paper_sprite(400, 900, dr)

@cached
def note(crossed=False):
    def dr(c):
        c.circ(60, 200, 44, (30, 30, 36)); c.rect((92, 40, 108, 200), (30, 30, 36)); c.poly([(100, 40), (180, 80), (180, 120), (100, 90)], (30, 30, 36))
        if crossed: c.line([(0, 0), (200, 260)], (206, 50, 40), 22); c.line([(200, 0), (0, 260)], (206, 50, 40), 22)
    return paper_sprite(200, 260, dr)

@cached
def stage():
    def dr(c):
        c.rect((0, 0, 900, 140), (150, 100, 60), 10); c.rect((0, 0, 900, 30), (120, 80, 50))
        for x in range(0, 900, 100): c.rect((x + 10, 140, x + 30, 260), (110, 70, 44))
        for i, x in enumerate(range(0, 900, 150)): c.poly([(x, 0), (x + 150, 0), (x + 75, -60)], (206, 50, 40) if i % 2 else (255, 206, 40))
    return paper_sprite(900, 270, dr)

def drum_hand(c, h):
    x, y = h; c.rect((x - 40, y, x + 40, y + 70), (200, 60, 50), 10); c.rect((x - 40, y, x + 40, y + 14), (240, 230, 200))

def flute_hand(c, h):
    x, y = h; c.cap((x - 20, y + 10), (x + 90, y - 60), 12, (150, 100, 50))

def cross_hand(c, h):
    x, y = h; c.rect((x - 6, y - 60, x + 6, y + 20), (200, 160, 60)); c.rect((x - 26, y - 40, x + 26, y - 30), (200, 160, 60))

@cached
def red_shoes():
    def dr(c):
        for dx in (0, 150): c.poly([(dx, 60), (dx + 40, 10), (dx + 90, 20), (dx + 130, 60), (dx + 130, 90), (dx, 90)], (210, 40, 50)); c.rect((dx, 80, dx + 130, 96), (90, 30, 30))
    return paper_sprite(290, 100, dr)

@cached
def thermometer():
    def dr(c): c.rect((30, 0, 70, 300), (250, 250, 250), 20); c.rect((40, 80, 60, 280), (206, 50, 40), 10); c.circ(50, 300, 40, (206, 50, 40))
    return paper_sprite(100, 350, dr)

@cached
def brain_cloud():
    def dr(c):
        for (x, y, r) in ((150, 160, 110), (290, 120, 120), (420, 170, 110), (230, 250, 110), (370, 260, 100)): c.circ(x, y, r, (240, 160, 170))
        for i in range(6): x = 130 + i*60; c.arc((x - 40, 90, x + 40, 210), 200, 340, (210, 120, 136), 8)
    return paper_sprite(560, 380, dr)

# ------------------------------------------------------------------ helpers
def street(img, lt, pan=0, sky=((150, 190, 220), (236, 226, 200)), night=False):
    img.alpha_composite(grad(*sky))
    if night: img.alpha_composite(stars_layer(2, 90))
    put(img, cathedral(), 540 + pan*.2, 1100)
    for i, x in enumerate((-60, 300, 780, 1140)):
        put(img, tudor(420, 640 + (i % 2)*80, roof=((150, 70, 56), (110, 80, 70))[i % 2], seed=i + 2), x + pan*.5, 1660, anchor="b")
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1640, W, H), fill=(170, 160, 150, 255))
    for r in range(1660, H, 50):
        off = (r//50 % 2)*40
        for x in range(-80 + off, W, 80): d.rounded_rectangle((x + 4 + pan % 80, r + 4, x + 74 + pan % 80, r + 44), 10, fill=(150, 140, 130, 255))

def crowd(img, lt, n, y0=1880, sc=.55, seed=0, wild=1.0, spread=1.0):
    r = random.Random(seed); pts = []
    for i in range(n):
        x = 540 + r.uniform(-470, 470)*spread; y = y0 - r.uniform(0, 160)
        pts.append((y, x, i))
    for y, x, i in sorted(pts):
        s = sc*(1 - (y0 - y)/600)
        draw_fig(img, VILL[i % len(VILL)], mk(**dance(lt, i, wild=wild), t=lt), x, y, sc=s, flip=i % 2 == 1)

# ------------------------------------------------------------------ shots
def s0(img, c, lt):
    street(img, lt, -lt*30)
    crowd(img, lt, 9, seed=3)
    if COVER: return
    show_label(img, lt, max(1.75, c.wf("bailaron")), "BAILARON SIN PARAR", 540, 880, fg=(30, 30, 36), size=100, rot=-2)
    show_label(img, lt, max(2.0, c.wf("semanas")), "¡DURANTE SEMANAS!", 540, 1030, size=100, rot=2)
    c.cam = [1.08 - .06*ease(lt/c.T), 540, 1000]
S0SFX = lambda c: [(0, "boom_soft"), (0, "crowd", .5), (1.75, "pop"), (max(2.0, c.wf("semanas")), "stamp")]

def s1(img, c, lt):
    street(img, lt, -lt*20)
    put(img, calendar("14", "JULIO", "1518"), 540, 1300, sc=pop(lt, c.wf("julio"))*1.0, rot=-3)
    show_label(img, lt, .05, "ESTRASBURGO", 540, 860, fg=(30, 30, 36), size=110, rot=-2)
    c.cam = [1.0 + .06*ease(lt/c.T), 540, 1000]
S1SFX = lambda c: [(.05, "pop"), (c.wf("julio"), "pop"), (.1, "ding", .5)]

def s2(img, c, lt):
    street(img, lt)
    tb = c.wf("bailar"); tm = c.wf("música")
    p = mk(**(dance(lt) if lt > tb else idle(lt)), t=lt)
    if lt < tb: p.update(mouth="smile", eyes="open")
    draw_fig(img, TROF, p, 540, 1880, sc=1.0)
    show_label(img, lt, c.wf("Frau"), "FRAU TROFFEA", 540, 860, fg=(30, 30, 36), size=110, rot=-2)
    if lt > tm: put(img, note(True), 830, 1150, sc=pop(lt, tm)*.8)
    show_label(img, lt, tm, "¡SIN MÚSICA!", 540, 1010, size=100, rot=2)
    c.cam = [1.02, 540, 1000]
S2SFX = lambda c: [(c.wf("Frau"), "pop"), (c.wf("bailar"), "whoosh"), (c.wf("música"), "stamp")]

def s3(img, c, lt):
    # día y noche pasan
    cyc = (lt*1.4) % 1
    night = cyc > .5
    street(img, lt, sky=((150, 190, 220), (236, 226, 200)) if not night else ((20, 26, 60), (60, 60, 100)), night=night)
    d = ImageDraw.Draw(img, "RGBA"); a = cyc*2*math.pi
    d.ellipse((540 + math.cos(a - math.pi/2)*0 - 70 + math.sin(a)*380, 800 - 70 + abs(math.cos(a))*0, 540 - 70 + math.sin(a)*380 + 140, 800 + 70), fill=(255, 236, 140, 255) if not night else (240, 240, 220, 255))
    draw_fig(img, TROF, mk(**dance(lt), t=lt), 540, 1880, sc=1.0)
    tc = c.wf("cuatro"); ts = c.wf("seis")
    show_label(img, lt, .1, "NO PARÓ", 540, 860, fg=(30, 30, 36), size=110, rot=-2)
    show_label(img, lt, tc, "4...", 300, 1030, size=110, rot=-4)
    show_label(img, lt, ts, "...6 DÍAS", 700, 1030, size=110, rot=4)
    c.cam = [1.02, 540, 1000]
S3SFX = lambda c: [(.1, "pop"), (c.wf("cuatro"), "pop"), (c.wf("seis"), "stamp"), (.1, "tick:2", .4)]

def s4(img, c, lt):
    street(img, lt)
    tt = c.wf("treinta")
    n = 1 + int(10*clamp((lt - .2)/(tt - .2 + .3)))
    crowd(img, lt, n, seed=7)
    counter_label(img, lt, .2, tt + .2, 1, 30, 540, 860, fmt="+{:,}", suffix=" VECINOS", size=110)
    c.cam = [1.02, 540, 1000]
S4SFX = lambda c: [(.2, "roll:1.5"), (c.wf("treinta"), "stamp"), (.2, "crowd", .5)]

def s5(img, c, lt):
    img.alpha_composite(room_bg((200, 180, 140), (120, 90, 60), win=True, frame=False, seed=8))
    tc = c.wf("caliente"); tb = c.wf("bailar")
    draw_fig(img, DOC, mk(**(talk(lt) if lt < tb else idle(lt)), t=lt), 300, 1880, sc=.95)
    draw_fig(img, DOC2, mk(**idle(lt, 2), t=lt, mouth="grin" if lt > tb else "flat", af=(2.6, .3) if lt > tb else (.16, -.12)), 780, 1880, sc=.95, flip=True)
    if lt > tc - .3: put(img, thermometer(), 540, 1300, sc=pop(lt, tc - .3)*.9, rot=math.sin(lt*6)*5)
    show_label(img, lt, c.wf("médicos"), "LOS MÉDICOS", 540, 860, fg=(30, 30, 36), size=104, rot=-2, t1=tc - .1)
    show_label(img, lt, tc, "\"SANGRE CALIENTE\"", 540, 860, fg=(30, 30, 36), size=96, rot=-2)
    show_stamp(img, lt, tb, 540, 1050, "CURA: ¡BAILAR MÁS!")
    c.cam = [1.02, 540, 1000]
S5SFX = lambda c: [(c.wf("médicos"), "pop"), (c.wf("caliente") - .3, "pop"), (c.wf("bailar"), "stamp")]

def s6(img, c, lt):
    street(img, lt)
    ts = c.wf("escenarios"); tm = c.wf("músicos")
    put(img, stage(), 540, 1640, sc=pop(lt, ts))
    if lt > tm:
        k = pop(lt, tm)
        draw_fig(img, MUS, mk(**idle(lt), t=lt, mouth="grin", af=(1.3, .6), hand_f=drum_hand), 260, 1530, sc=.6*k)
        draw_fig(img, MUS, mk(**idle(lt, 1), t=lt, mouth="o", af=(1.6, 1.4), hand_f=flute_hand), 820, 1530, sc=.6*k, flip=True)
        for i in range(3):
            u = ((lt - tm)*.6 + i/3) % 1
            put(img, note(), 260 + u*200 + i*120, 1200 - u*300, sc=.35, alpha=1 - u)
    if lt > c.wf("bailando"): draw_fig(img, VILL[1], mk(**dance(lt, 3), t=lt), 540, 1530, sc=.6)
    show_label(img, lt, ts, "ESCENARIOS", 540, 860, fg=(30, 30, 36), size=104, rot=-2)
    show_label(img, lt, tm, "¡Y MÚSICOS!", 540, 1010, size=100, rot=2)
    c.cam = [1.02, 540, 1000]
S6SFX = lambda c: [(c.wf("escenarios"), "thud"), (c.wf("escenarios"), "pop"), (c.wf("músicos"), "pop"), (c.wf("músicos") + .2, "ding", .5)]

def s7(img, c, lt):
    street(img, lt)
    tr = c.wf("revés"); tc = c.wf("cuatrocientas")
    n = 6 + int(14*clamp((lt - tr)/(tc - tr + .4))) if lt > tr else 6
    crowd(img, lt, n, seed=11, sc=.5, spread=1.05)
    show_stamp(img, lt, tr, 540, 860, "¡SALIÓ AL REVÉS!")
    counter_label(img, lt, c.wf("mes"), tc + .3, 30, 400, 540, 1060, suffix=" PERSONAS", size=110)
    c.cam = [1.02 + .05*ease(lt/c.T), 540, 1000]
S7SFX = lambda c: [(c.wf("revés"), "stamp"), (c.wf("mes"), "roll:1.4"), (c.wf("cuatrocientas"), "pop"), (c.wf("revés"), "crowd", .6)]

def s8(img, c, lt):
    street(img, lt, sky=((120, 110, 130), (200, 180, 170)))
    vignette(img, 140)
    for i, x in enumerate((200, 420, 660, 880)):
        draw_fig(img, VILL[i], mk(**tired(lt, i), t=lt), x, 1880 - (i % 2)*40, sc=.6, flip=i % 2 == 1)
    show_label(img, lt, c.wf("agotados"), "AGOTADOS", 540, 860, fg=(30, 30, 36), size=110, rot=-2)
    show_label(img, lt, c.wf("murieron"), "ALGUNOS MURIERON", 540, 1010, fg=(255, 255, 255), size=90, rot=2, bg=(40, 40, 46))
    c.cam = [1.0 + .05*ease(lt/c.T), 540, 1000]
S8SFX = lambda c: [(c.wf("agotados"), "pop"), (c.wf("murieron"), "thud")]

def s9(img, c, lt):
    tsv = c.wf("santuario")
    if lt < tsv - .15:
        street(img, lt)
        put(img, note(True), 540, 1350, sc=pop(lt, c.wf("prohibieron"))*1.4)
        show_stamp(img, lt, c.wf("música"), 540, 900, "MÚSICA PROHIBIDA")
    else:
        img.alpha_composite(grad((60, 50, 70), (30, 26, 36)))
        d = ImageDraw.Draw(img, "RGBA")
        for i in range(8):
            x = 160 + i*110; fl = math.sin(lt*10 + i)*6
            d.rectangle((x - 10, 1250, x + 10, 1360), fill=(240, 236, 220, 255)); d.ellipse((x - 12, 1210 + fl, x + 12, 1250), fill=(255, 210, 90, 255))
        d.rectangle((0, 1700, W, H), fill=(80, 70, 60, 255))
        draw_fig(img, PRI, mk(**idle(lt), t=lt, mouth="flat", af=(1.4, .4)), 800, 1880, sc=.85, flip=True)
        tz = c.wf("zapatos"); tcr = c.wf("cruz")
        draw_fig(img, TROF, mk(**idle(lt), t=lt, eyes="sleep", mouth="flat", af=(1.2, 1.6) if lt > tcr else (.16, -.12), hand_f=cross_hand if lt > tcr else None), 380, 1880, sc=.95)
        if lt > tz: put(img, red_shoes(), 380, 1860, sc=pop(lt, tz)*.9)
        show_label(img, lt, tsv, "SANTUARIO DE SAN VITO", 540, 860, fg=(30, 30, 36), size=86, rot=-2)
        show_label(img, lt, tz, "ZAPATOS ROJOS", 540, 1010, size=96, rot=2)
    c.cam = [1.02, 540, 1000]
S9SFX = lambda c: [(c.wf("prohibieron"), "pop"), (c.wf("música"), "stamp"), (c.wf("santuario") - .15, "whoosh"), (c.wf("santuario"), "ding", .5), (c.wf("zapatos"), "pop"), (c.wf("cruz"), "sparkle")]

def s10(img, c, lt):
    img.alpha_composite(grad((240, 226, 200), (214, 196, 160)))
    th = c.wf("histeria")
    put(img, brain_cloud(), 540, 1250, sc=pop(lt, .1)*1.1, rot=math.sin(lt*2)*3)
    for i in range(6):
        a = lt*1.2 + i*math.pi/3
        put(img, _qmark(), 540 + math.cos(a)*380, 1300 + math.sin(a)*260, sc=.6)
    show_label(img, lt, c.wf("expertos"), "LOS EXPERTOS CREEN...", 540, 860, fg=(30, 30, 36), size=90, rot=-2, t1=th - .1)
    show_label(img, lt, th, "HISTERIA COLECTIVA", 540, 860, size=100, rot=-2)
    show_label(img, lt, c.wf("hambre"), "HAMBRE Y MIEDO", 540, 1650, fg=(30, 30, 36), size=96, rot=2)
    c.cam = [1.0 + .05*ease(lt/c.T), 540, 1000]
S10SFX = lambda c: [(c.wf("expertos"), "pop"), (c.wf("histeria"), "stamp"), (c.wf("hambre"), "pop")]

@cached
def _qmark():
    def dr(c): c.text((60, 80), "?", anton(130), (206, 50, 40), anchor="mm")
    return paper_sprite(120, 160, dr, border=6)

def s11(img, c, lt): pepe_finale(img, c, lt, card_title="ESTRASBURGO 1518")

SHOTS = [dict(beat=0, draw=s0, sfx=S0SFX, cut="white"), dict(beat=1, draw=s1, sfx=S1SFX), dict(beat=2, draw=s2, sfx=S2SFX),
         dict(beat=3, draw=s3, sfx=S3SFX), dict(beat=4, draw=s4, sfx=S4SFX), dict(beat=5, draw=s5, sfx=S5SFX),
         dict(beat=6, draw=s6, sfx=S6SFX), dict(beat=7, draw=s7, sfx=S7SFX), dict(beat=8, draw=s8, sfx=S8SFX),
         dict(beat=9, draw=s9, sfx=S9SFX), dict(beat=10, draw=s10, sfx=S10SFX), dict(beat=11, draw=s11, sfx=FINSFX)]
MOOD = "mystery"
TAIL = 1.4
HOOK = dict(lines=["BAILARON SIN PARAR", "DURANTE SEMANAS"], hl=["bailaron", "semanas"], series="MISTERIOS DE VERDAD #1")
HOOK_T = 1.6
