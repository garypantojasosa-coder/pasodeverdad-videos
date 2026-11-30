"""PV27 v2 · CÓMO FUNCIONA #1 · versión simple, con vistas cenitales, primeros planos y movimientos de cámara."""
from engine import *
from chars import *
from props import *
from extra import pepe_finale, FINSFX, cam_keys
from story_popov import phone_share, finger_at
from story_induccion import kitchen, glass, coil, field_lines, pan, lt_glob, magnet, tick_spr, flame_spr, eff_bars, GLASS_Y, STEEL, HOT
import os
COVER = os.environ.get("NOCAP") == "1"

ZC = (540, 1320)   # centro de la zona de cocción en la vista cenital

# ------------------------------------------------------------------ vista cenital (desde arriba)
def top_hob(img, lt, red=0.0, coil_k=0.0):
    img.alpha_composite(grad((214, 200, 176), (196, 178, 150)))
    d = ImageDraw.Draw(img, "RGBA")
    d.rounded_rectangle((120, 820, 960, 1820), 30, fill=(24, 26, 32, 255))
    d.line((150, 850, 930, 850), fill=(255, 255, 255, 40), width=6)
    for (x, y, r) in ((ZC[0], ZC[1], 260), (300, 1700, 0)):
        if r: d.ellipse((x - r, y - r, x + r, y + r), outline=(120, 120, 130, 255), width=6)
    if red > 0:
        g = .75 + .25*math.sin(lt*5)
        for i in range(6):
            rr = 60 + i*36; d.ellipse((ZC[0] - rr, ZC[1] - rr, ZC[0] + rr, ZC[1] + rr), outline=(255, int(70*g), 30, int(255*red)), width=16)
    if coil_k > 0:
        pts = [(ZC[0] + math.cos(a)*(30 + a*9), ZC[1] + math.sin(a)*(30 + a*9)) for a in [i*.12 for i in range(int(230*coil_k))]]
        if len(pts) > 1: d.line(pts, fill=(214, 130, 60, 255), width=12)
    for i in range(4): d.ellipse((780 + i*40 - 12, 1760 - 12, 780 + i*40 + 12, 1760 + 12), fill=(80, 80, 90, 255))

def top_pan(img, lt, x=ZC[0], y=ZC[1], r=250, heat=0.0, egg=False, mat="steel", alpha=255):
    d = ImageDraw.Draw(img, "RGBA")
    base = (190, 196, 204) if mat == "alu" else STEEL
    col = tuple(int(lerp(a, b, heat)) for a, b in zip(base, HOT))
    d.rounded_rectangle((x + r - 20, y - 34, x + r + 330, y + 34), 30, fill=(40, 36, 34, alpha))
    d.ellipse((x - r, y - r, x + r, y + r), fill=tuple(int(v*.8) for v in col) + (alpha,))
    d.ellipse((x - r + 26, y - r + 26, x + r - 26, y + r - 26), fill=col + (alpha,))
    if egg:
        d.ellipse((x - 110, y - 80, x + 90, y + 100), fill=(255, 255, 255, 255)); d.ellipse((x - 40, y - 20, x + 30, y + 40), fill=(255, 196, 40, 255))
    if heat > .3:
        for i in range(5):
            ph = (lt*1.1 + i*.21) % 1; a = i*1.26
            px = x + math.cos(a)*120; py = y + math.sin(a)*120 - ph*160
            d.line([(px + math.sin(ph*8 + k)*10, py - k*16) for k in range(6)], fill=(255, 255, 255, int(170*(1 - ph)*heat)), width=6)

@cached
def hand_spr(flip=False):
    def dr(c):
        c.ell((20, 40, 220, 300), (238, 196, 166))
        for i in range(4): c.rect((30 + i*46, 0, 70 + i*46, 140), (238, 196, 166), 20)
        c.rect((180 if not flip else 0, 140, 260 if not flip else 80, 200), (238, 196, 166), 26)
        c.rect((40, 280, 200, 400), (90, 120, 170), 10)
    return paper_sprite(260, 400, dr, border=4, shadow=(5, 7))

