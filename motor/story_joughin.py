from engine import *
from chars import *
from props import *
from extra import pepe_finale, FINSFX
import os
COVER = os.environ.get("NOCAP") == "1"

BAKER = dict(DEF_LOOK); BAKER.update(shirt=(248, 246, 240), shirt_d=(222, 220, 212), pants=(70, 70, 80), collar=None, belt=None, mustache=True,
                                     hair=(70, 50, 36), skin=(236, 190, 156), boot=(40, 34, 30))
HELPER = dict(BAKER); HELPER.update(mustache=False, hair=(150, 110, 60), skin=(240, 200, 170))
SCI = dict(DEF_LOOK); SCI.update(shirt=(250, 250, 250), shirt_d=(226, 226, 226), lapels=(236, 236, 236), tie=(40, 80, 140), glasses=True, hair_style="bald",
                                 hair=(150, 150, 150), belt=None, pants=(80, 80, 90))
NIGHT = ((10, 16, 40), (34, 46, 86)); SEA_N = (16, 32, 62)

# ------------------------------------------------------------------ sprites
@cached
def toque():
    def dr(c):
        c.rect((20, 120, 200, 190), (250, 250, 250), 10)
        for (x, y, r) in ((60, 90, 56), (110, 70, 64), (160, 90, 56)): c.circ(x, y, r, (250, 250, 250))
        c.line([(30, 150), (190, 150)], (220, 220, 220), 6)
    return paper_sprite(220, 200, dr, border=4, shadow=(4, 6))

def with_toque(img, head, sc=1.0, rot=0):
    put(img, toque(), head[0] - 6*sc, head[1] - 150*sc, sc=sc*.95, rot=rot)

@cached
def titanic(sc=1.0):
    w, h = int(1500*sc), int(560*sc)
    def dr(c):
        k = sc
        for i, x in enumerate((420, 620, 820, 1020)):
            c.poly([(x*k, 60*k), ((x + 100)*k, 60*k), ((x + 110)*k, 270*k), ((x - 10)*k, 270*k)], (230, 170, 80))
            c.poly([(x*k, 60*k), ((x + 100)*k, 60*k), ((x + 102)*k, 100*k), ((x - 2)*k, 100*k)], (24, 22, 26))
        c.rect((240*k, 260*k, 1260*k, 350*k), (240, 236, 224), 8*k)
        for x in range(280, 1230, 40): c.circ(x*k, 300*k, 8*k, (255, 214, 110))
        c.poly([(40*k, 340*k), (1460*k, 340*k), (1400*k, 520*k), (120*k, 520*k)], (26, 24, 28))
        c.poly([(100*k, 470*k), (1420*k, 470*k), (1400*k, 520*k), (120*k, 520*k)], (160, 40, 36))
        for x in range(160, 1380, 46): c.circ(x*k, 400*k, 7*k, (255, 220, 120))
        c.line([(60*k, 346*k), (1440*k, 346*k)], (240, 236, 226), 6*k)
    return paper_sprite(w, h, dr)

@cached
def ice(sc=1.0):
    def dr(c):
        c.poly([(0, 520), (110, 200), (220, 90), (300, 0), (400, 180), (520, 520)], (206, 232, 244))
        c.poly([(300, 0), (400, 180), (520, 520), (300, 520), (330, 260)], (160, 204, 228))
    return paper_sprite(520, 520, dr)

@cached
def loaf():
    def dr(c):
        c.ell((0, 0, 200, 110), (214, 150, 80)); c.ell((14, 8, 186, 70), (236, 180, 100))
        for x in (55, 100, 145): c.line([(x - 14, 20), (x + 14, 50)], (180, 120, 60), 6)
    return paper_sprite(200, 110, dr, border=4, shadow=(4, 6))

@cached
def glass_spr(full=True):
    def dr(c):
        c.poly([(0, 0), (120, 0), (104, 150), (16, 150)], (220, 236, 244)); c.rect((10, 150, 110, 166), (210, 226, 236), 4)
        if full: c.poly([(8, 60), (112, 60), (104, 146), (16, 146)], (214, 150, 50))
    return paper_sprite(120, 170, dr, border=4, shadow=(4, 6))

