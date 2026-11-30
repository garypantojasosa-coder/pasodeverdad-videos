from engine import *
from chars import *
from props import *
from extra import pepe_finale, FINSFX
from story_popov import safe, warplane, GER, BRIT, phone_share, finger_at
import os
COVER = os.environ.get("NOCAP") == "1"

CHAP = dict(DEF_LOOK); CHAP.update(shirt=(54, 50, 60), shirt_d=(40, 38, 46), pants=(54, 50, 60), lapels=(36, 34, 40), collar=(250, 250, 250),
                                   tie=(150, 40, 40), hair_style="slick", hair=(50, 36, 28), mustache=True, belt=None, boot=(24, 22, 24), skin=(234, 196, 162))
CHAP_P = dict(CHAP); CHAP_P.update(lapels=None, tie=None, collar=None, shirt=(150, 150, 140), shirt_d=(126, 126, 118), pants=(130, 130, 122))  # preso
CHAP_J = dict(CHAP); CHAP_J.update(hat="helmet", hat_col=(80, 80, 70), lapels=None, tie=None, collar=None, shirt=(96, 92, 70), shirt_d=(80, 76, 58), pants=(96, 92, 70))
BOBBY = dict(DEF_LOOK); BOBBY.update(hat="police", hat_col=(30, 34, 60), shirt=(30, 34, 60), shirt_d=(24, 28, 50), pants=(30, 34, 60), belt=(20, 20, 20), collar=None, mustache=True)
WORK = dict(DEF_LOOK); WORK.update(hat="cap", hat_col=(80, 90, 110), shirt=(90, 110, 140), shirt_d=(74, 92, 120), pants=(70, 80, 96))

# ------------------------------------------------------------------ sprites
@cached
def bars():
    def dr(c):
        c.rect((0, 0, 1080, 40), (60, 62, 70)); c.rect((0, 1000, 1080, 1040), (60, 62, 70))
        for x in range(60, 1080, 150): c.rect((x, 0, x + 34, 1040), (70, 72, 80), 10)
    return paper_sprite(1080, 1040, dr, border=4, shadow=(10, 14), texamt=6)

@cached
def dynamite():
    def dr(c):
        for i in range(3): c.rect((20 + i*70, 60, 80 + i*70, 300), (200, 50, 40), 18)
        c.rect((10, 150, 240, 190), (90, 70, 50)); c.line([(120, 60), (150, 10), (200, 0)], (60, 50, 40), 8)
    return paper_sprite(250, 310, dr, border=4, shadow=(5, 7))

@cached
def chute():
    def dr(c):
        c.chord((0, 0, 600, 360), 180, 360, (236, 236, 228))
        for i in range(5): c.chord((i*120, 120, i*120 + 120, 240), 0, 180, (210, 206, 196))
        for x in (20, 160, 300, 440, 580): c.line([(x, 180), (300, 520)], (120, 120, 120), 4)
    return paper_sprite(600, 530, dr, border=4, shadow=(6, 8), texamt=6)

@cached
def radio_box():
    def dr(c):
        c.rect((0, 40, 360, 260), (90, 84, 70), 16); c.rect((30, 70, 200, 230), (60, 56, 48), 10)
        c.circ(270, 110, 34, (200, 196, 180)); c.circ(270, 200, 24, (200, 196, 180)); c.line([(320, 40), (360, 0)], (60, 60, 60), 8)
    return paper_sprite(360, 260, dr, border=4, shadow=(5, 7))

@cached
def factory(fake=False):
    def dr(c):
        c.rect((0, 180, 900, 560), (186, 150, 120)); c.rect((0, 160, 900, 190), (120, 90, 70))
        for i in range(4): c.poly([(i*225, 160), (i*225 + 112, 60), (i*225 + 225, 160)], (150, 110, 90))
        c.rect((640, 0, 700, 160), (110, 80, 66))
        for x in range(60, 880, 120): c.rect((x, 260, x + 70, 360), (130, 170, 200))
        c.rect((360, 400, 540, 560), (90, 70, 60))
        c.rect((180, 196, 720, 246), (250, 246, 232), 6); c.text((450, 222), "FÁBRICA DE AVIONES", anton(40), (40, 40, 46), anchor="mm")
    return paper_sprite(900, 560, dr)