# ------------------------------------------------------------------ shots
def s0(img, c, lt):
    """GANCHO: vista cenital, sartén al rojo con un huevo; el cristal de alrededor, negro y frío."""
    top_hob(img, lt); top_pan(img, lt, heat=.85, egg=True)
    tn = c.wf("calienta."); ts = c.wf("sartén")
    show_stamp(img, lt, tn, 540, 1700, "NO CALIENTA")
    show_label(img, lt, ts, "¡LA SARTÉN SÍ!", 540, 1000, size=90, rot=-3)
    cam_keys(c, lt, [(0, 1.25, 540, 1330), (ts - .1, 1.0, 540, 960, "cut")])
S0SFX = lambda c: [(0, "fire", .5), (c.wf("calienta."), "stamp"), (c.wf("sartén"), "pop")]

def s1(img, c, lt):
    tp = c.wf("pasa")
    if lt < tp - .2:
        top_hob(img, lt, red=clamp(lt/.6))
        show_label(img, lt, c.wf("rojo"), "VITRO: SE PONE ROJA", 540, 1050, size=80, rot=-2)
        show_label(img, lt, c.wf("estufa"), "COMO UNA ESTUFA", 540, 1700, fg=(30, 30, 36), size=70, rot=2)
        cam_keys(c, lt, [(0, 1.0, 540, 960), (c.wf("rojo"), 1.2, 540, 1250, "move")])
    else:   # vista lateral: el calor sube a la olla
        lt_glob[0] = lt
        kitchen(img, lt); glass(img, heat=.8)
        pan(img, sc=1.1, heat=.4)
        for i in range(-2, 3):
            y = GLASS_Y - 20 - ((lt*1.5 + i*.2) % 1)*60
            arrow(img, (540 + i*90, GLASS_Y + 10), (540 + i*90, y), 1.0, (255, 120, 40), 14)
        show_label(img, lt, tp - .2, "EL CALOR PASA A LA OLLA", 540, 900, size=76, rot=-2)
        cam_keys(c, lt, [(0, 1.0, 540, 960), (tp - .2, 1.0, 540, 960, "cut"), (tp + .4, 1.3, 540, 1350, "move")])
S1SFX = lambda c: [(.1, "fire", .5), (c.wf("rojo"), "pop"), (c.wf("estufa"), "pop"), (c.wf("pasa") - .2, "whoosh")]

def s2(img, c, lt):
    ti = c.wf("imán")
    top_hob(img, lt, coil_k=clamp((lt - ti + .4)/1.0))
    show_label(img, lt, .1, "INDUCCIÓN: NADA ROJO", 540, 900, fg=(30, 30, 36), size=86, rot=-2, t1=c.wf("imán") - .6)
    show_label(img, lt, ti, "UN IMÁN ELÉCTRICO GIGANTE", 540, 1720, size=54, rot=2)
    cam_keys(c, lt, [(0, 1.0, 540, 960), (ti - .4, 1.35, 540, 1320, "move")])
S2SFX = lambda c: [(.1, "pop"), (c.wf("imán") - .4, "zap"), (c.wf("imán"), "ding")]

def s3(img, c, lt):
    lt_glob[0] = lt
    kitchen(img, lt); glass(img, cut=True); coil(img, lt)
    field_lines(img, lt, top=GLASS_Y - 160)
    shake = 4*math.sin(lt*60) if lt > c.wf("agita") else 0
    pan(img, x=540 + shake, sc=1.1)
    d = ImageDraw.Draw(img, "RGBA")
    if lt > c.wf("agita"):
        for i in range(-4, 5): d.line((540 + i*60 + shake*3, GLASS_Y - 90, 540 + i*60 - shake*3, GLASS_Y - 20), fill=(255, 240, 120, 220), width=6)
    show_label(img, lt, c.wf("miles"), "MILES DE VECES POR SEGUNDO", 540, 1160, size=58, rot=-2)
    cam_keys(c, lt, [(0, 1.0, 540, 960), (c.wf("agita"), 1.5, 540, GLASS_Y - 60, "cut")])
S3SFX = lambda c: [(0, "buzz", .4), (c.wf("agita"), "zap"), (c.wf("miles"), "rattle", .5)]

