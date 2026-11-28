from engine import *
from chars import *
from props import *
from extra import pepe_finale, FINSFX

SPENCER = dict(DEF_LOOK); SPENCER.update(hair_style="slick", hair=(150, 140, 130), glasses=True, shirt=(236, 236, 228), shirt_d=(206, 206, 198),
                                         pants=(80, 80, 90), lapels=None, tie=(40, 70, 130), collar=(250, 250, 250), belt=None, skin=(238, 196, 166))
COL = dict(DEF_LOOK); COL.update(hair=(40, 30, 26), shirt=(130, 150, 180), shirt_d=(110, 128, 156), tie=(130, 40, 40), collar=(240, 240, 240), belt=None)
LAB = (206, 214, 206)

@cached
def microwave(sc=1.0, door_open=False):
    w, h = int(520*sc), int(320*sc)
    def dr(c):
        k = sc
        c.rect((0, 0, 520*k, 320*k), (236, 236, 232), 26*k); c.rect((26*k, 30*k, 360*k, 290*k), (40, 44, 52), 16*k)
        c.rect((44*k, 48*k, 342*k, 272*k), (90, 110, 120), 10*k)
        c.rect((380*k, 40*k, 494*k, 110*k), (30, 34, 40), 8*k); c.text((437*k, 75*k), "0:30", anton(int(44*k)), (120, 230, 120), anchor="mm")
        for i in range(3):
            for j in range(3): c.rect(((392 + j*34)*k, (140 + i*40)*k, (416 + j*34)*k, (164 + i*40)*k), (200, 200, 196), 4*k)
    return paper_sprite(w, h, dr)

@cached
def radar_dish():
    def dr(c):
        c.rect((180, 330, 260, 520), (90, 100, 86)); c.rect((60, 500, 380, 560), (80, 90, 76), 10)
        c.chord((0, -60, 440, 300), 20, 160, (150, 160, 140)); c.chord((40, -40, 400, 260), 20, 160, (120, 130, 112))
        c.cap((220, 60), (220, 300), 14, (70, 76, 66)); c.circ(220, 50, 22, (200, 60, 50))
    return paper_sprite(440, 560, dr)

@cached
def magnetron_machine():
    def dr(c):
        c.rect((0, 120, 560, 720), (110, 120, 112), 18); c.rect((30, 150, 530, 380), (80, 88, 82), 10)
        for i in range(4): c.rect((60 + i*118, 0, 120 + i*118, 140), (150, 150, 144), 20); c.circ(90 + i*118, 40, 26, (255, 170, 70))
        c.circ(160, 520, 90, (40, 44, 40)); c.circ(160, 520, 70, (30, 80, 40))
        for i in range(6): c.rect((320, 440 + i*36, 520, 456 + i*36), (90, 98, 92), 4)
        c.text((280, 265), "RADAR", anton(70), (230, 230, 220), anchor="mm")
    return paper_sprite(560, 720, dr)

def radar_sweep(img, x, y, r, lt):
    d = ImageDraw.Draw(img, "RGBA")
    a = lt*3
    d.pieslice((x - r, y - r, x + r, y + r), math.degrees(a) - 30, math.degrees(a), fill=(120, 255, 140, 90))
    for i, (bx, by) in enumerate(((.4, -.3), (-.5, .2), (.2, .5))):
        d.ellipse((x + bx*r - 8, y + by*r - 8, x + bx*r + 8, y + by*r + 8), fill=(150, 255, 160, 220))

@cached
def candy(melt=0):
    def dr(c):
        c.rect((0, 30, 300, 120), (120, 70, 40), 16); c.rect((0, 30, 300, 60), (150, 90, 50), 16)
        c.rect((60, 0, 240, 150), (220, 50, 50), 10); c.text((150, 76), "BARRITA", anton(36), (255, 240, 220), anchor="mm")
        for i, x in enumerate((40, 110, 200, 270)):
            L = melt*(60 + (i % 2)*50); c.rect((x - 12, 110, x + 12, 110 + L), (120, 70, 40), 12); c.circ(x, 110 + L, 16, (120, 70, 40))
    return paper_sprite(300, 260, dr)

