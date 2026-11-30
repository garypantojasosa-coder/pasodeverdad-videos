from engine import *
from chars import *
from props import *
from extra import pepe_finale, FINSFX
from story_popov import phone_share, finger_at
import os
COVER = os.environ.get("NOCAP") == "1"

GUY = dict(DEF_LOOK); GUY.update(shirt=(80, 150, 200), shirt_d=(64, 126, 172), pants=(60, 64, 90), hair=(90, 60, 40), belt=None)
PILL_C = (250, 250, 246); BLUE = (70, 140, 230)

@cached
def pill_spr(face=True, sad=False):
    def dr(c):
        c.rect((0, 0, 360, 170), PILL_C, 85); c.rect((180, 0, 360, 170), BLUE, 85); c.rect((180, 0, 260, 170), BLUE)
        if face:
            c.circ(120, 70, 14, (30, 30, 36)); c.circ(240, 70, 14, (255, 255, 255))
            c.arc((90, 90, 270, 150), 200 if sad else 20, 340 if sad else 160, (30, 30, 36), 8)
    return paper_sprite(360, 170, dr, border=5, shadow=(6, 8))

@cached
def qmark(col=(206, 50, 40)):
    def dr(c): c.text((60, 80), "?", anton(150), col, anchor="mm")
    return paper_sprite(120, 170, dr, border=4, shadow=(4, 6), texamt=4)

@cached
def bolt(col=(255, 206, 40)):
    def dr(c): c.poly([(60, 0), (0, 110), (50, 110), (20, 200), (110, 70), (60, 70), (90, 0)], col)
    return paper_sprite(110, 200, dr, border=4, shadow=(4, 6))

@cached
def factory_spr(stopped=False):
    def dr(c):
        c.rect((0, 120, 300, 300), (206, 70, 60) if not stopped else (150, 150, 156), 10)
        c.poly([(0, 120), (100, 60), (100, 120), (200, 60), (200, 120), (300, 60), (300, 120)], (180, 56, 50) if not stopped else (130, 130, 136))
        c.rect((220, 0, 260, 90), (120, 110, 100)); c.rect((120, 200, 180, 300), (90, 60, 50))
    return paper_sprite(300, 300, dr, border=4, shadow=(5, 7))

@cached
def stop_spr():
    def dr(c):
        pts = [(80 + 78*math.cos(math.pi/8 + i*math.pi/4), 80 + 78*math.sin(math.pi/8 + i*math.pi/4)) for i in range(8)]
        c.poly(pts, (206, 40, 40)); c.text((80, 82), "STOP", anton(44), (255, 255, 255), anchor="mm")
    return paper_sprite(160, 160, dr, border=4, shadow=(4, 6))

@cached
def aspirin_box():
    def dr(c):
        c.rect((0, 0, 420, 300), (250, 250, 246), 12); c.rect((0, 0, 420, 70), (40, 120, 70), 12)
        c.text((210, 150), "ASPIRINA", anton(70), (40, 120, 70), anchor="mm"); c.text((210, 240), "1899", anton(60), (40, 40, 46), anchor="mm")
    return paper_sprite(420, 300, dr)

@cached
def nobel():
    def dr(c):
        c.circ(150, 150, 146, (230, 190, 70)); c.circ(150, 150, 116, (210, 166, 50)); c.text((150, 130), "NOBEL", anton(56), (120, 90, 20), anchor="mm"); c.text((150, 200), "1982", anton(40), (120, 90, 20), anchor="mm")
    return paper_sprite(300, 300, dr, border=5, shadow=(6, 8))

def body_points(hd, floor):
    hx, hy = hd; belly = (hx, hy + (floor - hy)*.42)
    return belly, {"cabeza": (hx, hy - 20), "pieI": (hx - 70, floor - 30), "pieD": (hx + 70, floor - 30), "manoI": (hx - 230, hy + (floor - hy)*.45), "manoD": (hx + 230, hy + (floor - hy)*.45)}

