from engine import *
from chars import *
from props import *
from extra import pepe_finale, FINSFX
import os
COVER = os.environ.get("NOCAP") == "1"

OLIVE = (118, 120, 78); OLIVE_D = (96, 98, 62)
DOSS = dict(DEF_LOOK); DOSS.update(hat="helmet", hat_col=(104, 110, 74), shirt=OLIVE, shirt_d=OLIVE_D, pants=OLIVE_D, belt=(80, 70, 50), collar=None,
                                   hair=(90, 60, 40), skin=(236, 196, 164), boot=(60, 44, 30))
DOSS_N = dict(DOSS); DOSS_N.update(hat=None)
SOLD = dict(DOSS); SOLD.update(hair=(50, 36, 28), skin=(226, 186, 150))
WOUND = dict(SOLD); WOUND.update(bandage=True, hat=None)
SARGE = dict(SOLD); SARGE.update(hat="peaked", hat_col=(110, 100, 70), mustache=True, epaulets=(200, 180, 90))
TRUMAN = dict(DEF_LOOK); TRUMAN.update(shirt=(70, 74, 84), shirt_d=(56, 60, 70), pants=(70, 74, 84), lapels=(56, 60, 70), tie=(60, 80, 140), collar=(250, 250, 250),
                                       belt=None, glasses=True, hair=(200, 200, 200), skin=(236, 200, 172))

# ------------------------------------------------------------------ sprites
@cached
def rifle():
    def dr(c):
        c.rect((0, 30, 440, 56), (110, 80, 50), 10); c.rect((300, 22, 600, 40), (60, 60, 64), 6); c.poly([(0, 30), (90, 30), (70, 100), (0, 90)], (110, 80, 50))
    return paper_sprite(600, 110, dr, border=4, shadow=(4, 6))

@cached
def boot_spr():
    def dr(c): c.rect((0, 0, 70, 120), (60, 44, 30), 14); c.rect((0, 90, 130, 140), (60, 44, 30), 20)
    return paper_sprite(130, 140, dr, border=3, shadow=(3, 4))

@cached
def medic_cross(sz=60):
    def dr(c):
        c.circ(sz, sz, sz, (250, 250, 250)); c.rect((sz*.75, sz*.35, sz*1.25, sz*1.65), (210, 40, 40)); c.rect((sz*.35, sz*.75, sz*1.65, sz*1.25), (210, 40, 40))
    return paper_sprite(sz*2, sz*2, dr, border=3, shadow=(2, 3), texamt=6)

def medic_mark(img, head, sc=1.0):
    put(img, medic_cross(), head[0] - 4*sc, head[1] - 95*sc, sc=.42*sc)

@cached
def knot():
    def dr(c):
        c.arc((40, 20, 200, 180), 0, 360, (200, 170, 110), 22); c.arc((120, 60, 280, 220), 0, 360, (200, 170, 110), 22)
        c.line([(0, 200), (100, 130)], (200, 170, 110), 22); c.line([(230, 100), (320, 20)], (200, 170, 110), 22)
    return paper_sprite(330, 240, dr, border=4, shadow=(4, 6))

@cached
def stretcher():
    def dr(c):
        c.rect((0, 30, 520, 60), (90, 70, 50), 8); c.rect((40, 20, 480, 50), (200, 196, 170), 6)
        for x in (60, 460): c.rect((x - 8, 60, x + 8, 100), (90, 70, 50))
    return paper_sprite(520, 110, dr, border=4, shadow=(4, 6))

@cached
def white_house():
    def dr(c):
        c.rect((0, 200, 900, 520), (246, 246, 240)); c.poly([(300, 200), (450, 80), (600, 200)], (236, 236, 230))
        for x in range(320, 600, 60): c.rect((x, 200, x + 24, 520), (255, 255, 255))
        for x in list(range(40, 280, 80)) + list(range(640, 880, 80)):
            for y in (250, 380): c.rect((x, y, x + 40, y + 70), (120, 150, 180))
    return paper_sprite(900, 520, dr)

