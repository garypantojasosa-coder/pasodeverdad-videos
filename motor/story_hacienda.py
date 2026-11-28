from engine import *
from chars import *
from props import *
from extra import pepe_finale, FINSFX
import os
COVER = os.environ.get("NOCAP") == "1"

TIMM = dict(DEF_LOOK); TIMM.update(shirt=(240, 236, 226), shirt_d=(214, 208, 196), pants=(170, 150, 110), hair=(50, 40, 34), hair_style="slick", belt=(90, 70, 50),
                                   collar=None, cheeks=False, skin=(232, 196, 160))
COOK = dict(DEF_LOOK); COOK.update(shirt=(110, 150, 200), shirt_d=(90, 126, 176), pants=(80, 80, 90), hair=(190, 140, 80), belt=(60, 50, 40), collar=None, mustache=True)
DRV = dict(DEF_LOOK); DRV.update(hat="cap", hat_col=(206, 50, 40), shirt=(206, 50, 40), shirt_d=(176, 40, 32), pants=(60, 70, 100), belt=None, collar=None)
HELP = dict(DEF_LOOK); HELP.update(shirt=(80, 90, 110), shirt_d=(64, 72, 90), pants=(60, 60, 70), hat="cap", hat_col=(60, 60, 70), belt=None, collar=None)

# ------------------------------------------------------------------ sprites
@cached
def cessna():
    def dr(c):
        wh = (246, 246, 240); rd = (206, 50, 40)
        c.poly([(80, 150), (560, 130), (620, 160), (560, 210), (120, 200)], wh)                 # fuselaje
        c.poly([(80, 150), (30, 60), (90, 60), (170, 150)], rd)                                 # cola
        c.poly([(60, 170), (0, 175), (60, 185)], rd)
        c.rect((180, 70, 640, 100), wh, 12); c.rect((180, 84, 640, 92), rd)                     # ala alta
        c.line([(330, 100), (380, 170)], (150, 150, 150), 6)
        c.rect((420, 115, 520, 160), (150, 200, 230), 10); c.rect((360, 120, 410, 160), (150, 200, 230), 8)
        c.rect((120, 175, 560, 186), rd)
        c.text((270, 160), "HACIENDA", anton(30), rd, anchor="mm")
        c.line([(430, 205), (420, 245)], (90, 90, 90), 6); c.circ(420, 250, 16, (40, 40, 40))     # tren
        c.line([(230, 200), (225, 240)], (90, 90, 90), 6); c.circ(225, 246, 14, (40, 40, 40))
        c.rect((610, 150, 640, 172), (80, 80, 80), 6)
    return paper_sprite(660, 280, dr)

def plane_at(img, x, y, lt, sc=1.0, rot=0):
    put(img, cessna(), x, y, sc=sc, rot=rot)
    # hélice
    d = ImageDraw.Draw(img, "RGBA"); px = x + 300*sc*math.cos(math.radians(-rot)); py = y + 20*sc - 300*sc*math.sin(math.radians(-rot))*0
    h = 80*sc*abs(math.sin(lt*40))
    d.ellipse((px - 8*sc, py - h - 6, px + 8*sc, py + h + 6), fill=(60, 60, 60, 170))

@cached
def fuel_truck():
    def dr(c):
        c.rect((0, 60, 420, 200), (230, 230, 230), 60); c.rect((0, 120, 420, 140), (206, 50, 40))
        c.text((210, 100), "FUEL", anton(44), (206, 50, 40), anchor="mm")
        c.rect((420, 70, 600, 220), (206, 50, 40), 18); c.rect((470, 90, 570, 150), (190, 220, 236), 10); c.rect((0, 190, 600, 220), (60, 60, 64), 8)
        for x in (90, 300, 510): c.circ(x, 230, 42, (30, 30, 34)); c.circ(x, 230, 16, (160, 160, 170))
    return paper_sprite(600, 280, dr)

@cached
def slot_machine():
    def dr(c):
        c.rect((0, 60, 300, 440), (206, 50, 40), 26); c.rect((20, 0, 280, 80), (255, 206, 40), 20); c.text((150, 40), "777", anton(56), (206, 50, 40), anchor="mm")
        c.rect((30, 120, 270, 240), (250, 248, 240), 10)
        for i in range(3): c.text((70 + i*80, 180), "7", anton(90), (30, 30, 36), anchor="mm")
        c.rect((60, 300, 240, 340), (40, 40, 44), 10); c.line([(300, 260), (340, 120)], (150, 150, 160), 12); c.circ(340, 112, 22, (40, 40, 44))
    return paper_sprite(370, 460, dr)