@cached
def popcorn():
    def dr(c):
        for (x, y, r) in ((40, 40, 26), (66, 30, 22), (60, 60, 24), (30, 66, 20)): c.circ(x, y, r, (252, 246, 220))
        c.circ(48, 50, 10, (240, 200, 110))
    return paper_sprite(96, 96, dr, border=3, shadow=(3, 4))

@cached
def egg():
    def dr(c): c.ell((0, 0, 120, 160), (250, 244, 226)); c.ell((20, 20, 50, 60), (255, 255, 250))
    return paper_sprite(120, 160, dr)

@cached
def radarange():
    def dr(c):
        c.rect((0, 0, 420, 1000), (190, 194, 186), 24); c.rect((40, 120, 380, 420), (60, 66, 70), 14); c.rect((60, 140, 360, 400), (110, 130, 140), 8)
        for i in range(4): c.circ(110 + i*66, 70, 22, (230, 230, 220))
        for i in range(10): c.rect((40, 480 + i*48, 380, 500 + i*48), (160, 164, 156), 6)
    return paper_sprite(420, 1000, dr)

@cached
def coin2():
    def dr(c): c.circ(200, 200, 190, (230, 190, 70)); c.circ(200, 200, 160, (245, 210, 90)); c.text((200, 200), "$2", anton(170), (150, 110, 30), anchor="mm")
    return paper_sprite(400, 400, dr)

@cached
def cup():
    def dr(c): c.rect((0, 20, 160, 190), (250, 250, 246), 24); c.arc((120, 50, 210, 150), 270, 90, (250, 250, 246), 20); c.rect((14, 30, 146, 60), (110, 70, 40), 10)
    return paper_sprite(220, 200, dr)

def phone_share(img, lt, t_press, x=540, y=1280):
    def dr(c):
        c.rect((0, 0, 560, 1000), (24, 24, 30), 60); c.rect((24, 60, 536, 940), (40, 40, 48), 30)
        c.text((280, 130), "Enviar a…", mont(40, "Bold"), (230, 230, 236), anchor="mm")
        cols = [(230, 150, 120), (120, 170, 220), (160, 210, 140), (220, 190, 110)]
        for i in range(4):
            cx_ = 100 + i*120; c.circ(cx_, 300, 48, cols[i]); c.circ(cx_, 286, 18, (250, 230, 210)); c.chord((cx_ - 34, 290, cx_ + 34, 360), 180, 360, (250, 230, 210))
        c.rect((60, 400, 500, 470), (60, 60, 70), 18); c.text((280, 435), "¿Lo has visto? 😂".replace(" 😂", ""), mont(30, "Medium"), (200, 200, 206), anchor="mm")
    put(img, paper_sprite(560, 1000, dr, border=5, texamt=4), x, y)
    sent = lt > t_press
    d = ImageDraw.Draw(img, "RGBA")
    bx0, by0 = x - 230, y + 30
    d.rounded_rectangle((bx0, by0, bx0 + 460, by0 + 90), 24, fill=(60, 60, 70, 255) if sent else (40, 130, 250, 255))
    f = anton(56); d.text((x, by0 + 45), "ENVIADO" if sent else "ENVIAR", font=f, fill=(255, 255, 255), anchor="mm")
    d.ellipse((x - 100 - 40, y - 220 - 40, x - 100 + 40, y - 220 + 40), outline=(255, 206, 40, 255), width=8)

# ---------------------------------------------------------------- shots
def s0(img, c, lt):
    tr = c.wf("radar")
    img.alpha_composite(grad((246, 230, 200), (226, 200, 160)))
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1380, W, H), fill=(170, 120, 80, 255)); d.rectangle((0, 1360, W, 1390), fill=(140, 96, 60, 255))
    k = clamp((lt - tr + .2)/.4)
    if k < .5: put(img, microwave(1.4), 540, 1200, sc=1, rot=0) if True else None
    if 0 < k < 1:
        sx = abs(1 - 2*k)
        spr = microwave(1.4) if k < .5 else radar_dish()
        put(img, spr.resize((max(1, int(spr.width*sx)), spr.height)), 540, 1200 if k < .5 else 1120)
    if k >= 1:
        img.alpha_composite(grad((60, 80, 60), (110, 120, 90)))
        put(img, radar_dish(), 540, 1150)
        radar_sweep(img, 860, 1600, 150, lt)
    if k > .4 and k < .7: flash(img, .6)
    c.cam = [1.0 + .06*ease(lt/c.T), 540, 1150]
