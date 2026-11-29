from engine import *
from chars import *
from props import *
from extra import pepe_finale, FINSFX
import os
COVER = os.environ.get("NOCAP") == "1"

OKENE = dict(DEF_LOOK); OKENE.update(skin=(120, 78, 52), hair=(20, 16, 14), shirt=(244, 244, 240), shirt_d=(214, 214, 210), pants=(60, 64, 80), collar=None, belt=None,
                                     cheeks=False, boot=(30, 30, 34))
OKENE_U = dict(OKENE); OKENE_U.update(shirt=(120, 78, 52), shirt_d=(104, 66, 44), pants=(70, 110, 170), boot=(110, 72, 48))  # sin camiseta, en calzoncillos
DIVER = dict(DEF_LOOK); DIVER.update(shirt=(30, 30, 36), shirt_d=(20, 20, 26), pants=(30, 30, 36), boot=(240, 200, 40), belt=(240, 200, 40), collar=None,
                                     skin=(226, 190, 160), hair=(60, 44, 34))
DEEP = ((14, 50, 80), (4, 14, 30))

# ------------------------------------------------------------------ sprites
@cached
def tug(sc=1.0):
    w, h = int(900*sc), int(460*sc)
    def dr(c):
        k = sc
        c.poly([(0, 260*k), (900*k, 240*k), (820*k, 440*k), (90*k, 440*k)], (200, 70, 50))
        c.rect((60*k, 380*k, 860*k, 400*k), (40, 40, 44))
        c.rect((260*k, 110*k, 640*k, 260*k), (236, 236, 228), 10*k); c.rect((320*k, 30*k, 560*k, 120*k), (236, 236, 228), 10*k)
        for i in range(5): c.rect(((290 + i*68)*k, 150*k, (330 + i*68)*k, 190*k), (60, 90, 120))
        c.rect((440*k, 0, 470*k, 40*k), (60, 60, 66)); c.rect((680*k, 200*k, 840*k, 250*k), (150, 150, 150), 6*k)
    return paper_sprite(w, h, dr)

@cached
def mattress():
    def dr(c): c.rect((0, 0, 520, 90), (230, 220, 190), 30); c.line([(40, 45), (480, 45)], (200, 190, 160), 4)
    return paper_sprite(520, 90, dr, border=4, shadow=(4, 6))

@cached
def helmet_diver():
    def dr(c):
        c.circ(150, 150, 140, (240, 200, 40)); c.circ(150, 160, 96, (160, 210, 230)); c.circ(120, 130, 24, (230, 250, 255))
        c.rect((60, 270, 240, 300), (60, 60, 66), 10); c.rect((250, 120, 300, 170), (90, 90, 96), 10)
    return paper_sprite(310, 310, dr, border=4, shadow=(4, 6))

@cached
def fishy(col=(240, 170, 60)):
    def dr(c): c.ell((0, 10, 100, 60), col); c.poly([(90, 35), (140, 5), (140, 65)], col); c.circ(24, 30, 6, (30, 30, 30))
    return paper_sprite(140, 70, dr, border=3, shadow=(3, 4))

@cached
def radio_box():
    def dr(c):
        c.rect((0, 40, 300, 420), (60, 64, 72), 20); c.rect((30, 80, 270, 260), (40, 44, 50), 10)
        for y in range(100, 250, 22): c.rect((50, y, 250, y + 10), (90, 96, 104), 4)
        c.rect((220, 0, 240, 50), (60, 64, 72)); c.circ(80, 330, 30, (200, 60, 50)); c.circ(220, 330, 30, (90, 160, 90))
    return paper_sprite(300, 420, dr)

@cached
def person_icon(hi=False):
    col = (255, 206, 40) if hi else (150, 156, 166)
    def dr(c): c.circ(60, 40, 36, col); c.chord((0, 80, 120, 220), 180, 360, col)
    return paper_sprite(120, 160, dr, border=3, shadow=(3, 4), texamt=6)

