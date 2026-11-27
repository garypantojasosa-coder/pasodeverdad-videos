from lprops import *
from lprops import _bicon

TAIL = 7.0
MOOD = "mystery"
def T(c, frag, d=.3, end=False, nth=0):
    try: return c.wf(frag, end, nth)
    except KeyError: return d
def cam(c, z0=1.0, z1=1.06, fx=W/2, fy=H/2, lt=0):
    c.cam = [z0 + (z1 - z0)*ease(lt/max(1, c.T)), fx, fy]

# ================================================================== INTRO
def i0(img, c, lt):
    bg(img, "storm", lt)
    tr = T(c, "rayos")
    p = mk(**idle(lt), t=lt, eyes="wide" if lt > tr else "open", spike=1 if lt > tr else 0, hat_on=lt <= tr, mouth="o" if lt > tr else "smile", soot=1 if lt > tr else 0)
    if lt > tr: p.update(af=(2.6, .2), ab=(-2.6, -.2))
    head, _ = draw_fig(img, ROY, p, 960, 1180, sc=.95)
    lightning(img, 1100, -50, head[0], head[1] - 60, lt, tr, .5)
    zap(img, c, lt, tr, head)
    tally(img, 7 if lt > tr + .3 else 0)
    cam(c, 1.02, 1.1, 960, 560, lt)
def i1(img, c, lt):
    bg(img, "sea_night", lt)
    tt = T(c, "Titanic"); tg = T(c, "gemelos")
    put(img, liner("olympic", .55), 560, 520, rot=-6 if lt > tt else 0)
    if lt > tg:
        put(img, liner("olympic", .32), 1300, 470, sc=pop(lt, tg)); put(img, liner("britannic", .32), 1650, 520, sc=pop(lt, tg + .2))
    draw_fig(img, VIO, mk(**idle(lt), t=lt, mouth="o" if lt > tt else "smile"), 960, 1150, sc=.8)
    show_label(img, lt, tt, "TITANIC", 560, 230, size=110, rot=-3)
    show_label(img, lt, tg, "+ SUS 2 GEMELOS", 1460, 250, fg=(30, 30, 36), size=80, rot=3)
def i2(img, c, lt):
    bg(img, "city", lt)
    tb = T(c, "bombas")
    for k, x in enumerate((420, 1500)):
        t0 = tb + k*.35
        if lt > t0:
            g = Image.new("RGBA", (W, H)); ImageDraw.Draw(g).ellipse((x - 260, 260, x + 260, 780), fill=(255, 240, 200, int(200*min(1, (lt - t0)/.3))))
            img.alpha_composite(g.filter(ImageFilter.GaussianBlur(60)))
    draw_fig(img, YAM_B, mk(**idle(lt), t=lt, eyes="wide", mouth="o" if lt > tb else "flat"), 960, 1180, sc=.9)
    show_label(img, lt, tb, "× 2 BOMBAS ATÓMICAS", 960, 200, size=96, rot=-2)
I0 = lambda c: [(T(c, "rayos"), "thunder", .9), (T(c, "rayos"), "zap", .6)]
I1 = lambda c: [(T(c, "Titanic"), "boom_soft", .6), (T(c, "gemelos"), "pop"), (T(c, "gemelos") + .2, "pop")]
I2 = lambda c: [(T(c, "bombas"), "boom", .7), (T(c, "bombas") + .35, "boom", .6)]

def i3(img, c, lt):
    bg(img, "dark", lt)
    keys = ["roy", "jul", "vio", "ves", "yam"]; tc = T(c, "cinco")
    for i, k in enumerate(keys):
        put(img, medallion(k), 260 + i*350, 500, sc=.85*pop(lt, tc + i*.15, .35))
    show_label(img, lt, T(c, "muerte"), "LA MUERTE NO PUDO CON ELLOS", 960, 850, size=96, rot=-1)
def i4(img, c, lt):
    bg(img, "dark", lt)
    for i, k in enumerate(["roy", "jul", "vio", "ves", "yam"]): put(img, medallion(k), 260 + i*350, 500, sc=.85)
    show_stamp(img, lt, T(c, "comprobadas"), 960, 520, "100% REALES")
def i5(img, c, lt):
    bg(img, "dark", lt)
    tn = T(c, "uno")
    for i, k in enumerate(["roy", "jul", "vio", "ves", "yam"]):
        a = 1 if i != 4 else 1 - clamp((lt - tn)/.3)
        put(img, medallion(k), 260 + i*350, 500, sc=.85, alpha=max(.15, a) if i == 4 else (1 - .7*clamp((lt - tn)/.3)))
    if lt > tn:
        put(img, label("?", (255, 255, 255), 200, bg=(206, 50, 40), rot=6), 1660, 500, sc=pop(lt, tn))
        show_label(img, lt, tn + .1, "LA Nº 1 ES IMPOSIBLE", 960, 860, size=100, rot=-2)
def i6(img, c, lt):
    bg(img, "gold", lt)
    put(img, label("5 PERSONAS QUE", (30, 30, 36), 130, rot=-2), 960, 330, sc=pop(lt, .1, .4))
    put(img, label("LA MUERTE NO PUDO MATAR", (206, 50, 40), 150, rot=1), 960, 540, sc=pop(lt, .4, .4))
    put(img, label("HISTORIAS REALES", (255, 255, 255), 70, bg=(30, 30, 36), rot=-1), 960, 760, sc=pop(lt, .9, .3))
I3 = lambda c: [(T(c, "cinco") + i*.15, "pop", .6) for i in range(5)] + [(T(c, "muerte"), "pop")]
I4 = lambda c: [(T(c, "comprobadas"), "stamp")]
I5 = lambda c: [(T(c, "uno"), "riser:0.6", .6), (T(c, "uno") + .1, "pop")]
I6 = lambda c: [(0, "whoosh_long", .8), (.1, "pop"), (.4, "pop"), (.9, "ding", .7)]

# ================================================================== #5 ROY
def r0(img, c, lt): chapter(img, c, lt, 5, "Roy Sullivan", "El pararrayos humano", "roy", "storm")
def r1(img, c, lt):
    bg(img, "forest", lt, -120*ease(lt/c.T))
    k = ease(lt/1.6)
    draw_fig(img, ROY, mk(**(walk(lt) if k < 1 else idle(lt)), t=lt, mouth="grin" if k >= 1 else "smile"), lerp(300, 960, k), 1120, sc=.85)
    location = T(c, "Shenandoah")
    show_label(img, lt, .3, "GUARDA FORESTAL", 960, 200, fg=(30, 30, 36), size=90, rot=-2)
    show_label(img, lt, location, "SHENANDOAH · VIRGINIA, EE. UU.", 960, 330, size=72, rot=1)
def r2(img, c, lt):
    bg(img, "day", lt)
    head, _ = draw_fig(img, ROY, mk(**idle(lt), t=lt, eyes="wide", mouth="o" if lt > T(c, "encantaba") else "flat", look=(0, -1), brow=12), 960, 1120, sc=.85)
    put(img, stormcloud(), head[0] + math.sin(lt*3)*40, head[1] - 330, sc=pop(lt, T(c, "problema"), .4)*1.2)
    show_label(img, lt, T(c, "encantaba"), "A LOS RAYOS LES ENCANTABA", 960, 960, size=80, rot=-2) if False else None
def r3(img, c, lt):
    bg(img, "storm", lt)
    put(img, tower(), 1250, 940, anchor="b", sc=1.0)
    k = ease(lt/2.0)
    draw_fig(img, ROY, mk(**(walk(lt) if k < 1 else idle(lt)), t=lt, eyes="wide", mouth="flat"), lerp(300, 900, k), 1120, sc=.72)
    rain(img, lt, 80)
    show_label(img, lt, T(c, "novecientos"), "1942", 520, 220, size=140, rot=-3)
    show_label(img, lt, T(c, "pararrayos"), "¡SIN PARARRAYOS!", 1300, 200, size=90, rot=3)