def glass_hand(c, h):
    x, y = h; c.poly([(x - 30, y - 90), (x + 30, y - 90), (x + 24, y + 6), (x - 24, y + 6)], (220, 236, 244)); c.poly([(x - 26, y - 50), (x + 26, y - 50), (x + 22, y + 2), (x - 22, y + 2)], (214, 150, 50))

def loaf_hand(c, h):
    x, y = h; c.ell((x - 70, y - 40, x + 70, y + 30), (214, 150, 80)); c.ell((x - 60, y - 34, x + 60, y), (236, 180, 100))

@cached
def chair():
    def dr(c):
        c.rect((0, 120, 260, 150), (150, 100, 60), 6); c.line([(20, 140), (60, 260)], (120, 80, 46), 14); c.line([(240, 140), (200, 260)], (120, 80, 46), 14)
        c.poly([(170, 130), (260, 0), (280, 14), (196, 140)], (150, 100, 60))
        for i in range(4): c.rect((10 + i*60, 124, 50 + i*60, 146), (180, 130, 80), 4)
    return paper_sprite(290, 270, dr, border=4, shadow=(4, 6))

@cached
def boat_small():
    def dr(c):
        c.poly([(0, 60), (640, 60), (570, 200), (70, 200)], (236, 230, 214)); c.rect((0, 50, 640, 76), (170, 120, 70), 6)
        c.text((480, 130), "12", anton(60), (170, 120, 70), anchor="mm")
    return paper_sprite(640, 210, dr)

@cached
def foot():
    def dr(c): c.ell((0, 40, 220, 180), (240, 140, 130)); c.ell((150, 0, 260, 120), (240, 140, 130)); c.ell((40, 60, 160, 120), (250, 170, 160))
    return paper_sprite(270, 190, dr, border=4, shadow=(4, 6))

