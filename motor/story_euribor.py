"""PV29 · ACTUALIDAD · El euríbor de noviembre: la hipoteca variable media sube unos 90 € al mes."""
from engine import *
from chars import *
from props import *
from extra import pepe_finale, FINSFX, cam_keys
from story_popov import phone_share, finger_at
from story_elecciones import news_bg
import os, random
COVER = os.environ.get("NOCAP") == "1"

GUY = dict(DEF_LOOK); GUY.update(shirt=(70, 120, 180), shirt_d=(56, 98, 150), pants=(50, 54, 70), hair=(60, 40, 30))
GIRL = dict(DEF_LOOK); GIRL.update(hair_style="long", hair=(90, 56, 36), dress=(200, 90, 90), shirt=(200, 90, 90), shirt_d=(170, 70, 70))
EUR = (40, 80, 170); RED = (206, 50, 40)

@cached
def bank(name="BANCO"):
    def dr(c):
        c.poly([(0, 150), (230, 20), (460, 150)], (220, 214, 200)); c.rect((10, 150, 450, 190), (200, 194, 180))
        for i in range(5): c.rect((40 + i*86, 190, 80 + i*86, 470), (236, 232, 222))
        c.rect((0, 470, 460, 520), (200, 194, 180)); c.text((230, 110), name, anton(52), (60, 60, 70), anchor="mm")
    return paper_sprite(460, 520, dr)

@cached
def coin(sym="€"):
    def dr(c):
        c.circ(70, 70, 66, (230, 180, 60)); c.circ(70, 70, 50, (250, 206, 90)); c.text((70, 72), sym, anton(70), (180, 130, 30), anchor="mm")
    return paper_sprite(140, 140, dr, border=4, shadow=(4, 6))

@cached
def receipt(title="CUOTA"):
    def dr(c):
        c.rect((0, 0, 560, 760), (252, 250, 244), 6)
        c.text((280, 70), title, anton(70), (30, 30, 36), anchor="mm")
        for i in range(4): c.rect((60, 150 + i*44, 500 if i % 2 else 380, 162 + i*44), (200, 200, 206))
        for x in range(0, 560, 40): c.poly([(x, 760), (x + 20, 790), (x + 40, 760)], (252, 250, 244))
    return paper_sprite(560, 800, dr)

@cached
def ecb():
    def dr(c):
        c.rect((60, 0, 360, 820), (150, 176, 206), 8); c.rect((380, 120, 600, 820), (130, 156, 190), 8)
        for y in range(40, 800, 60):
            c.rect((90, y, 330, y + 30), (200, 220, 240)); c.rect((400, y + 120 if y + 150 < 820 else 790, 580, (y + 150) if y + 150 < 820 else 800), (190, 210, 232))
        c.text((210, 760), "BCE", anton(80), (30, 40, 80), anchor="mm")
    return paper_sprite(620, 820, dr)

@cached
def cal(day="17", month="DIC"):
    def dr(c):
        c.rect((0, 0, 320, 320), (252, 250, 244), 16); c.rect((0, 0, 320, 90), RED, 16)
        c.text((160, 48), month, anton(56), (255, 255, 255), anchor="mm"); c.text((160, 210), day, anton(150), (30, 30, 36), anchor="mm")
    return paper_sprite(320, 320, dr)

@cached
def cart():
    def dr(c):
        c.poly([(20, 60), (420, 60), (380, 300), (80, 300)], (200, 60, 60)); c.rect((0, 30, 100, 60), (80, 80, 90), 10)
        for i in range(5): c.rect((90 + i*60, 80, 100 + i*60, 290), (230, 120, 110))
        c.circ(120, 340, 34, (40, 40, 46)); c.circ(340, 340, 34, (40, 40, 46))
        c.rect((90, -60, 190, 60), (120, 180, 90), 10); c.rect((210, -90, 290, 60), (240, 200, 90), 10); c.circ(340, 10, 50, (230, 120, 60))
    return paper_sprite(440, 380, dr, border=5)

