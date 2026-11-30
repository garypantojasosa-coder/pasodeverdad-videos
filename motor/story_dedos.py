"""PV32 · POR QUÉ PASA #2 · Por qué se arrugan los dedos en el agua (no es el agua: son los nervios)."""
from engine import *
from chars import *
from props import *
from extra import pepe_finale, FINSFX, cam_keys
from story_popov import phone_share, finger_at
import os, random
COVER = os.environ.get("NOCAP") == "1"

GUY = dict(DEF_LOOK); GUY.update(shirt=(60, 150, 150), shirt_d=(46, 124, 124), pants=(50, 54, 70), hair=(40, 30, 24))
DOC = dict(DEF_LOOK); DOC.update(shirt=(246, 246, 246), shirt_d=(220, 220, 224), pants=(60, 70, 100), glasses=True, hair=(120, 120, 126), lapels=(230, 230, 234))
SKIN = (240, 196, 166); SKIN_D = (214, 160, 130); WATER = ((120, 190, 240), (60, 130, 210))

@cached
def hand(wr=0.0, smooth_idx=-1):
    """mano abierta de frente; wr = cantidad de arrugas en las yemas (0..1); smooth_idx = dedo sin arrugas."""
    def dr(c):
        c.rect((90, 430, 470, 820), SKIN, 120)
        fingers = [(110, 140, 80), (200, 60, 84), (290, 40, 86), (380, 80, 82)]
        for i, (x, top, w) in enumerate(fingers):
            c.rect((x - w/2 + 30, top, x + w/2 + 30, 520), SKIN, int(w/2))
        c.poly([(470, 620), (600, 470), (650, 520), (520, 700)], SKIN); c.circ(625, 495, 40, SKIN)
        c.rect((180, 800, 380, 1000), SKIN)
        if wr > 0:
            for i, (x, top, w) in enumerate(fingers):
                if i == smooth_idx: continue
                for j in range(int(2 + 4*wr)):
                    y = top + 30 + j*20; xx = x + 30
                    c.arc((xx - w/2 + 12, y - 12, xx + w/2 - 12, y + 12), 200, 340, SKIN_D, 6)
            for j in range(int(2 + 3*wr)): c.arc((590, 465 + j*16, 650, 490 + j*16), 200, 340, SKIN_D, 5)
    return paper_sprite(680, 1000, dr, border=7)

@cached
def sponge():
    def dr(c):
        c.rect((0, 0, 420, 260), (250, 216, 80), 30)
        r = random.Random(4)
        for _ in range(30): c.circ(r.uniform(30, 390), r.uniform(30, 230), r.uniform(8, 18), (220, 180, 50))
    return paper_sprite(420, 260, dr, border=6)

@cached
def raisin():
    def dr(c):
        c.ell((0, 0, 260, 220), (110, 50, 90))
        for i in range(5): c.arc((20, 20 + i*30, 240, 80 + i*30), 200, 340, (80, 30, 60), 8)
    return paper_sprite(260, 220, dr, border=5)

@cached
def tyre():
    def dr(c):
        c.circ(260, 260, 256, (40, 40, 46)); c.circ(260, 260, 140, (170, 170, 180)); c.circ(260, 260, 60, (90, 90, 100))
        for k in range(24):
            a = k*math.pi/12; c.line([(260 + math.cos(a)*200, 260 + math.sin(a)*200), (260 + math.cos(a)*250, 260 + math.sin(a)*250)], (80, 80, 90), 18)
    return paper_sprite(520, 520, dr, border=6)

@cached
def bowl(col=WATER[0]):
    def dr(c):
        c.chord((0, -120, 400, 280), 0, 180, (230, 230, 236)); c.rect((10, 60, 390, 90), col, 10)
    return paper_sprite(400, 290, dr, border=5)

@cached
def foot():
    def dr(c):
        c.ell((40, 120, 260, 520), SKIN); c.rect((60, 400, 240, 600), SKIN, 60)
        for i, (x, y, r) in enumerate(((70, 120, 34), (120, 90, 30), (165, 85, 28), (205, 95, 26), (240, 115, 22))): c.circ(x, y, r, SKIN)
    return paper_sprite(300, 620, dr, border=6)

