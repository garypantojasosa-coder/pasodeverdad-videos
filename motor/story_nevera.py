"""PV31 · CÓMO FUNCIONA #2 · Tu nevera no fabrica frío: saca el calor (prueba de duración ~50 s)."""
from engine import *
from chars import *
from props import *
from extra import pepe_finale, FINSFX, cam_keys
from story_popov import phone_share, finger_at
import os, random
COVER = os.environ.get("NOCAP") == "1"

GUY = dict(DEF_LOOK); GUY.update(shirt=(230, 120, 70), shirt_d=(200, 96, 54), pants=(50, 60, 90), hair=(50, 34, 26))
HEAT = (240, 70, 40); COLD = (80, 170, 240); WHITE = (246, 248, 250)

def kitchen(img):
    img.alpha_composite(grad((246, 230, 200), (236, 210, 170)))
    d = ImageDraw.Draw(img, "RGBA")
    for x in range(0, W, 90): d.line((x, 0, x, 1700), fill=(230, 214, 184, 255), width=3)
    d.rectangle((0, 1700, W, H), fill=(170, 130, 96, 255))

@cached
def fridge(open_=False):
    def dr(c):
        c.rect((0, 0, 520, 1000), (236, 240, 244), 40)
        if open_:
            c.rect((30, 30, 490, 970), (214, 236, 250), 26)
            for y in (300, 560, 760): c.rect((40, y, 480, y + 14), (180, 200, 214))
            c.circ(140, 260, 50, (220, 60, 60)); c.rect((260, 200, 400, 300), (250, 230, 120), 14)   # manzana, queso
            c.rect((90, 440, 180, 560), (120, 190, 120), 16); c.rect((240, 470, 420, 560), (240, 160, 120), 20)  # botella, tarta
            c.rect((100, 660, 200, 760), (250, 250, 250), 12); c.rect((300, 640, 380, 760), (200, 120, 200), 10)
        else:
            c.rect((20, 330, 500, 340), (200, 206, 214)); c.rect((440, 120, 460, 280), (150, 156, 166), 8); c.rect((440, 400, 460, 600), (150, 156, 166), 8)
    return paper_sprite(520, 1000, dr, border=8)

@cached
def fridge_side():
    def dr(c):
        c.rect((0, 0, 320, 1000), (226, 230, 236), 30)
        for y in range(80, 900, 50): c.line([(340, y), (400, y)], (90, 90, 100), 10)
        c.rect((360, 60, 372, 920), (90, 90, 100)); c.rect((10, 860, 300, 990), (200, 204, 212), 20)
        c.rect((330, 860, 470, 990), (60, 64, 74), 20); c.text((400, 925), "M", anton(50), (200, 200, 210), anchor="mm")
    return paper_sprite(480, 1000, dr, border=8)

@cached
def compressor():
    def dr(c):
        c.ell((0, 40, 400, 360), (60, 64, 74)); c.rect((0, 200, 400, 300), (60, 64, 74)); c.ell((40, 70, 360, 220), (90, 96, 108))
        c.rect((160, 0, 240, 70), (120, 120, 130), 8); c.text((200, 250), "COMPRESOR", anton(56), (230, 230, 236), anchor="mm")
    return paper_sprite(400, 370, dr, border=6, shadow=(8, 10))

@cached
def thermo(txt="4 °C", col=COLD):
    def dr(c):
        c.rect((70, 0, 130, 420), (250, 250, 250), 30); c.circ(100, 450, 70, col); c.rect((88, 120, 112, 440), col, 10)
        c.text((100, 560), txt, anton(80), (30, 30, 36), anchor="mm")
    return paper_sprite(200, 620, dr, border=5)

def blobs(img, lt, path, n=8, col=HEAT, speed=.35, r=26, a=230):
    """bolitas de calor que viajan por una ruta (lista de puntos)."""
    d = ImageDraw.Draw(img, "RGBA"); L = len(path) - 1
    for i in range(n):
        u = (lt*speed + i/n) % 1; s = u*L; k = int(s); f = s - k
        if k >= L: k, f = L - 1, 1
        x = lerp(path[k][0], path[k + 1][0], f); y = lerp(path[k][1], path[k + 1][1], f)
        rr = r*(1 + .15*math.sin(lt*8 + i)); d.ellipse((x - rr, y - rr, x + rr, y + rr), fill=col + (a,))

