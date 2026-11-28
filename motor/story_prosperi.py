from engine import *
from chars import *
from props import *
from lprops import plane, bat
from extra import pepe_finale, FINSFX
import os
COVER = os.environ.get("NOCAP") == "1"

MAU = dict(DEF_LOOK); MAU.update(hat="cap", hat_col=(236, 236, 230), shirt=(240, 120, 40), shirt_d=(210, 96, 30), pants=(60, 62, 74), hair=(50, 40, 34),
                                 skin=(226, 180, 140), belt=None, collar=None, mustache=True, boot=(220, 220, 220))
MAU_T = dict(MAU); MAU_T.update(shirt=(214, 120, 70), shirt_d=(186, 100, 56), beard=True, hat=None, hair_style="short")
RUN2 = dict(DEF_LOOK); RUN2.update(hat="cap", hat_col=(40, 90, 160), shirt=(60, 140, 200), shirt_d=(46, 116, 170), pants=(40, 40, 50), belt=None, collar=None, boot=(240, 240, 240))
RUN3 = dict(RUN2); RUN3.update(hat_col=(200, 50, 60), shirt=(240, 200, 60), shirt_d=(210, 170, 40), hair=(180, 140, 90))
GIRL = dict(DEF_LOOK); GIRL.update(hair_style="long", hair=(30, 22, 20), dress=(200, 70, 90), shirt=(200, 70, 90), shirt_d=(170, 56, 76), belt=None, collar=None,
                                   skin=(176, 120, 84), cheeks=True, boot=(110, 70, 40))
TUA = dict(DEF_LOOK); TUA.update(hair_style="curly", hair=(36, 60, 130), dress=(40, 70, 150), shirt=(40, 70, 150), shirt_d=(30, 54, 120), belt=None, collar=None,
                                 skin=(150, 100, 70), beard=True, cheeks=False, boot=(90, 60, 40))
SAND = ((236, 196, 130), (222, 176, 106), (206, 156, 88))

# ------------------------------------------------------------------ sprites
@cached
def shrine(w=560):
    h = int(w*.9)
    def dr(c):
        wall = (246, 240, 226); sh = (222, 212, 190)
        c.rect((40, h*.38, w - 40, h), wall, 8); c.chord((w*.2, h*.02, w*.8, h*.62), 180, 360, wall)
        c.rect((w*.2, h*.3, w*.8, h*.4), sh); c.rect((w*.4, h*.62, w*.6, h), (70, 56, 46), 30)
        c.rect((w*.47, 0, w*.53, h*.06), (200, 170, 90)); c.rect((w - 140, h*.5, w - 80, h*.62), (70, 56, 46), 10)
        c.rect((40, h*.82, w - 40, h), (212, 196, 170))
    return paper_sprite(w, h, dr)

@cached
def goat(col=(240, 236, 226), seed=1):
    def dr(c):
        c.ell((40, 60, 230, 150), col); c.ell((190, 20, 270, 90), col); c.poly([(214, 26), (196, -10 + 20), (226, 22)], (90, 70, 50))
        c.poly([(240, 24), (250, 6), (256, 28)], (90, 70, 50)); c.circ(246, 50, 6, (40, 30, 30)); c.poly([(250, 80), (262, 110), (240, 90)], (200, 190, 180))
        for x in (70, 100, 170, 200): c.rect((x, 130, x + 18, 200), tuple(int(v*.8) for v in col), 6)
        c.poly([(40, 80), (10, 60), (30, 100)], col)
    return paper_sprite(280, 210, dr, seed=seed)

@cached
def bottle(full=0.6):
    def dr(c):
        c.rect((40, 0, 80, 30), (60, 120, 190), 6); c.rect((20, 30, 100, 300), (210, 230, 240), 26)
        c.rect((24, 300 - 266*full, 96, 296), (240, 210, 60), 22); c.rect((20, 130, 100, 180), (60, 120, 190))
    return paper_sprite(120, 300, dr)

def bat_hand(c, h):
    x, y = h
    c.poly([(x, y - 10), (x - 60, y - 50), (x - 46, y - 10), (x - 60, y + 20), (x - 14, y + 6)], (40, 30, 40))
    c.poly([(x, y - 10), (x + 60, y - 50), (x + 46, y - 10), (x + 60, y + 20), (x + 14, y + 6)], (40, 30, 40)); c.circ(x, y - 4, 16, (50, 40, 50))