@cached
def medal_hon():
    def dr(c):
        c.rect((60, 0, 140, 70), (90, 140, 210)); c.circ(100, 40, 10, (250, 250, 250))
        pts = []
        for i in range(10):
            r = 70 if i % 2 == 0 else 32; a = -math.pi/2 + i*math.pi/5; pts.append((100 + math.cos(a)*r, 150 + math.sin(a)*r))
        c.poly(pts, (230, 190, 70)); c.circ(100, 150, 18, (200, 160, 50))
    return paper_sprite(200, 230, dr, border=4, shadow=(4, 6))

@cached
def person_icon(hi=False):
    col = (255, 206, 40) if hi else (150, 160, 120)
    def dr(c): c.circ(30, 20, 18, col); c.chord((0, 40, 60, 110), 180, 360, col)
    return paper_sprite(60, 80, dr, border=2, shadow=(2, 3), texamt=4)

# ------------------------------------------------------------------ helpers
EDGE = 600; TOP = 1200
def cliff(img, lt, smoke_on=True, edge=EDGE, top=TOP):
    img.alpha_composite(grad((200, 170, 140), (236, 214, 180)))
    d = ImageDraw.Draw(img, "RGBA")
    if smoke_on:
        for i in range(5):
            x = 150 + i*220 + math.sin(lt*.5 + i)*20; r = 140 + (i % 2)*50
            d.ellipse((x - r, top - 260 - r*.6 - lt*8 % 40, x + r, top - 260 + r*.6), fill=(150, 140, 130, 90))
    d.rectangle((0, 1780, W, H), fill=(120, 130, 80, 255))
    d.polygon([(0, top), (edge, top), (edge + 30, top + 200), (edge - 10, top + 420), (edge + 40, top + 650), (edge + 10, 1800), (0, 1800)], fill=(150, 116, 80, 255))
    d.polygon([(0, top), (edge, top), (edge + 10, top + 40), (0, top + 40)], fill=(110, 120, 70, 255))
    for i in range(6): d.line([(edge - 80 - i*90, top + 90 + i*120), (edge - 20 - i*80, top + 160 + i*120)], fill=(124, 94, 64, 255), width=10)

def rope(img, p0, p1, sag=20):
    d = ImageDraw.Draw(img, "RGBA")
    pts = [(lerp(p0[0], p1[0], k) + math.sin(k*math.pi)*sag, lerp(p0[1], p1[1], k)) for k in [i/12 for i in range(13)]]
    d.line(pts, fill=(200, 170, 110, 255), width=10)

def lying(img, L, p, cx, cy, sc=.7, rot=90):
    draw_fig(img, L, p, cx, cy + 300*sc, sc=sc, rot=rot)

def lowering(img, c, lt, k_down, x_edge=EDGE, top=TOP, sc=.8):
    """Doss en el borde bajando a un herido atado a la cuerda."""
    hd, hf = draw_fig(img, DOSS, mk(**dict(idle(lt), blink=False), t=lt, af=(1.9, .3), ab=(1.6, .5), lean=-.12, mouth="flat", eyes="open", look=(1, .4)), x_edge - 120, top + 8, sc=sc)
    medic_mark(img, hd, sc)
    y = lerp(top + 120, 1640, k_down)
    sx = x_edge + 190
    rope(img, (hf[0] + 10, hf[1]), (sx - 120, y - 10), 10); rope(img, (hf[0] + 10, hf[1]), (sx + 120, y - 10), 10)
    draw_fig(img, WOUND, mk(eyes="closed", mouth="flat", af=(.1, .1), ab=(-.1, .1)), sx - 150, y + 290, sc=.55, rot=90)
    put(img, stretcher(), sx, y + 40, sc=.55)