def pipe(img, pts, col, w=26):
    d = ImageDraw.Draw(img, "RGBA"); d.line(pts, fill=(60, 60, 70, 255), width=w + 10, joint="curve"); d.line(pts, fill=col + (255,), width=w, joint="curve")

def waves(img, lt, x, y, k=1.0, n=4, col=HEAT, dx=1):
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(n):
        ph = (lt*1.2 + i/n) % 1; xx = x + dx*ph*260
        d.line([(xx + math.sin(j*.6 + lt*6)*14, y - 220 + j*40) for j in range(12)], fill=col + (int(220*(1 - ph)*k),), width=10)

# ------------------------------------------------------------------ shots
def s0(img, c, lt):
    """GANCHO: primer plano de la nevera con escarcha y el sello NO FABRICA FRÍO."""
    kitchen(img)
    put(img, fridge(False), 430, 1280, sc=1.15)
    blobs(img, lt, [(560, 1500), (760, 1450), (1000, 1250)], n=6, speed=.5, r=30)
    put(img, flake(), 850, 1000, sc=1.0, rot=lt*20)
    d = ImageDraw.Draw(img, "RGBA"); d.line((700, 850, 1000, 1150), fill=(206, 50, 40, 255), width=30); d.line((1000, 850, 700, 1150), fill=(206, 50, 40, 255), width=30)
    P = c.P("snow")
    if int(lt*30) % 2 == 0: P.emit(random.uniform(300, 780), 760, 1, (40, 120), (220, 240, 255, 230), 1.4, g=-60, size=(6, 12), seed=int(lt*99))
    P.draw(img)
    show_stamp(img, lt, c.wf("frío") - .1, 540, 1450, "NO FABRICA FRÍO")
    cam_keys(c, lt, [(0, 1.25, 640, 1150), (1.1, 1.0, 540, 1050, "cut")])
S0SFX = lambda c: [(0, "pop"), (c.wf("frío") - .1, "stamp")]

def s1(img, c, lt):
    kitchen(img)
    to = c.wf("calor"); tf = c.wf("fuera")
    put(img, fridge(True), 420, 1280)
    blobs(img, lt, [(420, 1000), (420, 1500), (700, 1500), (1000, 1300)], n=10, speed=.4)
    show_label(img, lt, to, "SACA EL CALOR", 540, 1800, size=96, rot=-2)
    if lt > tf: show_label(img, lt, tf, "¡FUERA!", 900, 1150, fg=(30, 30, 36), size=90, rot=6)
    cam_keys(c, lt, [(0, 1.25, 420, 1250), (tf - .2, 1.0, 540, 1000, "move")])
S1SFX = lambda c: [(c.wf("calor"), "pop"), (c.wf("fuera"), "whoosh")]

def s2(img, c, lt):
    ts = c.wf("sudor")
    if lt < ts - .3:
        img.alpha_composite(grad((214, 236, 250), (180, 210, 236)))
        pts = [(160, 900), (920, 900), (920, 1150), (160, 1150), (160, 1400), (920, 1400), (920, 1650)]
        pipe(img, pts, COLD)
        blobs(img, lt, pts, n=14, col=(255, 255, 255), speed=.25, r=14)
        c1 = c.wf("evaporarse")
        for i, (x, y) in enumerate(((300, 1280), (540, 1280), (780, 1280))):
            put(img, coin_food(i), x, y, sc=.9)
            if lt > c1: blobs(img, lt + i, [(x, y), (x, 1150)], n=3, speed=.8, r=20)
        show_label(img, lt, .2, "LÍQUIDO ESPECIAL", 540, 780, fg=(30, 30, 36), size=80, rot=-2, t1=c1 - .1)
        if lt > c1: show_label(img, lt, c1, "SE LLEVA EL CALOR", 540, 780, size=84, rot=2)
        cam_keys(c, lt, [(0, 1.0, 540, 1000), (c1, 1.06, 540, 1050, "move")])
    else:
        img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
        hd, _ = draw_fig(img, GUY, mk(**idle(lt), t=lt, mouth="smile", eyes="closed"), 540, 2150, sc=1.5)
        for i in range(5):
            ph = (lt*.7 + i*.2) % 1; put(img, drop(), hd[0] - 160 + i*80, hd[1] - 120 - ph*200, sc=.6, alpha=1 - ph)
        show_label(img, lt, ts - .3, "COMO EL SUDOR", 540, 860, size=100, rot=-3)
        cam_keys(c, lt, [(0, 1.0, 540, 1000)])