def bottle_hand(c, h):
    x, y = h; c.rect((x - 22, y - 90, x + 22, y + 30), (210, 230, 240), 16); c.rect((x - 19, y - 40, x + 19, y + 27), (240, 210, 60), 14)
    c.rect((x - 10, y - 108, x + 10, y - 88), (60, 120, 190), 4)

# ------------------------------------------------------------------ helpers
def wk(lt, speed=1.7, amp=1.0, **kw):
    p = mk(**walk(lt, speed, amp)); p.update(kw); return p

def desert(img, lt, pan=0, sky=((250, 196, 110), (255, 238, 196)), sun=True, sun_xy=(820, 880)):
    img.alpha_composite(grad(*sky))
    if sun:
        g = Image.new("RGBA", (W, H)); d = ImageDraw.Draw(g); x, y = sun_xy
        d.ellipse((x - 170, y - 170, x + 170, y + 170), fill=(255, 240, 180, 120)); d.ellipse((x - 110, y - 110, x + 110, y + 110), fill=(255, 250, 220, 255))
        img.alpha_composite(g.filter(ImageFilter.GaussianBlur(4)))
    put(img, hills(SAND[0], 1250, 160, 4, .6, 71), W/2 + pan*.25, H/2)
    put(img, hills(SAND[1], 1450, 130, 3, 2.0, 72), W/2 + pan*.5, H/2)
    put(img, hills(SAND[2], 1700, 90, 3, 1.1, 73), W/2 + pan*1.0, H/2)

def heat(img, lt, a=40):
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(6):
        y = 1150 + i*40
        d.line([(x, y + math.sin(x/40 + lt*5 + i)*6) for x in range(0, W + 20, 20)], fill=(255, 255, 255, a), width=3)

def storm(img, lt, a=1.0, seed=3):
    img.alpha_composite(Image.new("RGBA", (W, H), (190, 130, 70, int(150*a))))
    r = random.Random(seed); d = ImageDraw.Draw(img, "RGBA")
    for _ in range(140):
        x0, y, v, L = r.uniform(0, W*1.5), r.uniform(0, H), r.uniform(1400, 2400), r.uniform(60, 200)
        x = (x0 - lt*v) % (W + 400) - 200; yy = y + math.sin(lt*3 + x0)*20
        d.line((x, yy, x + L, yy - L*.1), fill=(240, 200, 140, int(170*a)), width=int(r.uniform(3, 8)))

def flying_bats(img, lt, n=7, cx=540, cy=1000, R=320, seed=1):
    r = random.Random(seed)
    for i in range(n):
        ph = r.uniform(0, 6.28); sp = r.uniform(1.2, 2.2); rr = R*r.uniform(.5, 1.1)
        x = cx + math.cos(lt*sp + ph)*rr; y = cy + math.sin(lt*sp*1.3 + ph)*rr*.45
        flap = abs(math.sin(lt*14 + i))
        put(img, bat(), x, y, sc=.7*r.uniform(.7, 1.1)*(0.6 + .4*flap) if False else .7, rot=math.sin(lt*14 + i)*14)

# ------------------------------------------------------------------ shots
def s0(img, c, lt):
    desert(img, lt, pan=-lt*30)
    heat(img, lt)
    flying_bats(img, lt, 6, 540, 1050, 380)
    draw_fig(img, MAU_T, wk(lt, 1.0, .7, t=lt, mouth="o", eyes="open", lean=.08, af=(.5, .8)), 540, 1830, sc=.9)
    if COVER: return
    tm = c.wf("murciélagos")
    show_label(img, lt, max(1.75, c.wf("sobrevivió")), "9 DÍAS PERDIDO", 540, 880, fg=(30, 30, 36), size=110, rot=-2)
    show_label(img, lt, max(2.0, tm), "¡COMIENDO MURCIÉLAGOS!", 540, 1030, size=96, rot=2)
    c.shake = 10*max(0, 1 - lt/.35)
    c.cam = [1.08 - .06*ease(lt/c.T), 540, 1000]
S0SFX = lambda c: [(0, "boom_soft"), (0, "wind:4", .5), (1.75, "pop"), (max(2.0, c.wf("murciélagos")), "stamp")]

