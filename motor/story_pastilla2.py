"""PV28 v2 · POR QUÉ PASA #1 · versión simple (la «alarma» del dolor) y con más cambios de plano."""
from engine import *
from chars import *
from props import *
from extra import pepe_finale, FINSFX, cam_keys
from story_popov import phone_share, finger_at
from story_pastilla import GUY, pill_spr, qmark, bolt, aspirin_box, body_points, spread, pain_mark, BLUE
import os
COVER = os.environ.get("NOCAP") == "1"

@cached
def siren(on=True):
    def dr(c):
        col = (240, 50, 40) if on else (150, 120, 120)
        c.rect((20, 160, 220, 200), (60, 60, 66), 8); c.chord((30, 20, 210, 300), 180, 360, col); c.rect((30, 150, 210, 170), col)
        c.ell((70, 50, 110, 100), (255, 200, 190) if on else (190, 170, 170))
    return paper_sprite(240, 210, dr, border=4, shadow=(4, 6))

@cached
def knob():
    def dr(c):
        c.circ(160, 160, 156, (60, 60, 70)); c.circ(160, 160, 120, (200, 200, 206))
        for i in range(11):
            a = math.radians(135 + i*27); c.line([(160 + math.cos(a)*130, 160 + math.sin(a)*130), (160 + math.cos(a)*150, 160 + math.sin(a)*150)], (250, 250, 250), 6)
        c.text((160, 300), "VOLUMEN", anton(30), (250, 250, 250), anchor="mm")
    return paper_sprite(320, 320, dr, border=5, shadow=(6, 8))

def knob_draw(img, x, y, val, sc=1.0):
    put(img, knob(), x, y, sc=sc)
    a = math.radians(135 + val*270); d = ImageDraw.Draw(img, "RGBA")
    d.line((x, y, x + math.cos(a)*95*sc, y + math.sin(a)*95*sc), fill=(206, 50, 40, 255), width=int(16*sc))

def alarm(img, lt, x, y, k=1.0, sc=1.0):
    if k <= 0: return
    d = ImageDraw.Draw(img, "RGBA"); on = int(lt*6) % 2 == 0
    for j in range(3):
        r = (60 + j*40)*sc*k*(1.1 if on else .9); d.arc((x - r, y - 60*sc - r, x + r, y - 60*sc + r), 200, 340, fill=(240, 50, 40, int(220*k)), width=int(10*sc))
    put(img, siren(on), x, y, sc=sc*max(.05, k))

# ------------------------------------------------------------------ shots
def s0(img, c, lt):
    """GANCHO: primerísimo plano de la pastilla con cara de duda → corte al chico con dolor de cabeza."""
    img.alpha_composite(grad((90, 150, 210), (40, 80, 140)))
    hd, _ = draw_fig(img, GUY, mk(**dict(idle(lt), blink=False), t=lt, eyes="closed", mouth="sad", brow=8, af=(2.7, 1.6), ab=(-2.7, -1.6)), 360, 2350, sc=1.55)
    for i, (dx, dy, r) in enumerate(((-170, -170, -20), (150, -200, 20), (0, -260, 0))):
        put(img, bolt(), hd[0] + dx, hd[1] + dy + math.sin(lt*12 + i)*8, sc=.6, rot=r)
    pain_mark(img, lt, hd[0], hd[1] - 40)
    put(img, pill_spr(), 800, 1380 + math.sin(lt*3)*20, sc=.85, rot=-12 + math.sin(lt*2)*5)
    put(img, qmark(), 900, 1150, sc=.8, rot=10)
    cam_keys(c, lt, [(0, 1.7, 820, 1330), (1.3, 1.0, 540, 960, "cut")])
S0SFX = lambda c: [(0, "pop"), (1.3, "zap", .5)]

def s1(img, c, lt):
    img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
    tn = c.wf("No")
    put(img, pill_spr(sad=lt > tn), 540, 1300, sc=1.6, rot=math.sin(lt*6)*6)
    show_stamp(img, lt, tn, 540, 1620, "¡NO LO SABE!")
    cam_keys(c, lt, [(0, 1.0, 540, 960), (tn, 1.35, 540, 1350, "cut")])
S1SFX = lambda c: [(c.wf("No"), "stamp")]

def s2(img, c, lt):
    img.alpha_composite(grad((214, 232, 240), (180, 206, 222)))
    floor = 1880
    hd, _ = draw_fig(img, GUY, mk(**idle(lt), t=lt, mouth="flat"), 540, floor, sc=1.05)
    belly, tg = body_points(hd, floor)
    spread(img, lt, c.wf("sangre") - .3, belly, tg, n=34)
    tc = c.wf("cabeza"); tr = c.wf("rodillas"); tp = c.wf("pies")
    show_label(img, lt, c.wf("todo") - .1, "POR TODO EL CUERPO", 540, 880, size=90, rot=-2, t1=tc - .2)
    show_label(img, lt, tc, "CABEZA", 830, hd[1] + 170, fg=(30, 30, 36), size=60, rot=3)
    show_label(img, lt, tr, "RODILLAS", 800, 1640, fg=(30, 30, 36), size=60, rot=-3)
    show_label(img, lt, tp, "DEDOS DE LOS PIES", 700, 1800, fg=(30, 30, 36), size=56, rot=2)
    cam_keys(c, lt, [(0, 1.0, 540, 960), (tc, 1.7, 600, hd[1] + 220, "cut"), (tr, 1.7, 600, 1600, "move"), (tp, 1.7, 600, 1790, "move")])