S2SFX = lambda c: [(.2, "pop"), (c.wf("evaporarse"), "whoosh_long", .5), (c.wf("sudor") - .3, "pop")]

@cached
def coin_food(i):
    def dr(c):
        if i == 0: c.circ(100, 110, 90, (220, 60, 60)); c.rect((92, 0, 108, 40), (90, 60, 30))
        elif i == 1: c.poly([(10, 190), (190, 190), (190, 70), (30, 20)], (250, 220, 110))
        else: c.rect((20, 60, 180, 190), (240, 160, 120), 20); c.rect((20, 40, 180, 80), (250, 240, 236), 16); c.circ(100, 30, 18, (220, 40, 60))
    return paper_sprite(200, 200, dr, border=5)

@cached
def flake():
    def dr(c):
        for k in range(3):
            a = k*math.pi/3; dx, dy = math.cos(a)*130, math.sin(a)*130
            c.line([(150 - dx, 150 - dy), (150 + dx, 150 + dy)], (120, 190, 250), 26)
        c.circ(150, 150, 34, (200, 230, 255))
    return paper_sprite(300, 300, dr, border=5)

@cached
def drop():
    def dr(c): c.poly([(40, 0), (70, 60), (10, 60)], (120, 190, 250)); c.circ(40, 70, 32, (120, 190, 250))
    return paper_sprite(80, 110, dr, border=3, shadow=(3, 4))

def s3(img, c, lt):
    img.alpha_composite(grad((214, 220, 230), (180, 188, 200)))
    tc = c.wf("compresor"); ta = c.wf("aprieta")
    sh = math.sin(lt*60)*4 if lt > tc else 0
    pipe(img, [(80, 1000), (360, 1000)], COLD);
    hot = clamp((lt - ta)/1.0)
    pipe(img, [(720, 1000), (1000, 1000)], tuple(int(lerp(a, b, hot)) for a, b in zip(COLD, HEAT)))
    put(img, compressor(), 540 + sh, 1150, sc=1.1)
    blobs(img, lt, [(80, 1000), (360, 1000)], n=4, col=(255, 255, 255), r=14)
    blobs(img, lt, [(720, 1000), (1000, 1000)], n=4, col=(255, 230, 200), r=14, speed=.6)
    show_label(img, lt, ta, "LO APRIETA Y LO CALIENTA", 540, 1500, size=70, rot=-2)
    cam_keys(c, lt, [(0, 1.0, 540, 1000), (tc, 1.3, 540, 1150, "cut"), (ta + .3, 1.15, 760, 1150, "move")])
S3SFX = lambda c: [(c.wf("compresor"), "buzz", .5), (c.wf("aprieta"), "rattle", .5)]

def s4(img, c, lt):
    kitchen(img)
    tr = c.wf("rejilla")
    put(img, fridge_side(), 420, 1220)
    waves(img, lt, 700, 1250, k=clamp((lt - tr)/.5), n=5)
    show_label(img, lt, tr, "LA REJILLA DE ATRÁS", 540, 860, fg=(30, 30, 36), size=86, rot=-2)
    show_label(img, lt, c.wf("cocina"), "CALOR A TU COCINA", 760, 1780, size=64, rot=3)
    cam_keys(c, lt, [(0, 1.0, 540, 1000), (tr, 1.1, 620, 1050, "move")])
S4SFX = lambda c: [(c.wf("rejilla"), "pop"), (c.wf("cocina"), "whoosh")]