def s1(img, c, lt):
    pan = -lt*120
    desert(img, lt, pan)
    for i, (L, dx) in enumerate(((RUN2, -320), (RUN3, 360))):
        draw_fig(img, L, mk(**walk(lt + i*.3, 2.2), t=lt), 540 + dx + math.sin(lt + i)*20, 1800 - i*30, sc=.62)
    draw_fig(img, MAU, mk(**walk(lt, 2.2), t=lt, mouth="smile"), 540, 1840, sc=.85)
    show_label(img, lt, .05, "MARRUECOS · 1994", 540, 780, fg=(30, 30, 36), size=96, rot=-2)
    tm = c.wf("Mauro"); tp = c.wf("policía"); ta = c.wf("Arenas")
    show_label(img, lt, tm, "MAURO PROSPERI", 540, 930, size=96, rot=2, t1=ta - .1)
    show_label(img, lt, tp, "POLICÍA ITALIANO", 540, 1070, fg=(30, 30, 36), size=74, rot=-1, t1=ta - .1)
    show_label(img, lt, ta, "MARATÓN DE LAS ARENAS", 540, 930, size=88, rot=-2)
    show_label(img, lt, c.wf("durísima"), "¡DURÍSIMA!", 540, 1080, fg=(30, 30, 36), size=90, rot=3)
    c.cam = [1.03, 540, 1000]
S1SFX = lambda c: [(.05, "pop"), (c.wf("Mauro"), "pop"), (c.wf("policía"), "pop"), (c.wf("Arenas"), "pop"), (c.wf("durísima"), "stamp")]

def s2(img, c, lt):
    ts = c.wf("tormenta")
    a = clamp((lt - ts + .4)/.6)
    desert(img, lt, -lt*40, sky=((230, 170, 100), (250, 220, 170)), sun=a < .5)
    draw_fig(img, MAU, wk(lt, 1.2, .6, t=lt, eyes="sleep" if a > .5 else "open", mouth="flat", lean=-.18*a - .02, af=(-1.2*a + .4*(1 - a), 2.2*a), tilt=-.1*a), 540, 1840, sc=.9)
    if a > 0: storm(img, lt, a)
    show_label(img, lt, ts, "TORMENTA DE ARENA", 540, 800, fg=(30, 30, 36), size=96, rot=-2)
    th = c.wf("horas")
    if lt > th - .5:
        put(img, clock(), 540, 1100, sc=pop(lt, th - .5)*.9); clock_hands(img, 540, 1100, (lt - th)*6 + 1, .9)
        show_label(img, lt, th, "8 HORAS", 540, 1290, size=120, rot=3)
    c.shake = 6*a
    c.cam = [1.04, 540, 1000]
S2SFX = lambda c: [(c.wf("tormenta") - .4, "wind:3", 1.0), (c.wf("tormenta") - .3, "sand:2.6", .8), (c.wf("tormenta"), "pop"), (c.wf("horas") - .5, "tick:1.5", .6), (c.wf("horas"), "stamp")]

def s3(img, c, lt):
    desert(img, lt, 0, sky=((246, 200, 130), (255, 240, 205)))
    heat(img, lt, 30)
    look = math.sin(lt*1.6)
    draw_fig(img, MAU, mk(**idle(lt), t=lt, eyes="wide", mouth="o", look=(look, 0), af=(2.4, .3) if lt > c.wf("camino") else (.16, -.12)), 540, 1840, sc=.95, flip=look < 0)
    tc = c.wf("camino"); tr = c.wf("corredores"); tp = c.wf("perdido")
    show_label(img, lt, tc, "NI CAMINO...", 330, 800, fg=(30, 30, 36), size=86, rot=-3)
    show_label(img, lt, tr, "...NI CORREDORES", 700, 940, fg=(30, 30, 36), size=86, rot=3)
    show_bubble(img, lt, .2, "¿?", 780, 1150, size=90, t1=tp - .1)
    show_stamp(img, lt, tp, 540, 1180, "PERDIDO")
    c.cam = [1.0 + .1*ease(lt/c.T), 540, 1000]
S3SFX = lambda c: [(0, "wind:3", .4), (.2, "pop"), (c.wf("camino"), "pop"), (c.wf("corredores"), "pop"), (c.wf("perdido"), "stamp")]