# ------------------------------------------------------------------ shots
def s0(img, c, lt):
    """GANCHO: Doss, sin arma, bajando a un herido por el acantilado; contador de vidas."""
    cliff(img, lt)
    lowering(img, c, lt, ease(lt/c.T)*.7 + .1)
    counter_label(img, lt, c.wf("salvó") - .2, c.wf("hombres", end=True), 0, 75, 300, 1560, "{:d}", " VIDAS", 110)
    show_label(img, lt, c.wf("arma"), "SIN UN ARMA", 300, 1720, fg=(30, 30, 36), size=80, rot=3)
    c.cam = [1.0 + .04*ease(lt/c.T), 560, 1300]
S0SFX = lambda c: [(0, "wind:4", .4), (c.wf("arma"), "thud", .6), (c.wf("salvó") - .2, "roll:1.2", .5), (c.wf("hombres"), "ding")]

def s1(img, c, lt):
    img.alpha_composite(grad((214, 220, 190), (190, 196, 160)))
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1640, W, H), fill=(150, 140, 100, 255))
    tf = c.wf("fusil"); tfe = c.wf("fe")
    hd, _ = draw_fig(img, DOSS_N, mk(**idle(lt), t=lt, tilt=math.sin(lt*10)*.1 if tf < lt < tf + 1.2 else 0, af=(-.3, 1.9) if lt > tf else (.16, -.12), mouth="flat"), 330, 1860, sc=1.0)
    draw_fig(img, SARGE, mk(**idle(lt, 2), t=lt, af=(1.5, -.2), look=(-1, 0), eyes="angry" if lt > tf else "open"), 820, 1860, sc=1.0, flip=True)
    put(img, rifle(), 610, 1300, sc=.75, rot=-10)
    name_card(img, lt, c.wf("Desmond"), "DESMOND DOSS", "SOLDADO DE EE. UU.", y=870)
    if lt > tf: show_stamp(img, lt, tf, 610, 1300, "NO")
    if lt > tfe: put(img, book((40, 40, 46), "BIBLIA"), hd[0] + 150, hd[1] + 260, sc=pop(lt, tfe)*.6, rot=-6)
S1SFX = lambda c: [(c.wf("Desmond"), "pop"), (c.wf("fusil"), "stamp"), (c.wf("fe"), "ding", .5)]

def s2(img, c, lt):
    img.alpha_composite(grad((40, 44, 60), (20, 22, 32)))
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1640, W, H), fill=(70, 60, 50, 255))
    for x in (120, 960): d.rectangle((x - 90, 1400, x + 90, 1640), fill=(90, 80, 70, 255))
    tb = c.wf("botas"); te = c.wf("echarlo")
    draw_fig(img, DOSS_N, mk(**idle(lt), t=lt, eyes="closed", mouth="flat", af=(2.5, 1.9), ab=(-2.5, -1.9)), 540, 1880, sc=1.1)
    for i in range(4):
        t0 = tb - .4 + i*.35
        if lt < t0: continue
        u = lt - t0
        if u < 1.2: put(img, boot_spr(), lerp(-100 if i % 2 else 1180, 540, u/1.0), 1100 - 400*math.sin(min(1, u)*math.pi) + 300*u, rot=u*600*(1 if i % 2 else -1))
    show_label(img, lt, c.wf("burlaban"), "SE BURLABAN DE ÉL", 540, 880, size=90, rot=-2, t1=te - .2)
    if lt > te: show_stamp(img, lt, te, 540, 960, "¡FUERA!")
S2SFX = lambda c: [(c.wf("burlaban"), "pop")] + [(c.wf("botas") - .4 + i*.35, "whoosh", .5) for i in range(4)] + [(c.wf("echarlo"), "stamp")]