def water_bg(img, lt):
    img.alpha_composite(grad(*WATER))
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(6):
        y = 700 + i*230 + math.sin(lt*1.3 + i)*20
        d.line([(x, y + math.sin(x/80 + lt*2 + i)*14) for x in range(0, W + 20, 20)], fill=(200, 230, 255, 130), width=6)

def bubbles(img, lt, n=24, seed=2):
    d = ImageDraw.Draw(img, "RGBA"); r = random.Random(seed)
    for _ in range(n):
        x, v, s, ph = r.uniform(0, W), r.uniform(80, 200), r.uniform(8, 22), r.uniform(0, 1)
        y = H - ((lt*v + ph*H) % H)
        d.ellipse((x - s, y - s, x + s, y + s), outline=(230, 245, 255, 220), width=4)

def source(img, lt, text, y=1860):
    show_label(img, lt, .15, text, 540, y, fg=(60, 60, 70), size=30, rot=0)

# ------------------------------------------------------------------ shots
def s0(img, c, lt):
    """GANCHO: primerísimo plano de las yemas arrugadas bajo el agua → sello NO ES EL AGUA."""
    water_bg(img, lt); bubbles(img, lt)
    put(img, hand(1.0), 540, 1380 + math.sin(lt*2)*10, sc=1.15, rot=math.sin(lt*1.5)*2)
    show_stamp(img, lt, c.wf("chupen"), 540, 1500, "NO ES EL AGUA")
    cam_keys(c, lt, [(0, 1.6, 560, 1050), (1.2, 1.0, 540, 1100, "cut")])
S0SFX = lambda c: [(0, "whoosh", .4), (c.wf("chupen"), "stamp")]

def s1(img, c, lt):
    img.alpha_composite(grad((214, 236, 250), (180, 210, 236)))
    te = c.wf("esponja"); tn = c.wf("no.", end=True)
    sc = 1 + .15*clamp((lt - te)/.6)
    put(img, sponge(), 540, 1300, sc=sc)
    if lt > te:
        for i in range(6):
            ph = (lt*1.2 + i/6) % 1; put(img, drop_spr(), 300 + i*90, lerp(900, 1250, ph), sc=.5, alpha=1 - ph)
    show_label(img, lt, .2, "LA PIEL, COMO UNA ESPONJA", 540, 900, fg=(30, 30, 36), size=70, rot=-2, t1=tn - .4)
    if lt > tn - .4: show_stamp(img, lt, tn - .4, 540, 1320, "¡PUES NO!")
    cam_keys(c, lt, [(0, 1.0, 540, 1000), (te, 1.25, 540, 1250, "move"), (tn - .4, 1.0, 540, 1050, "cut")])
S1SFX = lambda c: [(.2, "pop"), (c.wf("esponja"), "whoosh"), (c.wf("no.", end=True) - .4, "stamp")]

@cached
def drop_spr():
    def dr(c): c.poly([(40, 0), (70, 60), (10, 60)], (90, 160, 240)); c.circ(40, 70, 32, (90, 160, 240))
    return paper_sprite(80, 110, dr, border=3, shadow=(3, 4))