def s4(img, c, lt):
    desert(img, lt, -lt*20, sky=((240, 160, 110), (250, 220, 170)), sun_xy=(220, 900))
    ts = c.wf("santuario")
    put(img, shrine(), 700, 1500, sc=pop(lt, .05)*1.0, anchor="c")
    k = ease(lt/c.T)
    draw_fig(img, MAU, mk(**walk(lt, 1.4, .8), t=lt, mouth="smile" if lt > ts else "flat"), lerp(160, 560, k), 1840, sc=.72)
    show_label(img, lt, ts, "UN SANTUARIO", 540, 790, fg=(30, 30, 36), size=104, rot=-2)
    show_label(img, lt, c.wf("abandonado"), "ABANDONADO", 540, 940, size=96, rot=2)
    c.cam = [1.0 + .06*ease(lt/c.T), 600, 1000]
S4SFX = lambda c: [(.05, "pop"), (c.wf("santuario"), "ding", .6), (c.wf("abandonado"), "pop"), (.3, "sand:2", .4)]

def s5(img, c, lt):
    img.alpha_composite(grad((70, 56, 50), (40, 32, 30)))
    d = ImageDraw.Draw(img, "RGBA")
    d.rectangle((0, 1700, W, H), fill=(110, 90, 70, 255))
    d.polygon([(420, 0), (660, 0), (760, 1700), (320, 1700)], fill=(255, 230, 170, 40))
    tm = c.wf("murciélagos"); tc = c.wf("crudos")
    flying_bats(img, lt, 8, 540, 900, 360, seed=4)
    eat = lt > c.wf("hambre") - .2
    p = mk(**idle(lt), t=lt, eyes="wide" if lt > tm else "open", mouth="o" if not eat else ("grin" if lt > tc else "flat"))
    if eat: p.update(af=(2.2, 1.0), hand_f=bat_hand)
    draw_fig(img, MAU_T, p, 540, 1860, sc=1.0)
    if COVER: c.cam = [1.0, 540, 1000]; return
    show_label(img, lt, tm, "MURCIÉLAGOS", 540, 790, fg=(30, 30, 36), size=104, rot=-2)
    show_stamp(img, lt, tc, 540, 1000, "¡CRUDOS!")
    c.cam = [1.02 + .06*ease(lt/c.T), 540, 1000]
S5SFX = lambda c: [(c.wf("murciélagos"), "pop"), (c.wf("murciélagos"), "whoosh", .5), (c.wf("hambre") - .2, "whoosh"), (c.wf("crudos"), "stamp")]

def s6(img, c, lt):
    desert(img, lt, -lt*15)
    heat(img, lt, 50)
    tb = c.wf("botella"); to = c.wf("orina")
    p = mk(**idle(lt), t=lt, mouth="sad", eyes="open")
    if lt > to - .3: p.update(af=(2.0, 1.4), hand_f=bottle_hand, mouth="wobble")
    draw_fig(img, MAU_T, p, 360, 1860, sc=.95)
    put(img, bottle(.2 + .5*clamp((lt - to)/.8)), 790, 1350, sc=pop(lt, tb)*1.3, rot=6 + math.sin(lt*2)*3)
    show_label(img, lt, .05, "SIN AGUA", 540, 790, fg=(30, 30, 36), size=110, rot=-2, t1=to - .1)
    show_label(img, lt, to, "SU PROPIA ORINA", 540, 790, size=100, rot=-2)
    c.cam = [1.02, 540, 1000]
S6SFX = lambda c: [(.05, "pop"), (c.wf("orina") - .3, "whoosh"), (c.wf("orina"), "pop"), (c.wf("botella"), "pop")]