@cached
def casino_sign(on=0):
    def dr(c):
        c.rect((180, 380, 240, 900), (90, 90, 100))
        c.rect((0, 0, 420, 400), (40, 90, 80), 30); c.rect((20, 20, 400, 380), (250, 236, 190), 22)
        c.text((210, 140), "HACIENDA", anton(84), (206, 50, 40), anchor="mm"); c.text((210, 260), "LAS VEGAS", anton(54), (40, 90, 80), anchor="mm")
        for i in range(16):
            x = 20 + i*25
            c.circ(x, 12, 9, (255, 220, 80) if (i + on) % 2 else (255, 255, 230)); c.circ(x, 388, 9, (255, 220, 80) if (i + on) % 2 == 0 else (255, 255, 230))
    return paper_sprite(420, 900, dr)

@cached
def thermos():
    def dr(c): c.rect((0, 20, 90, 230), (60, 120, 190), 26); c.rect((10, 0, 80, 40), (40, 40, 44), 10); c.rect((0, 90, 90, 130), (240, 240, 236))
    return paper_sprite(90, 230, dr)

@cached
def globe():
    def dr(c):
        c.circ(220, 220, 210, (90, 150, 210)); c.poly([(90, 120), (190, 80), (230, 170), (170, 260), (110, 220)], (110, 170, 90))
        c.poly([(250, 260), (340, 230), (380, 330), (300, 390), (260, 330)], (110, 170, 90)); c.poly([(260, 60), (330, 70), (300, 120)], (110, 170, 90))
    return paper_sprite(440, 440, dr)

# ------------------------------------------------------------------ helpers
def vegas_sky(img, lt, night=False, pan=0):
    if night:
        img.alpha_composite(grad((20, 26, 60), (60, 60, 110))); img.alpha_composite(stars_layer(7, 160))
        g = Image.new("RGBA", (W, H)); ImageDraw.Draw(g).ellipse((760, 700, 900, 840), fill=(250, 240, 200, 255)); img.alpha_composite(g)
        put(img, hills((50, 50, 80), 1600, 140, 4, .5, 81), W/2 + pan*.3, H/2)
    else:
        img.alpha_composite(grad((110, 170, 226), (250, 222, 180)))
        for i, (x, y, s) in enumerate(((100, 900, .8), (700, 760, .6), (400, 1150, .5))):
            put(img, cloud(s, (252, 250, 250), i + 1), (x + lt*30 + pan*.2) % (W + 600) - 300, y)
        put(img, hills((214, 170, 120), 1620, 150, 4, .5, 81), W/2 + pan*.3, H/2)
        put(img, hills((190, 146, 100), 1780, 90, 4, 1.6, 82), W/2 + pan*.6, H/2)

def road(img, lt, y=1700, speed=900):
    d = ImageDraw.Draw(img, "RGBA")
    d.rectangle((0, y, W, H), fill=(200, 160, 110, 255)); d.rectangle((0, y + 20, W, y + 200), fill=(70, 70, 76, 255))
    off = (lt*speed) % 200
    for x in range(-200, W + 200, 200): d.rectangle((x - off, y + 104, x - off + 110, y + 116), fill=(250, 220, 90, 255))

def hose(img, p0, p1, lt, col=(40, 40, 44)):
    d = ImageDraw.Draw(img, "RGBA")
    pts = [(lerp(p0[0], p1[0], u) + math.sin(u*math.pi)*30*math.sin(lt*6), lerp(p0[1], p1[1], u) + math.sin(u*math.pi)*40) for u in [i/14 for i in range(15)]]
    d.line(pts, fill=col + (255,), width=12)

# ------------------------------------------------------------------ shots
def s0(img, c, lt):
    vegas_sky(img, lt, pan=-lt*200)
    plane_at(img, 540, 1250 + math.sin(lt*2)*30, lt, 1.3, rot=math.sin(lt*1.5)*3)
    if COVER: return
    show_label(img, lt, max(1.75, c.wf("sesenta")), "64 DÍAS EN EL AIRE", 540, 880, fg=(30, 30, 36), size=100, rot=-2)
    show_label(img, lt, max(2.0, c.wf("aterrizar")), "¡SIN ATERRIZAR!", 540, 1600, size=110, rot=2)
    c.cam = [1.08 - .06*ease(lt/c.T), 540, 1000]