def r4(img, c, lt):
    bg(img, "storm", lt)
    ta = T(c, "arder"); tr = T(c, "rayo"); tu = T(c, "uña")
    put(img, tower(), 1350, 940, anchor="b")
    if lt > ta:
        burst(img, 1350, 330, 160 + math.sin(lt*20)*10, 1, cols=((255, 190, 60), (240, 110, 40)), n=10, seed=int(lt*8))
    k = ease((lt - ta)/1.5) if lt > ta else 0
    hit = lt > tr
    p = mk(**(walk(lt, 2.6) if 0 < k < 1 else idle(lt)), t=lt, eyes="wide", mouth="o" if hit else "flat", spike=1 if hit else 0, hat_on=not hit)
    head, _ = draw_fig(img, ROY, p, lerp(1150, 650, k), 1120, sc=.72)
    lightning(img, 700, -40, lerp(1150, 650, k) + 20, 900, lt, tr)
    zap(img, c, lt, tr, (head[0], 900))
    rain(img, lt, 80)
    tally(img, 1 if hit else 0, lt, tr)
    show_label(img, lt, tu, "RAYO 1 · PERDIÓ UNA UÑA", 960, 200, size=84, rot=-2)
def strike_scene(img, c, lt, n, year, what, kind, setup):
    bg(img, kind, lt)
    tr = T(c, setup[0]) if setup[0] else c.T*.45
    hit = lt > tr
    head = setup[1](img, lt, hit)
    if head is not None:
        lightning(img, head[0] + 250, -40, head[0], head[1] - 40, lt, tr)
        zap(img, c, lt, tr, head)
    tally(img, n if hit else n - 1, lt, tr)
    show_label(img, lt, .15, year, 330, 200, size=130, rot=-3)
    show_label(img, lt, tr + .3, f"RAYO {n} · {what}", 1000, 330, size=84, rot=2)

def _r_truck(img, lt, hit):
    x = 960 + (0 if hit else (lt*-60 % 1)) ; put(img, truck(), 960 + math.sin(lt*30)*4*(not hit), 880, anchor="b")
    p = mk(eyes="spiral" if hit else "open", t=lt, mouth="wobble" if hit else "smile", spike=.5 if hit else 0, hat_on=not hit)
    spr, hp, _ = figure(ROY, p)
    head = spr.crop((int(hp[0] - 200), int(hp[1] - 260), int(hp[0] + 200), int(hp[1] + 160))).resize((240, 252))
    img.alpha_composite(head, (1030, 520)); return (1150, 640)
def _r_garden(img, lt, hit):
    put(img, bush(380, (90, 150, 80), 3), 400, 900, anchor="b"); put(img, bush(300, (80, 140, 70), 4), 1560, 900, anchor="b")
    p = mk(**idle(lt), t=lt, eyes="wide" if hit else "open", mouth="o" if hit else "smile", af=(.9, .4) if hit else (.16, -.12))
    head, _ = draw_fig(img, ROY, p, 960, 1120, sc=.78)
    return (head[0] + 90, head[1] + 150)
def _r_station(img, lt, hit):
    p = mk(**idle(lt), t=lt, eyes="wide" if hit else "open", mouth="o" if hit else "smile", spike=1 if hit else 0, hat_on=not hit)
    head, _ = draw_fig(img, ROY, p, 960, 1120, sc=.78)
    if hit:
        for i in range(5):
            f = 1 + .2*math.sin(lt*20 + i); x = head[0] - 80 + i*40
            ImageDraw.Draw(img, "RGBA").polygon([(x - 18, head[1] - 140), (x + 18, head[1] - 140), (x, head[1] - 140 - 70*f)], fill=(255, 150 + i*15, 40, 230))
    return head
def _r_ankle(img, lt, hit):
    p = mk(**idle(lt), t=lt, eyes="wide" if hit else "open", mouth="o" if hit else "smile", lf=(.6, -.6) if hit else (.1, -.05))
    head, _ = draw_fig(img, ROY, p, 960, 1120, sc=.78)
    return (960, 1000) if hit else head
def _r_fish(img, lt, hit):
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 820, W, H), fill=(60, 120, 170, 255))
    put(img, lifeboat(.9), 960, 900)
    p = mk(**idle(lt), t=lt, af=(2.3, .2), eyes="wide" if hit else "open", mouth="o" if hit else "smile", spike=1 if hit else 0, hat_on=not hit)
    head, hand = draw_fig(img, ROY, p, 900, 1060, sc=.7)
    d.line((hand[0], hand[1], hand[0] + 360, hand[1] - 260, hand[0] + 380, 900), fill=(60, 50, 40, 255), width=6)
    return head

def r5(img, c, lt):
    # 27 years nothing -> 1969 truck
    t69 = T(c, "sesenta")
    if lt < t69 - .2:
        bg(img, "day", lt)
        counter_label(img, lt, .2, t69 - .8, 1942, 1969, 960, 450, "{:d}", "", 200)
        show_label(img, lt, T(c, "veintisiete"), "27 AÑOS SIN NADA", 960, 720, fg=(30, 30, 36), size=96, rot=2)
        tally(img, 1)
    else:
        u = lt - t69 + .2
        class C2: pass
        strike_scene(img, c, lt, 2, "1969", "SIN CEJAS", "storm", ("rayo", _r_truck))
def r6(img, c, lt): strike_scene(img, c, lt, 3, "1970", "HOMBRO QUEMADO", "garden", ("tercero", _r_garden))
def r7(img, c, lt): strike_scene(img, c, lt, 4, "1972", "PELO EN LLAMAS", "office", ("cuarto", _r_station))
def r8(img, c, lt):
    bg(img, "day", lt, -400*ease(lt/c.T))
    x = 960 + math.sin(lt*14)*6
    put(img, truck(), x, 900, anchor="b")
    cx = lerp(200, 900, ease(lt/c.T))
    put(img, stormcloud(), cx, 280, sc=1.4, rot=math.sin(lt*4)*5)
    show_label(img, lt, T(c, "perseguía"), "¡LA NUBE LO PERSEGUÍA!", 1300, 200, size=84, rot=3)
    show_label(img, lt, .2, "1973", 330, 200, size=130, rot=-3)
    tally(img, 4)
def r9(img, c, lt): strike_scene(img, c, lt, 5, "1973", "OTRA VEZ EL PELO", "storm", ("rayo", _r_station))
def r10(img, c, lt): strike_scene(img, c, lt, 6, "1976", "TOBILLO", "forest", ("sexto", _r_ankle))
def r11(img, c, lt): strike_scene(img, c, lt, 7, "1977", "PECHO Y ESTÓMAGO", "storm", ("séptimo", _r_fish))
def r12(img, c, lt):
    bg(img, "gold", lt)
    p = mk(**idle(lt), t=lt, mouth="grin", spike=.8, hat_on=False, af=(2.6, .3), soot=1)
    draw_fig(img, ROY, p, 960, 1180, sc=.9)
    for i in range(7): put(img, _bicon(), 330 + i*210, 200, sc=1.1*pop(lt, i*.12, .3))
    show_stamp(img, lt, T(c, "sobrevivió"), 1450, 560, "SOBREVIVIÓ", (40, 140, 70))
def r13(img, c, lt):
    bg(img, "dark", lt); vignette(img, 120)
    put(img, certificate("RÉCORD GUINNESS", "7 RAYOS · ROY SULLIVAN"), 960, 520, sc=pop(lt, .1, .4), rot=math.sin(lt)*2)
def r14(img, c, lt):
    bg(img, "storm", lt)
    tr = T(c, "rayo")
    put(img, plane(.6), lerp(-300, 900, ease(lt/c.T)), 360)
    lightning(img, 1300, -50, lerp(-300, 900, ease(tr/c.T)) + 120, 360, lt, tr, .6)
    if lt > tr and lt - tr < .1: flash(img, .8)
    show_label(img, lt, T(c, "siguiente"), "¿QUÉ PASÓ DESPUÉS?", 960, 800, size=96, rot=-2)
R0 = lambda c: [(0, "thunder", .8), (.2, "pop"), (T(c, "roy") + .6, "pop")]
R1 = lambda c: [(.3, "pop"), (T(c, "Shenandoah"), "pop")]
R2 = lambda c: [(T(c, "problema"), "thunder", .5)]
R3 = lambda c: [(0, "rain:4", .5), (T(c, "novecientos"), "pop"), (T(c, "pararrayos"), "pop")]
R4 = lambda c: [(0, "rain:6", .4), (T(c, "arder"), "fire", .7), (T(c, "rayo"), "crack"), (T(c, "rayo"), "thunder", .8), (T(c, "uña"), "pop")]
def RS(word): return lambda c: [(T(c, word), "crack"), (T(c, word), "thunder", .7), (T(c, word) + .3, "pop"), (.15, "pop", .6)]
R5 = lambda c: [(.2, "tick:2.5", .5), (T(c, "veintisiete"), "pop"), (T(c, "rayo"), "crack"), (T(c, "rayo"), "thunder", .7)]
R8 = lambda c: [(0, "whoosh_long", .6), (T(c, "perseguía"), "pop"), (.2, "thunder", .4)]
R12 = lambda c: [(i*.12, "pop", .5) for i in range(7)] + [(T(c, "sobrevivió"), "stamp")]
R13 = lambda c: [(.1, "sparkle"), (.2, "ding", .6)]
R14 = lambda c: [(0, "wind:4", .5), (T(c, "rayo"), "thunder", .8)]