def s2(img, c, lt):
    img.alpha_composite(grad((40, 36, 60), (20, 18, 34)))
    tn = c.wf("nervioso"); to = c.wf("orden"); tv = c.wf("vasos")
    if lt < tv - .2:
        hd, _ = draw_fig(img, GUY, mk(**idle(lt), t=lt, mouth="smile", af=(1.3, -.3)), 540, 1900, sc=1.15)
        d = ImageDraw.Draw(img, "RGBA"); k = clamp((lt - tn)/1.2)
        path = [(hd[0], hd[1] + 30), (hd[0], hd[1] + 300), (hd[0] + 120, hd[1] + 360), (hd[0] + 290, hd[1] + 260)]
        seg = path[:1 + int(k*(len(path) - 1))]
        if len(seg) > 1: d.line(seg, fill=(255, 220, 60, 255), width=14, joint="curve")
        show_label(img, lt, tn, "SISTEMA NERVIOSO", 540, 900, size=86, rot=-2, t1=to - .2)
        if lt > to: show_bubble(img, lt, to, "¡A ENCOGER!", 640, 900, size=64)
        cam_keys(c, lt, [(0, 1.0, 540, 1000), (to, 1.15, 600, 1150, "move")])
    else:
        img.alpha_composite(grad((250, 214, 200), (236, 170, 160)))
        k = clamp((lt - tv)/1.2)
        d = ImageDraw.Draw(img, "RGBA")
        d.rounded_rectangle((140, 900, 940, 1700), 300, fill=SKIN + (255,))
        for i in range(4):
            y = 1050 + i*160; w = lerp(46, 14, k)
            d.line([(220, y), (860, y + 20)], fill=(210, 50, 60, 255), width=int(w))
        show_label(img, lt, tv - .2, "LOS VASOS SE ENCOGEN", 540, 1820, size=70, rot=-2)
        cam_keys(c, lt, [(0, 1.0, 540, 1000)])
S2SFX = lambda c: [(c.wf("nervioso"), "zap", .4), (c.wf("orden"), "pop"), (c.wf("vasos") - .2, "whoosh")]

def s3(img, c, lt):
    img.alpha_composite(grad((250, 214, 200), (236, 170, 160)))
    tr = c.wf("arruga"); tp = c.wf("pasa")
    k = clamp((lt - tr + .3)/.8)
    d = ImageDraw.Draw(img, "RGBA")
    top = [(x, 1150 + math.sin(x/40)*60*k) for x in range(100, 990, 10)]
    d.polygon(top + [(980, 1650), (100, 1650)], fill=SKIN + (255,))
    d.line(top, fill=SKIN_D + (255,), width=12)
    for i in range(3): d.line([(160, 1300 + i*110), (920, 1310 + i*110)], fill=(210, 50, 60, 255), width=14)
    show_label(img, lt, .1, "SIN RELLENO DEBAJO", 540, 900, fg=(30, 30, 36), size=80, rot=-2, t1=tp - .3)
    if lt > tp - .3:
        put(img, raisin(), 540, 1050, sc=pop(lt, tp - .3)*1.2, rot=8)
        show_label(img, lt, tp, "¡COMO UNA PASA!", 540, 1780, size=96, rot=3)
    cam_keys(c, lt, [(0, 1.0, 540, 1000), (tr, 1.2, 540, 1250, "move"), (tp - .3, 1.0, 540, 1050, "cut")])
S3SFX = lambda c: [(.1, "pop"), (c.wf("arruga") - .3, "rattle", .4), (c.wf("pasa") - .3, "pop")]

def s4(img, c, lt):
    water_bg(img, lt); bubbles(img, lt, 14, 5)
    tn = c.wf("dañado"); ts = c.wf("arruga.", end=True)
    put(img, hand(1.0, smooth_idx=2 if lt > tn else -1), 540, 1400, sc=1.1)
    show_label(img, lt, .1, "¿LA PRUEBA?", 540, 880, fg=(30, 30, 36), size=96, rot=-2, t1=tn - .2)
    if lt > tn:
        show_label(img, lt, tn, "NERVIO DAÑADO", 640, 1000, size=86, rot=3)
        arrow(img, (640, 1070), (660, 1150), clamp((lt - tn)/.4))
    cam_keys(c, lt, [(0, 1.0, 540, 1000), (tn, 1.25, 640, 1150, "cut")])
S4SFX = lambda c: [(.1, "pop"), (c.wf("dañado"), "stamp")]

def s5(img, c, lt):
    img.alpha_composite(grad((220, 236, 232), (196, 214, 210)))
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1700, W, H), fill=(170, 190, 190, 255))
    tt = c.wf("treinta"); tm = c.wf("médicos"); ta = c.wf("templada")
    draw_fig(img, DOC, mk(**idle(lt), t=lt, mouth="talk" if (lt*6) % 1 < .5 else "smile", af=(1.2, .3)), 300, 1880, sc=1.0)
    put(img, bowl(), 760, 1560)
    if lt > ta - .5: put(img, hand(.6).rotate(180, expand=True), 760, lerp(1100, 1330, ease((lt - ta + .5)/.6)), sc=.5)
    show_label(img, lt, tt, "DESDE LOS AÑOS 30", 540, 880, fg=(30, 30, 36), size=86, rot=-2, t1=tm - .1)
    show_label(img, lt, tm, "PRUEBA DE NERVIOS", 540, 880, size=96, rot=2)
    source(img, lt, "FUENTES: NATURE (2013), POPULAR SCIENCE")
    cam_keys(c, lt, [(0, 1.0, 540, 1000), (ta - .4, 1.2, 700, 1250, "move")])