@cached
def tarp():
    def dr(c):
        c.rect((0, 0, 620, 300), (150, 120, 100), 10)
        c.poly([(40, 300), (120, 120), (220, 220), (300, 80), (420, 240), (520, 130), (600, 300)], (70, 60, 56))
        for i in range(6): c.line([(60 + i*100, 40), (100 + i*90, 140)], (90, 70, 60), 10)
    return paper_sprite(620, 300, dr, border=5, shadow=(8, 10))

@cached
def cardboard_machine():
    def dr(c):
        c.rect((0, 60, 300, 300), (196, 160, 110), 6); c.rect((40, 0, 120, 70), (196, 160, 110)); c.circ(220, 180, 50, (170, 136, 92))
        c.text((150, 260), "CARTÓN", anton(40), (120, 90, 60), anchor="mm")
    return paper_sprite(300, 300, dr, border=4, shadow=(5, 7))

@cached
def rubble():
    def dr(c):
        r = random.Random(4)
        for i in range(24):
            x, y = r.uniform(20, 680), r.uniform(60, 200); s = r.uniform(20, 60)
            c.poly([(x - s, y + s*.6), (x - s*.2, y - s), (x + s, y - s*.2), (x + s*.6, y + s*.7)], r.choice([(120, 110, 100), (150, 120, 100), (90, 86, 80)]))
    return paper_sprite(700, 240, dr, border=3, shadow=(4, 6), texamt=6)

@cached
def headline():
    def dr(c):
        c.rect((0, 0, 560, 700), (240, 236, 222), 6); c.text((280, 60), "DAILY NEWS", serif(60), (30, 30, 30), anchor="mm")
        c.rect((30, 110, 530, 118), (30, 30, 30)); c.text((280, 190), "¡SABOTAJE", anton(90), (30, 30, 34), anchor="mm"); c.text((280, 290), "EN LA FÁBRICA!", anton(70), (30, 30, 34), anchor="mm")
        c.rect((40, 350, 520, 560), (170, 160, 150), 6)
        for i in range(4): c.rect((40, 590 + i*26, 520 if i % 2 else 420, 602 + i*26), (150, 150, 150))
    return paper_sprite(560, 700, dr)

@cached
def photo_spr():
    def dr(c):
        c.rect((0, 0, 420, 340), (250, 250, 246), 6); c.rect((20, 20, 400, 280), (110, 116, 110))
        c.rect((70, 120, 350, 250), (80, 70, 64)); c.poly([(70, 120), (160, 70), (240, 130), (300, 60), (350, 120)], (60, 56, 52))
        c.circ(210, 150, 60, (40, 36, 34))
    return paper_sprite(420, 340, dr, border=4, shadow=(6, 8))

@cached
def v1_bomb():
    def dr(c):
        c.ell((0, 40, 300, 100), (90, 96, 90)); c.poly([(260, 40), (300, 0), (310, 10), (290, 60)], (80, 86, 80))
        c.rect((200, 10, 320, 34), (70, 74, 70), 10); c.poly([(110, 70), (170, 70), (140, 130)], (80, 86, 80)); c.poly([(110, 70), (170, 70), (140, 10)], (80, 86, 80))
    return paper_sprite(330, 140, dr, border=3, shadow=(4, 6))

@cached
def mosquito():
    def dr(c):
        c.ell((0, 60, 420, 110), (120, 110, 90)); c.poly([(150, 80), (260, 80), (210, 0)], (100, 92, 76)); c.poly([(150, 90), (260, 90), (210, 170)], (100, 92, 76))
        c.poly([(360, 80), (420, 40), (420, 100)], (100, 92, 76)); c.circ(80, 84, 12, (160, 200, 220)); c.circ(210, 140, 14, (200, 40, 40)); c.circ(210, 140, 7, (250, 250, 250))
    return paper_sprite(430, 180, dr, border=3, shadow=(4, 6))