def spread(img, lt, t0, belly, tg, n=26, seed=3):
    if lt < t0: return
    d = ImageDraw.Draw(img, "RGBA"); r = random.Random(seed); T = list(tg.values())
    for i in range(n):
        tgt = T[i % len(T)]; ph = ((lt - t0)*.55 + r.random()) % 1
        jx, jy = r.uniform(-40, 40), r.uniform(-40, 40)
        x = lerp(belly[0], tgt[0] + jx, ph); y = lerp(belly[1], tgt[1] + jy, ph)
        d.ellipse((x - 13, y - 13, x + 13, y + 13), fill=BLUE + (230,))

def pain_mark(img, lt, x, y, a=1.0):
    if a <= 0: return
    d = ImageDraw.Draw(img, "RGBA"); p = 1 + .15*math.sin(lt*10)
    for k in range(3): d.ellipse((x - 60*p - k*16, y - 60*p - k*16, x + 60*p + k*16, y + 60*p + k*16), outline=(230, 40, 40, int(200*a/(k + 1))), width=8)

# ------------------------------------------------------------------ shots
def s0(img, c, lt):
    """GANCHO: cabeza que duele (rayos) y una pastilla gigante con cara de duda."""
    img.alpha_composite(grad((90, 150, 210), (40, 80, 140)))
    ts = c.wf("sabe")
    hd, _ = draw_fig(img, GUY, mk(**dict(idle(lt), blink=False), t=lt, eyes="closed", mouth="sad", brow=8, af=(2.7, 1.6), ab=(-2.7, -1.6)), 360, 2350, sc=1.55)
    for i, (dx, dy, r) in enumerate(((-170, -170, -20), (150, -200, 20), (0, -260, 0))):
        put(img, bolt(), hd[0] + dx, hd[1] + dy + math.sin(lt*12 + i)*8, sc=.6, rot=r)
    pain_mark(img, lt, hd[0], hd[1] - 40)
    put(img, pill_spr(), 800, 1380 + math.sin(lt*3)*20, sc=.85, rot=-12 + math.sin(lt*2)*5)
    if lt > ts - .3: put(img, qmark(), 900, 1140, sc=pop(lt, ts - .3)*.9, rot=10)
    c.cam = [1.0 + .04*ease(lt/c.T), 540, 1250]
S0SFX = lambda c: [(0, "zap", .5), (.1, "pop"), (c.wf("sabe") - .3, "pop")]

def s1(img, c, lt):
    img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
    tn = c.wf("no")
    put(img, pill_spr(sad=lt > tn), 540, 1300, sc=1.6, rot=math.sin(lt*3)*4)
    for i in range(3):
        if lt > .2 + i*.2: put(img, qmark(), 300 + i*240, 1000 + (i % 2)*60, sc=pop(lt, .2 + i*.2)*.8, rot=(-12, 8, -4)[i])
    show_stamp(img, lt, tn, 540, 1620, "¡NO LO SABE!")
S1SFX = lambda c: [(.2, "pop"), (.4, "pop"), (.6, "pop"), (c.wf("no"), "stamp")]

def s2(img, c, lt):
    img.alpha_composite(grad((214, 232, 240), (180, 206, 222)))
    floor = 1880
    hd, _ = draw_fig(img, GUY, mk(**idle(lt), t=lt, mouth="flat"), 540, floor, sc=1.05)
    belly, tg = body_points(hd, floor)
    spread(img, lt, c.wf("sangre") - .3, belly, tg)
    show_label(img, lt, c.wf("todo") - .1, "POR TODO EL CUERPO", 540, 880, size=90, rot=-2)
    show_label(img, lt, c.wf("cabeza"), "CABEZA", 830, 1060, fg=(30, 30, 36), size=60, rot=3)
    show_label(img, lt, c.wf("pies"), "PIES", 830, 1800, fg=(30, 30, 36), size=60, rot=-3)