S5SFX = lambda c: [(c.wf("treinta"), "pop"), (c.wf("médicos"), "pop"), (c.wf("templada") - .2, "whoosh")]

def s6(img, c, lt):
    img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
    tn = c.wf("neumático")
    put(img, hand(1.0), 300, 1350, sc=.65, rot=-6)
    if lt > tn - .3: put(img, tyre(), 780, 1330, sc=pop(lt, tn - .3)*.95, rot=lt*40)
    show_label(img, lt, .1, "¿PARA QUÉ SIRVE?", 540, 960, fg=(30, 30, 36), size=96, rot=-2, t1=tn - .3)
    show_label(img, lt, tn, "COMO UN NEUMÁTICO", 540, 960, size=96, rot=2)
    cam_keys(c, lt, [(0, 1.0, 540, 1000), (tn - .3, 1.1, 600, 1150, "move")])
S6SFX = lambda c: [(.1, "pop"), (c.wf("neumático") - .3, "whoosh"), (c.wf("neumático"), "pop")]

def s7(img, c, lt):
    img.alpha_composite(grad((214, 236, 250), (180, 210, 236)))
    tc = c.wf("canicas"); tr = c.wf("rápido")
    put(img, bowl(), 260, 1560, sc=.8); put(img, bowl((200, 220, 240)), 820, 1560, sc=.8)
    sp = 1.4 if lt > tr - .5 else .7
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(3):
        u = (lt*sp*.5 + i/3) % 1
        x = lerp(260, 820, u); y = 1500 - math.sin(u*math.pi)*360
        d.ellipse((x - 34, y - 34, x + 34, y + 34), fill=((90, 160, 240), (230, 90, 90), (120, 200, 120))[i] + (255,))
    show_label(img, lt, .1, "EXPERIMENTO 2013", 540, 960, fg=(30, 30, 36), size=90, rot=-2, t1=tr - .5)
    if lt > tr - .5: show_label(img, lt, tr - .5, "¡MÁS RÁPIDO!", 540, 960, size=110, rot=3)
    show_label(img, lt, tc, "CANICAS MOJADAS", 540, 1780, fg=(40, 100, 180), size=64, rot=-1)
    source(img, lt, "BIOLOGY LETTERS (2013), SEGÚN NATURE")
    cam_keys(c, lt, [(0, 1.0, 540, 1000), (tc, 1.15, 540, 1150, "move"), (tr - .5, 1.0, 540, 1000, "move")])
S7SFX = lambda c: [(.1, "pop"), (c.wf("canicas"), "clank"), (c.wf("rápido") - .5, "whoosh"), (c.wf("rápido"), "ding")]

def s8(img, c, lt):
    img.alpha_composite(grad((46, 42, 56), (20, 18, 26)))
    ta = c.wf("acuerdo")
    d = ImageDraw.Draw(img, "RGBA"); a = math.sin(lt*2.2)*.25
    cx, cy = 540, 1250
    d.line((cx, cy, cx, 1700), fill=(200, 190, 160, 255), width=20)
    x1, y1 = cx - 330*math.cos(a), cy - 330*math.sin(a); x2, y2 = cx + 330*math.cos(a), cy + 330*math.sin(a)
    d.line((x1, y1, x2, y2), fill=(200, 190, 160, 255), width=18)
    show_label(img, lt, .1, "SÍ", x1, y1 + 90, fg=(40, 150, 80), size=110, rot=-4)
    show_label(img, lt, .4, "NO", x2, y2 + 90, size=110, rot=4)
    show_label(img, lt, .1, "OTROS ESTUDIOS: NO", 540, 880, fg=(30, 30, 36), size=86, rot=-2, t1=ta - .3)
    if lt > ta - .3: show_stamp(img, lt, ta - .3, 540, 900, "EN DEBATE")
    source(img, lt, "PLOS ONE (2014): SIN MEJORA · ESTUDIO DE 2021: SÍ")
    cam_keys(c, lt, [(0, 1.0, 540, 1000), (ta - .3, 1.1, 540, 1050, "cut")])