@cached
def uk_map():
    def dr(c):
        c.rect((0, 0, 900, 900), (150, 196, 222), 16)
        c.poly([(120, 0), (700, 0), (720, 300), (800, 520), (860, 700), (900, 760), (900, 900), (300, 900), (250, 700), (160, 520), (200, 300)], (226, 210, 166))
        c.poly([(0, 760), (380, 820), (900, 800), (900, 900), (0, 900)], (150, 196, 222))
    return paper_sprite(900, 900, dr, border=8)

def cash_hand(c, h):
    x, y = h; c.rect((x - 40, y - 30, x + 50, y + 16), (150, 190, 140), 6); c.rect((x - 34, y - 24, x + 44, y + 10), (120, 166, 110), 4)

# ------------------------------------------------------------------ backgrounds
def night_sky(img, lt):
    img.alpha_composite(grad((22, 28, 54), (60, 66, 96))); img.alpha_composite(stars_layer(7, 140))
    d = ImageDraw.Draw(img, "RGBA"); d.ellipse((800, 230, 930, 360), fill=(250, 244, 220, 255))

def fields(img, y=1660, col=(70, 96, 60)):
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, y, W, H), fill=col + (255,))
    for i in range(6): d.line([(0, y + 40 + i*50), (W, y + 30 + i*55)], fill=(60, 84, 52, 255), width=6)

def office(img, wall=(186, 196, 206)):
    img.alpha_composite(room_bg(wall, (120, 90, 70), win=True, frame=False, seed=4))

def sky_day(img, lt):
    img.alpha_composite(grad((140, 186, 226), (226, 236, 240)))
    for i, (x, y, s) in enumerate(((200, 900, .8), (820, 1020, .6))): put(img, cloud(s, (250, 250, 252), i + 2), (x - lt*40) % (W + 600) - 300, y)

def pin_cross(img, lt, t0, x, y, sc=.55):
    if lt < t0: return
    put(img, iron_cross(), x, y, sc=pop(lt, t0, .35)*sc, rot=math.sin(lt*3)*4)

# ------------------------------------------------------------------ shots
def s0(img, c, lt):
    """GANCHO: un oficial nazi le pone la Cruz de Hierro a Chapman, que guiña un ojo con una bandera inglesa escondida."""
    img.alpha_composite(grad((120, 40, 40), (40, 14, 18)))
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(12):
        a0 = i*2*math.pi/12 + lt*.2
        d.polygon([(540, 1300), (540 + math.cos(a0)*1600, 1300 + math.sin(a0)*1600), (540 + math.cos(a0 + .14)*1600, 1300 + math.sin(a0 + .14)*1600)], fill=(255, 220, 140, 26))
    d.rectangle((0, 1820, W, H), fill=(30, 12, 14, 255))
    ti = c.wf("Inglaterra")
    draw_fig(img, GER, mk(**idle(lt, 2), t=lt, af=(1.6, .1), look=(-1, 0), mouth="smile"), 880, 2120, sc=1.2, flip=True)
    hd, hf = draw_fig(img, CHAP, mk(**dict(idle(lt), blink=False), t=lt, wink=lt > ti, mouth="grin", look=(.5, 0), ab=(-.6, .9)), 400, 2330, sc=1.6)
    put(img, iron_cross(), hd[0] + 40, hd[1] + 390, sc=.5, rot=math.sin(lt*4)*4)
    show_label(img, lt, c.wf("ladrón"), "UN LADRÓN", 300, 1000, size=100, rot=-4)
    show_label(img, lt, ti, "ESPÍA DE INGLATERRA", 600, 1720, fg=(30, 30, 36), size=80, rot=3)
    c.cam = [1.0 + .05*ease(lt/c.T), 540, 1200]
S0SFX = lambda c: [(0, "boom_soft", .6), (.05, "sparkle"), (c.wf("ladrón"), "pop"), (c.wf("Inglaterra"), "stamp")]