# ================================================================== #4 JULIANE
def j0(img, c, lt): chapter(img, c, lt, 4, "Juliane Koepcke", "La chica que cayó del cielo", "jul", "jungle")
def j1(img, c, lt):
    bg(img, "sky", 0, -lt*120)
    put(img, plane(.7), 960, 520 + math.sin(lt*2)*10)
    put(img, calendar("24", "DIC", "1971"), 300, 300, sc=pop(lt, T(c, "Nochebuena")), rot=-5)
    show_label(img, lt, T(c, "diecisiete"), "JULIANE · 17 AÑOS", 1450, 230, fg=(30, 30, 36), size=80, rot=3)
    show_label(img, lt, T(c, "madre"), "CON SU MADRE", 1450, 360, size=70, rot=-2)
def j2(img, c, lt):
    bg(img, "jungle", lt)
    put(img, hut(), 1400, 900, anchor="b")
    draw_fig(img, DAD, mk(**idle(lt), t=lt, af=(2.5, .5)), 700, 1120, sc=.8)
    draw_fig(img, MOM, mk(**idle(lt, 2), t=lt), 1000, 1120, sc=.75, flip=True)
    show_label(img, lt, T(c, "zoólogos"), "PADRES ZOÓLOGOS", 960, 200, fg=(30, 30, 36), size=96, rot=-2)
    show_label(img, lt, T(c, "Amazonía"), "EN PLENA AMAZONÍA", 960, 330, size=80, rot=2)
def j3(img, c, lt):
    bg(img, "storm", lt)
    tr = T(c, "rayo")
    put(img, plane(.7), 960 + math.sin(lt*9)*8, 480 + math.sin(lt*7)*12)
    rain(img, lt, 90)
    lightning(img, 1300, -40, 1000, 470, lt, tr, .6)
    if tr <= lt < tr + .1: flash(img, .85)
    if lt > tr: c.shake = 14*max(0, 1 - (lt - tr)/.6)
    show_label(img, lt, T(c, "tormenta"), "TORMENTA", 400, 200, size=96, rot=-3)
def j4(img, c, lt):
    bg(img, "storm", lt)
    k = ease(lt/1.2)
    put(img, plane(.7, part="front"), 1100 + 160*k, 470 + 120*k, rot=-15*k)
    put(img, plane(.7, part="tail"), 820 - 160*k, 470 + 200*k, rot=20*k)
    if lt < .12: flash(img, .9)
    c.shake = 18*max(0, 1 - lt/.6)
    P = c.P("deb")
    if lt < 1/30: P.emit(960, 480, 40, (200, 700), (200, 200, 210, 255), 1.4, g=700, size=(6, 14))
    P.draw(img)
def j5(img, c, lt):
    bg(img, "sky", lt*1.4)
    sw = math.sin(lt*2)*6
    put(img, seat_row(), 960, 520, rot=sw)
    head, _ = draw_fig(img, JUL, mk(t=lt, eyes="wide", mouth="o", lf=(-1.2, 1.3), lb=(-1.1, 1.3), af=(2.8, .2), ab=(-2.8, -.2), brow=14, hair_style="long"), 960, 860, sc=.55)
    ImageDraw.Draw(img, "RGBA").rectangle((800, 640, 1120, 662), fill=(40, 40, 50, 255))
    speedlines(img, lt, 960, 540, .8)
    counter_label(img, lt, T(c, "metros") - .6, T(c, "metros") + .2, 0, 3000, 1550, 230, "{:,}", " M", 120)
    show_label(img, lt, T(c, "atada"), "ATADA AL ASIENTO", 420, 230, fg=(30, 30, 36), size=84, rot=-3)
def j6(img, c, lt):
    bg(img, "jungle", lt)
    tw = .2
    p = mk(**idle(lt), t=lt, eyes="open", mouth="flat", af=(.5, -1.2), look=(-.5, 0))
    draw_fig(img, JUL, p, 960, 1140, sc=.82)
    show_label(img, lt, T(c, "sola"), "SOLA EN LA SELVA", 960, 200, fg=(30, 30, 36), size=96, rot=-2)
    show_label(img, lt, T(c, "clavícula"), "CLAVÍCULA ROTA", 420, 420, size=70, rot=-3)
    show_label(img, lt, T(c, "corte"), "CORTE EN EL BRAZO", 1500, 420, size=70, rot=3)
    show_label(img, lt, T(c, "gafas"), "SIN GAFAS", 1500, 560, size=70, rot=-2)
def j7(img, c, lt):
    bg(img, "jungle", lt)
    draw_fig(img, JUL, mk(**idle(lt), t=lt, look=(-.6, -.6)), 500, 1140, sc=.78)
    th = T(c, "consejo")
    if lt > th:
        def dr(cv): cv.rect((0, 0, 900, 560), (255, 255, 255), 80)
        put(img, paper_sprite(900, 560, dr, border=4, texamt=6), 1260, 430, sc=pop(lt, th, .35))
        if lt > th + .3:
            draw_fig(img, DAD, mk(**talk(lt), t=lt), 1030, 760, sc=.5)
            d = ImageDraw.Draw(img, "RGBA"); k = clamp((lt - T(c, "agua"))/.8) if lt > T(c, "agua") else 0
            if k > 0: d.line([(1240 + i*18, 400 + 150*math.sin(i*.4)*.3 + i*8) for i in range(int(26*k))], fill=(80, 150, 220, 255), width=26)
            show_label(img, lt, T(c, "abajo"), "SIGUE EL AGUA", 1400, 600, size=70, rot=2)
def j8(img, c, lt):
    bg(img, "jungle", lt, -200*ease(lt/c.T))
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 900, W, H), fill=(80, 140, 190, 255))
    for i in range(4): d.line([(x, 920 + i*30 + math.sin(x/60 + lt*2 + i)*6) for x in range(0, W + 20, 20)], fill=(150, 200, 230, 200), width=4)
    draw_fig(img, JUL, mk(**walk(lt, 1.2), t=lt, mouth="flat"), 900, 1150, sc=.75)
    if lt > T(c, "caramelos"):
        for i, col in enumerate(((230, 80, 90), (90, 160, 230), (250, 200, 60))): put(img, candy(col), 1350 + i*120, 330, sc=pop(lt, T(c, "caramelos") + i*.12), rot=i*20)
    counter_label(img, lt, .2, c.T - .5, 1, 9, 330, 220, "DÍA {:d}", "", 100, (30, 30, 36))
def j9(img, c, lt):
    bg(img, "jungle", lt)
    draw_fig(img, JUL, mk(**walk(lt, 1.0), t=lt, eyes="angry", mouth="flat"), 960, 1150, sc=.8)
    show_label(img, lt, T(c, "infecta"), "HERIDA INFECTADA", 960, 200, fg=(30, 30, 36), size=90, rot=-2)
    show_label(img, lt, T(c, "sigue"), "Y AUN ASÍ, SIGUE", 960, 340, size=96, rot=2)
def j10(img, c, lt):
    bg(img, "jungle", lt)
    put(img, hut(), 1350, 900, anchor="b", sc=pop(lt, T(c, "cabaña")))
    draw_fig(img, JUL, mk(**idle(lt), t=lt, mouth="grin" if lt > T(c, "trabajadores") else "flat"), 800, 1150, sc=.78)
    tw = T(c, "trabajadores")
    if lt > tw:
        for i in range(2): draw_fig(img, WRK, mk(**idle(lt, i), t=lt, eyes="wide", mouth="o"), lerp(2300, 1250 + i*250, ease((lt - tw - i*.2)/.8)), 1150, sc=.72, flip=True)
    counter_label(img, lt, .2, T(c, "siguiente"), 10, 11, 330, 220, "DÍA {:d}", "", 100, (30, 30, 36))