def s4(img, c, lt):
    tm = c.wf("manos")
    if lt < tm - .3:
        lt_glob[0] = lt
        kitchen(img, lt); glass(img)
        pan(img, sc=1.25, heat=clamp(lt/1.5)*.9)
        show_label(img, lt, c.wf("solo"), "SE CALIENTA SOLO", 540, 1180, size=80, rot=-2)
        cam_keys(c, lt, [(0, 1.3, 540, 1350)])
    else:
        img.alpha_composite(grad((170, 210, 240), (120, 170, 220)))
        u = math.sin(lt*14)*50
        put(img, hand_spr(), 440 + u, 1300, sc=1.2, rot=-8); put(img, hand_spr(True), 640 - u, 1320, sc=1.2, rot=8)
        d = ImageDraw.Draw(img, "RGBA")
        for i in range(3): d.arc((440 + i*40, 1000 - i*40, 640 - i*40, 1100), 200, 340, fill=(255, 140, 40, 230), width=8)
        show_label(img, lt, tm - .3, "COMO FROTARTE LAS MANOS", 540, 900, fg=(30, 30, 36), size=76, rot=-2)
        cam_keys(c, lt, [(0, 1.0, 540, 960), (tm - .3, 1.0, 540, 960, "cut")])
S4SFX = lambda c: [(c.wf("solo"), "fire", .5), (c.wf("manos") - .3, "pop"), (c.wf("manos"), "rattle", .5)]

def s5(img, c, lt):
    top_hob(img, lt); top_pan(img, lt, heat=.95)
    tf = c.wf("fuego")
    if lt > tf: put(img, flame_spr(), ZC[0], ZC[1] - 20, sc=pop(lt, tf)*1.2)
    show_label(img, lt, tf, "EL FUEGO ESTÁ EN LA SARTÉN", 540, 1700, size=70, rot=-2)
    cam_keys(c, lt, [(0, 1.0, 540, 960), (tf, 1.35, 540, 1300, "cut")])
S5SFX = lambda c: [(c.wf("fuego"), "fire", .7), (c.wf("fuego"), "ding", .5)]

def s6(img, c, lt):
    lt_glob[0] = lt
    kitchen(img, lt); glass(img, heat=.25)
    pan(img, sc=1.25, heat=.85)
    show_label(img, lt, c.wf("cristal"), "EL CRISTAL, CASI FRÍO", 760, 1290, fg=(40, 110, 200), size=50, rot=-2)
    show_label(img, lt, c.wf("encima"), "SOLO LO QUE LE PASA LA SARTÉN", 540, 1700, size=56, rot=2)
    cam_keys(c, lt, [(0, 1.35, 860, GLASS_Y + 10), (c.wf("encima") - .2, 1.0, 540, 960, "move")])
S6SFX = lambda c: [(c.wf("cristal"), "pop"), (c.wf("encima"), "pop")]

def s7(img, c, lt):
    lt_glob[0] = lt
    kitchen(img, lt); glass(img, cut=True)
    tl = c.wf("levantas"); k = ease((lt - tl)/.8)
    coil(img, lt, on=1 - k); field_lines(img, lt, k=1 - k, top=GLASS_Y - 160)
    py = GLASS_Y - 10 - 520*k
    pan(img, y=py, sc=1.1, heat=.7*(1 - k*.6))
    show_stamp(img, lt, c.wf("calor"), 540, GLASS_Y + 170, "SE ACABÓ EL CALOR")
    cam_keys(c, lt, [(0, 1.3, 540, GLASS_Y - 40), (tl, 1.3, 540, GLASS_Y - 300, "move"), (c.wf("calor") - .1, 1.0, 540, 960, "cut")])
S7SFX = lambda c: [(c.wf("levantas"), "whoosh"), (c.wf("calor"), "stamp")]

def s8(img, c, lt):
    lt_glob[0] = lt
    kitchen(img, lt); glass(img)
    pan(img, x=270, sc=.62, mat="alu"); pan(img, x=740, sc=.62)
    show_label(img, lt, c.wf("cualquier"), "NO VALE CUALQUIER SARTÉN", 540, 1000, size=74, rot=-2)
    cam_keys(c, lt, [(0, 1.5, 270, GLASS_Y - 60), (.8, 1.5, 740, GLASS_Y - 60, "move"), (c.wf("cualquier"), 1.0, 540, 960, "cut")])
