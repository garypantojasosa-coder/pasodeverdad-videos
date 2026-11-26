from engine import *
from chars import *
from props import *

ANN = dict(DEF_LOOK); ANN.update(hair_style="curly", hair=(50, 34, 28), dress=(80, 120, 180), shirt=(80, 120, 180), shirt_d=(60, 96, 150),
                                 belt=(240, 240, 236), collar=(255, 255, 255), boot=(120, 40, 40), skin=(240, 196, 164))
NB1 = dict(DEF_LOOK); NB1.update(shirt=(200, 120, 90), shirt_d=(170, 96, 70), pants=(60, 70, 100), hair=(140, 90, 50), hat="cap", hat_col=(60, 90, 140))
NB2 = dict(DEF_LOOK); NB2.update(hair_style="bun", hair=(160, 120, 70), dress=(220, 170, 80), shirt=(220, 170, 80), shirt_d=(190, 140, 60), belt=None, boot=(80, 50, 40))
REP = dict(DEF_LOOK); REP.update(hat="fedora", hat_col=(90, 80, 70), shirt=(130, 130, 140), shirt_d=(106, 106, 116), pants=(90, 90, 100), lapels=(100, 100, 110), tie=(40, 60, 120), collar=(240, 240, 240), belt=None)
POL = dict(DEF_LOOK); POL.update(hat="police", hat_col=(36, 46, 80), shirt=(46, 60, 100), shirt_d=(36, 48, 84), pants=(36, 48, 84), belt=(30, 30, 30), collar=None, mustache=True)
MAY = dict(DEF_LOOK); MAY.update(hat="top", hat_col=(40, 40, 46), shirt=(50, 50, 60), shirt_d=(40, 40, 50), pants=(50, 50, 60), lapels=(36, 36, 44), collar=(240, 240, 240), tie=(150, 40, 40), sash=(200, 50, 50), hair=(160, 160, 160), belt=None, glasses=True)
LIVING = (232, 210, 176)

def living(img, hole=0.0):
    img.alpha_composite(room_bg(LIVING, (150, 104, 70), win=True, frame=True, seed=9))
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 0, W, 120), fill=(140, 100, 70, 255)); d.rectangle((0, 112, W, 130), fill=(110, 76, 52, 255))
    if hole > 0:
        r = random.Random(2); pts = []
        for i in range(16):
            a = i*2*math.pi/16; rr = 130*hole*r.uniform(.7, 1.1); pts.append((520 + math.cos(a)*rr*1.3, 60 + math.sin(a)*rr*.6))
        d.polygon(pts, fill=(90, 120, 170, 255))
    put(img, radio(True), 880, 1270, anchor="b")
    def tb(c): c.rect((0, 0, 300, 24), (120, 80, 52), 6); c.rect((30, 24, 54, 280), (100, 66, 42)); c.rect((246, 24, 270, 280), (100, 66, 42))
    put(img, _table(), 880, 1560, anchor="b")

@cached
def _table():
    def tb(c): c.rect((0, 0, 320, 26), (120, 80, 52), 6); c.rect((30, 26, 56, 300), (100, 66, 42)); c.rect((264, 26, 290, 300), (100, 66, 42))
    return paper_sprite(320, 300, tb)

def lying(img, L, p, cx, cy, sc=.8):
    spr, hp, fp = figure(L, p)
    spr = spr.rotate(-90 if False else 90, expand=True, resample=Image.BICUBIC)
    put(img, spr, cx, cy, sc=sc)

def sofa_scene(img, c, lt, eyes="sleep", mouth="smile", quilt_k=1.0, ann=True, bruise=0):
    put(img, sofa(860), 420, 1700, anchor="b")
    if ann: lying(img, ANN, mk(eyes=eyes, mouth=mouth, t=lt, af=(0, 0), ab=(0, 0), lf=(0, 0), lb=(0, 0), bruise=bruise), 470, 1430, sc=.75)
    if quilt_k > 0: put(img, quilt(560), 560 + (1 - quilt_k)*700, 1470)

def zzz(img, lt, x, y):
    for i in range(3):
        u = (lt*.8 + i/3) % 1
        put(img, label("Z", (60, 80, 140), 50 + i*14, rot=0), x + u*90 + i*10, y - u*220, sc=.8, alpha=1 - u)