def s7(img, c, lt):
    img.alpha_composite(grad((120, 180, 230), (250, 226, 180)))
    put(img, hills(SAND[1], 1550, 110, 3, 2.0, 72), W/2, H/2); put(img, hills(SAND[2], 1750, 70, 3, 1.1, 73), W/2, H/2)
    ta = c.wf("avión"); tn = c.wf("vio")
    u = (lt - ta + .3)/2.6
    if -0.1 < u < 1.2: put(img, plane(.55), lerp(-400, 1500, u), 900 + math.sin(u*3)*30, rot=-3)
    wave = math.sin(lt*14)
    draw_fig(img, MAU_T, mk(**idle(lt), t=lt, eyes="wide", mouth="o" if lt < tn else "sad", af=(2.8 + wave*.25, .3), ab=(-2.8 - wave*.25, -.3) if lt < tn else (-.16, .12)), 540, 1860, sc=.8)
    if lt > ta and lt < tn: show_bubble(img, lt, ta + .2, "¡AQUÍ!", 760, 1280, size=70)
    show_label(img, lt, ta - .1, "AVIÓN DE RESCATE", 540, 760, fg=(30, 30, 36), size=96, rot=-2)
    show_stamp(img, lt, tn, 540, 1150, "NO LO VIO")
    c.cam = [1.0 + .04*ease(lt/c.T), 540, 1000]
S7SFX = lambda c: [(c.wf("avión") - .3, "whoosh_long"), (c.wf("avión") - .1, "pop"), (c.wf("avión") + .2, "pop", .6), (c.wf("vio"), "stamp")]

def s8(img, c, lt):
    desert(img, lt, -lt*160, sky=((250, 170, 100), (255, 220, 170)), sun_xy=(540, 1000))
    tk = c.wf("trescientos")
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(14):  # huellas
        x = (540 - 110*i - lt*160) % (W + 200) - 100
        if x < 520: d.ellipse((x - 18, 1856 + (i % 2)*24, x + 18, 1876 + (i % 2)*24), fill=(150, 110, 60, 150))
    draw_fig(img, MAU_T, wk(lt, 1.3, .8, t=lt, mouth="flat", lean=.06), 540, 1840, sc=.9)
    show_label(img, lt, .05, "SIN RUMBO", 540, 790, fg=(30, 30, 36), size=110, rot=-2)
    counter_label(img, lt, tk - .4, tk + 1.0, 0, 300, 540, 960, suffix=" KM", size=130)
    show_label(img, lt, tk + 1.1, "¡CASI!", 860, 1100, fg=(30, 30, 36), size=70, rot=8)
    c.cam = [1.03, 540, 1000]
S8SFX = lambda c: [(.05, "pop"), (c.wf("trescientos") - .4, "tick:1.4", .6), (c.wf("trescientos") + 1.0, "stamp"), (.1, "sand:3", .4)]

def s9(img, c, lt):
    tal = c.wf("Argelia")
    tf = c.wf("familia")
    if lt < tal - .15:
        desert(img, lt, 0, sky=((250, 200, 140), (255, 240, 210)), sun_xy=(900, 850))
        for i, (x, y) in enumerate(((150, 1640), (330, 1700), (200, 1780))):
            put(img, goat(seed=i), x + math.sin(lt*2 + i)*10, y, sc=.8, rot=math.sin(lt*3 + i)*2)
        tv = c.wf("vio")
        draw_fig(img, GIRL, mk(**idle(lt), t=lt, eyes="wide" if lt > tv else "open", mouth="o" if lt > tv else "smile", af=(2.6, .2) if lt > tv else (.16, -.12)), 470, 1840, sc=.66)
        if lt > tf:
            draw_fig(img, TUA, mk(**idle(lt, 2), t=lt, mouth="smile", af=(1.4, .3)), 690, 1850, sc=.82, flip=False)
        draw_fig(img, MAU_T, mk(**idle(lt), t=lt, mouth="grin" if lt > tf else "flat", eyes="sleep" if lt < tf else "open"), 900, 1860, sc=.82, flip=True)
        show_label(img, lt, .05, "DÍA 9", 540, 790, fg=(30, 30, 36), size=120, rot=-2)
        show_label(img, lt, c.wf("niña"), "UNA NIÑA PASTORA", 540, 940, size=88, rot=2, t1=tf - .1)
        show_label(img, lt, tf, "FAMILIA TUAREG", 540, 940, size=96, rot=2)
        c.cam = [1.0 + .05*ease(lt/c.T), 540, 1000]
    else:
        img.alpha_composite(grad((150, 196, 222), (130, 180, 210)))
        put(img, _maghreb(), 540, 1250)
        put(img, pin_spr(), 540 + 170, 1250 + 60 - 50, sc=pop(lt, tal))
        dashed(img, (540 - 300, 1250 - 200), (540 + 170, 1250 + 60), ease((lt - tal)/.4), (206, 50, 40), 12)
        show_label(img, lt, tal, "¡ESTABA EN ARGELIA!", 540, 790, size=100, rot=-2)
        c.cam = [1.0, 540, 1000]