def s1(img, c, lt):
    office(img, (90, 80, 76))
    tp = c.wf("preso")
    put(img, safe(), 760, 1460, sc=.9)
    if lt < tp:
        P = c.P("cash")
        if int(lt*30) % 5 == 0 and lt > c.wf("cajas"): P.emit(760, 1450, 2, (200, 500), (150, 190, 140, 255), .8, size=(10, 18))
        P.draw(img)
    hd, _ = draw_fig(img, CHAP if lt < tp else CHAP_P, mk(**idle(lt), t=lt, af=(1.3, .5), look=(1, 0), mouth="grin" if lt < tp else "sad", hand_f=cash_hand if lt < tp else None), 330, 1900, sc=1.05)
    name_card(img, lt, .1, "EDDIE CHAPMAN", "LADRÓN DE CAJAS FUERTES", y=880)
    if lt > tp:
        put(img, bars(), 540, 1400, sc=1.0, alpha=clamp((lt - tp)/.2))
        location_card(img, lt, tp, "PRESO EN JERSEY · 1940", y=1760)
S1SFX = lambda c: [(.1, "pop"), (c.wf("cajas"), "coin"), (c.wf("preso"), "clank"), (c.wf("Jersey"), "pop")]

def s2(img, c, lt):
    office(img, (90, 80, 76))
    ta = c.wf("alemanes"); te = c.wf("ofreció")
    hd, _ = draw_fig(img, CHAP_P, mk(**idle(lt), t=lt, af=(2.6, .3) if lt > te else (.2, -.1), mouth="talk" if lt > te and (lt*6) % 1 < .5 else "smile", look=(1, 0)), 300, 1900, sc=1.0)
    put(img, bars(), 540, 1400)
    k = ease((lt - ta + .3)/1.0)
    draw_fig(img, GER, mk(**(walk(lt) if k < 1 else idle(lt)), t=lt, look=(-1, 0), eyes="open" if lt < te else "wide"), lerp(1300, 820, k), 1900, sc=1.0, flip=True)
    show_bubble(img, lt, te, "¿Y si espío para vosotros?", 540, 900, size=56)
S2SFX = lambda c: [(c.wf("alemanes") - .3, "walk"), (c.wf("ofreció"), "pop")]

def s3(img, c, lt):
    img.alpha_composite(grad((210, 200, 170), (180, 164, 130)))
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1700, W, H), fill=(120, 100, 76, 255))
    location_card(img, lt, .05, "FRANCIA", y=880)
    hd, _ = draw_fig(img, CHAP, mk(**idle(lt), t=lt, mouth="grin", look=(0, 0)), 540, 2000, sc=.95)
    for k, (w, spr, x, y, lab) in enumerate((("explosivos", dynamite(), 200, 1250, "EXPLOSIVOS"), ("radio", radio_box(), 880, 1250, "RADIO"), ("paracaídas", chute(), 540, 1180, None))):
        t0 = c.wf(w)
        if lt < t0: continue
        put(img, spr, x, y, sc=pop(lt, t0, .3)*(.5 if spr is chute() else .75), rot=math.sin(lt*2 + k)*4)
        if lab: show_label(img, lt, t0 + .1, lab, x, y + 210, size=62, rot=(-3, 3)[k % 2])
S3SFX = lambda c: [(.05, "pop"), (c.wf("explosivos"), "pop"), (c.wf("radio"), "morse:1.0", .5), (c.wf("paracaídas"), "whoosh")]