# ------------------------------------------------------------------ helpers
def under(img, lt, rays=True):
    img.alpha_composite(grad(*DEEP))
    d = ImageDraw.Draw(img, "RGBA")
    if rays:
        ov = Image.new("RGBA", (W, H)); do = ImageDraw.Draw(ov)
        for i in range(6):
            x = 100 + i*180 + math.sin(lt*.6 + i)*30
            do.polygon([(x, 0), (x + 60, 0), (x + 200, 1400), (x + 120, 1400)], fill=(120, 200, 230, 22))
        img.alpha_composite(ov)
    d.rectangle((0, 1720, W, H), fill=(60, 70, 60, 255))
    for i in range(14): d.ellipse((i*90 - 30, 1690 + (i % 3)*10, i*90 + 70, 1750 + (i % 3)*10), fill=(70, 82, 70, 255))

def bubbles_up(img, c, x, y, rate=2, key="bub"):
    P = c.P(key)
    if int(c.lt*30) % 3 == 0: P.emit(x, y, rate, (60, 160), (200, 240, 255, 200), 3.0, g=-200, size=(5, 14), ang=(-1.8, -1.3))
    P.draw(img)

def air_room(img, lt, wl=1180, x0=140, x1=940, y0=760, y1=1700, dark=0):
    """camarote volcado visto en corte: aire arriba, agua abajo."""
    d = ImageDraw.Draw(img, "RGBA")
    d.rectangle((x0 - 40, y0 - 40, x1 + 40, y1 + 40), fill=(170, 60, 44, 255))
    d.rectangle((x0, y0, x1, y1), fill=(40, 46, 56, 255))
    for x in range(x0 + 60, x1, 160): d.rectangle((x, y0, x + 20, y1), fill=(54, 60, 70, 255))
    pts = [(x, wl + math.sin(x/50 + lt*2.5)*8) for x in range(x0, x1 + 20, 20)]
    d.polygon(pts + [(x1, y1), (x0, y1)], fill=(30, 90, 130, 225)); d.line(pts, fill=(170, 220, 250, 200), width=5)
    if dark: d.rectangle((x0, y0, x1, y1), fill=(0, 0, 0, int(dark)))

def spotlight(img, x, y, r=330, a=210):
    m = Image.new("L", (W, H), a); ImageDraw.Draw(m).ellipse((x - r, y - r, x + r, y + r), fill=0)
    m = m.filter(ImageFilter.GaussianBlur(70)); dark = Image.new("RGBA", (W, H), (0, 0, 0, 255)); dark.putalpha(m); img.alpha_composite(dark)

# ------------------------------------------------------------------ shots
def s0(img, c, lt):
    """GANCHO: el remolcador boca abajo en el fondo del mar; en un corte se ve a Okene asomando la cabeza en la burbuja de aire."""
    under(img, lt)
    put(img, tug(1.25), 540, 1300, rot=180)
    x0, x1, y0, y1, wl = 250, 830, 1090, 1580, 1330
    air_room(img, lt, wl, x0, x1, y0, y1)
    bob = math.sin(lt*2)*8
    put(img, mattress(), 540, wl + 20 + bob, sc=.75)
    draw_fig(img, OKENE_U, mk(**dict(idle(lt), blink=False), t=lt, eyes="wide", mouth="o", look=(0, -.6), af=(2.3, .2), ab=(-2.3, -.2)), 540, wl + 250 + bob, sc=.5)
    dd = ImageDraw.Draw(img, "RGBA")
    pts = [(x, wl + math.sin(x/50 + lt*2.5)*8) for x in range(x0, x1 + 20, 20)]
    dd.polygon(pts + [(x1, y1), (x0, y1)], fill=(30, 90, 130, 170))
    dd.rectangle((x0, y0, x1, y1), outline=(255, 206, 40, 255), width=8)
    for i in range(3): put(img, fishy([(240, 170, 60), (240, 110, 90), (250, 220, 90)][i]), (1200 - lt*120*(1 + i*.3) + i*300) % 1500 - 200, 820 + i*360)
    bubbles_up(img, c, 540, wl - 60)
    counter_label(img, lt, .05, c.wf("días", end=True), 0, 3, 540, 1800, "{:d}", " DÍAS BAJO EL MAR", 92)
    show_label(img, lt, c.wf("barco"), "BARCO HUNDIDO", 540, 880, fg=(30, 30, 36), size=90, rot=-2)
    c.cam = [1.08 - .05*ease(lt/c.T), 540, 1300]
S0SFX = lambda c: [(0, "whoosh_long", .5), (c.wf("días"), "pop"), (c.wf("hundido"), "thud", .7)]