S2SFX = lambda c: [(c.wf("sangre") - .3, "whoosh_long", .5), (c.wf("cabeza"), "pop"), (c.wf("rodillas"), "pop"), (c.wf("pies"), "pop")]

def s3(img, c, lt):
    img.alpha_composite(grad((90, 150, 210), (40, 80, 140)))
    ta = c.wf("alarma")
    hd, _ = draw_fig(img, GUY, mk(**dict(idle(lt), blink=False), t=lt, eyes="closed", mouth="sad", brow=8), 540, 2500, sc=1.8)
    alarm(img, lt, hd[0], hd[1] - 330, k=clamp((lt - ta + .3)/.3), sc=1.1)
    show_label(img, lt, ta, "¡ALARMA!", 540, 1750, size=110, rot=-3)
    cam_keys(c, lt, [(0, 1.0, 540, 960), (ta - .3, 1.3, 540, hd[1] - 250, "move")])
S3SFX = lambda c: [(c.wf("alarma") - .3, "alarm", .5), (c.wf("alarma"), "pop")]

def s4(img, c, lt):
    img.alpha_composite(grad((250, 214, 200), (236, 170, 160)))
    tv = c.wf("volumen"); k = clamp((lt - tv)/1.2)
    alarm(img, lt, 330, 1250, k=1 - k*.85, sc=1.1)
    knob_draw(img, 760, 1350, 1 - k*.8, sc=1.0)
    put(img, pill_spr(), 760 + 150*math.cos(lt*2), 1130, sc=.55, rot=-10)
    show_label(img, lt, tv + .9, "LE BAJA EL VOLUMEN", 540, 1750, size=90, rot=-2)
    cam_keys(c, lt, [(0, 1.35, 640, 1300), (tv + .3, 1.0, 540, 960, "move")])
S4SFX = lambda c: [(0, "alarm", .4), (c.wf("volumen"), "whoosh"), (c.wf("volumen") + .6, "pop")]

def s5(img, c, lt):
    img.alpha_composite(grad((214, 232, 240), (180, 206, 222)))
    floor = 1880
    hd, _ = draw_fig(img, GUY, mk(**idle(lt), t=lt, mouth="smile"), 540, floor, sc=1.05)
    belly, tg = body_points(hd, floor)
    spread(img, lt + 5, 0, belly, tg, n=34)
    alarm(img, lt, hd[0], hd[1] - 170, k=.25, sc=.6)
    tn = c.wf("ninguna")
    show_label(img, lt, c.wf("duele"), "LA NOTAS DONDE DUELE", 540, 1060, size=76, rot=-2, t1=tn - .2)
    show_label(img, lt, tn, "SIN ALARMA: NADA QUE BAJAR", 540, 880, fg=(30, 30, 36), size=70, rot=2)
    show_label(img, lt, .3, "INFORMACIÓN GENERAL · CONSULTA A TU MÉDICO O FARMACÉUTICO", 540, 1850, fg=(60, 60, 70), size=30, rot=0)
    cam_keys(c, lt, [(0, 1.5, 560, hd[1] - 60), (tn - .2, 1.0, 540, 960, "cut")])
S5SFX = lambda c: [(c.wf("duele"), "pop"), (c.wf("ninguna"), "ding", .5)]

def s6(img, c, lt):
    img.alpha_composite(grad((40, 36, 48), (14, 12, 18)))
    ta = c.wf("aspirina"); ty = c.wf("setenta")
    show_label(img, lt, .05, "LO MÁS LOCO…", 540, 880, fg=(30, 30, 36), size=96, rot=-2, t1=ty - .2)
    if lt > ta: put(img, aspirin_box(), 540, 1300, sc=pop(lt, ta)*1.1, rot=-5)
    counter_label(img, lt, ty - .3, ty + 1.2, 0, 70, 540, 880, "+{:d}", " AÑOS", 120)
    show_label(img, lt, ty + 1.0, "SIN SABER CÓMO FUNCIONABA", 540, 1700, size=64, rot=2)
    cam_keys(c, lt, [(0, 1.0, 540, 960), (ta, 1.5, 540, 1300, "cut"), (ty, 1.0, 540, 960, "move")])
S6SFX = lambda c: [(.05, "riser:1.0", .4), (c.wf("aspirina"), "pop"), (c.wf("setenta") - .3, "roll:1.5", .5), (c.wf("setenta") + 1.2, "ding")]

def s7(img, c, lt):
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
S7SFX = lambda c: [(c.wf("Envíaselo"), "whoosh"), (c.wf("Envíaselo") + 1.3, "pop"), (c.wf("sabías") - .3, "pop"), (c.wf("sí"), "pop"), (c.wf("no.", end=True) - .2, "pop")]

def s8(img, c, lt): pepe_finale(img, c, lt, card_title="POR QUÉ PASA #1", bubble="¡Más porqués pronto!")

SHOTS = [dict(beat=i, draw=f, sfx=s, **({"cut": "none"} if i == 0 else {})) for i, (f, s) in enumerate(
    [(s0, S0SFX), (s1, S1SFX), (s2, S2SFX), (s3, S3SFX), (s4, S4SFX), (s5, S5SFX), (s6, S6SFX), (s7, S7SFX), (s8, FINSFX)])]
MOOD = "quirky"
TAIL = 4.5
HOOK = dict(lines=["¿CÓMO SABE LA PASTILLA", "DÓNDE TE DUELE?"], hl=["pastilla", "duele"], series="POR QUÉ PASA #1", top=True)
HOOK_T = 1.6
KEYWORDS = ["pastilla", "sabe.", "sangre", "todo", "alarma", "volumen", "duele", "setenta", "envíaselo"]