def s4(img, c, lt):
    night_sky(img, lt); fields(img)
    te = c.wf("entregarse")
    location_card(img, lt, .05, "INGLATERRA · 1942", y=1780)
    if lt < te - .6:
        y = lerp(900, 1500, clamp(lt/(te - .6)))
        put(img, chute(), 540 + math.sin(lt*1.5)*40, y - 330, sc=.75, rot=math.sin(lt*1.5)*6)
        draw_fig(img, CHAP_J, mk(t=lt, af=(2.4, .2), ab=(-2.4, -.2), lf=(.2, -.1), lb=(-.2, -.1), mouth="o", eyes="wide"), 540 + math.sin(lt*1.5)*40, y + 160, sc=.55)
    else:
        draw_fig(img, CHAP_J, mk(**idle(lt), t=lt, af=(2.9, .2), ab=(-2.9, -.2), mouth="grin"), 420, 1900, sc=.9)
        draw_fig(img, BOBBY, mk(**idle(lt, 2), t=lt, look=(-1, 0), eyes="wide", mouth="o"), 800, 1900, sc=.9, flip=True)
        show_stamp(img, lt, te, 540, 1180, "SE ENTREGÓ")
S4SFX = lambda c: [(0, "wind:2.5", .5), (c.wf("entregarse") - .6, "thud"), (c.wf("entregarse"), "stamp")]

def s5(img, c, lt):
    office(img)
    tz = c.wf("Zigzag")
    put(img, folder("ZIGZAG" if lt > tz else "TOP SECRET"), 540, 1260, sc=pop(lt, .1)*.9, rot=-3)
    draw_fig(img, BRIT, mk(**idle(lt, 2), t=lt, look=(-1, 0), af=(1.4, -.3), mouth="smile"), 820, 2000, sc=.95, flip=True)
    draw_fig(img, CHAP, mk(**idle(lt), t=lt, af=(1.4, -.3), look=(1, 0), mouth="grin"), 260, 2000, sc=.95)
    show_label(img, lt, c.wf("doble"), "AGENTE DOBLE", 540, 900, size=110, rot=-2)
    show_stamp(img, lt, tz, 540, 1260, "ZIGZAG")
S5SFX = lambda c: [(.1, "pop"), (c.wf("doble"), "pop"), (c.wf("Zigzag"), "stamp")]

def s6(img, c, lt):
    sky_day(img, lt); fields(img, 1600, (90, 130, 80))
    put(img, factory(), 540, 1340, sc=1.0)
    put(img, mosquito(), lerp(-300, 1400, (lt/c.T)), 700 + math.sin(lt*2)*10, sc=.9, rot=-3)
    show_label(img, lt, c.wf("Mosquito"), "AVIONES MOSQUITO", 540, 880, fg=(30, 30, 36), size=90, rot=-2)
    tv = c.wf("volar")
    if lt > tv: put(img, dynamite(), 820, 1620, sc=pop(lt, tv)*.6, rot=8)
    show_label(img, lt, tv, "MISIÓN: VOLARLA", 300, 1740, size=74, rot=3)
S6SFX = lambda c: [(0, "whoosh_long", .5), (c.wf("volar"), "pop"), (c.wf("Mosquito"), "pop")]

def s7(img, c, lt):
    sky_day(img, lt); fields(img, 1600, (90, 130, 80))
    tl = c.wf("lonas"); tm = c.wf("máquinas"); te = c.wf("escombros"); tp = c.wf("periódico")
    if lt < tp - .2:
        put(img, factory(), 540, 1340, sc=1.0)
        if lt > tl: put(img, tarp(), 540, lerp(700, 1220, ease((lt - tl)/.6)), sc=1.0)
        if lt > tm: put(img, cardboard_machine(), 230, 1620, sc=pop(lt, tm)*.7)
        if lt > te: put(img, rubble(), 640, 1680, sc=pop(lt, te)*.8)
        draw_fig(img, WORK, mk(**dict(walk(lt, 1.2), af=(2.4, .4)), t=lt), 900, 1900, sc=.6, flip=True)
        show_label(img, lt, c.wf("fingieron"), "EXPLOSIÓN FALSA", 540, 880, size=100, rot=-2)
    else:
        img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
        put(img, headline(), 540, 1300, sc=pop(lt, tp - .2)*1.0, rot=-4)
S7SFX = lambda c: [(c.wf("fingieron"), "boom_soft"), (c.wf("lonas"), "whoosh"), (c.wf("máquinas"), "pop"), (c.wf("escombros"), "rattle"), (c.wf("periódico") - .2, "pop")]