def j11(img, c, lt):
    bg(img, "jungle", lt); img.alpha_composite(Image.new("RGBA", (W, H), (10, 20, 10, 110)))
    put(img, label("11 DÍAS", (206, 50, 40), 260, rot=-3), 960, 420, sc=pop(lt, .1, .4))
    show_label(img, lt, T(c, "sola"), "SOLA EN LA SELVA", 960, 720, fg=(30, 30, 36), size=110, rot=2)
def j12(img, c, lt):
    bg(img, "dark", lt)
    ts = T(c, "solo")
    dots_grid(img, lt, 92, .1, ts, cols=23, x0=340, y0=320, step=54, keep=50)
    show_label(img, lt, .1, "92 A BORDO", 960, 150, fg=(30, 30, 36), size=90, rot=-2)
    show_label(img, lt, ts + .2, "SOLO SOBREVIVIÓ ELLA", 960, 620, size=96, rot=2)
def j13(img, c, lt):
    bg(img, "jungle", lt); img.alpha_composite(Image.new("RGBA", (W, H), (10, 10, 40, 90)))
    tb = T(c, "bióloga"); tm = T(c, "murciélagos")
    L = dict(JUL); L.update(hair=(200, 200, 196), hat="ranger", hat_col=(200, 180, 130))
    draw_fig(img, L, mk(**idle(lt), t=lt, mouth="grin", af=(2.4, .4)), 960, 1140, sc=.82)
    if lt > tm:
        for i in range(6):
            a = lt*1.8 + i*1.05; put(img, bat(), 960 + math.cos(a)*(380 + i*30), 420 + math.sin(a*1.3)*160, sc=.9, rot=math.sin(lt*10 + i)*15)
    show_label(img, lt, tb, "HOY: BIÓLOGA", 420, 200, fg=(30, 30, 36), size=90, rot=-3)
    show_label(img, lt, tm, "ESTUDIA MURCIÉLAGOS", 1450, 200, size=80, rot=3)
J0 = lambda c: [(0, "fire", .3), (.2, "pop"), (T(c, "juliane") + .6, "pop")]
J1 = lambda c: [(0, "whoosh_long", .5), (T(c, "Nochebuena"), "pop"), (T(c, "diecisiete"), "pop"), (T(c, "madre"), "pop")]
J2 = lambda c: [(T(c, "zoólogos"), "pop"), (T(c, "Amazonía"), "pop")]
J3 = lambda c: [(0, "rain:5", .5), (T(c, "tormenta"), "thunder", .6), (T(c, "rayo"), "crack"), (T(c, "rayo"), "boom", .7)]
J4 = lambda c: [(0, "boom"), (0, "crack", .6), (.2, "wind:1.6", .8)]
J5 = lambda c: [(0, "wind:5", .9), (T(c, "atada"), "pop"), (T(c, "metros") - .6, "riser:0.8", .5)]
J6 = lambda c: [(T(c, "sola"), "pop"), (T(c, "clavícula"), "pop"), (T(c, "corte"), "pop"), (T(c, "gafas"), "pop")]
J7 = lambda c: [(T(c, "consejo"), "pop"), (T(c, "agua"), "sand", .6), (T(c, "abajo"), "ding", .6)]
J8 = lambda c: [(0, "rain:7", .25), (T(c, "caramelos"), "pop"), (T(c, "caramelos") + .12, "pop"), (T(c, "caramelos") + .24, "pop")]
J9 = lambda c: [(T(c, "infecta"), "pop"), (T(c, "sigue"), "thud", .6)]
J10 = lambda c: [(T(c, "cabaña"), "pop"), (T(c, "trabajadores"), "whoosh"), (T(c, "trabajadores") + .5, "ding", .6)]
J11 = lambda c: [(.1, "boom_soft", .6), (T(c, "sola"), "pop")]
J12 = lambda c: [(.1, "roll:1.0", .6), (T(c, "solo"), "ding", .6)]
J13 = lambda c: [(T(c, "bióloga"), "pop"), (T(c, "murciélagos"), "sparkle")]

# ================================================================== #3 VIOLET
def v0(img, c, lt): chapter(img, c, lt, 3, "Violet Jessop", "La insumergible", "vio", "sea_night")
def v1(img, c, lt):
    bg(img, "sea", lt)
    put(img, liner("olympic", .5), 1350, 520)
    draw_fig(img, VIO, mk(**idle(lt), t=lt, mouth="grin"), 600, 1140, sc=.82)
    show_label(img, lt, T(c, "Argentina"), "NACIÓ EN ARGENTINA", 1250, 200, fg=(30, 30, 36), size=84, rot=-2)
    show_label(img, lt, T(c, "camarera"), "CAMARERA DE BARCOS", 1250, 330, size=76, rot=2)
def v2(img, c, lt):
    bg(img, "sea", lt)
    put(img, liner("olympic", .85), 960 + math.sin(lt)*10, 560 + math.sin(lt*1.4)*6)
    show_label(img, lt, T(c, "once"), "1911", 330, 200, size=130, rot=-3)
    show_label(img, lt, T(c, "Olympic"), "OLYMPIC", 1400, 200, fg=(30, 30, 36), size=110, rot=2)
def v3(img, c, lt):
    bg(img, "sea", lt)
    tc = T(c, "chocó")
    k = ease((lt - tc + .8)/.8) if lt > tc - .8 else 0
    put(img, liner("olympic", .7), 1100, 560)
    put(img, warship(.7), lerp(-200, 560, k), 610)
    if lt > tc and lt - tc < .5: c.shake = 20*(1 - (lt - tc)/.5)
    if lt > tc: burst(img, 760, 560, 140, eout((lt - tc)/.25)*max(0, 1 - (lt - tc - .6)/.4), seed=5)
    show_label(img, lt, tc, "¡CHOQUE!", 760, 220, size=120, rot=-3)
    show_stamp(img, lt, T(c, "salvó"), 1400, 300, "SE SALVÓ", (40, 140, 70))
def v4(img, c, lt):
    bg(img, "sea", lt)
    put(img, liner("olympic", .5), 560, 520)
    tg = T(c, "gemelo")
    if lt > tg: put(img, liner("olympic", .5), 1400, 520, sc=pop(lt, tg, .4))
    show_label(img, lt, T(c, "insumergible"), "«INSUMERGIBLE»", 960, 200, size=110, rot=-2)
def v5(img, c, lt):
    bg(img, "sea_night", lt)
    put(img, liner("olympic", .9), 960, 560, sc=1 + .05*ease(lt/c.T))
    put(img, label("TITANIC", (255, 255, 255), 220, bg=(30, 30, 36), rot=-3), 960, 230, sc=pop(lt, T(c, "Titanic"), .4))
    vignette(img, 150)
def v6(img, c, lt):
    bg(img, "sea_night", lt)
    tc = T(c, "chocó")
    k = ease((lt - tc + 1.2)/1.2) if lt > tc - 1.2 else 0
    put(img, liner("olympic", .75), lerp(700, 960, k), 560)
    put(img, iceberg(1.0), 1560, 640, anchor="c")
    if lt > tc and lt - tc < .5: c.shake = 18*(1 - (lt - tc)/.5)
    show_label(img, lt, T(c, "catorce"), "14 ABRIL 1912", 400, 200, size=96, rot=-3)
    show_label(img, lt, tc, "ICEBERG", 1560, 220, fg=(30, 30, 36), size=110, rot=3)
def v7(img, c, lt):
    bg(img, "sea_night", lt)
    put(img, liner("olympic", .6), 1450, 470, rot=-8)
    tb = T(c, "dieciséis"); tbb = T(c, "bebé")
    p = mk(**idle(lt), t=lt, mouth="o" if lt > tbb else "flat", af=(1.2, 1.1) if lt > tbb else (.16, -.12), ab=(-1.0, -1.2) if lt > tbb else (-.16, .12))
    head, hand = draw_fig(img, VIO, p, 760, 1090 + math.sin(lt*2)*8, sc=.68)
    if lt > tbb: put(img, baby(), 760, head[1] + 200, sc=pop(lt, tbb))
    put(img, lifeboat(1.0), 760, 860 + math.sin(lt*2)*8)
    show_label(img, lt, tb, "BOTE Nº 16", 400, 200, size=96, rot=-3)
    show_label(img, lt, tbb, "¡UN BEBÉ EN BRAZOS!", 1300, 200, fg=(30, 30, 36), size=84, rot=2)