def s1(img, c, lt):
    img.alpha_composite(grad((250, 190, 140), (150, 190, 220)))
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1350, W, H), fill=(40, 100, 140, 255))
    put(img, tug(.9), 540 + math.sin(lt*.8)*20, 1260, rot=math.sin(lt*1.4)*2)
    location_card(img, lt, .1, "NIGERIA · 2013", y=880)
    tn = c.wf("Harrison")
    if lt > tn - .2:
        k = ease((lt - tn + .2)/.4)
        draw_fig(img, OKENE, mk(**talk(lt), t=lt), lerp(1400, 780, k), 1900, sc=.85, flip=True)
        name_card(img, lt, tn, "HARRISON OKENE", "COCINERO · 29 AÑOS", y=1500)
    show_label(img, lt, c.wf("baño"), "EN EL BAÑO", 300, 1080, fg=(30, 30, 36), size=70, rot=-4)
S1SFX = lambda c: [(.1, "pop"), (c.wf("Harrison"), "pop"), (c.wf("baño"), "pop")]

def s2(img, c, lt):
    tv = c.wf("vuelca"); th = c.wf("hunde")
    if lt < th - .2:
        img.alpha_composite(grad((40, 50, 80), (90, 110, 140)))
        d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1350, W, H), fill=(30, 70, 110, 255))
        k = ease((lt - tv + .3)/.9)
        wy = lerp(1500, 900, ease((lt - tv + 1.0)/.8)); d.polygon([(0, H), (0, wy + 200), (300, wy), (700, wy + 80), (W, wy + 300), (W, H)], fill=(40, 100, 150, 220))
        put(img, tug(.85), 540, 1260 + 60*k, rot=180*k)
        if lt > tv: c.shake = 16*max(0, 1 - (lt - tv)/.6)
        show_label(img, lt, c.wf("ola"), "¡OLA GIGANTE!", 540, 880, size=110, rot=-3)
    else:
        u = lt - th + .2
        under(img, lt)
        put(img, tug(.85), 540, lerp(500, 1520, ease(u/1.8)), rot=180)
        bubbles_up(img, c, 540, lerp(500, 1520, ease(u/1.8)) - 150, 4)
        counter_label(img, lt, th, c.wf("profundidad"), 0, 30, 540, 900, "{:d}", " METROS", 130)
S2SFX = lambda c: [(c.wf("ola"), "whoosh_long"), (c.wf("vuelca"), "boom_soft"), (c.wf("hunde"), "thud"), (c.wf("profundidad"), "pop")]

def s3(img, c, lt):
    img.alpha_composite(grad((30, 34, 44), (20, 22, 30)))
    d = ImageDraw.Draw(img, "RGBA")
    for x in range(-200, W + 200, 260): d.rectangle((x - lt*60 % 260, 600, x - lt*60 % 260 + 30, 1800), fill=(44, 50, 62, 255))
    k = ease(lt/c.T)
    p = mk(**dict(walk(lt, 1.0, .6), af=(1.4, -.3)), t=lt, eyes="wide", mouth="flat", look=(1, 0))
    draw_fig(img, OKENE_U, p, lerp(250, 640, k), 1880, sc=1.0)
    pts = [(x, 1500 + math.sin(x/50 + lt*2.5)*8) for x in range(0, W + 20, 20)]
    d.polygon(pts + [(W, H), (0, H)], fill=(30, 90, 130, 200)); d.line(pts, fill=(170, 220, 250, 160), width=5)
    spotlight(img, lerp(250, 640, k), 1250, 360, 225)
    show_label(img, lt, c.wf("oscuras"), "A OSCURAS", 540, 880, fg=(30, 30, 36), size=100, rot=-2)
    show_label(img, lt, c.wf("calzoncillos"), "EN CALZONCILLOS", 540, 1030, size=86, rot=2)
S3SFX = lambda c: [(0, "rain:4", .25), (c.wf("oscuras"), "pop"), (c.wf("calzoncillos"), "pop")]