def s8(img, c, lt):
    tf = c.wf("fotos"); tc = c.wf("creyeron")
    if lt < tc - .4:
        sky_day(img, lt)
        put(img, factory(), 540, 1500, sc=.7); put(img, tarp(), 540, 1430, sc=.7)
        put(img, warplane(1.2), lerp(-200, 1300, lt/(tc - .4)), 820, rot=-2)
        if 0 < lt - tf < .25: flash(img, .7*(1 - (lt - tf)/.25))
    else:
        office(img, (120, 128, 116))
        draw_fig(img, GER, mk(**idle(lt), t=lt, af=(1.9, 1.4), mouth="grin", eyes="open", look=(.3, .2)), 540, 2000, sc=1.15)
        put(img, photo_spr(), 600, 1340, sc=.8, rot=-6)
        show_stamp(img, lt, tc, 540, 1000, "¡SE LO CREYERON!")
S8SFX = lambda c: [(0, "whoosh_long", .6), (c.wf("fotos"), "shutter"), (c.wf("creyeron"), "stamp")]

def s9(img, c, lt):
    img.alpha_composite(grad((120, 40, 40), (40, 14, 18)))
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1820, W, H), fill=(30, 12, 14, 255))
    tcz = c.wf("Cruz"); tm = c.wf("marcos")
    show_label(img, lt, c.wf("increíble") - .1, "Y LO INCREÍBLE…", 540, 880, fg=(30, 30, 36), size=90, rot=-2, t1=tcz - .2)
    draw_fig(img, GER, mk(**idle(lt, 2), t=lt, af=(1.6, .1), look=(-1, 0), mouth="smile"), 840, 2000, sc=1.0, flip=True)
    hd, _ = draw_fig(img, CHAP, mk(**idle(lt), t=lt, mouth="grin", wink=lt > tcz + .6, look=(.5, 0)), 360, 2000, sc=1.0)
    pin_cross(img, lt, tcz, hd[0] + 30, hd[1] + 250, .4)
    P = c.P("cash")
    if lt > tm - .6 and int(lt*30) % 2 == 0: P.emit(random.uniform(100, 980), 700, 1, (50, 120), (150, 190, 140, 255), 2.0, size=(12, 20))
    P.draw(img)
    counter_label(img, lt, tm - .8, tm + .2, 0, 110000, 540, 1080, "{:,}", " MARCOS", 110)
    show_label(img, lt, tcz, "CRUZ DE HIERRO", 540, 880, size=100, rot=-2)
S9SFX = lambda c: [(c.wf("increíble"), "riser:1.0", .4), (c.wf("Cruz"), "sparkle"), (c.wf("Cruz") + .1, "ding"), (c.wf("marcos") - .8, "roll:1.0", .5), (c.wf("marcos"), "coin")]

def s10(img, c, lt):
    img.alpha_composite(grad((236, 226, 196), (210, 196, 160)))
    put(img, uk_map(), 540, 1330, sc=1.0)
    LON = (600, 1360)
    put(img, pin_spr(), LON[0], LON[1] - 40, sc=1.0)
    show_label(img, lt, .1, "LONDRES", LON[0] + 10, LON[1] + 90, fg=(30, 30, 36), size=60, rot=2)
    tp = c.wf("pasaban"); ta = c.wf("acortaron"); tc = c.wf("cortas")
    show_label(img, lt, c.wf("bombas"), "BOMBAS VOLANTES V-1", 540, 880, size=84, rot=-2)
    k1 = ease((lt - c.wf("bombas"))/1.2)
    if lt < ta:
        arrow(img, (1000, 1000), (lerp(1000, 300, k1), lerp(1000, 1500, k1)), 1.0, (206, 50, 40), 18) if k1 > 0 else None
        put(img, v1_bomb(), lerp(1000, 300, k1), lerp(1000, 1500, k1), sc=.5, rot=-30)
        show_label(img, lt, tp, "SE PASAN", 300, 1640, size=70, rot=3)
    else:
        k2 = ease((lt - ta)/1.0)
        end = (lerp(1000, 760, k2), lerp(1000, 1300, k2))
        arrow(img, (1000, 1000), end, 1.0, (40, 120, 60), 18)
        put(img, v1_bomb(), end[0], end[1], sc=.5, rot=-30)
        show_label(img, lt, ta, "LAS ACORTAN", 300, 1640, fg=(40, 120, 60), size=70, rot=3)
        if lt > tc: show_stamp(img, lt, tc, 720, 1100, "CORTAS")