def v8(img, c, lt):
    bg(img, "sea", lt)
    draw_fig(img, VIO, mk(**idle(lt), t=lt, mouth="grin"), 960, 1140, sc=.82)
    show_stamp(img, lt, .1, 1450, 400, "SOBREVIVIÓ", (40, 140, 70))
    show_label(img, lt, T(c, "mar"), "…Y VOLVIÓ AL MAR", 450, 300, fg=(30, 30, 36), size=86, rot=-2)
def v9(img, c, lt):
    bg(img, "sea", lt)
    put(img, liner("britannic", .8), 1050, 540)
    draw_fig(img, VIO_N, mk(**idle(lt), t=lt), 260, 1140, sc=.7)
    show_label(img, lt, T(c, "enfermera"), "ENFERMERA", 450, 200, fg=(30, 30, 36), size=96, rot=-3)
    show_label(img, lt, T(c, "Britannic"), "BRITANNIC · BARCO HOSPITAL", 1250, 200, size=76, rot=2)
def v10(img, c, lt):
    bg(img, "sea", lt)
    tm = T(c, "mina"); th = T(c, "hundirse")
    tilt = 10*ease((lt - tm)/2.5) if lt > tm else 0
    put(img, liner("britannic", .8), 1050, 540 + tilt*8, rot=-tilt)
    if lt < tm: put(img, sea_mine(), lerp(400, 700, ease(lt/max(.1, tm))), 720)
    if lt > tm:
        burst(img, 700, 650, 220, eout((lt - tm)/.3)*max(0, 1 - (lt - tm - .9)/.5), seed=9)
        if lt - tm < .1: flash(img, .7)
        c.shake = 20*max(0, 1 - (lt - tm)/.6)
    show_label(img, lt, .1, "1916", 330, 200, size=130, rot=-3)
    show_label(img, lt, tm, "¡UNA MINA!", 1350, 200, size=110, rot=2)
def v11(img, c, lt):
    bg(img, "sea", lt)
    put(img, propeller(1.3), 1450, 640, rot=-lt*400)
    k = ease(lt/c.T)
    draw_fig(img, VIO_N, mk(**idle(lt), t=lt, eyes="wide", mouth="o", brow=14), lerp(500, 1000, k), 1040 + math.sin(lt*3)*10, sc=.6)
    put(img, lifeboat(.9), lerp(500, 1000, k), 820 + math.sin(lt*3)*10, rot=math.sin(lt*2)*4)
    show_label(img, lt, T(c, "hélices"), "¡HACIA LAS HÉLICES!", 700, 200, size=100, rot=-2)
def v12(img, c, lt):
    bg(img, "sea", lt)
    tj = T(c, "saltó"); tg = T(c, "golpeó")
    k = ease((lt - tj)/.8) if lt > tj else 0
    p = mk(t=lt, eyes="wide" if lt < tg else "spiral", mouth="o", af=(2.8, .1), ab=(-2.8, -.1))
    head, _ = draw_fig(img, VIO_N, p, lerp(800, 1100, k), lerp(900, 1180, k*k), sc=.7)
    if lt > tj + .7:
        burst(img, 1100, 700, 170, eout((lt - tj - .7)/.3)*max(0, 1 - (lt - tj - 1.3)/.4), cols=((200, 230, 250), (120, 180, 230)), seed=3)
    show_stamp(img, lt, T(c, "sobrevivió"), 960, 300, "SOBREVIVIÓ", (40, 140, 70))
def v13(img, c, lt):
    bg(img, "gold", lt)
    tc = T(c, "cepillo")
    draw_fig(img, VIO, mk(**idle(lt), t=lt, mouth="grin", af=(2.5, .3)), 600, 1140, sc=.82)
    if lt > tc: put(img, toothbrush(1.0), 1300, 520, sc=pop(lt, tc, .4), rot=20 + math.sin(lt*2)*5)
    show_label(img, lt, tc, "SU CEPILLO DE DIENTES", 1300, 200, size=90, rot=2)
def v14(img, c, lt):
    bg(img, "sea_night", lt)
    for i, (kind, nm) in enumerate((("olympic", "OLYMPIC"), ("olympic", "TITANIC"), ("britannic", "BRITANNIC"))):
        t0 = T(c, "Tres") + i*.3
        put(img, liner(kind, .38), 360 + i*600, 470, sc=pop(lt, t0, .3))
        show_label(img, lt, t0 + .1, nm, 360 + i*600, 660, fg=(30, 30, 36), size=60, rot=(-2, 2, -1)[i])
    put(img, medallion("vio"), 960, 220, sc=.6*pop(lt, T(c, "ella"), .35))
V0 = lambda c: [(0, "wind:3", .4), (.2, "pop"), (T(c, "violet") + .6, "pop")]
V1 = lambda c: [(T(c, "Argentina"), "pop"), (T(c, "camarera"), "pop")]
V2 = lambda c: [(T(c, "once"), "pop"), (T(c, "Olympic"), "pop"), (0, "wind:4", .3)]
V3 = lambda c: [(T(c, "chocó") - .8, "whoosh"), (T(c, "chocó"), "boom", .8), (T(c, "salvó"), "stamp")]
V4 = lambda c: [(T(c, "gemelo"), "pop"), (T(c, "insumergible"), "ding", .6)]
V5 = lambda c: [(T(c, "Titanic"), "boom_soft"), (T(c, "Titanic"), "ding", .5)]
V6 = lambda c: [(T(c, "catorce"), "pop"), (T(c, "chocó"), "crack", .7), (T(c, "chocó"), "boom_soft", .8)]
V7 = lambda c: [(T(c, "dieciséis"), "pop"), (T(c, "bebé"), "pop")]
V8 = lambda c: [(.1, "stamp"), (T(c, "mar"), "pop")]
V9 = lambda c: [(T(c, "enfermera"), "pop"), (T(c, "Britannic"), "pop")]
V10 = lambda c: [(.1, "pop"), (T(c, "mina"), "boom"), (T(c, "mina") + .3, "pop")]
V11 = lambda c: [(0, "rattle", .4), (T(c, "hélices"), "pop"), (.5, "riser:3", .4)]
V12 = lambda c: [(T(c, "saltó"), "whoosh"), (T(c, "saltó") + .7, "boom_soft", .6), (T(c, "golpeó"), "thud"), (T(c, "sobrevivió"), "stamp")]
V13 = lambda c: [(T(c, "cepillo"), "pop"), (T(c, "cepillo") + .2, "sparkle")]
V14 = lambda c: [(T(c, "Tres") + i*.3, "pop") for i in range(3)] + [(T(c, "ella"), "ding", .6)]

# ================================================================== #2 VESNA
def e0(img, c, lt): chapter(img, c, lt, 2, "Vesna Vulović", "10.000 metros sin paracaídas", "ves", "snow")
def e1(img, c, lt):
    bg(img, "sky", 0, -lt*100)
    put(img, plane(.55), 1400, 430)
    draw_fig(img, VES, mk(**idle(lt), t=lt, mouth="grin"), 560, 1140, sc=.82)
    put(img, calendar("26", "ENE", "1972"), 1000, 300, sc=pop(lt, T(c, "Veintiséis")), rot=-5)
    show_label(img, lt, T(c, "veintidós"), "AZAFATA · 22 AÑOS", 1400, 760, fg=(30, 30, 36), size=80, rot=2)
def e2(img, c, lt):
    bg(img, "office", lt)
    tc = T(c, "confundió")
    for i, x in enumerate((640, 1280)):
        L = dict(VES)
        if i: L.update(hair=(200, 150, 80))
        draw_fig(img, L, mk(**idle(lt, i), t=lt, eyes="wide" if (lt > tc and i == 0) else "open", mouth="o" if (lt > tc and i == 0) else "smile"), x, 1140, sc=.78, flip=bool(i))
        show_label(img, lt, .2 + i*.2, "VESNA", x, 250, fg=(30, 30, 36), size=80, rot=(-2, 2)[i])
    show_label(img, lt, tc, "¡LA CONFUNDIERON!", 960, 420, size=96, rot=-2)
def e3(img, c, lt):
    bg(img, "sky", lt*.3)
    te = T(c, "explosión")
    if lt < te:
        put(img, plane(.75), 960 + math.sin(lt)*20, 480)
        show_label(img, lt, T(c, "Checoslovaquia"), "SOBRE CHECOSLOVAQUIA", 960, 200, fg=(30, 30, 36), size=84, rot=-2)
        show_label(img, lt, T(c, "diez"), "+10.000 M", 400, 820, size=96, rot=-3)
    else:
        k = ease((lt - te)/1.2)
        put(img, plane(.75, part="front"), 1100 + 200*k, 480 + 160*k, rot=-18*k)
        put(img, plane(.75, part="tail"), 800 - 200*k, 480 + 220*k, rot=24*k)
        burst(img, 960, 480, 300, eout((lt - te)/.3)*max(0, 1 - (lt - te - .8)/.5), seed=11)
        if lt - te < .12: flash(img, .9)
        c.shake = 24*max(0, 1 - (lt - te)/.7)