def s4(img, c, lt):
    under(img, lt, rays=False)
    ti = c.wf("imposible"); tb = c.wf("burbuja")
    air_room(img, lt, 1050)
    up = ease((lt - ti)/.6) if lt > ti else 0
    draw_fig(img, OKENE_U, mk(**idle(lt), t=lt, eyes="wide" if up > .5 else "closed", mouth="o" if up > .5 else "flat", look=(0, -.5)), 540, lerp(1900, 1480, up), sc=.85)
    pts = [(x, 1050 + math.sin(x/50 + lt*2.5)*8) for x in range(140, 960, 20)]
    ImageDraw.Draw(img, "RGBA").polygon(pts + [(940, 1700), (140, 1700)], fill=(30, 90, 130, 150))
    if lt > ti: bubbles_up(img, c, 540, 1050, 3)
    if lt > tb:
        dd = ImageDraw.Draw(img, "RGBA"); dd.rectangle((150, 770, 930, 1040), outline=(255, 206, 40, 255), width=10)
    show_label(img, lt, tb, "BURBUJA DE AIRE", 540, 880, size=100, rot=-2)
    if 0 < lt - ti < .1: flash(img, .4)
S4SFX = lambda c: [(c.wf("imposible"), "whoosh"), (c.wf("imposible") + .3, "pop"), (c.wf("burbuja"), "ding")]

def s5(img, c, lt):
    under(img, lt, rays=False)
    air_room(img, lt, 1180, dark=60)
    bob = math.sin(lt*1.6)*8
    put(img, mattress(), 540, 1200 + bob)
    draw_fig(img, OKENE_U, mk(**idle(lt), t=lt, eyes="open", mouth="flat", look=(0, -.3), af=(.8, 1.4), ab=(-.8, 1.4)), 540, 1520 + bob, sc=.6)
    pts = [(x, 1200 + math.sin(x/50 + lt*2.5)*8) for x in range(140, 960, 20)]
    ImageDraw.Draw(img, "RGBA").polygon(pts + [(940, 1700), (140, 1700)], fill=(30, 90, 130, 140))
    spotlight(img, 540, 1080, 420, 140)
    show_label(img, lt, c.wf("helada"), "AGUA HELADA", 540, 880, fg=(40, 110, 190), size=90, rot=-2, t1=c.wf("luz") - .2)
    for i, (w_, txt) in enumerate((("luz", "SIN LUZ"), ("comida", "SIN COMIDA"), ("vendrá", "¿VENDRÁ ALGUIEN?"))):
        show_label(img, lt, c.wf(w_), txt, [300, 760, 540][i], [880, 1010, 1820][i], fg=(30, 30, 36) if i != 2 else (206, 50, 40), size=76, rot=(-1)**i*3)
S5SFX = lambda c: [(c.wf("helada"), "pop"), (c.wf("luz"), "pop"), (c.wf("comida"), "pop"), (c.wf("vendrá"), "pop"), (0, "tick:8", .25)]

def s6(img, c, lt):
    img.alpha_composite(grad((24, 26, 36), (8, 8, 14)))
    draw_fig(img, OKENE_U, mk(**idle(lt), t=lt, eyes="closed", mouth="flat", af=(2.6, 1.9), ab=(-2.6, -1.9), tilt=-.06), 540, 2150, sc=1.25)
    put(img, clock(), 540, 900, sc=pop(lt, c.wf("día") - .3))
    clock_hands(img, 540, 900, lt*6)
    show_label(img, lt, c.wf("Reza"), "REZA", 230, 1180, size=96, rot=-4, t1=c.wf("día") - .2)
    show_label(img, lt, c.wf("día"), "DÍA 1", 220, 1180, fg=(30, 30, 36), size=100, rot=-4, t1=c.wf("dos") - .1)
    show_label(img, lt, c.wf("dos"), "DÍA 2", 860, 1180, size=110, rot=4)
S6SFX = lambda c: [(c.wf("Reza"), "pop"), (c.wf("día"), "tick:1.5", .5), (c.wf("dos"), "pop")]