S0SFX = lambda c: [(0, "boom_soft"), (0, "wind:3", .4), (1.75, "pop"), (max(2.0, c.wf("aterrizar")), "stamp")]

def s1(img, c, lt):
    img.alpha_composite(grad((30, 30, 70), (120, 70, 110))); img.alpha_composite(stars_layer(3, 80))
    put(img, casino_sign(int(lt*4) % 2), 540, 1450)
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1850, W, H), fill=(40, 40, 50, 255))
    show_label(img, lt, .05, "LAS VEGAS · 1958", 540, 860, fg=(30, 30, 36), size=96, rot=-2)
    show_label(img, lt, c.wf("publicidad"), "¡QUERÍA PUBLICIDAD!", 540, 1880, size=86, rot=2)
    c.cam = [1.0 + .06*ease(lt/c.T), 540, 1000]
S1SFX = lambda c: [(.05, "pop"), (c.wf("Hacienda"), "ding", .6), (c.wf("publicidad"), "coin")]

def s2(img, c, lt):
    img.alpha_composite(room_bg((200, 60, 60), (110, 70, 50), win=False, frame=False, seed=5))
    tl = c.wf("locura"); tb = c.wf("bombarderos")
    put(img, slot_machine(), 820, 1560, sc=1.0)
    p = mk(**(talk(lt) if lt > tl else idle(lt)), t=lt)
    draw_fig(img, TIMM, p, 360, 1880, sc=1.0)
    show_label(img, lt, .05, "BOB TIMM", 540, 860, fg=(30, 30, 36), size=110, rot=-2)
    show_label(img, lt, c.wf("mecánico"), "MECÁNICO DE TRAGAPERRAS", 540, 1000, size=80, rot=2, t1=tb - .1)
    show_label(img, lt, tb, "EX PILOTO DE BOMBARDEROS", 540, 1000, size=76, rot=2, t1=tl - .1)
    if lt > tl: put(img, bulb(), 360, 1060, sc=pop(lt, tl)*.8)
    show_label(img, lt, c.wf("récord"), "¡BATIR EL RÉCORD!", 540, 1000, size=96, rot=2)
    c.cam = [1.02, 540, 1000]
S2SFX = lambda c: [(.05, "pop"), (c.wf("mecánico"), "pop"), (c.wf("bombarderos"), "pop"), (c.wf("locura"), "ding"), (c.wf("récord"), "stamp")]

def s3(img, c, lt):
    td = c.wf("despegó")
    vegas_sky(img, lt)
    road(img, lt, 1700, 0)
    k = ease((lt - td)/1.5)
    if lt < td:
        draw_fig(img, TIMM, mk(**idle(lt), t=lt, mouth="grin", af=(1.6, .5)), 330, 1880, sc=.8)
        draw_fig(img, COOK, mk(**idle(lt, 1), t=lt, mouth="grin", af=(1.6, .5)), 750, 1880, sc=.8, flip=True)
        put(img, cessna(), 540, 1550, sc=.8)
    else:
        plane_at(img, lerp(540, 900, k), lerp(1550, 1050, k*k), lt, .8 - .2*k, rot=12*k)
    show_label(img, lt, c.wf("John"), "JOHN COOK", 540, 860, fg=(30, 30, 36), size=104, rot=-2, t1=td - .1)
    show_label(img, lt, td, "¡DESPEGAN!", 540, 860, size=110, rot=-2)
    show_label(img, lt, td + .3, "4 DIC 1958", 300, 1000, fg=(30, 30, 36), size=72, rot=3)
    c.cam = [1.02, 540, 1000]
S3SFX = lambda c: [(c.wf("John"), "pop"), (c.wf("despegó") - .2, "whoosh_long"), (c.wf("despegó"), "pop"), (c.wf("despegó") + .3, "pop")]