def e4(img, c, lt):
    bg(img, "sky", lt*1.6)
    speedlines(img, lt, 960, 540, .9)
    put(img, plane(.6, part="tail"), 960 + math.sin(lt*3)*20, 520, rot=lt*30)
    counter_label(img, lt, .1, c.T - .2, 10160, 0, 1500, 220, "{:,}", " M", 130)
def e5(img, c, lt):
    bg(img, "snow", lt)
    put(img, plane(.6, part="tail"), 1300, 820, rot=30)
    tb = T(c, "Bruno")
    k = ease((lt - tb + .5)/1.4) if lt > tb - .5 else 0
    draw_fig(img, BRU, mk(**(walk(lt, 2.2) if 0 < k < 1 else idle(lt)), t=lt, eyes="wide", mouth="o"), lerp(-150, 760, k), 1140, sc=.78)
    show_label(img, lt, tb, "BRUNO HONKE", 600, 200, fg=(30, 30, 36), size=96, rot=-2)
    show_label(img, lt, T(c, "gritar"), "¡LA OYE GRITAR!", 1350, 330, size=86, rot=2)
def e6(img, c, lt):
    bg(img, "snow", lt)
    put(img, plane(.6, part="tail"), 1450, 820, rot=30)
    draw_fig(img, BRU, mk(**idle(lt), t=lt, af=(1.2, .8), ab=(-1.0, .6), mouth="flat"), 760, 1140, sc=.78)
    show_label(img, lt, T(c, "sanitario"), "EX SANITARIO DE GUERRA", 960, 200, fg=(30, 30, 36), size=84, rot=-2)
    show_label(img, lt, T(c, "vida"), "LA MANTUVO CON VIDA", 960, 330, size=84, rot=2)
def e7(img, c, lt):
    bg(img, "hospital", lt)
    put(img, bed(), 820, 820)
    L = dict(VES); L.update(bandage=True)
    spr, hp, _ = figure(L, mk(eyes="sleep" if lt < T(c, "coma") + 1.5 else "open", t=lt))
    put(img, spr.rotate(90, expand=True), 800, 720, sc=.6)
    for i, (w, x, y, r) in enumerate((("CRÁNEO", 1500, 220, -3), ("PIERNAS", 1500, 360, 2), ("3 VÉRTEBRAS", 1500, 500, -2))):
        show_label(img, lt, T(c, ("cráneo", "piernas", "vértebras")[i]), w, x, y, size=78, rot=r)
    show_label(img, lt, T(c, "coma"), "DÍAS EN COMA", 420, 200, fg=(30, 30, 36), size=80, rot=-3)
def e8(img, c, lt):
    bg(img, "hospital", lt)
    k = ease(lt/c.T)
    draw_fig(img, VES, mk(**walk(lt, .9), t=lt, mouth="grin"), lerp(600, 1200, k), 1140, sc=.78)
    put(img, crutch(), lerp(600, 1200, k) - 120, 860, alpha=1 - k)
    show_label(img, lt, .1, "VOLVIÓ A CAMINAR", 960, 200, size=100, rot=-2)
def e9(img, c, lt):
    bg(img, "dark", lt)
    ts = T(c, "solo")
    dots_grid(img, lt, 28, .1, ts, cols=7, x0=660, y0=330, step=100, keep=13)
    show_label(img, lt, .1, "28 A BORDO", 960, 170, fg=(30, 30, 36), size=90, rot=-2)
    show_label(img, lt, ts + .2, "SOLO ELLA", 960, 800, size=110, rot=2)
def e10(img, c, lt):
    bg(img, "dark", lt)
    ti = T(c, "investigadores"); tg = T(c, "Guinness")
    if lt < tg - .2:
        for i in range(5): put(img, label("?", (255, 255, 255), 140, bg=(90, 90, 110), rot=(i - 2)*6), 420 + i*270, 500 + math.sin(lt*3 + i)*20, sc=pop(lt, ti + i*.1))
        show_label(img, lt, ti, "¿DESDE MENOS ALTURA?", 960, 220, fg=(30, 30, 36), size=90, rot=-2)
    else:
        put(img, certificate("RÉCORD GUINNESS", "CAÍDA MÁS ALTA SIN PARACAÍDAS"), 960, 520, sc=pop(lt, tg, .4))
def e11(img, c, lt):
    bg(img, "gold", lt)
    tp = T(c, "Paul")
    put(img, certificate("RÉCORD GUINNESS", "VESNA VULOVIĆ · 10.160 M"), 640, 520, sc=pop(lt, .1, .4), rot=-4)
    show_label(img, lt, T(c, "ochenta"), "1985", 640, 170, size=110, rot=-3)
    if lt > tp:
        put(img, guitar(), 1450, 500, sc=pop(lt, tp, .4), rot=-15)
        show_label(img, lt, tp, "PAUL McCARTNEY", 1400, 830, fg=(30, 30, 36), size=90, rot=2)
        show_label(img, lt, T(c, "Beatles"), "THE BEATLES", 1400, 950, size=70, rot=-2)
E0 = lambda c: [(0, "wind:3", .5), (.2, "pop"), (T(c, "vesna") + .6, "pop")]
E1 = lambda c: [(T(c, "Veintiséis"), "pop"), (T(c, "veintidós"), "pop"), (0, "whoosh_long", .4)]
E2 = lambda c: [(.2, "pop"), (.4, "pop"), (T(c, "confundió"), "ding", .6)]
E3 = lambda c: [(0, "wind:3", .4), (T(c, "Checoslovaquia"), "pop"), (T(c, "explosión"), "boom"), (T(c, "explosión"), "crack", .6)]
E4 = lambda c: [(0, "wind:4", 1.0), (.1, "riser:3", .4)]
E5 = lambda c: [(T(c, "Bruno"), "pop"), (T(c, "gritar"), "pop"), (0, "wind:5", .3)]
E6 = lambda c: [(T(c, "sanitario"), "pop"), (T(c, "vida"), "ding", .5)]
E7 = lambda c: [(T(c, "cráneo"), "pop"), (T(c, "piernas"), "pop"), (T(c, "vértebras"), "pop"), (T(c, "coma"), "beep")]
E8 = lambda c: [(.1, "pop"), (.4, "sparkle")]
E9 = lambda c: [(.1, "roll:0.6", .6), (T(c, "solo"), "ding", .6)]
E10 = lambda c: [(T(c, "investigadores"), "pop"), (T(c, "Guinness"), "sparkle")]
E11 = lambda c: [(.1, "pop"), (T(c, "Paul"), "pop"), (T(c, "Beatles"), "ding", .7)]

# ================================================================== #1 YAMAGUCHI
def y0(img, c, lt): chapter(img, c, lt, 1, "Tsutomu Yamaguchi", "Sobrevivió a dos bombas atómicas", "yam", "city")
def y1(img, c, lt):
    bg(img, "blue", lt)
    mx, my = 760, 560
    put(img, japan_map(), mx, my)
    N_ = (mx - 410 + 200, my - 350 + 540); H_ = (mx - 410 + 380, my - 350 + 470)
    tn = T(c, "Nagasaki"); th = T(c, "Hiroshima")
    if lt > tn: put(img, pin_spr((60, 120, 200)), N_[0], N_[1] - 50, sc=pop(lt, tn)); show_label(img, lt, tn, "NAGASAKI · SU CASA", N_[0] + 150, N_[1] + 150, fg=(30, 30, 36), size=56, rot=-2)
    if lt > th:
        dashed(img, N_, H_, ease((lt - th + .3)/.6), (255, 210, 60), 10)
        put(img, pin_spr(), H_[0], H_[1] - 50, sc=pop(lt, th)); show_label(img, lt, th, "HIROSHIMA · VIAJE DE TRABAJO", H_[0] + 120, H_[1] - 170, size=56, rot=2)
    draw_fig(img, YAM, mk(**idle(lt), t=lt), 1550, 1140, sc=.78)
    show_label(img, lt, .1, "AGOSTO 1945", 1500, 160, fg=(30, 30, 36), size=90, rot=-2)