def s0(img, c, lt):
    ti = c.wf("encima"); tm = c.wf("meteorito")
    living(img, hole=clamp((lt - ti + .05)/.15))
    awake = lt > ti
    sofa_scene(img, c, lt, eyes="wide" if awake else "sleep", mouth="o" if awake else "smile")
    if not awake: zzz(img, lt, 250, 1250)
    # meteor falls through ceiling onto her
    if tm - .2 < lt < ti + .05:
        k = clamp((lt - tm + .2)/(ti - tm + .25)); x, y = lerp(520, 560, k), lerp(-200, 1420, k*k)
        fire_trail(img, x, y, math.pi/2, 380, lt); put(img, meteor(.6), x, y, rot=lt*400)
    if lt >= ti:
        put(img, meteor(.5), 640, 1420, rot=20)
        if lt - ti < .12: flash(img, .9)
        c.shake = 28*max(0, 1 - (lt - ti)/.5)
    D_ = c.P("dust")
    if abs(lt - ti) < .02:
        D_.emit(620, 1420, 30, (100, 500), (210, 190, 160, 220), 1.0, g=300, size=(14, 26), grow=True)
        D_.emit(520, 120, 20, (80, 300), (160, 140, 120, 230), 1.4, g=1200, size=(8, 16))
    D_.draw(img)
    c.cam = [1.06 + .06*ease(lt/c.T), 540, 1250]
S0SFX = lambda c: [(c.wf("meteorito") - .2, "fire", .9), (c.wf("encima"), "boom"), (c.wf("encima"), "crack", .6)]

def s1(img, c, lt):
    landscape(img, -60*ease(lt/c.T), lt, sky_cols=((130, 190, 235), (240, 230, 210)))
    put(img, house(640), 540, 1660, anchor="b")
    ground(img, 0, (110, 160, 80), 1680)
    show_label(img, lt, .05, "SYLACAUGA · ALABAMA", 540, 780, fg=(30, 30, 36), size=92, rot=-2)
    put(img, calendar("30", "NOV", "1954"), 840, 1060, sc=pop(lt, c.wf("treinta")), rot=6)
    c.cam = [1.0 + .06*ease(lt/c.T), 540, 1200]
S1SFX = lambda c: [(.05, "pop"), (c.wf("treinta"), "pop")]

def s2(img, c, lt):
    living(img)
    tm = c.wf("mantas")
    sofa_scene(img, c, lt, eyes="sleep" if lt > tm else "open", quilt_k=ease((lt - tm + .2)/.6))
    if lt > tm + .4: zzz(img, lt, 250, 1250)
    put(img, clock(), 300, 900, sc=.7); clock_hands(img, 300, 900, lt*.5, .7)
    show_label(img, lt, .2, "ANN HODGES · 34 AÑOS", 540, 780, fg=(30, 30, 36), size=90, rot=-2)
    c.cam = [1.04, 540, 1250]
S2SFX = lambda c: [(.2, "pop"), (c.wf("mantas"), "whoosh"), (0, "tick:3.5", .6)]

def s3(img, c, lt):
    landscape(img, 0, lt, sky_cols=((120, 170, 220), (250, 220, 180)))
    ground(img, 0, (110, 160, 80), 1680)
    tb = c.wf("bola"); ta = c.wf("avión")
    if lt > tb - .3:
        k = clamp((lt - tb + .3)/2.6); x, y = lerp(-150, 1250, k), lerp(450, 980, k)
        fire_trail(img, x, y, math.atan2(530, 1400), 500, lt); put(img, meteor(.35), x, y, rot=lt*300)
    pointing = lt > tb
    for L, x, fl, sd in ((NB1, 300, False, 1), (NB2, 760, True, 2)):
        p = mk(**idle(lt, sd), t=lt, look=(.4 if not fl else -.4, -1) if pointing else (0, 0), eyes="wide" if pointing else "open", mouth="o" if pointing else "smile", tilt=-.12 if pointing else 0)
        if pointing: p.update(af=(2.4, .2))
        draw_fig(img, L, p, x, 1820, sc=.9, flip=fl)
    show_bubble(img, lt, ta, "¿Un avión?", 330, 1000, 60)
    show_label(img, lt, tb, "BOLA DE FUEGO", 700, 1180, size=90, rot=3) if False else None
S3SFX = lambda c: [(c.wf("bola") - .3, "whoosh_long"), (c.wf("bola"), "fire", .8), (c.wf("avión"), "pop")]

def s4(img, c, lt):
    img.alpha_composite(grad((14, 16, 40), (40, 30, 70))); img.alpha_composite(stars_layer())
    g = Image.new("RGBA", (W, H)); ImageDraw.Draw(g).ellipse((240, 900, 840, 1500), fill=(255, 150, 60, 110))
    img.alpha_composite(g.filter(ImageFilter.GaussianBlur(80)))
    put(img, meteor(2.2), 540, 1200, rot=lt*25, sc=pop(lt, 0, .4))
    show_label(img, lt, c.wf("roca"), "ROCA DEL ESPACIO", 540, 800, fg=(30, 30, 36), size=100, rot=-2)
    show_label(img, lt, c.wf("kilos"), "≈ 4 KG", 540, 1640, size=140, rot=3)
    c.cam = [1.0 + .08*ease(lt/c.T), 540, 1200]