# ------------------------------------------------------------------ helpers
def night(img, lt, hz=1300, moon=False):
    img.alpha_composite(grad(*NIGHT)); img.alpha_composite(stars_layer(8, 160))
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, hz, W, H), fill=SEA_N + (255,))
    for i in range(10):
        y = hz + 20 + i*i*11
        d.line([(x, y + math.sin(x/(50 + i*8) + lt*1.2 + i)*(4 + i*1.4)) for x in range(0, W + 20, 20)], fill=(110, 140, 200, 50 + i*8), width=3 + i//2)

def waterline(img, y, lt, col=SEA_N, a=235):
    d = ImageDraw.Draw(img, "RGBA")
    pts = [(x, y + math.sin(x/60 + lt*3)*10) for x in range(0, W + 20, 20)]
    d.polygon(pts + [(W, H), (0, H)], fill=col + (a,)); d.line(pts, fill=(180, 210, 255, 150), width=6)

def ship_tilt(img, lt, ang, x=540, y=1330, sc=.9):
    put(img, titanic(sc), x, y, rot=ang)

# ------------------------------------------------------------------ shots
def s0(img, c, lt):
    """GANCHO: el Titanic hundiéndose detrás y el panadero, en primer plano, brindando."""
    night(img, lt, 1250)
    ship_tilt(img, lt, 24 + 4*ease(lt/c.T), 560, 1150, .78)
    waterline(img, 1300, lt, SEA_N, 250)
    tc = c.wf("copa")
    p = mk(**idle(lt), t=lt, hand_f=glass_hand, af=(1.3, 1.9) if lt > tc - .2 else (.9, 1.2), mouth="grin", wink=lt > tc, look=(.3, 0))
    head, _ = draw_fig(img, BAKER, p, 470, 2150, sc=1.35)
    with_toque(img, head, 1.35)
    show_label(img, lt, tc, "¡SALUD!", 830, 1500, size=110, rot=6)
    c.shake = 10*max(0, 1 - lt/.4)
    c.cam = [1.0 + .06*ease(lt/c.T), 540, 1150]
S0SFX = lambda c: [(0, "boom_soft"), (0, "wind:4", .4), (c.wf("copa"), "ding", .6), (c.wf("copa"), "pop")]

def kitchen(img):
    img.alpha_composite(room_bg((236, 226, 206), (150, 120, 96), win=False, frame=False, seed=5))
    d = ImageDraw.Draw(img, "RGBA")
    for x in range(0, W, 90):
        for y in range(700, 1500, 90): d.rectangle((x + 4, y + 4, x + 86, y + 86), outline=(214, 204, 186, 255), width=3)
    d.rectangle((0, 1560, W, 1640), fill=(120, 96, 76, 255))

def s1(img, c, lt):
    kitchen(img)
    for i in range(5): put(img, loaf(), 170 + i*190, 1520, sc=pop(lt, .1 + i*.08, .25)*.8, rot=(i - 2)*4)
    head, _ = draw_fig(img, BAKER, mk(**talk(lt), t=lt), 540, 1880, sc=1.0)
    with_toque(img, head, 1.0)
    name_card(img, lt, c.wf("Charles"), "CHARLES JOUGHIN", "JEFE DE PANADEROS DEL TITANIC", y=760)
S1SFX = lambda c: [(.1 + i*.08, "pop", .4) for i in range(5)] + [(c.wf("Charles"), "pop")]

def s2(img, c, lt):
    night(img, lt, 1350)
    tch = c.wf("chocó"); tp = c.wf("pan")
    if lt < tp - .3:
        put(img, ice(), 300, 1150, sc=1.1)
        put(img, titanic(.7), lerp(1300, 900, ease(lt/max(.1, tch))), 1180)
        if lt > tch: c.shake = 18*max(0, 1 - (lt - tch)/.5)
        show_label(img, lt, tch, "¡CHOQUE!", 540, 800, size=130, rot=-3)
    else:
        u = lt - tp + .3
        d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1450, W, H), fill=(150, 140, 130, 255)); d.rectangle((0, 1430, W, 1460), fill=(240, 236, 224, 255))
        put(img, boat_small(), 760, 1260, sc=.95)
        for i in range(3):
            x = lerp(-200 - i*240, 520 - i*200, ease(u/2.2))
            draw_fig(img, HELPER if i else BAKER, mk(**dict(walk(lt + i*.3), af=(1.6, -.6)), t=lt, hand_f=loaf_hand), x, 1880, sc=.8)
        show_label(img, lt, tp, "PAN PARA LOS BOTES", 540, 800, size=90, rot=-2)
S2SFX = lambda c: [(c.wf("chocó"), "crack"), (c.wf("chocó"), "boom_soft"), (c.wf("pan") - .3, "whoosh")]

def s3(img, c, lt):
    night(img, lt, 1300)
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1500, W, H), fill=(150, 140, 130, 255)); d.rectangle((0, 1480, W, 1510), fill=(240, 236, 224, 255))
    tt = c.wf("trago"); tm = c.wf("tumbonas")
    drink = lt < tm - .4
    p = mk(**idle(lt), t=lt, hand_f=glass_hand if drink else None, af=(2.5, .9) if (drink and lt > tt - .2) else ((2.2, -.4) if not drink else (.9, 1.2)),
           eyes="closed" if drink and lt > tt else "open", mouth="grin")
    head, _ = draw_fig(img, BAKER, p, 330, 1950, sc=1.0)
    with_toque(img, head, 1.0, rot=-8 if drink and lt > tt else 0)
    if not drink:
        for i in range(7):
            t0 = tm - .4 + i*.28
            if lt < t0: continue
            u = lt - t0
            put(img, chair(), 420 + u*700, 1350 - u*900 + u*u*1100, sc=.6, rot=-u*300)
        counter_label(img, lt, tm - .4, tm + .6, 0, 50, 700, 820, "{:d}", " TUMBONAS", 110)
S3SFX = lambda c: [(c.wf("trago"), "pop"), (c.wf("trago") + .2, "ding", .3)] + [(c.wf("tumbonas") - .4 + i*.28, "whoosh", .5) for i in range(5)]