S0SFX = lambda c: [(.05, "ding", .5), (c.wf("radar") - .2, "whoosh"), (c.wf("radar"), "beep")]

def lab(img, lt):
    img.alpha_composite(grad(LAB, (176, 186, 176)))
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1560, W, H), fill=(120, 110, 100, 255))
    for x in range(0, W, 160): d.line((x, 0, x, 1560), fill=(190, 198, 190, 255), width=6)

def s1(img, c, lt):
    lab(img, lt)
    put(img, magnetron_machine(), 760, 1580, anchor="b", sc=.95)
    radar_sweep(img, 640, 1220, 70, lt)
    k = ease(lt/1.4)
    draw_fig(img, SPENCER, mk(**(walk(lt) if k < 1 else idle(lt)), t=lt), lerp(-150, 300, k), 1820, sc=.95)
    show_label(img, lt, .1, "EE. UU. · AÑOS 40", 540, 760, fg=(30, 30, 36), size=96, rot=-2, t1=c.wf("Percy") - .3)
    name_card(img, lt, c.wf("Percy"), "PERCY SPENCER", "INGENIERO DE RADARES", y=780)
S1SFX = lambda c: [(.1, "pop"), (c.wf("Percy"), "pop"), (0, "beep", .3)]

def heat(img, x, y, lt, n=4, a=120):
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(n):
        xx = x + i*60
        d.line([(xx + math.sin(j*.5 + lt*6 + i)*14, y - j*12) for j in range(26)], fill=(255, 160, 80, a), width=8)

def s2(img, c, lt):
    lab(img, lt)
    put(img, magnetron_machine(), 700, 1580, anchor="b", sc=.95)
    heat(img, 380, 1300, lt)
    tb = c.wf("bolsillo"); tr = c.wf("raro")
    p = mk(**idle(lt), t=lt, look=(0, 1) if lt > tr else (.6, 0), tilt=.12 if lt > tr else 0, eyes="wide" if lt > tb else "open", mouth="o" if lt > tb else "smile")
    head, _ = draw_fig(img, SPENCER, p, 330, 1820, sc=.95)
    if lt > tr: put(img, label("?", (206, 50, 40), 140, rot=8), head[0] + 160, head[1] - 220, sc=pop(lt, tr))
    show_label(img, lt, tb, "ALGO RARO EN EL BOLSILLO", 540, 800, size=80, rot=-2)
S2SFX = lambda c: [(c.wf("raro"), "pop"), (c.wf("bolsillo"), "pop")]

def s3(img, c, lt):
    img.alpha_composite(grad((236, 236, 228), (206, 206, 198)))
    d = ImageDraw.Draw(img, "RGBA")
    d.rounded_rectangle((180, 900, 900, 1700), 60, fill=(220, 220, 212, 255)); d.rounded_rectangle((180, 900, 900, 1000), 40, fill=(200, 200, 192, 255))
    td = c.wf("derretido")
    m = clamp((lt - td + 1.0)/1.4)
    put(img, candy(round(m*6)/6), 540, 1200 + m*40, sc=1.6, rot=-8)
    heat(img, 380, 1150, lt, 5, 90)
    show_label(img, lt, td, "¡DERRETIDA!", 540, 800, size=130, rot=-3)
    c.cam = [1.05 + .1*ease(lt/c.T), 540, 1250]
S3SFX = lambda c: [(c.wf("derretido"), "pop"), (c.wf("derretido") - .6, "sand", .6)]