def y2(img, c, lt):
    bg(img, "city", lt, -150*ease(lt/c.T))
    ta = T(c, "avión"); tp = T(c, "paracaídas")
    look = lt > ta
    draw_fig(img, YAM, mk(**(idle(lt) if look else walk(lt)), t=lt, look=(.5, -1) if look else (0, 0), tilt=-.1 if look else 0, mouth="o" if lt > tp else "smile"), 700, 1140, sc=.78)
    if lt > ta - .3:
        px = lerp(1900, 900, ease((lt - ta + .3)/3)); put(img, plane(.25), px, 160)
    if lt > tp:
        for i in range(2):
            u = lt - tp; x = 1300 + i*90; y = 200 + u*40
            def dr(cv): cv.chord((0, 0, 100, 80), 180, 360, (250, 250, 250)); cv.line([(5, 40), (50, 110)], (90, 90, 90), 3); cv.line([(95, 40), (50, 110)], (90, 90, 90), 3); cv.rect((42, 104, 58, 124), (90, 90, 100))
            put(img, paper_sprite(100, 126, dr, border=3), x, y + math.sin(lt*2 + i)*8, sc=pop(lt, tp + i*.2))
def y3(img, c, lt):
    bg(img, "city", lt)
    g = Image.new("RGBA", (W, H)); ImageDraw.Draw(g).ellipse((W/2 - 900*eout(lt/1.2), 300 - 600*eout(lt/1.2), W/2 + 900*eout(lt/1.2), 300 + 600*eout(lt/1.2)), fill=(255, 250, 230, 255))
    img.alpha_composite(g.filter(ImageFilter.GaussianBlur(80)))
    flash(img, max(0, .95 - lt*.35))
def y4(img, c, lt):
    bg(img, "city", lt)
    img.alpha_composite(Image.new("RGBA", (W, H), (255, 200, 120, 60)))
    g = Image.new("RGBA", (W, H)); ImageDraw.Draw(g).ellipse((1150, 80, 1750, 680), fill=(255, 240, 200, 200)); img.alpha_composite(g.filter(ImageFilter.GaussianBlur(70)))
    show_label(img, lt, T(c, "primera"), "1ª BOMBA ATÓMICA", 600, 220, fg=(30, 30, 36), size=96, rot=-2)
    show_label(img, lt, T(c, "kilómetros"), "ÉL, A 3 KM", 600, 380, size=110, rot=2)
    draw_fig(img, YAM, mk(**idle(lt), t=lt, eyes="wide", mouth="o", look=(1, -.5)), 500, 1140, sc=.7)
def y5(img, c, lt):
    bg(img, "city", lt); img.alpha_composite(Image.new("RGBA", (W, H), (120, 110, 100, 90)))
    k = ease(lt/.4)
    L = YAM_B if lt > T(c, "quemaduras") else YAM
    spr, hp, _ = figure(L, mk(eyes="spiral", mouth="wobble", t=lt))
    put(img, spr.rotate(90*k, expand=True, resample=Image.BICUBIC), 900, lerp(560, 760, k), sc=.7)
    if lt < .4: c.shake = 20
    show_label(img, lt, T(c, "sordo"), "SORDO DE UN OÍDO", 1450, 220, fg=(30, 30, 36), size=80, rot=2)
    show_label(img, lt, T(c, "quemaduras"), "QUEMADURAS", 1450, 360, size=90, rot=-2)
def y6(img, c, lt):
    tt = T(c, "tren")
    if lt < tt - .2:
        bg(img, "night", lt)
        draw_fig(img, YAM_B, mk(t=lt, eyes="sleep", mouth="flat", **{k: v for k, v in idle(lt).items() if k != "blink"}), 960, 1140, sc=.72)
        show_label(img, lt, T(c, "refugio"), "NOCHE EN UN REFUGIO", 960, 200, fg=(30, 30, 36), size=90, rot=-2)
    else:
        bg(img, "day", lt, -(lt - tt)*600)
        d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 760, W, 790), fill=(110, 110, 120, 255))
        put(img, train_l(), lerp(-600, 1100, ease((lt - tt)/2.5)), 650)
        show_label(img, lt, T(c, "Nagasaki"), "DE VUELTA A NAGASAKI", 960, 200, size=96, rot=2)
def y7(img, c, lt):
    bg(img, "office", lt)
    put(img, desk_l(), 1250, 1000, anchor="b")
    draw_fig(img, BOSS, mk(**idle(lt, 2), t=lt, mouth="flat", look=(-1, 0)), 1300, 1000, sc=.65, flip=True)
    p = mk(**talk(lt), t=lt) if lt > T(c, "cuenta") else mk(**idle(lt), t=lt)
    draw_fig(img, YAM_B, p, 620, 1140, sc=.78)
    show_label(img, lt, T(c, "nueve"), "9 DE AGOSTO", 420, 200, fg=(30, 30, 36), size=90, rot=-3)
    show_bubble(img, lt, T(c, "sola"), "¡Una sola bomba!", 820, 330, 56)
def y8(img, c, lt):
    bg(img, "office", lt)
    put(img, desk_l(), 1250, 1000, anchor="b")
    draw_fig(img, BOSS, mk(**talk(lt), t=lt, eyes="angry"), 1300, 1000, sc=.65, flip=True)
    draw_fig(img, YAM_B, mk(**idle(lt), t=lt, mouth="sad"), 620, 1140, sc=.78)
    show_bubble(img, lt, T(c, "loco"), "¡Estás loco!", 1250, 300, 64)
def y9(img, c, lt):
    bg(img, "office", lt)
    tf = T(c, "destello")
    put(img, desk_l(), 1250, 1000, anchor="b")
    draw_fig(img, BOSS, mk(**idle(lt), t=lt, eyes="wide" if lt > tf else "open", mouth="o" if lt > tf else "flat"), 1300, 1000, sc=.65, flip=True)
    draw_fig(img, YAM_B, mk(**idle(lt), t=lt, eyes="wide" if lt > tf else "open", mouth="o" if lt > tf else "flat", look=(1, -.4)), 620, 1140, sc=.78)
    if lt > tf: flash(img, max(0, .95 - (lt - tf)*.5))
def y10(img, c, lt):
    bg(img, "city", lt)
    img.alpha_composite(Image.new("RGBA", (W, H), (255, 200, 120, 60)))
    g = Image.new("RGBA", (W, H)); ImageDraw.Draw(g).ellipse((200, 100, 800, 700), fill=(255, 240, 200, 200)); img.alpha_composite(g.filter(ImageFilter.GaussianBlur(70)))
    show_label(img, lt, T(c, "segunda"), "2ª BOMBA · NAGASAKI", 1300, 220, fg=(30, 30, 36), size=90, rot=2)
    show_label(img, lt, T(c, "kilómetros"), "OTRA VEZ, A 3 KM", 1300, 370, size=100, rot=-2)
def y11(img, c, lt):
    bg(img, "gold", lt)
    draw_fig(img, YAM_B, mk(**idle(lt), t=lt, mouth="smile"), 960, 1160, sc=.85)
    show_stamp(img, lt, T(c, "sobrevive"), 1450, 420, "SOBREVIVE", (40, 140, 70))
def y12(img, c, lt):
    bg(img, "office", lt)
    L = dict(YAM); L.update(hair=(200, 200, 200), glasses=True, lapels=(60, 60, 70), shirt=(70, 70, 80), shirt_d=(56, 56, 64), tie=(40, 60, 120), collar=(240, 240, 240), belt=None)
    draw_fig(img, L, mk(**talk(lt), t=lt), 900, 1140, sc=.8)
    put(img, podium(), 1080, 1000, anchor="b")
    show_label(img, lt, T(c, "nunca"), "«NUNCA MÁS»", 960, 200, size=110, rot=-2)
def y13(img, c, lt):
    bg(img, "dark", lt); vignette(img, 120)
    put(img, certificate("JAPÓN · 2009", "SUPERVIVIENTE DE LAS 2 BOMBAS"), 960, 500, sc=pop(lt, T(c, "dos"), .4))
    show_label(img, lt, T(c, "único"), "EL ÚNICO RECONOCIDO", 960, 860, size=96, rot=-2)
def y14(img, c, lt):
    bg(img, "dark", lt); vignette(img, 150)
    put(img, medallion("yam", (220, 220, 220)), 960, 450, sc=1.2*pop(lt, .1, .5))
    show_label(img, lt, T(c, "diez"), "1916 – 2010 · 93 AÑOS", 960, 820, fg=(30, 30, 36), size=90, rot=-1)