@cached
def lock(open_=False):
    def dr(c):
        c.arc((40, 0 if not open_ else -40, 200, 160 if not open_ else 120), 180, 360, (120, 120, 130), 26)
        c.rect((10, 100, 230, 300), (230, 180, 60) if not open_ else (200, 200, 206), 20); c.circ(120, 190, 22, (60, 50, 30))
    return paper_sprite(240, 310, dr, border=5)

def rope(img, p0, p1, lt):
    d = ImageDraw.Draw(img, "RGBA")
    pts = [(lerp(p0[0], p1[0], u), lerp(p0[1], p1[1], u) + math.sin(u*math.pi)*60 + math.sin(lt*3 + u*6)*6) for u in [i/20 for i in range(21)]]
    d.line(pts, fill=(150, 110, 60, 255), width=14)

def chart(img, lt, pts, t0, y_of, x0=140, x1=940, labels=()):
    """pts=[(etiqueta_x, valor)], dibujo de una línea de papel que crece desde t0."""
    d = ImageDraw.Draw(img, "RGBA")
    d.rounded_rectangle((90, 860, 990, 1680), 30, fill=(255, 255, 255, 235))
    y0 = y_of(0); d.line((120, y0, 960, y0), fill=(150, 150, 160, 255), width=4)
    n = len(pts); k = clamp((lt - t0)/1.4)*(n - 1)
    xy = [(lerp(x0, x1, i/(n - 1)), y_of(v)) for i, (_, v) in enumerate(pts)]
    seg = []
    for i in range(n):
        if i <= k: seg.append(xy[i])
        elif i - 1 < k: u = k - (i - 1); seg.append((lerp(xy[i-1][0], xy[i][0], u), lerp(xy[i-1][1], xy[i][1], u)))
    if len(seg) > 1: d.line(seg, fill=EUR + (255,), width=16, joint="curve")
    for i, (lab, v) in enumerate(pts):
        if i <= k + .01:
            x, y = xy[i]; d.ellipse((x - 18, y - 18, x + 18, y + 18), fill=RED + (255,))
        d.text((xy[i][0], 1640), lab, font=mont(30, "Bold"), fill=(80, 80, 90), anchor="mm")

def source(img, lt, text, y=1860):
    show_label(img, lt, .15, text, 540, y, fg=(60, 60, 70), size=30, rot=0)

# ------------------------------------------------------------------ shots
def s0(img, c, lt):
    """GANCHO: primer plano de la pareja preocupada con el recibo +90 € → plano general con la casa."""
    news_bg(img, lt, (40, 60, 110), (20, 30, 60))
    put(img, house(560), 760, 1420)
    draw_fig(img, GUY, mk(**dict(idle(lt), blink=False), t=lt, mouth="sad", brow=8, af=(1.4, .4)), 300, 2000, sc=1.25)
    put(img, receipt("CUOTA"), 760, 1330 + math.sin(lt*3)*6, sc=.75, rot=6)
    counter_label(img, lt, .2, 1.4, 0, 90, 760, 1330, "+{:d}", " €/MES", 96, fg=RED)
    show_stamp(img, lt, c.wf("diciembre"), 760, 1600, "DICIEMBRE")
    cam_keys(c, lt, [(0, 1.35, 560, 1330), (2.4, 1.0, 540, 1050, "move")])
S0SFX = lambda c: [(0, "stamp", .6), (.2, "roll:1.2", .5), (1.4, "coin"), (c.wf("diciembre"), "stamp")]