def s3(img, c, lt):
    img.alpha_composite(grad((214, 220, 190), (190, 196, 160)))
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1640, W, H), fill=(150, 140, 100, 255))
    k = ease(lt/1.4)
    hd, hf = draw_fig(img, DOSS, mk(**dict(walk(lt) if k < 1 else idle(lt), af=(.3, .2)), t=lt, mouth="grin"), lerp(-150, 540, k), 1880, sc=1.05)
    medic_mark(img, hd, 1.05)
    put(img, doctor_bag(), hf[0] + 20, hf[1] + 60, sc=.6)
    show_label(img, lt, c.wf("sanitario"), "SANITARIO", 540, 880, size=120, rot=-2)
    show_label(img, lt, c.wf("armas"), "SIN ARMAS", 540, 1030, fg=(30, 30, 36), size=96, rot=2)
S3SFX = lambda c: [(c.wf("frente"), "pop"), (c.wf("sanitario"), "pop"), (c.wf("armas"), "pop")]

def s4(img, c, lt):
    cliff(img, lt, smoke_on=False)
    location_card(img, lt, .1, "OKINAWA · 1945", y=880)
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(10): d.line([(EDGE + 10 + i*12, TOP), (EDGE + 10 + i*12, 1780)], fill=(60, 50, 40, 160), width=3)
    for j in range(16): d.line([(EDGE + 10, TOP + j*50), (EDGE + 120, TOP + j*50)], fill=(60, 50, 40, 160), width=3)
    for i in range(3):
        yy = lerp(1780, TOP + 10, clamp((lt - .3 - i*.6)/3.0))
        hd, _ = draw_fig(img, SOLD, mk(**walk(lt + i*.4, 1.4), t=lt), EDGE + 70 + (i % 2)*20, yy, sc=.4)
    counter_label(img, lt, c.wf("acantilado") - .3, c.wf("metros", end=True), 0, 120, 300, 1300, "{:d}", " M", 140)
    dashed(img, (430, 1000), (430, 1780), 1.0, (206, 50, 40), 8, 30)
S4SFX = lambda c: [(.1, "pop"), (c.wf("acantilado") - .3, "roll:1.0", .5), (c.wf("metros"), "thud")]

def s5(img, c, lt):
    cliff(img, lt)
    tr = c.wf("retiran"); th = c.wf("heridos")
    c.shake = 6 if lt < tr else 0
    for i in range(3):
        k = ease((lt - tr + .2 - i*.2)/1.0) if lt > tr - .2 else 0
        x = lerp(380 - i*120, -250, k)
        draw_fig(img, SOLD, mk(**walk(lt + i, 2.4), t=lt), x, TOP + 8, sc=.55, flip=True)
    if lt > th - .3:
        for i, (x, s) in enumerate(((140, .45), (330, .5), (500, .45))):
            draw_fig(img, WOUND, mk(eyes="closed", mouth="flat"), x, TOP + 30, sc=s*pop(lt, th - .3 + i*.15, .3) or .01, rot=90)
        show_label(img, lt, th, "DECENAS DE HERIDOS", 540, 880, size=90, rot=-2)
    else:
        show_label(img, lt, c.wf("contraataca"), "¡CONTRAATAQUE!", 540, 880, size=110, rot=-2)
S5SFX = lambda c: [(0, "boom_soft", .6), (c.wf("contraataca"), "pop"), (c.wf("retiran"), "whoosh"), (c.wf("heridos"), "pop")]

def s6(img, c, lt):
    cliff(img, lt)
    hd, _ = draw_fig(img, DOSS, mk(**idle(lt), t=lt, mouth="flat", eyes="open", look=(.6, .2), brow=6), 360, 2100, sc=1.4)
    medic_mark(img, hd, 1.4)
    show_label(img, lt, c.wf("baja"), "NO SE RETIRA", 680, 880, size=100, rot=3)
    show_label(img, lt, c.wf("solo"), "SE QUEDA SOLO", 680, 1040, fg=(30, 30, 36), size=90, rot=-2)
    c.cam = [1.0 + .08*ease(lt/c.T), 450, 1300]
S6SFX = lambda c: [(0, "wind:3", .5), (c.wf("baja"), "thud", .6), (c.wf("solo"), "pop")]