Y0 = lambda c: [(0, "boom_soft", .5), (.2, "pop"), (T(c, "tsutomu") + .6, "pop")]
Y1 = lambda c: [(.1, "pop"), (T(c, "Nagasaki"), "pop"), (T(c, "Hiroshima"), "pop")]
Y2 = lambda c: [(T(c, "avión") - .3, "whoosh_long", .5), (T(c, "paracaídas"), "pop", .6)]
Y3 = lambda c: [(0, "boom"), (0, "crack", .6), (.4, "wind:2", .6)]
Y4 = lambda c: [(T(c, "primera"), "pop"), (T(c, "kilómetros"), "thud", .6)]
Y5 = lambda c: [(0, "thud"), (T(c, "sordo"), "beep"), (T(c, "quemaduras"), "pop")]
Y6 = lambda c: [(T(c, "refugio"), "pop"), (T(c, "tren"), "whoosh_long", .7), (T(c, "Nagasaki"), "pop")]
Y7 = lambda c: [(T(c, "nueve"), "pop"), (T(c, "sola"), "pop")]
Y8 = lambda c: [(T(c, "loco"), "pop")]
Y9 = lambda c: [(T(c, "destello") - .6, "riser:0.6", .6), (T(c, "destello"), "boom")]
Y10 = lambda c: [(T(c, "segunda"), "pop"), (T(c, "kilómetros"), "thud", .6)]
Y11 = lambda c: [(T(c, "sobrevive"), "stamp"), (T(c, "sobrevive") + .2, "sparkle")]
Y12 = lambda c: [(T(c, "nunca"), "ding", .6)]
Y13 = lambda c: [(T(c, "dos"), "sparkle"), (T(c, "único"), "pop")]
Y14 = lambda c: [(.1, "ding", .4), (T(c, "diez"), "pop")]

# ================================================================== OUTRO
def o0(img, c, lt):
    bg(img, "dark", lt)
    keys = ["roy", "jul", "vio", "ves", "yam"]; words = ["Siete", "caída", "barcos", "Diez", "bombas"]
    labs = ["7 RAYOS", "3 KM DE CAÍDA", "3 NAUFRAGIOS", "10.160 M", "2 BOMBAS"]
    for i, k in enumerate(keys):
        t0 = T(c, words[i]); put(img, medallion(k), 260 + i*350, 460, sc=.8*pop(lt, t0, .3))
        show_label(img, lt, t0 + .1, labs[i], 260 + i*350, 720, fg=(30, 30, 36) if i % 2 else (206, 50, 40), size=48, rot=(-3, 3)[i % 2])
def o1(img, c, lt):
    bg(img, "gold", lt)
    put(img, label("LA MUERTE NO PUDO CON ELLOS", (206, 50, 40), 120, rot=-2), 960, 460, sc=pop(lt, .1, .4))
def o2(img, c, lt):
    bg(img, "dark", lt)
    for i, k in enumerate(["roy", "jul", "vio", "ves", "yam"]): put(img, medallion(k), 260 + i*350, 420, sc=.75, rot=math.sin(lt*2 + i)*4)
    show_label(img, lt, T(c, "cuál"), "¿CUÁL ES LA MÁS INCREÍBLE?", 960, 720, size=96, rot=-2)
    show_bubble(img, lt, T(c, "comentarios"), "Te leo en los comentarios 👇".replace(" 👇", ""), 960, 160, 56)
def o3(img, c, lt):
    bg(img, "gold", lt)
    ts = T(c, "suscríbete")
    endk = clamp((lt - (c.T - 7))/.4)
    if endk >= 1:
        img.alpha_composite(Image.new("RGBA", (W, H), (10, 10, 20, 200)))
        def card(cv): cv.rect((0, 0, 560, 320), (30, 30, 36), 24); cv.text((280, 160), "▶ MÁS HISTORIAS", anton(60), (255, 255, 255), anchor="mm")
        put(img, paper_sprite(560, 320, card), 640, 520); put(img, paper_sprite(560, 320, card), 1280, 520)
        put(img, label("¡NOS VEMOS EN LA PRÓXIMA!", (30, 30, 36), 60, rot=-1), 960, 200)
        return
    put(img, subscribe_btn(on=lt > ts + 1.0), 960, 440, sc=pop(lt, ts - .3, .4)*(1 + .06*math.sin(lt*6)))
    put(img, bell(), 1360, 440, sc=pop(lt, ts + 1.2, .3), rot=math.sin(lt*14)*12*clamp(1 - (lt - ts - 1.2)/1.5))
    put(img, label("HISTORIAS REALES QUE PARECEN MENTIRA", (30, 30, 36), 64, rot=-1), 960, 700, sc=pop(lt, T(c, "historias"), .3))
    if lt > c.T - 7:
        k = pop(lt, c.T - 7, .4)
        def card(cv): cv.rect((0, 0, 560, 320), (30, 30, 36), 24); cv.text((280, 160), "▶ MÁS HISTORIAS", anton(60), (255, 255, 255), anchor="mm")
        img.alpha_composite(Image.new("RGBA", (W, H), (10, 10, 20, int(200*k))))
        put(img, paper_sprite(560, 320, card), 640, 520, sc=k); put(img, paper_sprite(560, 320, card), 1280, 520, sc=k)
O0 = lambda c: [(T(c, w), "pop", .7) for w in ["Siete", "caída", "barcos", "Diez", "bombas"]]
O1 = lambda c: [(.1, "boom_soft", .6), (.1, "pop")]
O2 = lambda c: [(T(c, "cuál"), "pop"), (T(c, "comentarios"), "pop")]
O3 = lambda c: [(T(c, "suscríbete") - .3, "pop"), (T(c, "suscríbete") + 1.0, "ding"), (T(c, "suscríbete") + 1.2, "rattle", .4), (T(c, "historias"), "pop")]

def S(beat, draw, sfx=None, cut="punch", at=None):
    d = dict(beat=beat, draw=draw, sfx=sfx or (lambda c: []), cut=cut)
    if at is not None: d["at"] = at
    return d

SHOTS = [S(0, i0, I0, "none"), S(1, i1, I1), S(2, i2, I2), S(3, i3, I3), S(4, i4, I4), S(5, i5, I5), S(6, i6, I6, "white"),
         S(7, r0, R0, "flash"), S(8, r1, R1), S(9, r2, R2), S(10, r3, R3), S(11, r4, R4), S(12, r5, R5), S(13, r6, RS("tercero")),
         S(14, r7, RS("cuarto")), S(15, r8, R8), S(16, r9, RS("rayo")), S(17, r10, RS("sexto")), S(18, r11, RS("séptimo")), S(19, r12, R12),
         S(20, r13, R13), S(21, r14, R14),
         S(22, j0, J0, "flash"), S(23, j1, J1), S(24, j2, J2), S(25, j3, J3), S(26, j4, J4), S(27, j5, J5), S(28, j6, J6), S(29, j7, J7),
         S(30, j8, J8), S(31, j9, J9), S(32, j10, J10), S(33, j11, J11), S(34, j12, J12), S(35, j13, J13),
         S(36, v0, V0, "flash"), S(37, v1, V1), S(38, v2, V2), S(39, v3, V3), S(40, v4, V4), S(41, v5, V5), S(42, v6, V6), S(43, v7, V7),
         S(44, v8, V8), S(45, v9, V9), S(46, v10, V10), S(47, v11, V11), S(48, v12, V12), S(49, v13, V13), S(50, v14, V14),
         S(51, e0, E0, "flash"), S(52, e1, E1), S(53, e2, E2), S(54, e3, E3), S(55, e4, E4), S(56, e5, E5), S(57, e6, E6), S(58, e7, E7),
         S(59, e8, E8), S(60, e9, E9), S(61, e10, E10), S(62, e11, E11),
         S(63, y0, Y0, "flash"), S(64, y1, Y1), S(65, y2, Y2), S(66, y3, Y3, "none"), S(67, y4, Y4), S(68, y5, Y5), S(69, y6, Y6), S(70, y7, Y7),
         S(71, y8, Y8), S(72, y9, Y9), S(73, y10, Y10), S(74, y11, Y11), S(75, y12, Y12), S(76, y13, Y13), S(77, y14, Y14),
         S(78, o0, O0, "flash"), S(79, o1, O1), S(80, o2, O2), S(81, o3, O3)]