S2SFX = lambda c: [(c.wf("sangre") - .3, "whoosh_long", .5), (c.wf("todo"), "pop"), (c.wf("cabeza"), "pop"), (c.wf("pies"), "pop")]

def s3(img, c, lt):
    img.alpha_composite(grad((250, 214, 200), (236, 170, 160)))
    d = ImageDraw.Draw(img, "RGBA")
    tl = c.wf("lesión"); tp = c.wf("prostaglandinas"); tn = c.wf("nervios")
    # nervio
    d.line([(60, 1500), (300, 1460), (540, 1520), (800, 1440), (1020, 1480)], fill=(250, 230, 120, 255), width=26, joint="curve")
    if lt > tl: pain_mark(img, lt, 540, 1500, clamp((lt - tl)/.3))
    show_label(img, lt, tl, "LESIÓN", 540, 1700, fg=(30, 30, 36), size=70, rot=2)
    if lt > tp - .3:
        put(img, factory_spr(), 280, 1260, sc=pop(lt, tp - .3)*.8)
        P = c.P("pg")
        if int(lt*30) % 3 == 0: P.emit(310, 1200, 1, (60, 160), (230, 60, 80, 255), 1.4, size=(10, 18))
        P.draw(img)
    show_label(img, lt, tp, "PROSTAGLANDINAS", 540, 880, size=90, rot=-2)
    if lt > tn:
        for i in range(3): put(img, bolt(), 700 + i*110, 1330 + math.sin(lt*14 + i)*14, sc=.45, rot=(i - 1)*15)
        show_label(img, lt, tn, "¡LOS NERVIOS AVISAN MÁS!", 540, 1030, fg=(30, 30, 36), size=66, rot=2)
S3SFX = lambda c: [(c.wf("lesión"), "zap", .5), (c.wf("prostaglandinas") - .3, "pop"), (c.wf("nervios"), "buzz", .5)]

def s4(img, c, lt):
    img.alpha_composite(grad((250, 214, 200), (236, 170, 160)))
    tf = c.wf("frenan")
    k = ease((lt - .1)/1.0)
    put(img, factory_spr(stopped=lt > tf), 540, 1350, sc=1.2)
    put(img, pill_spr(), lerp(-200, 330, k), 1680, sc=.6, rot=-6)
    if lt > tf: put(img, stop_spr(), 760, 1150, sc=pop(lt, tf)*1.0)
    show_label(img, lt, c.wf("ibuprofeno"), "IBUPROFENO / ASPIRINA", 540, 880, fg=(30, 30, 36), size=76, rot=-2)
    show_label(img, lt, tf, "FRENAN LA FÁBRICA", 540, 1030, size=90, rot=2)
S4SFX = lambda c: [(.1, "whoosh"), (c.wf("ibuprofeno"), "pop"), (c.wf("frenan"), "stamp")]

def s5(img, c, lt):
    img.alpha_composite(grad((214, 232, 240), (180, 206, 222)))
    floor = 1880
    hd, _ = draw_fig(img, GUY, mk(**idle(lt), t=lt, mouth="smile" if lt > 1.2 else "flat"), 540, floor, sc=1.05)
    belly, tg = body_points(hd, floor)
    spread(img, lt + 5, 0, belly, tg)
    pain_mark(img, lt, hd[0], hd[1] - 30, 1 - clamp(lt/1.6))
    show_label(img, lt, c.wf("duele"), "SE NOTA DONDE DUELE", 540, 880, size=86, rot=-2)
    show_label(img, lt, c.wf("apagar"), "SIN DOLOR: POCO QUE APAGAR", 540, 1030, fg=(30, 30, 36), size=60, rot=2)
    show_label(img, lt, .3, "INFORMACIÓN GENERAL · CONSULTA A TU MÉDICO O FARMACÉUTICO", 540, 1850, fg=(60, 60, 70), size=30, rot=0)