def s5(img, c, lt):
    kitchen(img)
    tt = c.wf("Tócala")
    put(img, fridge_side(), 360, 1220)
    waves(img, lt, 620, 1250, n=4)
    hd, _ = draw_fig(img, GUY, mk(**idle(lt), t=lt, mouth="grin" if lt < tt + .3 else "talk", eyes="open", brow=-6 if lt > tt + .3 else 0,
                                  af=(1.5, .6) if lt > tt else (.3, -.1)), 850, 1900, sc=1.0, flip=True)
    if lt > tt + .3: show_label(img, lt, tt + .3, "¡CALIENTE!", 760, 920, size=110, rot=5)
    cam_keys(c, lt, [(0, 1.0, 540, 1000), (tt, 1.3, 650, 1250, "cut")])
S5SFX = lambda c: [(c.wf("Tócala"), "pop"), (c.wf("Tócala") + .3, "zap", .4)]

def s6(img, c, lt):
    img.alpha_composite(grad((214, 236, 250), (180, 210, 236)))
    tg = c.wf("cuatro")
    put(img, fridge(False), 540, 1300, sc=.85)
    d = ImageDraw.Draw(img, "RGBA"); a0 = lt*2
    for i in range(3):
        a = a0 + i*2.09; d.arc((140, 860, 940, 1740), math.degrees(a), math.degrees(a) + 80, fill=(206, 50, 40, 255), width=16)
    show_label(img, lt, .1, "DÍA Y NOCHE", 540, 820, fg=(30, 30, 36), size=80, rot=-2, t1=tg - .2)
    if lt > tg - .2: put(img, thermo(), 880, 1300, sc=pop(lt, tg - .2)*.9)
    cam_keys(c, lt, [(0, 1.0, 540, 1000), (tg, 1.3, 800, 1300, "move")])
S6SFX = lambda c: [(.1, "roll:1.5", .4), (c.wf("cuatro") - .2, "ding")]

def s7(img, c, lt):
    kitchen(img)
    tc = c.wf("calienta"); te = c.wf("enfriar")
    put(img, fridge_side(), 420, 1220)
    waves(img, lt, 700, 1250, n=5)
    if lt > tc: put(img, thermo("+", HEAT), 900, 1150, sc=pop(lt, tc)*.8)
    show_label(img, lt, .05, "LO MÁS LOCO…", 540, 860, fg=(30, 30, 36), size=86, rot=-2, t1=tc - .2)
    show_label(img, lt, tc, "CALIENTA TU COCINA", 540, 860, size=90, rot=2)
    show_label(img, lt, te, "PARA ENFRIAR TU COMIDA", 540, 1760, fg=(40, 100, 180), size=70, rot=-2)
    cam_keys(c, lt, [(0, 1.08, 600, 1050), (te, 1.0, 540, 1000, "move")])
S7SFX = lambda c: [(.05, "riser:1.0", .4), (c.wf("calienta"), "pop"), (c.wf("enfriar"), "ding")]

def s8(img, c, lt):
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
S8SFX = lambda c: [(c.wf("Envíaselo"), "whoosh"), (c.wf("Envíaselo") + 1.3, "pop"), (c.wf("sabías") - .3, "pop"), (c.wf("sí"), "pop"), (c.wf("no.", end=True) - .2, "pop")]

def s9(img, c, lt): pepe_finale(img, c, lt, card_title="CÓMO FUNCIONA #2", bubble="¡El #3, muy pronto!")

SHOTS = [dict(beat=i, draw=f, sfx=s, **({"cut": "none"} if i == 0 else {})) for i, (f, s) in enumerate(
    [(s0, S0SFX), (s1, S1SFX), (s2, S2SFX), (s3, S3SFX), (s4, S4SFX), (s5, S5SFX), (s6, S6SFX), (s7, S7SFX), (s8, S8SFX), (s9, FINSFX)])]
MOOD = "quirky"
TAIL = 4.6
HOOK = dict(lines=["TU NEVERA", "NO FABRICA FRÍO"], hl=["nevera", "frío"], series="CÓMO FUNCIONA #2", top=True)
HOOK_T = 1.6
KEYWORDS = ["frío.", "calor", "fuera.", "sudor", "compresor,", "rejilla", "caliente.", "cuatro", "calienta", "envíaselo"]