def s4(img, c, lt):
    night(img, lt, 1400)
    k = ease(lt/c.T)
    ys = lerp(1350, 1650, k)
    put(img, titanic(.8), 600, ys + 300, rot=78)
    waterline(img, 1640, lt, SEA_N, 250)
    head, _ = draw_fig(img, BAKER, mk(**idle(lt), t=lt, mouth="o" if lt < c.wf("pelo") else "grin", af=(2.6, .4)), 735, ys - 205, sc=.55)
    with_toque(img, head, .55)
    show_label(img, lt, c.wf("ascensor"), "COMO UN ASCENSOR", 400, 1740, size=78, rot=-2)
    show_label(img, lt, c.wf("pelo"), "¿EL PELO? APENAS MOJADO", 540, 1860, fg=(30, 30, 36), size=60, rot=2)
S4SFX = lambda c: [(0, "riser:2.0", .4), (c.wf("ascensor"), "pop"), (c.wf("pelo"), "pop")]

def s5(img, c, lt):
    img.alpha_composite(grad((8, 12, 30), (20, 30, 60))); img.alpha_composite(stars_layer(9, 120))
    waterline(img, 1300, lt, (20, 50, 90), 255)
    bob = math.sin(lt*2)*12
    head, _ = draw_fig(img, BAKER, mk(**idle(lt), t=lt, eyes="closed" if (lt % 3) < .2 else "open", mouth="flat", af=(2.2, .3), ab=(-2.2, -.3)), 540, 1830 + bob, sc=.9)
    with_toque(img, head, .9)
    waterline(img, 1330, lt + .5, (20, 50, 90), 215)
    P = c.P("snow")
    if int(lt*30) % 2 == 0: P.emit(random.uniform(0, W), 300, 2, (40, 90), (230, 240, 255, 200), 4.0, g=60, size=(4, 8), ang=(1.4, 1.7))
    P.draw(img)
    put(img, clock(), 860, 1060, sc=pop(lt, c.wf("horas") - .4))
    clock_hands(img, 860, 1060, lt*3)
    counter_label(img, lt, c.wf("dos") - .3, c.wf("horas") + .2, 0, 2, 380, 800, "{:d}", " HORAS", 140)
    show_label(img, lt, c.wf("helada"), "AGUA HELADA", 380, 990, fg=(40, 110, 190), size=90, rot=-3)
    c.cam = [1.04 + .05*ease(lt/c.T), 540, 1250]
S5SFX = lambda c: [(c.wf("increíble"), "riser:1.0", .4), (c.wf("horas"), "pop"), (c.wf("helada"), "thud", .6), (0, "wind:5", .4)]

def s6(img, c, lt):
    img.alpha_composite(grad((250, 196, 150), (180, 200, 230)))
    g = Image.new("RGBA", (W, H)); ImageDraw.Draw(g).ellipse((380, 1000, 700, 1320), fill=(255, 220, 140, 220)); img.alpha_composite(g.filter(ImageFilter.GaussianBlur(24)))
    waterline(img, 1300, lt, (70, 110, 160), 255)
    put(img, boat_small(), 540, 1350, rot=math.sin(lt*1.5)*2)
    tp = c.wf("pies")
    if lt < tp - .2:
        head, _ = draw_fig(img, BAKER, mk(**idle(lt), t=lt, mouth="grin"), 540, 1620, sc=.62); with_toque(img, head, .62)
    else:
        put(img, foot(), 400, 1100, sc=pop(lt, tp - .2, .3)*1.2, rot=-8); put(img, foot().transpose(Image.FLIP_LEFT_RIGHT), 680, 1100, sc=pop(lt, tp - .1, .3)*1.2, rot=8)
        show_label(img, lt, tp, "PIES HINCHADOS", 540, 780, size=110, rot=-2)
        show_label(img, lt, c.wf("Nada"), "NADA MÁS", 540, 930, fg=(30, 30, 36), size=90, rot=2)
S6SFX = lambda c: [(c.wf("pies") - .2, "pop"), (c.wf("pies"), "pop"), (c.wf("Nada"), "ding", .5)]