def s7(img, c, lt):
    cliff(img, lt)
    lowering(img, c, lt, (lt % 2.4)/2.4)
    show_label(img, lt, c.wf("Uno"), "UNO A UNO", 290, 1280, size=100, rot=-3)
    if lt > c.wf("nudo") - .2: put(img, knot(), 290, 1560, sc=pop(lt, c.wf("nudo") - .2)*.7)
    show_label(img, lt, c.wf("nudo"), "UN NUDO ESPECIAL", 300, 1740, fg=(30, 30, 36), size=60, rot=2)
S7SFX = lambda c: [(c.wf("Uno"), "pop"), (c.wf("cuerda"), "whoosh"), (c.wf("nudo"), "pop")]

def s8(img, c, lt):
    img.alpha_composite(grad((30, 34, 50), (60, 50, 60)))
    img.alpha_composite(stars_layer(6, 120))
    hd, _ = draw_fig(img, DOSS, mk(**idle(lt), t=lt, eyes="closed", mouth="flat", af=(2.5, 1.9), ab=(-2.5, -1.9), tilt=-.05), 540, 2200, sc=1.4)
    medic_mark(img, hd, 1.4)
    show_bubble(img, lt, c.wf("Señor") - .1, "Señor, déjame salvar", 540, 880, size=58)
    show_label(img, lt, c.wf("más"), "SOLO A UNO MÁS", 540, 1080, size=100, rot=-2)
S8SFX = lambda c: [(c.wf("Señor") - .1, "pop"), (c.wf("más"), "ding", .6)]

def s9(img, c, lt):
    img.alpha_composite(grad((236, 226, 196), (210, 196, 160)))
    n = int(clamp(lt/max(.5, c.wf("hombres", end=True)))*75)
    for i in range(75):
        r_, cc = divmod(i, 11); x = 115 + cc*85; y = 1050 + r_*100
        if i < n: put(img, person_icon(), x, y)
    counter_label(img, lt, 0, c.wf("hombres", end=True), 0, 75, 540, 880, "{:d}", " HOMBRES", 130)
S9SFX = lambda c: [(0, "roll:2.4", .5), (c.wf("hombres"), "ding")]

def s10(img, c, lt):
    cliff(img, lt, smoke_on=True)
    tg = c.wf("granada"); tc = c.wf("camilla")
    if 0 < lt - tg < .3: flash(img, .5*(1 - (lt - tg)/.3))
    put(img, stretcher(), 720, 1720, sc=.8)
    if lt > tc:
        draw_fig(img, WOUND, mk(eyes="closed", mouth="flat"), 720, 1650, sc=.5, rot=90)
    hd, _ = draw_fig(img, dict(DOSS, bandage=True), mk(**idle(lt), t=lt, mouth="smile" if lt > tc else "flat", af=(1.4, -.4) if lt > tc else (.16, -.12), look=(1, .3)), 300, 1840, sc=1.0)
    medic_mark(img, hd, 1.0)
    show_label(img, lt, c.wf("mejor"), "Y LO MEJOR…", 540, 880, fg=(30, 30, 36), size=90, rot=-2, t1=tg - .2)
    show_label(img, lt, tg, "HERIDO POR UNA GRANADA", 540, 880, size=80, rot=-2, t1=tc - .2)
    show_label(img, lt, tc, "CEDIÓ SU CAMILLA", 540, 880, size=110, rot=-2)
S10SFX = lambda c: [(c.wf("mejor"), "riser:1.0", .4), (c.wf("granada"), "boom_soft"), (c.wf("camilla"), "ding", .6)]