def s4(img, c, lt):
    vegas_sky(img, lt, pan=-lt*300)
    road(img, lt, 1660)
    tc = c.wf("camión"); tm = c.wf("manguera")
    tx = lerp(-400, 540, ease((lt - tc + .3)/.9))
    py = 1180 + math.sin(lt*2.3)*20
    hd = clamp((lt - tc - .9)/.6)
    if lt > tc + .9: hose(img, (520, py + 100), (lerp(520, tx - 60, 1), lerp(py + 100, 1690, hd)), lt)
    put(img, fuel_truck(), tx, 1720, sc=.9)
    plane_at(img, 540, py, lt, .95)
    c.cam = [1.02, 540, 1000]
    if COVER: return
    show_label(img, lt, .05, "¿CÓMO REPOSTAR?", 540, 860, fg=(30, 30, 36), size=104, rot=-2, t1=tc - .1)
    show_label(img, lt, tc, "UN CAMIÓN A TODA VELOCIDAD", 540, 860, fg=(30, 30, 36), size=78, rot=-2)
    show_label(img, lt, tm, "¡MANGUERA!", 820, 1460, size=80, rot=6)
    c.cam = [1.02, 540, 1000]
S4SFX = lambda c: [(.05, "pop"), (c.wf("camión") - .3, "whoosh_long"), (c.wf("camión"), "pop"), (c.wf("manguera"), "pop"), (0, "wind:3", .3)]