def s1(img, c, lt):
    news_bg(img, lt)
    tb = c.wf("banco"); te = c.wf("euríbor")
    if lt < te - .2:
        put(img, bank("TU BANCO"), 540, 1350, sc=1.1)
        show_stamp(img, lt, tb, 540, 1450, "NO ES SU CULPA")
        cam_keys(c, lt, [(0, 1.25, 540, 1350)])
    else:
        show_label(img, lt, te - .2, "EURÍBOR", 540, 1250, size=200, rot=-4)
        burst(img, 540, 1250, 420, clamp((lt - te + .2)/.3), seed=3)
        show_label(img, lt, te - .2, "EURÍBOR", 540, 1250, size=200, rot=-4)
        cam_keys(c, lt, [(0, 1.0, 540, 1000)])
S1SFX = lambda c: [(c.wf("banco"), "stamp"), (c.wf("euríbor") - .2, "boom_soft", .6)]

def s2(img, c, lt):
    news_bg(img, lt, (230, 222, 200), (204, 192, 166))
    tp = c.wf("precio"); th = c.wf("pegada")
    if lt < th - .5:
        put(img, bank("BANCO A"), 250, 1400, sc=.85); put(img, bank("BANCO B"), 830, 1400, sc=.85)
        u = (lt*.8) % 1; put(img, coin(), lerp(330, 750, u), 1180 - math.sin(u*math.pi)*200, sc=.9)
        show_label(img, lt, tp, "EL PRECIO DEL DINERO", 540, 1000, size=86, rot=-2)
        cam_keys(c, lt, [(0, 1.0, 540, 1000), (tp, 1.2, 540, 1200, "move")])
    else:
        put(img, house(520), 300, 1450)
        show_label(img, lt, th - .5, "EURÍBOR", 800, 1150, size=110, rot=4)
        rope(img, (420, 1380), (760, 1220), lt)
        show_label(img, lt, th, "TU HIPOTECA VA PEGADA", 540, 1750, fg=(30, 30, 36), size=70, rot=-2)
        cam_keys(c, lt, [(0, 1.0, 540, 1000), (th, 1.15, 540, 1350, "move")])
S2SFX = lambda c: [(c.wf("precio"), "coin"), (c.wf("pegada") - .5, "whoosh"), (c.wf("pegada"), "pop")]

YOF = lambda v: 1560 - v*170
def s3(img, c, lt):
    news_bg(img, lt, (230, 222, 200), (204, 192, 166))
    t1 = c.wf("dos"); t2 = c.wf("tres")
    chart(img, lt, [("NOV 2025", 2.217), ("MAR", 2.565), ("JUN", 2.798), ("SEP", 3.247), ("NOV 2026", 3.31)], t1, YOF)
    show_label(img, lt, t1, "2,2 %", 250, YOF(2.217) + 110, fg=EUR, size=80, rot=-3)
    show_label(img, lt, t2, "3,3 %", 800, YOF(3.31) + 120, fg=RED, size=90, rot=3)
    source(img, lt, "EURÍBOR MEDIO · EURIBOR.COM.ES, RANKIA, INFOBAE")
    cam_keys(c, lt, [(0, 1.15, 400, 1300), (t2 - .3, 1.15, 700, 1300, "move"), (t2 + 1.0, 1.0, 540, 1000, "move")])
S3SFX = lambda c: [(c.wf("dos"), "roll:1.4", .5), (c.wf("dos"), "pop"), (c.wf("tres"), "pop")]

def s4(img, c, lt):
    news_bg(img, lt)
    counter_label(img, lt, .1, 1.2, 0, 49, 540, 1250, "+{:d}", " %", 220, fg=RED)
    show_label(img, lt, c.wf("año"), "EN SOLO UN AÑO", 540, 1520, fg=(30, 30, 36), size=90, rot=2)
    cam_keys(c, lt, [(0, 1.5, 540, 1250), (c.wf("año"), 1.0, 540, 1050, "cut")])
S4SFX = lambda c: [(.1, "roll:1.1", .6), (1.2, "stamp"), (c.wf("año"), "pop")]