def s4(img, c, lt):
    lab(img, lt)
    tp = c.wf("él")
    p = mk(**idle(lt), t=lt, look=(-.5, -.6), af=(1.6, 1.4) if lt < tp else (2.6, .2), mouth="flat" if lt < tp else "grin")
    head, _ = draw_fig(img, SPENCER, p, 540, 1840, sc=1.05)
    show_label(img, lt, c.wf("calor"), "¿EL CALOR?", 330, 800, fg=(30, 30, 36), size=110, rot=-3)
    if lt > tp:
        put(img, bulb(), head[0] + 260, head[1] - 260, sc=pop(lt, tp, .35))
        show_label(img, lt, tp, "NO.", 760, 960, size=150, rot=4)
S4SFX = lambda c: [(c.wf("calor"), "pop"), (c.wf("él"), "ding")]

def s5(img, c, lt):
    lab(img, lt)
    put(img, magnetron_machine(), 760, 1580, anchor="b", sc=.95)
    tm = c.wf("maíz"); tp = c.wf("palomitas")
    draw_fig(img, SPENCER, mk(**idle(lt), t=lt, af=(1.2, .5), eyes="wide" if lt > tp else "open", mouth="o" if lt > tp else "smile"), 280, 1820, sc=.95)
    def bowl(cv): cv.chord((0, 0, 260, 200), 0, 180, (200, 80, 60)); cv.rect((0, 90, 260, 104), (170, 60, 46))
    put(img, paper_sprite(260, 110, bowl), 520, 1330, sc=pop(lt, tm))
    P = c.P("pop")
    if lt > tp and int(lt*30) % 2 == 0 and lt < tp + 2.5: P.emit(520, 1300, 3, (500, 1100), (255, 255, 255, 0), 2.0, g=1500, size=(1, 2), ang=(-2.6, -.5))
    P.step(0)
    for i, q in enumerate(P.p):
        put(img, popcorn(), q[0], q[1], rot=(q[4]*400 + i*40) % 360, sc=.9)
    show_label(img, lt, tp, "LAS PRIMERAS PALOMITAS", 540, 800, size=86, rot=-2)
S5SFX = lambda c: [(c.wf("maíz"), "pop")] + [(c.wf("palomitas") + i*.18, "pop", .5) for i in range(10)]

def s6(img, c, lt):
    lab(img, lt)
    put(img, magnetron_machine(), 760, 1580, anchor="b", sc=.95)
    te = c.wf("explotó")
    hit = lt > te
    draw_fig(img, COL, mk(**idle(lt, 2), t=lt, eyes="sleep" if hit else "open", mouth="o" if hit else "smile", look=(1, 0)), 330, 1820, sc=.95)
    if not hit:
        put(img, egg(), 560 + math.sin(lt*40)*6*clamp((lt - te + 1.2)/1.2), 1330, rot=math.sin(lt*30)*8*clamp((lt - te + 1.2)/1.2))
    else:
        burst(img, 330, 1050, 230, eout((lt - te)/.25), cols=((255, 230, 120), (250, 250, 240), (255, 200, 60)), seed=4)
        d = ImageDraw.Draw(img, "RGBA")
        for (x, y, r) in ((300, 1060, 60), (360, 1100, 44), (250, 1120, 36)): d.ellipse((x - r, y - r, x + r, y + r), fill=(255, 220, 80, 230))
        if lt - te < .1: flash(img, .6)
        c.shake = 16*max(0, 1 - (lt - te)/.4)
    show_label(img, lt, te, "¡PUM!", 760, 800, size=150, rot=4)
S6SFX = lambda c: [(c.wf("huevo"), "pop"), (c.wf("explotó"), "boom_soft"), (c.wf("explotó"), "crack", .5), (c.wf("compañero"), "pop")]

def s7(img, c, lt):
    lab(img, lt)
    put(img, radarange(), 720, 1840, anchor="b", sc=pop(lt, .1, .4))
    draw_fig(img, SPENCER, mk(**idle(lt), t=lt, mouth="grin", look=(1, -.5)), 280, 1840, sc=.9)
    counter_label(img, lt, c.wf("metros") - .5, c.wf("metros") + .2, 0, 180, 760, 760, "{:d}", " CM", 110)
    counter_label(img, lt, c.wf("kilos") - .6, c.wf("kilos") + .2, 0, 340, 760, 920, "{:d}", " KG", 110, (30, 30, 36))
    show_label(img, lt, c.wf("microondas"), "EL PRIMER MICROONDAS", 380, 1070, fg=(30, 30, 36), size=70, rot=-3)