S4SFX = lambda c: [(0, "fire", .6), (c.wf("roca"), "pop"), (c.wf("kilos"), "thud", .8)]

def s5(img, c, lt):
    tt = c.wf("tejado"); tr = c.wf("radio"); tc = c.wf("cadera")
    living(img, hole=clamp((lt - tt)/.15))
    hit = lt > tc
    sofa_scene(img, c, lt, eyes="wide" if hit else "sleep", mouth="o" if hit else "smile")
    # radio jump
    if tr < lt < tr + .4:
        put(img, radio(True), 880, 1270 - 60*math.sin((lt - tr)/.4*math.pi), anchor="b")
    # meteor path: ceiling -> radio -> hip
    if tt - .25 < lt < tc + .05:
        if lt < tr:
            k = clamp((lt - tt + .25)/(tr - tt + .25)); x, y = lerp(520, 860, k), lerp(-150, 1100, k)
        else:
            k = clamp((lt - tr)/(tc - tr + .05)); x, y = lerp(860, 600, k), lerp(1100, 1420, k) - 220*math.sin(k*math.pi)
        fire_trail(img, x, y, math.pi/2, 260, lt, .7); put(img, meteor(.5), x, y, rot=lt*500)
    if hit:
        put(img, meteor(.5), 640, 1420, rot=20)
        if lt - tc < .12: flash(img, .9)
        c.shake = 26*max(0, 1 - (lt - tc)/.5)
    show_label(img, lt, tt, "1 · TEJADO", 300, 800, fg=(30, 30, 36), size=80, rot=-3)
    show_label(img, lt, tr, "2 · RADIO", 760, 920, fg=(30, 30, 36), size=80, rot=3)
    show_label(img, lt, tc, "3 · ¡SU CADERA!", 440, 1050, size=90, rot=-2)
    c.cam = [1.04, 540, 1200]
S5SFX = lambda c: [(c.wf("tejado") - .25, "fire", .7), (c.wf("tejado"), "crack"), (c.wf("radio"), "clank"), (c.wf("cadera"), "boom", .8)]

def s6(img, c, lt):
    living(img)
    tm = c.wf("moratón"); ts = c.wf("sobrevivió")
    p = mk(**idle(lt), t=lt, bruise=pop(lt, tm, .4)*(1 + .1*math.sin(lt*8)), mouth="grin" if lt > ts else "sad",
           af=(2.6, .3) if lt > ts else (.16, -.12))
    draw_fig(img, ANN, p, 460, 1820, sc=1.05)
    show_label(img, lt, tm, "MORATÓN GIGANTE", 540, 800, fg=(90, 50, 120), size=96, rot=-2)
    show_stamp(img, lt, ts, 780, 1040, "SOBREVIVIÓ", (40, 140, 70))
S6SFX = lambda c: [(c.wf("moratón"), "pop"), (c.wf("sobrevivió"), "stamp")]

def s7(img, c, lt):
    landscape(img, 0, lt, sky_cols=((130, 190, 235), (240, 230, 210)))
    put(img, house(560), 540, 1450, anchor="b")
    ground(img, 0, (110, 160, 80), 1560)
    cast = [(NB1, 140, "vecinos", False), (NB2, 330, "vecinos", False), (REP, 560, "periodistas", False), (POL, 770, "policías", True), (MAY, 960, "alcalde", True)]
    for i, (L, x, wd, fl) in enumerate(cast):
        t0 = c.wf(wd) + (i % 2)*.12*(wd == "vecinos")
        if lt < t0: continue
        k = eout((lt - t0)/.35)
        p = mk(**idle(lt, i), t=lt, mouth="talk" if int(lt*6 + i) % 3 == 0 else "smile")
        if L is REP: p.update(af=(2.5, .5))
        draw_fig(img, L, p, x, 1880 + (1 - k)*500, sc=.78, flip=fl)
        if L is REP:
            put(img, camera_old(), x + 70, 1880 - 760*.78 + (1 - k)*500, sc=.7)
            if lt > t0 + .3 and int((lt - t0)*3) % 2 == 0 and (lt - t0)*3 % 1 < .08: flash(img, .22)
    show_label(img, lt, c.wf("alcalde"), "¡HASTA EL ALCALDE!", 540, 820, size=100, rot=-2)