S8SFX = lambda c: [(.1, "whoosh"), (c.wf("cualquier"), "pop")]

def s9(img, c, lt):
    img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
    tp = c.wf("pegado"); tc = c.wf("cae")
    if lt < tc - .3:
        top_pan(img, lt, x=440, y=1320, r=300)
        k = ease((lt - .4)/max(.4, tp - .4)); put(img, magnet(), 440, lerp(700, 1320, k), sc=.7)
        show_label(img, lt, c.wf("imán") - .1, "IMÁN DE LA NEVERA", 540, 900, fg=(30, 30, 36), size=80, rot=-2, t1=tp - .3)
        if lt > tp: show_stamp(img, lt, tp, 540, 1720, "¡SIRVE!", (40, 150, 80))
        cam_keys(c, lt, [(0, 1.0, 540, 960), (tp - .1, 1.4, 440, 1320, "cut")])
    else:
        top_pan(img, lt, x=440, y=1320, r=300, mat="alu")
        u = clamp((lt - tc + .3)/.8); put(img, magnet(), 440 + u*120, lerp(1320, 2100, u**2), sc=.7, rot=u*80)
        show_stamp(img, lt, tc, 540, 1720, "NO SIRVE")
        cam_keys(c, lt, [(0, 1.0, 540, 960)])
S9SFX = lambda c: [(.4, "whoosh"), (c.wf("pegado"), "clank"), (c.wf("pegado") + .1, "ding"), (c.wf("cae") - .3, "whoosh"), (c.wf("cae"), "thud")]

def s10(img, c, lt):
    img.alpha_composite(grad((32, 44, 80), (16, 22, 44)))
    tg = c.wf("gas")
    show_label(img, lt, .05, "ENERGÍA QUE SE APROVECHA", 540, 880, fg=(30, 30, 36), size=80, rot=-2)
    eff_bars(img, lt, [("INDUCCIÓN", 85, (40, 150, 80), c.wf("mayor") - .2), ("GAS", 32, (230, 120, 40), tg)])
    show_label(img, lt, c.wf("tercios"), "2/3 SE VAN AL AIRE", 700, 1600, size=66, rot=3)
    show_label(img, lt, .3, "FUENTE: ENERGY STAR (EE. UU.)", 540, 1790, fg=(60, 60, 70), size=38, rot=0)
    cam_keys(c, lt, [(0, 1.0, 540, 960), (tg, 1.0, 540, 960, "move")])
S10SFX = lambda c: [(c.wf("mayor") - .2, "roll:1.0", .5), (c.wf("gas"), "roll:0.8", .5), (c.wf("tercios"), "pop")]

def s11(img, c, lt):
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
S11SFX = lambda c: [(c.wf("Envíaselo"), "whoosh"), (c.wf("Envíaselo") + 1.3, "pop"), (c.wf("sabías") - .3, "pop"), (c.wf("sí"), "pop"), (c.wf("no.", end=True) - .2, "pop")]

def s12(img, c, lt): pepe_finale(img, c, lt, card_title="CÓMO FUNCIONA #1", bubble="¡Pronto, el número 2!")

SHOTS = [dict(beat=i, draw=f, sfx=s, **({"cut": "none"} if i == 0 else {})) for i, (f, s) in enumerate(
    [(s0, S0SFX), (s1, S1SFX), (s2, S2SFX), (s3, S3SFX), (s4, S4SFX), (s5, S5SFX), (s6, S6SFX), (s7, S7SFX), (s8, S8SFX),
     (s9, S9SFX), (s10, S10SFX), (s11, S11SFX), (s12, FINSFX)])]
MOOD = "quirky"
TAIL = 3.3
HOOK = dict(lines=["TU PLACA NO CALIENTA", "LO HACE TU SARTÉN"], hl=["no", "sartén"], series="CÓMO FUNCIONA #1", top=True)
HOOK_T = 1.6
KEYWORDS = ["sartén", "rojo", "imán", "agita", "manos", "fuego", "levantas", "cualquier", "pegado", "gas", "envíaselo"]