def s7(img, c, lt):
    under(img, lt)
    put(img, tug(.95), 540, 1450, rot=180)
    tg = c.wf("golpes"); tb = c.wf("buzos"); tc = c.wf("cadáveres")
    counter_label(img, lt, .1, c.wf("horas", end=True), 0, 60, 540, 880, "{:d}", " HORAS", 130)
    if lt > tg:
        for i in range(3):
            if (lt - tg - i*.35) % 1.2 < .25: show_label(img, 1, 0, "¡TOC!", 300 + i*240, 1180 + i*30, fg=(30, 30, 36), size=70, rot=(-1)**i*8)
    if lt > tb - .3:
        k = ease((lt - tb + .3)/1.2)
        for i, x in enumerate((780, 960)):
            yy = lerp(500, 1080 + i*60, k)
            hd, _ = draw_fig(img, DIVER, mk(**dict(walk(lt + i, .8, .5)), t=lt), x, yy + 600*.55, sc=.55)
            put(img, helmet_diver(), hd[0], hd[1] + 10, sc=.55)
            bubbles_up(img, c, x, yy - 200, 2, key=f"d{i}")
    show_label(img, lt, tc, "VIENEN A SACAR CADÁVERES", 540, 1830, size=70, rot=-2)
S7SFX = lambda c: [(c.wf("horas"), "pop"), (c.wf("golpes"), "thud", .6), (c.wf("golpes") + .35, "thud", .6), (c.wf("buzos"), "whoosh"), (c.wf("cadáveres"), "pop")]

def s8(img, c, lt):
    under(img, lt, rays=False)
    air_room(img, lt, 1150)
    tc = c.wf("cabeza"); ts = c.wf("susto")
    hd, _ = draw_fig(img, DIVER, mk(**idle(lt), t=lt, af=(.6, .8)), 720, 1690, sc=.82)
    shake = math.sin(lt*60)*12 if ts - .2 < lt < ts + .8 else 0
    put(img, helmet_diver(), hd[0] + shake, hd[1] + 12, sc=.86)
    k = ease((lt - tc + .8)/.8) if lt > tc - .8 else 0
    draw_fig(img, OKENE_U, mk(**idle(lt), t=lt, af=(lerp(.4, 2.0, k), lerp(.4, -.3, k)), mouth="grin" if lt > ts else "o", eyes="wide"), 330, 1690, sc=.82)
    if lt > tc:
        burst(img, 600, 1060, 120, eout((lt - tc)/.25), cols=((255, 230, 120), (255, 255, 255), (255, 200, 60)), seed=3)
    show_label(img, lt, ts, "¡EL SUSTO DE SU VIDA!", 540, 880, size=86, rot=-3)
    if lt > ts: c.shake = 12*max(0, 1 - (lt - ts)/.5)
S8SFX = lambda c: [(c.wf("lanza"), "whoosh"), (c.wf("cabeza"), "pop"), (c.wf("susto"), "boom_soft")]

def s9(img, c, lt):
    img.alpha_composite(grad((150, 200, 236), (232, 240, 240)))
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1500, W, H), fill=(40, 104, 150, 255))
    put(img, radio_box(), 540, 1330, sc=1.0)
    for i in range(3):
        r = 120 + ((lt*300 + i*90) % 270)
        d.arc((540 - r, 1200 - r, 540 + r, 1200 + r), 200, 340, fill=(255, 255, 255, int(220*(1 - (r - 120)/270))), width=8)
    show_bubble(img, lt, c.wf("superviviente") - .3, "¡Hay un superviviente!", 540, 880, size=60)
    show_label(img, lt, c.wf("vivo"), "¡ESTÁ VIVO!", 540, 1780, size=140, rot=-3)
S9SFX = lambda c: [(0, "beep", .5), (c.wf("superviviente") - .3, "pop"), (c.wf("vivo"), "ding")]

def s10(img, c, lt):
    img.alpha_composite(grad((40, 36, 48), (14, 12, 18)))
    for i in range(12):
        r_, cc = divmod(i, 4); x = 240 + cc*200; y = 1050 + r_*230
        hi = i == 5
        put(img, person_icon(hi and lt > c.wf("solo")), x, y, sc=pop(lt, .05 + i*.07, .25)*(1.15 if hi and lt > c.wf("solo") else 1))
    counter_label(img, lt, .05, .9, 0, 12, 540, 880, "{:d}", " A BORDO", 110)
    show_label(img, lt, c.wf("solo"), "SOLO ÉL SALIÓ CON VIDA", 540, 1760, size=80, rot=-2)
S10SFX = lambda c: [(.05 + i*.07, "pop", .3) for i in range(12)] + [(c.wf("solo"), "ding")]