S7SFX = lambda c: [(0, "crowd", .8), (c.wf("vecinos"), "pop"), (c.wf("periodistas"), "pop"), (c.wf("periodistas") + .4, "camflash"), (c.wf("periodistas") + 1.0, "camflash"),
                   (c.wf("policías"), "pop"), (c.wf("alcalde"), "pop"), (c.wf("alcalde") + .2, "ding", .5)]

def s8(img, c, lt):
    img.alpha_composite(grad((60, 40, 46), (30, 22, 26)))
    ImageDraw.Draw(img, "RGBA").polygon([(420, 0), (660, 0), (900, 1700), (180, 1700)], fill=(255, 240, 200, 40))
    put(img, case(600, 760), 540, 1300)
    put(img, meteor(1.0), 540, 1180, sc=pop(lt, .1))
    show_label(img, lt, c.wf("museo"), "MUSEO DE HISTORIA NATURAL · ALABAMA", 540, 1760, fg=(30, 30, 36), size=64, rot=-1)
S8SFX = lambda c: [(.1, "pop"), (c.wf("museo"), "ding", .6)]

def s9(img, c, lt):
    img.alpha_composite(grad((250, 214, 120), (240, 170, 80)))
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(18):
        a = i*math.pi/9 + lt*.15
        d.polygon([(540, 1250), (540 + math.cos(a)*1500, 1250 + math.sin(a)*1500), (540 + math.cos(a + .1)*1500, 1250 + math.sin(a + .1)*1500)], fill=(255, 255, 255, 40))
    draw_fig(img, ANN, mk(**idle(lt), t=lt, mouth="grin", af=(2.6, .3)), 540, 2150, sc=1.45)
    show_label(img, lt, c.wf("primera"), "Nº 1 DE LA HISTORIA", 540, 800, size=110, rot=-2)
    show_stamp(img, lt, c.wf("meteorito"), 540, 1000)
    c.cam = [1.0 + .05*ease(lt/c.T), 540, 1150]
S9SFX = lambda c: [(c.wf("primera"), "pop"), (c.wf("meteorito"), "stamp"), (c.wf("primera") + .3, "sparkle")]

def s10(img, c, lt):
    ts = c.wf("sofá")
    if lt < ts:
        img.alpha_composite(grad((8, 10, 30), (30, 24, 60))); img.alpha_composite(stars_layer(7, 220))
        for (x, y, r, col) in ((180, 900, 90, (200, 140, 90)), (880, 1500, 140, (110, 150, 210)), (820, 760, 50, (220, 200, 160))):
            put(img, _planet(r, col), x, y)
        k = clamp(lt/ts); x, y = lerp(-100, 700, k), lerp(700, 1300, k)
        fire_trail(img, x, y, math.atan2(600, 800), 300 + 300*k, lt, .8); put(img, meteor(.5 + .8*k), x, y, rot=lt*120)
        show_label(img, lt, c.wf("miles"), "MILES DE MILLONES DE AÑOS", 540, 820, fg=(30, 30, 36), size=80, rot=-2)
        c.cam = [1.0 + .1*k, 540, 1150]
    else:
        living(img)
        put(img, sofa(860), 420, 1700, anchor="b"); put(img, quilt(560), 560, 1470)
        put(img, meteor(.55), 600, 1400, rot=15)
        if lt - ts < .15: flash(img, 1 - (lt - ts)/.15)
        show_stamp(img, lt, ts + .5, 560, 950)
        c.cam = [1.08 - .04*ease((lt - ts)/1.5), 540, 1300]
S10SFX = lambda c: [(0, "whoosh_long", .7), (c.wf("miles"), "pop"), (c.wf("sofá") - .1, "boom_soft", .8), (c.wf("sofá"), "thud"), (c.wf("sofá") + .5, "stamp")]

@cached
def _planet(r, col):
    def dr(c): c.circ(r, r, r, col); c.chord((0, 0, 2*r, 2*r), 40, 220, tuple(int(v*.8) for v in col))
    return paper_sprite(2*r, 2*r, dr)

SHOTS = [dict(beat=0, draw=s0, sfx=S0SFX, cut="none"), dict(beat=1, draw=s1, sfx=S1SFX), dict(beat=2, draw=s2, sfx=S2SFX),
         dict(beat=3, draw=s3, sfx=S3SFX), dict(beat=4, draw=s4, sfx=S4SFX), dict(beat=5, draw=s5, sfx=S5SFX),
         dict(beat=6, draw=s6, sfx=S6SFX), dict(beat=7, draw=s7, sfx=S7SFX), dict(beat=8, draw=s8, sfx=S8SFX),
         dict(beat=9, draw=s9, sfx=S9SFX), dict(beat=10, draw=s10, sfx=S10SFX)]
MOOD = "quirky"