S10SFX = lambda c: [(c.wf("bombas"), "whoosh_long", .6), (c.wf("pasaban"), "boom_soft", .6), (c.wf("acortaron"), "whoosh"), (c.wf("cortas"), "stamp")]

def s11(img, c, lt):
    img.alpha_composite(grad((40, 36, 48), (14, 12, 18)))
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(12):
        a0 = i*2*math.pi/12 + lt*.25
        d.polygon([(540, 1300), (540 + math.cos(a0)*1600, 1300 + math.sin(a0)*1600), (540 + math.cos(a0 + .12)*1600, 1300 + math.sin(a0 + .12)*1600)], fill=(255, 220, 140, 30))
    put(img, iron_cross(), 540, 1300, sc=pop(lt, .05, .4)*1.5, rot=math.sin(lt*2)*3)
    show_label(img, lt, c.wf("único"), "EL ÚNICO BRITÁNICO", 540, 880, size=100, rot=-2)
    show_label(img, lt, .2, "FUENTE: MI5 (SERVICIO SECRETO BRITÁNICO)", 540, 1700, fg=(30, 30, 36), size=44, rot=1)
S11SFX = lambda c: [(.05, "thud"), (.1, "sparkle"), (c.wf("único"), "ding")]

def s12(img, c, lt):
    img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
    tp = c.wf("Envíaselo"); tq = c.wf("fiado")
    if lt < tq - .3:
        phone_share(img, lt, tp + 1.3, 540, 1300); finger_at(img, lt, tp + .4)
    else:
        show_label(img, lt, tq - .3, "¿TE HABRÍAS FIADO?", 540, 900, fg=(30, 30, 36), size=96, rot=-2)
        show_label(img, lt, c.wf("sí"), "SÍ", 330, 1250, fg=(40, 150, 80), size=200, rot=-5)
        show_label(img, lt, c.wf("no.", end=True) - .2, "NO", 750, 1250, size=200, rot=5)
S12SFX = lambda c: [(c.wf("Envíaselo"), "whoosh"), (c.wf("Envíaselo") + 1.3, "pop"), (c.wf("fiado") - .3, "pop"), (c.wf("sí"), "pop"), (c.wf("no.", end=True) - .2, "pop")]

def s13(img, c, lt): pepe_finale(img, c, lt, card_title="ZIGZAG · 1943", bubble="¡Parte 6, muy pronto!")

SHOTS = [dict(beat=i, draw=f, sfx=s, **({"cut": "none"} if i == 0 else {})) for i, (f, s) in enumerate(
    [(s0, S0SFX), (s1, S1SFX), (s2, S2SFX), (s3, S3SFX), (s4, S4SFX), (s5, S5SFX), (s6, S6SFX), (s7, S7SFX), (s8, S8SFX),
     (s9, S9SFX), (s10, S10SFX), (s11, S11SFX), (s12, S12SFX), (s13, FINSFX)])]
MOOD = "spy"
TAIL = 3.3
HOOK = dict(lines=["LOS NAZIS LO CONDECORARON", "Y ERA ESPÍA INGLÉS"], hl=["condecoraron", "inglés"], series="ESPÍAS VS HITLER · PARTE 5", top=True)
HOOK_T = 1.6
KEYWORDS = ["cruz", "hierro", "ladrón", "inglaterra", "preso", "entregarse", "zigzag", "mosquito", "falsa", "periódico", "creyeron", "marcos", "cortas", "único", "envíaselo"]