def s7(img, c, lt):
    img.alpha_composite(grad((236, 226, 206), (210, 196, 170)))
    ts = c.wf("científicos")
    head, _ = draw_fig(img, BAKER, mk(**idle(lt), t=lt, hand_f=glass_hand, af=(1.5, 1.6), mouth="grin" if lt < ts else "o", look=(1, 0) if lt > ts else (0, 0)), 300, 1840, sc=.95)
    with_toque(img, head, .95)
    show_bubble(img, lt, .2, "¡Fue el alcohol!", 330, 820, size=60, t1=ts - .1)
    if lt > ts - .5:
        k = ease((lt - ts + .5)/.5)
        draw_fig(img, SCI, mk(**dict(talk(lt), tilt=math.sin(lt*9)*.08), t=lt, look=(-1, 0)), lerp(1300, 800, k), 1840, sc=.95, flip=True)
        show_label(img, lt, c.wf("poco"), "MUY POCO QUE VER", 540, 820, size=96, rot=-2)
S7SFX = lambda c: [(.2, "pop"), (c.wf("científicos") - .5, "whoosh"), (c.wf("poco"), "buzz")]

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
    d.ellipse((x - 140, y - 260, x - 60, y - 180), outline=(255, 206, 40, 255), width=8)

def finger_at(img, lt, t0, y=1390):
    fy = lerp(2100, y, ease((lt - t0)/.8)) if lt > t0 else 2300
    def finger(cv): cv.rect((0, 60, 110, 520), (238, 196, 166), 55); cv.ell((14, 0, 96, 130), (238, 196, 166)); cv.ell((28, 10, 84, 70), (250, 226, 210))
    put(img, paper_sprite(110, 520, finger, border=4), 560, fy + 260)

def s8(img, c, lt):
    img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
    tp = c.wf("Envíaselo"); tq = c.wf("Suerte")
    if lt < tq - .2:
        phone_share(img, lt, tp + 1.6, 540, 1300); finger_at(img, lt, tp + .6)
    else:
        show_label(img, lt, tq, "¿SUERTE", 330, 1000, size=150, rot=-4)
        show_label(img, lt, c.wf("aguante"), "O AGUANTE?", 700, 1220, fg=(30, 30, 36), size=150, rot=3)
        show_label(img, lt, c.wf("comentarios"), "RESPONDE ABAJO 👇".replace(" 👇", ""), 540, 1500, fg=(40, 110, 190), size=90, rot=-2)
S8SFX = lambda c: [(c.wf("Envíaselo"), "whoosh"), (c.wf("Envíaselo") + 1.6, "pop"), (c.wf("Suerte"), "pop"), (c.wf("aguante"), "pop"), (c.wf("comentarios"), "ding", .5)]

def s9(img, c, lt): pepe_finale(img, c, lt, card_title="EL PANADERO · 1912")

SHOTS = [dict(beat=0, draw=s0, sfx=S0SFX, cut="none"), dict(beat=1, draw=s1, sfx=S1SFX), dict(beat=2, draw=s2, sfx=S2SFX),
         dict(beat=3, draw=s3, sfx=S3SFX), dict(beat=4, draw=s4, sfx=S4SFX), dict(beat=5, draw=s5, sfx=S5SFX),
         dict(beat=6, draw=s6, sfx=S6SFX), dict(beat=7, draw=s7, sfx=S7SFX), dict(beat=8, draw=s8, sfx=S8SFX),
         dict(beat=8, at=45.6, draw=s9, sfx=FINSFX)]
MOOD = "quirky"
TAIL = 4.6
HOOK = dict(lines=["EL TITANIC SE HUNDÍA…", "Y ÉL SE FUE A BEBER"], hl=["titanic", "beber"], series="SOBREVIVIÓ A LO IMPOSIBLE #3", top=True)
HOOK_T = 1.6
KEYWORDS = ["titanic", "copa", "pan", "tumbonas", "ascensor", "horas", "helada", "hinchados", "alcohol", "envíaselo", "suerte", "aguante"]