S5SFX = lambda c: [(c.wf("duele"), "pop"), (c.wf("apagar"), "ding", .5)]

def s6(img, c, lt):
    img.alpha_composite(grad((40, 36, 48), (14, 12, 18)))
    t1 = c.wf("ochocientos") - .2; t2 = c.wf("setenta"); tn = c.wf("Nobel")
    show_label(img, lt, c.wf("increíble") - .1, "Y LO INCREÍBLE…", 540, 880, fg=(30, 30, 36), size=90, rot=-2, t1=t1)
    if lt > t1: put(img, aspirin_box(), 300, 1300, sc=pop(lt, t1)*.9, rot=-5)
    show_label(img, lt, t1 + .3, "SE VENDÍA DESDE 1899", 540, 880, size=84, rot=-2, t1=tn - .2)
    if lt > t2:
        counter_label(img, lt, t2, t2 + 1.6, 1899, 1971, 760, 1300, "{:d}", "", 120, fg=(30, 30, 36))
        show_label(img, lt, t2 + 1.8, "72 AÑOS SIN SABER CÓMO FUNCIONABA", 540, 1640, size=56, rot=2)
    if lt > tn:
        put(img, nobel(), 540, 1250, sc=pop(lt, tn)*1.2, rot=math.sin(lt*2)*4)
        show_label(img, lt, tn, "PREMIO NOBEL", 540, 880, size=110, rot=-2)
        show_label(img, lt, tn + .3, "FUENTE: NOBELPRIZE.ORG (JOHN VANE)", 540, 1800, fg=(60, 60, 70), size=40, rot=0)
S6SFX = lambda c: [(c.wf("increíble"), "riser:1.0", .4), (c.wf("ochocientos") - .2, "pop"), (c.wf("setenta"), "roll:1.6", .5), (c.wf("Nobel"), "sparkle"), (c.wf("Nobel") + .1, "ding")]

def s7(img, c, lt):
    img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
    tp = c.wf("Envíaselo"); tq = c.wf("sabías")
    if lt < tq - .3:
        phone_share(img, lt, tp + 1.3, 540, 1300); finger_at(img, lt, tp + .4)
    else:
        show_label(img, lt, tq - .3, "¿LO SABÍAS?", 540, 900, fg=(30, 30, 36), size=110, rot=-2)
        show_label(img, lt, c.wf("sí"), "SÍ", 330, 1250, fg=(40, 150, 80), size=200, rot=-5)
        show_label(img, lt, c.wf("no.", end=True) - .2, "NO", 750, 1250, size=200, rot=5)
S7SFX = lambda c: [(c.wf("Envíaselo"), "whoosh"), (c.wf("Envíaselo") + 1.3, "pop"), (c.wf("sabías") - .3, "pop"), (c.wf("sí"), "pop"), (c.wf("no.", end=True) - .2, "pop")]

def s8(img, c, lt): pepe_finale(img, c, lt, card_title="POR QUÉ PASA #1", bubble="¡Más porqués pronto!")

SHOTS = [dict(beat=i, draw=f, sfx=s, **({"cut": "none"} if i == 0 else {})) for i, (f, s) in enumerate(
    [(s0, S0SFX), (s1, S1SFX), (s2, S2SFX), (s3, S3SFX), (s4, S4SFX), (s5, S5SFX), (s6, S6SFX), (s7, S7SFX), (s8, FINSFX)])]
MOOD = "quirky"
TAIL = 4.5
HOOK = dict(lines=["¿CÓMO SABE LA PASTILLA", "DÓNDE TE DUELE?"], hl=["pastilla", "duele"], series="POR QUÉ PASA #1", top=True)
HOOK_T = 1.6
KEYWORDS = ["pastilla", "sabe", "sangre", "todo", "prostaglandinas", "nervios", "frenan", "duele", "apagar", "nobel", "envíaselo"]