def s5(img, c, lt):
    news_bg(img, lt, (230, 222, 200), (204, 192, 166))
    t1 = c.wf("setecientos"); t2 = c.wf("ochocientos")
    put(img, receipt("TU CUOTA"), 540, 1420, sc=1.05, rot=-2)
    show_label(img, lt, .2, "150.000 € · 25 AÑOS", 540, 1240, fg=(30, 30, 36), size=56, rot=0)
    if lt > t1: show_label(img, lt, t1, "728 €", 540, 1420, fg=EUR, size=120, rot=-2)
    if lt > t2:
        d = ImageDraw.Draw(img, "RGBA"); d.line((390, 1430, 690, 1410), fill=RED + (255,), width=14)
        show_label(img, lt, t2, "818 €", 560, 1620, fg=RED, size=150, rot=3)
    source(img, lt, "EURÍBOR + 1 · REVISIÓN ANUAL · EURIBOR.COM.ES")
    cam_keys(c, lt, [(0, 1.0, 540, 960), (t1, 1.06, 540, 1060, "cut"), (t2, 1.1, 560, 1150, "move")])
S5SFX = lambda c: [(.2, "pop"), (c.wf("setecientos"), "pop"), (c.wf("ochocientos"), "stamp")]

def s6(img, c, lt):
    news_bg(img, lt)
    P = c.P("coins")
    if int(lt*30) % 3 == 0: P.emit(random.uniform(100, 980), 700, 1, (0, 40), (240, 196, 70, 255), 1.6, g=900, size=(14, 22), seed=int(lt*100))
    P.draw(img)
    show_label(img, lt, .05, "+1.000 € AL AÑO", 540, 1250, fg=RED, size=104, rot=-3)
    cam_keys(c, lt, [(0, 1.25, 540, 1250), (.8, 1.0, 540, 1050, "move")])
S6SFX = lambda c: [(.05, "stamp"), (.3, "coin"), (.6, "coin"), (.9, "coin")]

def s7(img, c, lt):
    tp = c.wf("precios"); tm = c.wf("mercados"); td = c.wf("diecisiete")
    if lt < tm - .2:
        news_bg(img, lt, (230, 222, 200), (204, 192, 166))
        put(img, cart(), 540, 1350, sc=1.2, rot=math.sin(lt*3)*3)
        show_label(img, lt, tp, "INFLACIÓN EN LA EUROZONA: 4 %", 540, 1700, fg=RED, size=64, rot=-2)
        source(img, lt, "DATO DE OCTUBRE · INFOBAE, EURIBOR.COM.ES")
        cam_keys(c, lt, [(0, 1.0, 540, 1000), (tp, 1.2, 540, 1350, "move")])
    else:
        news_bg(img, lt)
        put(img, ecb(), 380, 1400, sc=.9)
        if lt > td - .2: put(img, cal("17", "DIC"), 790, 1200, sc=pop(lt, td - .2)*1.0, rot=6)
        show_label(img, lt, tm, "¿SUBIDA DE TIPOS?", 540, 900, size=96, rot=-2)
        source(img, lt, "PREVISIÓN DE LOS MERCADOS · RANKIA, EURIBOR.COM.ES")
        cam_keys(c, lt, [(0, 1.0, 540, 1000), (td - .2, 1.2, 700, 1250, "move")])
S7SFX = lambda c: [(c.wf("precios"), "pop"), (c.wf("mercados") - .2, "whoosh"), (c.wf("mercados"), "pop"), (c.wf("diecisiete") - .2, "stamp")]

def s8(img, c, lt):
    news_bg(img, lt, (230, 222, 200), (204, 192, 166))
    tf = c.wf("fija"); tv = c.wf("variable")
    put(img, house(380), 280, 1420); put(img, lock(False), 280, 1280, sc=pop(lt, tf)*.7)
    show_label(img, lt, tf, "FIJA: NO CAMBIA", 280, 1700, fg=(40, 150, 80), size=56, rot=-2)
    if lt > tv:
        put(img, house(380), 800, 1420); put(img, lock(True), 800, 1280, sc=pop(lt, tv)*.7)
        show_label(img, lt, tv, "VARIABLE: EN TU REVISIÓN", 800, 1700, fg=RED, size=46, rot=2)
    show_label(img, lt, .3, "INFORMACIÓN GENERAL · NO ES ASESORAMIENTO", 540, 1860, fg=(60, 60, 70), size=30, rot=0)
    cam_keys(c, lt, [(0, 1.3, 280, 1450), (tv, 1.3, 800, 1450, "move"), (tv + 1.5, 1.0, 540, 1000, "move")])