S7SFX = lambda c: [(.1, "pop"), (c.wf("microondas"), "pop"), (c.wf("metros") - .5, "roll:0.7", .5), (c.wf("kilos"), "thud", .7)]

def s8(img, c, lt):
    img.alpha_composite(grad((120, 170, 220), (220, 236, 246)))
    for i in range(24):
        r_, cc = divmod(i, 4); x = 190 + cc*235; y = 820 + r_*170
        put(img, microwave(.36), x, y, sc=pop(lt, .1 + i*.06, .25))
    show_label(img, lt, c.wf("millones"), "MILLONES DE COCINAS", 540, 690, size=96, rot=-2)
S8SFX = lambda c: [(.1 + i*.24, "pop", .4) for i in range(6)] + [(c.wf("millones"), "ding", .6)]

def s9(img, c, lt):
    img.alpha_composite(grad((40, 36, 48), (14, 12, 18)))
    td = c.wf("dólares")
    draw_fig(img, SPENCER, mk(**idle(lt), t=lt, mouth="sad" if lt > td else "flat", eyes="wide" if lt > td else "open", brow=10 if lt > td else 0), 540, 2150, sc=1.15)
    if lt > td - .4:
        put(img, coin2(), 540, 790, sc=pop(lt, td - .4, .4), rot=math.sin(lt*3)*8)
    show_label(img, lt, td + .2, "2 DÓLARES. NI UNO MÁS.", 540, 1050, size=90, rot=-2)
S9SFX = lambda c: [(c.wf("dólares") - .4, "coin"), (c.wf("dólares") + .2, "pop"), (c.wf("cuánto"), "riser:0.8", .4)]

def s10(img, c, lt):
    img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
    tp = c.wf("Envíaselo"); tc = c.wf("café")
    phone_share(img, lt, tp + 1.6, 540, 1300)
    # dedo que pulsa
    fy = lerp(2100, 1390, ease((lt - tp - .6)/.8)) if lt > tp + .6 else 2300
    def finger(cv): cv.rect((0, 60, 110, 520), (238, 196, 166), 55); cv.ell((14, 0, 96, 130), (238, 196, 166)); cv.ell((28, 10, 84, 70), (250, 226, 210))
    put(img, paper_sprite(110, 520, finger, border=4), 560, fy + 260)
    put(img, cup(), 880, 700, sc=pop(lt, tc, .3))
    show_label(img, lt, tc, "×3 AL DÍA", 820, 880, size=80, rot=4)
S10SFX = lambda c: [(c.wf("Envíaselo"), "whoosh"), (c.wf("Envíaselo") + 1.6, "pop"), (c.wf("café"), "pop")]

def s11(img, c, lt): pepe_finale(img, c, lt, card_title="EL MICROONDAS · 1945")

SHOTS = [dict(beat=0, draw=s0, sfx=S0SFX, cut="white"), dict(beat=1, draw=s1, sfx=S1SFX), dict(beat=2, draw=s2, sfx=S2SFX),
         dict(beat=3, draw=s3, sfx=S3SFX), dict(beat=4, draw=s4, sfx=S4SFX), dict(beat=5, draw=s5, sfx=S5SFX),
         dict(beat=6, draw=s6, sfx=S6SFX), dict(beat=7, draw=s7, sfx=S7SFX), dict(beat=8, draw=s8, sfx=S8SFX),
         dict(beat=9, draw=s9, sfx=S9SFX), dict(beat=10, draw=s10, sfx=S10SFX), dict(beat=10, at=52.45, draw=s11, sfx=FINSFX)]
MOOD = "quirky"
TAIL = 3.2
HOOK = dict(lines=["TU MICROONDAS", "NACIÓ EN UNA GUERRA"], hl=["microondas", "guerra"], series="INVENTOS DE VERDAD #1")
HOOK_T = 1.6
KEYWORDS = ["radar", "derretido", "palomitas", "explotó", "microondas", "dólares", "envíaselo", "café"]