def s5(img, c, lt):
    img.alpha_composite(grad((250, 222, 150), (246, 190, 100)))
    tv = c.wf("veinte")
    counter_label(img, lt, .1, tv + .3, 0, 120, 540, 1000, fmt="+{:,}", size=200)
    show_label(img, lt, tv + .2, "VECES", 540, 1200, fg=(30, 30, 36), size=110, rot=3)
    for i in range(12):
        put(img, _can(), 140 + (i % 6)*160, 1460 + (i//6)*200, sc=pop(lt, .1 + i*.08)*.8, rot=math.sin(lt*3 + i)*6)
    c.cam = [1.0 + .05*ease(lt/c.T), 540, 1000]
S5SFX = lambda c: [(.1, "roll:1.2"), (c.wf("veinte") + .2, "stamp")]

@cached
def _can():
    def dr(c): c.rect((0, 20, 120, 170), (206, 50, 40), 14); c.rect((70, 0, 110, 30), (60, 60, 64), 6); c.text((60, 100), "GAS", anton(36), (255, 255, 255), anchor="mm")
    return paper_sprite(120, 170, dr)

def s6(img, c, lt):
    vegas_sky(img, lt, pan=-lt*200)
    road(img, lt, 1660)
    py = 1100 + math.sin(lt*2)*16
    put(img, fuel_truck(), 520, 1720, sc=.9)
    d = ImageDraw.Draw(img, "RGBA"); d.line((560, py + 90, 560, 1640), fill=(120, 90, 60, 255), width=6)
    u = clamp((lt - c.wf("termos") + .3)/1.6)
    put(img, thermos(), 560, lerp(1560, py + 160, ease(u)), sc=.8, rot=math.sin(lt*5)*6)
    plane_at(img, 540, py, lt, .9)
    show_label(img, lt, c.wf("comida"), "COMIDA EN TERMOS", 540, 860, fg=(30, 30, 36), size=96, rot=-2)
    show_label(img, lt, c.wf("cuerda"), "¡CON UNA CUERDA!", 540, 1000, size=90, rot=2)
    c.cam = [1.02, 540, 1000]
S6SFX = lambda c: [(c.wf("comida"), "pop"), (c.wf("termos"), "whoosh"), (c.wf("cuerda"), "pop")]

def s7(img, c, lt):
    vegas_sky(img, lt, night=True, pan=-lt*100)
    td = c.wf("dormido"); ta = c.wf("automático")
    py = 1250 + math.sin(lt*1.5)*30
    plane_at(img, 540, py, lt, 1.4)
    if lt > td:
        for i in range(3):
            u = ((lt - td)*.7 + i/3) % 1
            put(img, label("Z", (30, 30, 36), 50 + i*14, rot=0), 700 + u*160, py - 120 - u*260, alpha=1 - u)
    show_label(img, lt, c.wf("noche"), "UNA NOCHE...", 540, 860, fg=(30, 30, 36), size=104, rot=-2, t1=ta - .1)
    show_stamp(img, lt, td, 540, 1600, "¡SE DURMIÓ!", (240, 200, 60))
    show_label(img, lt, ta, "PILOTO AUTOMÁTICO", 540, 860, size=90, rot=-2)
    show_label(img, lt, c.wf("hora"), "+1 HORA SOLO", 540, 1000, fg=(30, 30, 36), size=86, rot=2)
    c.cam = [1.0 + .05*ease(lt/c.T), 540, 1000]
S7SFX = lambda c: [(c.wf("noche"), "pop"), (c.wf("dormido"), "stamp"), (c.wf("automático"), "pop"), (c.wf("hora"), "tick:1.2", .6)]

def s8(img, c, lt):
    ta = c.wf("ayudarles")
    vegas_sky(img, lt)
    road(img, lt, 1700, 0)
    if lt < ta - .15:
        k = ease(lt/1.6)
        plane_at(img, lerp(100, 560, k), lerp(1100, 1560, k), lt, .8, rot=-8*(1 - k))
        put(img, calendar("7", "FEB", "1959"), 860, 1260, sc=pop(lt, c.wf("febrero"))*.8, rot=5)
        show_label(img, lt, c.wf("febrero"), "ATERRIZAN", 540, 860, fg=(30, 30, 36), size=104, rot=-2)
        show_label(img, lt, c.wf("sesenta"), "64 DÍAS Y 22 HORAS", 420, 1000, size=84, rot=2)
    else:
        put(img, cessna(), 640, 1560, sc=.8)
        for i, (L, x) in enumerate(((TIMM, 330), (COOK, 640))):
            p = mk(t=lt, eyes="spiral", mouth="wobble", lf=(.3 + .1*math.sin(lt*6 + i), -.1), lb=(-.3, -.1), af=(1.3, .2), ab=(-1.3, -.2), tilt=math.sin(lt*3 + i)*.12)
            draw_fig(img, HELP, mk(**idle(lt, i), t=lt, mouth="flat", af=(1.4, .3)), x - 150, 1880, sc=.75)
            draw_fig(img, L, p, x, 1880, sc=.75)
        show_label(img, lt, ta, "TUVIERON QUE AYUDARLES", 540, 860, fg=(30, 30, 36), size=84, rot=-2)
    c.cam = [1.02, 540, 1000]
S8SFX = lambda c: [(.05, "whoosh_long"), (c.wf("febrero"), "thud"), (c.wf("febrero") + .1, "pop"), (c.wf("sesenta"), "pop"), (c.wf("ayudarles") - .15, "whoosh"), (c.wf("ayudarles"), "pop")]

def s9(img, c, lt):
    img.alpha_composite(grad((40, 50, 90), (90, 110, 170))); img.alpha_composite(stars_layer(9, 120))
    tk = c.wf("doscientos"); tr = c.wf("récord")
    put(img, globe(), 540, 1450, rot=-lt*20)
    a = lt*1.4
    plane_at(img, 540 + math.cos(a)*330, 1450 + math.sin(a)*330, lt, .5, rot=-math.degrees(a) - 90)
    counter_label(img, lt, tk - .3, tk + .9, 0, 200000, 540, 860, fmt="+{:,}", suffix=" KM", size=110)
    show_stamp(img, lt, tr, 540, 1050, "RÉCORD")
    show_label(img, lt, c.wf("batirse"), "¡SIGUE SIN BATIRSE!", 540, 1830, size=90, rot=2)
    c.cam = [1.0 + .05*ease(lt/c.T), 540, 1000]
S9SFX = lambda c: [(c.wf("doscientos") - .3, "roll:1.2"), (c.wf("récord"), "stamp"), (c.wf("batirse"), "sparkle")]

def s10(img, c, lt): pepe_finale(img, c, lt, card_title="64 DÍAS EN EL AIRE")

SHOTS = [dict(beat=0, draw=s0, sfx=S0SFX, cut="white"), dict(beat=1, draw=s1, sfx=S1SFX), dict(beat=2, draw=s2, sfx=S2SFX),
         dict(beat=3, draw=s3, sfx=S3SFX), dict(beat=4, draw=s4, sfx=S4SFX), dict(beat=5, draw=s5, sfx=S5SFX),
         dict(beat=6, draw=s6, sfx=S6SFX), dict(beat=7, draw=s7, sfx=S7SFX), dict(beat=8, draw=s8, sfx=S8SFX),
         dict(beat=9, draw=s9, sfx=S9SFX), dict(beat=10, draw=s10, sfx=FINSFX)]
MOOD = "quirky"
TAIL = 1.4
HOOK = dict(lines=["64 DÍAS VOLANDO", "SIN ATERRIZAR"], hl=["64", "aterrizar"], series="RÉCORDS IMPOSIBLES #1")
HOOK_T = 1.6