def phone_share(img, lt, t_press, x=540, y=1300):
    def dr(cv):
        cv.rect((0, 0, 560, 1000), (24, 24, 30), 60); cv.rect((24, 60, 536, 940), (40, 40, 48), 30)
        cv.text((280, 130), "Enviar a…", mont(40, "Bold"), (230, 230, 236), anchor="mm")
        cols = [(230, 150, 120), (120, 170, 220), (160, 210, 140), (220, 190, 110)]
        for i in range(4):
            cx_ = 100 + i*120; cv.circ(cx_, 300, 48, cols[i]); cv.circ(cx_, 286, 18, (250, 230, 210)); cv.chord((cx_ - 34, 290, cx_ + 34, 360), 180, 360, (250, 230, 210))
    put(img, paper_sprite(560, 1000, dr, border=5, texamt=4), x, y)
    sent = lt > t_press
    d = ImageDraw.Draw(img, "RGBA"); bx0, by0 = x - 230, y + 30
    d.rounded_rectangle((bx0, by0, bx0 + 460, by0 + 90), 24, fill=(60, 60, 70, 255) if sent else (40, 130, 250, 255))
    d.text((x, by0 + 45), "ENVIADO" if sent else "ENVIAR", font=anton(56), fill=(255, 255, 255), anchor="mm")

def finger_at(img, lt, t0, y=1390):
    fy = lerp(2100, y, ease((lt - t0)/.8)) if lt > t0 else 2300
    def finger(cv): cv.rect((0, 60, 110, 520), (238, 196, 166), 55); cv.ell((14, 0, 96, 130), (238, 196, 166)); cv.ell((28, 10, 84, 70), (250, 226, 210))
    put(img, paper_sprite(110, 520, finger, border=4), 560, fy + 260)

def s11(img, c, lt):
    img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
    tp = c.wf("Envíaselo"); tq = c.wf("aguantado")
    if lt < tq - .3:
        phone_share(img, lt, tp + 1.5, 540, 1300); finger_at(img, lt, tp + .5)
    else:
        show_label(img, lt, tq - .3, "¿TÚ HABRÍAS AGUANTADO?", 540, 900, fg=(30, 30, 36), size=86, rot=-2)
        show_label(img, lt, c.wf("sí"), "SÍ", 330, 1250, fg=(40, 150, 80), size=200, rot=-5)
        show_label(img, lt, c.wf("no", end=True, nth=1) - .2, "NO", 750, 1250, size=200, rot=5)
S11SFX = lambda c: [(c.wf("Envíaselo"), "whoosh"), (c.wf("Envíaselo") + 1.5, "pop"), (c.wf("aguantado") - .3, "pop"), (c.wf("sí"), "pop"), (c.wf("no", end=True, nth=1) - .2, "pop")]

def s12(img, c, lt): pepe_finale(img, c, lt, card_title="HARRISON OKENE · 2013")

SHOTS = [dict(beat=0, draw=s0, sfx=S0SFX, cut="none"), dict(beat=1, draw=s1, sfx=S1SFX), dict(beat=2, draw=s2, sfx=S2SFX),
         dict(beat=3, draw=s3, sfx=S3SFX), dict(beat=4, draw=s4, sfx=S4SFX), dict(beat=5, draw=s5, sfx=S5SFX),
         dict(beat=6, draw=s6, sfx=S6SFX), dict(beat=7, draw=s7, sfx=S7SFX), dict(beat=8, draw=s8, sfx=S8SFX),
         dict(beat=9, draw=s9, sfx=S9SFX), dict(beat=10, draw=s10, sfx=S10SFX), dict(beat=11, draw=s11, sfx=S11SFX),
         dict(beat=11, at=69.85, draw=s12, sfx=FINSFX)]
MOOD = "epic"
TAIL = 3.3
HOOK = dict(lines=["3 DÍAS ATRAPADO", "EN EL FONDO DEL MAR"], hl=["3", "días", "mar"], series="SOBREVIVIÓ A LO IMPOSIBLE #2", top=True)
HOOK_T = 1.6
KEYWORDS = ["días", "hundido", "calzoncillos", "burbuja", "aire", "horas", "buzos", "cadáveres", "vivo", "superviviente", "envíaselo"]