S8SFX = lambda c: [(c.wf("fija"), "clank"), (c.wf("variable"), "pop")]

def s9(img, c, lt):
    news_bg(img, lt, (230, 222, 200), (204, 192, 166))
    tn = c.wf("negativo")
    yo = lambda v: 1450 - v*150
    chart(img, lt, [("NOV 2021", -0.487), ("NOV 2025", 2.217), ("NOV 2026", 3.31)], .1, yo)
    show_label(img, lt, tn, "−0,49 %", 330, yo(-0.487) - 20, fg=EUR, size=90, rot=-3)
    show_label(img, lt, .3, "LO MÁS LOCO…", 540, 790, fg=(30, 30, 36), size=80, rot=-2, t1=tn - .1)
    source(img, lt, "NOVIEMBRE 2021: −0,487 % · BANCO DE ESPAÑA")
    cam_keys(c, lt, [(0, 1.0, 540, 1000), (tn, 1.35, 300, 1380, "cut")])
S9SFX = lambda c: [(.1, "roll:1.4", .4), (.3, "pop"), (c.wf("negativo"), "stamp")]

def s10(img, c, lt):
    img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
    tp = c.wf("Envíaselo"); tq = c.wf("Tienes")
    if lt < tq - .3:
        phone_share(img, lt, tp + 1.3, 540, 1300); finger_at(img, lt, tp + .4)
        cam_keys(c, lt, [(0, 1.0, 540, 960), (tp + .9, 1.5, 540, 1380, "move")])
    else:
        show_label(img, lt, tq - .3, "¿HIPOTECA VARIABLE?", 540, 900, fg=(30, 30, 36), size=96, rot=-2)
        show_label(img, lt, c.wf("sí"), "SÍ", 330, 1250, fg=(40, 150, 80), size=200, rot=-5)
        show_label(img, lt, c.wf("no.", end=True) - .2, "NO", 750, 1250, size=200, rot=5)
        cam_keys(c, lt, [(0, 1.0, 540, 960)])
S10SFX = lambda c: [(c.wf("Envíaselo"), "whoosh"), (c.wf("Envíaselo") + 1.3, "pop"), (c.wf("Tienes") - .3, "pop"), (c.wf("sí"), "pop"), (c.wf("no.", end=True) - .2, "pop")]

def s11(img, c, lt): pepe_finale(img, c, lt, card_title="ACTUALIDAD", bubble="¡Noticias en 1 minuto!")

SHOTS = [dict(beat=i, draw=f, sfx=s, **({"cut": "none"} if i == 0 else {})) for i, (f, s) in enumerate(
    [(s0, S0SFX), (s1, S1SFX), (s2, S2SFX), (s3, S3SFX), (s4, S4SFX), (s5, S5SFX), (s6, S6SFX), (s7, S7SFX), (s8, S8SFX), (s9, S9SFX), (s10, S10SFX), (s11, FINSFX)])]
MOOD = "tense"
TAIL = 2.6
HOOK = dict(lines=["TU HIPOTECA PUEDE SUBIR", "90 € AL MES"], hl=["hipoteca", "90"], series="ACTUALIDAD · 30-11-2026", top=True)
HOOK_T = 1.6
KEYWORDS = ["noventa", "euríbor.", "pegada", "cincuenta", "ochocientos", "mil", "diecisiete", "fija,", "negativo.", "envíaselo"]