S9SFX = lambda c: [(.05, "pop"), (c.wf("niña"), "pop"), (c.wf("vio"), "ding", .6), (c.wf("familia"), "pop"), (c.wf("Argelia") - .15, "whoosh"), (c.wf("Argelia"), "stamp")]

@cached
def _maghreb(w=900, h=800):
    def dr(c):
        c.rect((0, 0, w, h), (150, 196, 222), 16)
        c.poly([(0, 120), (200, 60), (420, 40), (900, 40), (900, 800), (0, 800)], (226, 210, 166))
        c.poly([(0, 120), (200, 60), (330, 50), (420, 160), (380, 280), (200, 360), (0, 420)], (236, 196, 140))
        c.line([(330, 50), (420, 160), (380, 280), (200, 360), (0, 420)], (150, 120, 80), 6)
        c.text((150, 230), "MARRUECOS", anton(50), (110, 80, 50), anchor="mm"); c.text((640, 400), "ARGELIA", anton(70), (110, 80, 50), anchor="mm")
    return paper_sprite(w, h, dr, border=8)

def s10(img, c, lt):
    ta = c.wf("años")
    if lt < ta - .15:
        img.alpha_composite(grad((220, 236, 240), (190, 214, 222)))
        d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1700, W, H), fill=(170, 190, 196, 255))
        draw_fig(img, MAU_T, mk(**idle(lt), t=lt, mouth="smile", eyes="open"), 540, 1860, sc=1.0)
        counter_label(img, lt, c.wf("quince") - .4, c.wf("kilos"), 0, 15, 540, 900, fmt="-{:,}", suffix=" KG", size=140)
        c.cam = [1.02, 540, 1000]
    else:
        desert(img, lt, -lt*200)
        put(img, _finish(), 540, 1300, sc=pop(lt, ta - .1))
        draw_fig(img, MAU, mk(**walk(lt, 2.4), t=lt, mouth="grin"), 540, 1840, sc=.85)
        show_label(img, lt, ta, "AÑOS DESPUÉS...", 540, 790, fg=(30, 30, 36), size=100, rot=-2)
        show_stamp(img, lt, c.wf("carrera"), 540, 960, "¡VOLVIÓ!", (40, 140, 70))
        c.cam = [1.03, 540, 1000]
S10SFX = lambda c: [(c.wf("quince") - .4, "tick:1", .6), (c.wf("kilos"), "pop"), (c.wf("años") - .15, "whoosh"), (c.wf("años"), "pop"), (c.wf("carrera"), "stamp"), (c.wf("carrera") + .2, "crowd", .5)]

@cached
def _finish():
    def dr(c):
        c.rect((0, 0, 40, 700), (90, 90, 100)); c.rect((860, 0, 900, 700), (90, 90, 100)); c.rect((0, 20, 900, 150), (206, 50, 40), 10)
        c.text((450, 85), "META", anton(90), (255, 255, 255), anchor="mm")
    return paper_sprite(900, 700, dr)

def s11(img, c, lt): pepe_finale(img, c, lt, card_title="MAURO PROSPERI")

SHOTS = [dict(beat=0, draw=s0, sfx=S0SFX, cut="white"), dict(beat=1, draw=s1, sfx=S1SFX), dict(beat=2, draw=s2, sfx=S2SFX),
         dict(beat=3, draw=s3, sfx=S3SFX), dict(beat=4, draw=s4, sfx=S4SFX), dict(beat=5, draw=s5, sfx=S5SFX),
         dict(beat=6, draw=s6, sfx=S6SFX), dict(beat=7, draw=s7, sfx=S7SFX), dict(beat=8, draw=s8, sfx=S8SFX),
         dict(beat=9, draw=s9, sfx=S9SFX), dict(beat=10, draw=s10, sfx=S10SFX), dict(beat=11, draw=s11, sfx=FINSFX)]
MOOD = "tense"
TAIL = 1.4
HOOK = dict(lines=["9 DÍAS PERDIDO", "EN EL SÁHARA"], hl=["9", "sáhara"], series="SOBREVIVIÓ A LO IMPOSIBLE #1")
HOOK_T = 1.6