S8SFX = lambda c: [(.1, "pop"), (.4, "pop"), (c.wf("acuerdo") - .3, "stamp")]

def s9(img, c, lt):
    water_bg(img, lt); bubbles(img, lt, 12, 8)
    tl = c.wf("loco"); ty = c.wf("Yemas"); tp = c.wf("palmas"); tq = c.wf("plantas")
    put(img, hand(.8), 330, 1350, sc=.75, rot=-5)
    put(img, foot(), 800, 1360, sc=.95, rot=6)
    show_label(img, lt, tl, "SOLO EN LA PIEL SIN PELO", 540, 880, size=76, rot=-2)
    show_label(img, lt, ty, "YEMAS", 330, 1020, fg=(30, 30, 36), size=60, rot=-4)
    show_label(img, lt, tp, "PALMAS", 330, 1700, fg=(30, 30, 36), size=60, rot=3)
    show_label(img, lt, tq, "PLANTAS", 800, 1740, fg=(30, 30, 36), size=60, rot=-3)
    cam_keys(c, lt, [(0, 1.0, 540, 1000), (ty, 1.15, 380, 1120, "cut"), (tq, 1.15, 760, 1150, "move")])
S9SFX = lambda c: [(c.wf("loco"), "pop"), (c.wf("Yemas"), "pop"), (c.wf("palmas"), "pop"), (c.wf("plantas"), "pop")]

def s10(img, c, lt):
    img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
    tp = c.wf("Envíaselo"); tq = c.wf("sabías")
    if lt < tq - .3:
        phone_share(img, lt, tp + 1.3, 540, 1300); finger_at(img, lt, tp + .4)
        cam_keys(c, lt, [(0, 1.0, 540, 960), (tp + .9, 1.5, 540, 1380, "move")])
    else:
        show_label(img, lt, tq - .3, "¿LO SABÍAS?", 540, 900, fg=(30, 30, 36), size=110, rot=-2)
        show_label(img, lt, c.wf("sí"), "SÍ", 330, 1250, fg=(40, 150, 80), size=200, rot=-5)
        show_label(img, lt, c.wf("no.", end=True) - .2, "NO", 750, 1250, size=200, rot=5)
        cam_keys(c, lt, [(0, 1.0, 540, 960)])
S10SFX = lambda c: [(c.wf("Envíaselo"), "whoosh"), (c.wf("Envíaselo") + 1.3, "pop"), (c.wf("sabías") - .3, "pop"), (c.wf("sí"), "pop"), (c.wf("no.", end=True) - .2, "pop")]

def s11(img, c, lt): pepe_finale(img, c, lt, card_title="POR QUÉ PASA #2", bubble="¡Más porqués pronto!")

SHOTS = [dict(beat=i, draw=f, sfx=s, **({"cut": "none"} if i == 0 else {})) for i, (f, s) in enumerate(
    [(s0, S0SFX), (s1, S1SFX), (s2, S2SFX), (s3, S3SFX), (s4, S4SFX), (s5, S5SFX), (s6, S6SFX), (s7, S7SFX), (s8, S8SFX), (s9, S9SFX), (s10, S10SFX), (s11, FINSFX)])]
MOOD = "quirky"
TAIL = 3.6
HOOK = dict(lines=["¿POR QUÉ SE ARRUGAN", "TUS DEDOS EN EL AGUA?"], hl=["arrugan", "dedos"], series="POR QUÉ PASA #2", top=True)
HOOK_T = 1.6
KEYWORDS = ["arrugan", "esponja.", "nervioso.", "orden:", "pasa.", "dañado,", "neumático.", "rápido.", "pelo.", "envíaselo"]