def s11(img, c, lt):
    img.alpha_composite(grad((150, 200, 236), (230, 240, 236)))
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1560, W, H), fill=(110, 170, 90, 255))
    put(img, white_house(), 540, 1300, sc=1.0)
    tm = c.wf("Medalla")
    hd, _ = draw_fig(img, DOSS_N, mk(**idle(lt), t=lt, mouth="grin" if lt > tm else "smile"), 360, 1900, sc=.95)
    draw_fig(img, TRUMAN, mk(**idle(lt, 1), t=lt, af=(2.0, .4) if lt < tm + .4 else (.3, .2), look=(-1, 0), mouth="smile"), 760, 1900, sc=.95, flip=True)
    if lt > tm: put(img, medal_hon(), hd[0] + 10, hd[1] + 230, sc=pop(lt, tm)*.6)
    show_label(img, lt, c.wf("Truman"), "PRESIDENTE TRUMAN", 760, 900, fg=(30, 30, 36), size=66, rot=3, t1=tm - .1)
    show_label(img, lt, tm, "MEDALLA DE HONOR", 540, 880, size=100, rot=-2)
    show_label(img, lt, c.wf("único"), "EL ÚNICO OBJETOR", 540, 1030, fg=(30, 30, 36), size=84, rot=2)
    P = c.P("conf")
    if abs(lt - tm) < .02: P.emit(hd[0], hd[1] + 230, 30, (300, 700), (255, 220, 120, 255), 1.0, size=(5, 10))
    P.draw(img)
S11SFX = lambda c: [(c.wf("Truman"), "pop"), (c.wf("Medalla"), "coin"), (c.wf("Medalla") + .1, "ding"), (c.wf("único"), "pop")]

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

def s12(img, c, lt):
    img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
    tp = c.wf("Envíaselo"); tq = c.wf("bajado")
    if lt < tq - .3:
        phone_share(img, lt, tp + 1.3, 540, 1300); finger_at(img, lt, tp + .4)
    else:
        show_label(img, lt, tq - .3, "¿TÚ HABRÍAS BAJADO?", 540, 900, fg=(30, 30, 36), size=90, rot=-2)
        show_label(img, lt, c.wf("sí"), "SÍ", 330, 1250, fg=(40, 150, 80), size=200, rot=-5)
        show_label(img, lt, c.wf("no.", end=True) - .2, "NO", 750, 1250, size=200, rot=5)
S12SFX = lambda c: [(c.wf("Envíaselo"), "whoosh"), (c.wf("Envíaselo") + 1.3, "pop"), (c.wf("bajado") - .3, "pop"), (c.wf("sí"), "pop"), (c.wf("no.", end=True) - .2, "pop")]

def s13(img, c, lt): pepe_finale(img, c, lt, card_title="DESMOND DOSS · 1945")

SHOTS = [dict(beat=0, draw=s0, sfx=S0SFX, cut="none"), dict(beat=1, draw=s1, sfx=S1SFX), dict(beat=2, draw=s2, sfx=S2SFX),
         dict(beat=3, draw=s3, sfx=S3SFX), dict(beat=4, draw=s4, sfx=S4SFX), dict(beat=5, draw=s5, sfx=S5SFX),
         dict(beat=6, draw=s6, sfx=S6SFX), dict(beat=7, draw=s7, sfx=S7SFX), dict(beat=8, draw=s8, sfx=S8SFX),
         dict(beat=9, draw=s9, sfx=S9SFX), dict(beat=10, draw=s10, sfx=S10SFX), dict(beat=11, draw=s11, sfx=S11SFX),
         dict(beat=12, draw=s12, sfx=S12SFX), dict(beat=12, at=69.85, draw=s13, sfx=FINSFX)]
MOOD = "epic"
TAIL = 3.3
HOOK = dict(lines=["SIN UN ARMA…", "SALVÓ A 75 HOMBRES"], hl=["75", "arma"], series="HÉROES DE VERDAD #1", top=True)
HOOK_T = 1.6
KEYWORDS = ["arma", "setenta", "cinco", "fusil", "botas", "sanitario", "acantilado", "solo", "cuerda", "más", "camilla", "medalla", "único", "envíaselo"]
