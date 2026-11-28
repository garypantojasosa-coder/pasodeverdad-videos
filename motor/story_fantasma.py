from engine import *
from chars import *
from props import *
from extra import pepe_finale, FINSFX
import os
COVER = os.environ.get("NOCAP") == "1"

GI = dict(DEF_LOOK); GI.update(hat="helmet", hat_col=(96, 104, 70), shirt=(120, 124, 84), shirt_d=(100, 104, 68), pants=(110, 112, 80), belt=(70, 60, 40),
                               collar=None, boot=(60, 46, 34))
GI2 = dict(GI); GI2.update(skin=(214, 164, 120), hair=(30, 26, 22), mustache=True)
GI3 = dict(GI); GI3.update(skin=(250, 214, 186), hair=(200, 150, 90), glasses=True)
ART = dict(DEF_LOOK); ART.update(shirt=(240, 238, 230), shirt_d=(214, 210, 200), pants=(110, 112, 80), belt=None, collar=None, glasses=True, hair=(60, 40, 30), hair_style="slick")
SND = dict(GI); SND.update(hat=None, hair=(150, 90, 50), hair_style="short")
FR1 = dict(DEF_LOOK); FR1.update(hat="cap", hat_col=(50, 60, 100), shirt=(230, 220, 190), shirt_d=(200, 190, 160), pants=(90, 80, 70), mustache=True, belt=None, collar=None)
FR2 = dict(DEF_LOOK); FR2.update(hat="cap", hat_col=(140, 50, 50), shirt=(120, 150, 190), shirt_d=(100, 126, 166), pants=(70, 70, 80), hair=(40, 30, 26), belt=None, collar=None)
GER = dict(DEF_LOOK); GER.update(hat="peaked", hat_col=(112, 118, 110), shirt=(122, 128, 116), shirt_d=(98, 104, 94), pants=(98, 104, 94),
                                 belt=(40, 40, 40), collar=None, epaulets=(200, 180, 90), boot=(30, 30, 30), hair=(200, 170, 110), cheeks=False)
BLASS = dict(DEF_LOOK); BLASS.update(shirt=(40, 44, 60), shirt_d=(30, 34, 48), lapels=(30, 34, 48), tie=(206, 50, 40), collar=(250, 250, 250), pants=(40, 44, 60),
                                     belt=None, hair=(60, 44, 34), hair_style="slick", boot=(20, 20, 20))
OLIVE = (100, 108, 74)

# ------------------------------------------------------------------ sprites
@cached
def tank(col=(100, 108, 74), shine=True):
    def dr(c):
        dk = tuple(int(v*.7) for v in col)
        c.rect((0, 120, 560, 250), dk, 60); c.rect((40, 70, 520, 150), col, 30); c.rect((160, 10, 380, 90), col, 40)
        c.rect((360, 36, 620, 66), col, 14)
        for x in (70, 160, 250, 340, 430, 500): c.circ(x, 200, 34, (50, 52, 44))
        c.circ(270, 50, 16, (240, 240, 230));
        if shine: c.ell((190, 22, 260, 46), (255, 255, 255, 120)); c.ell((70, 84, 170, 104), (255, 255, 255, 90))
    return paper_sprite(630, 260, dr)

@cached
def white_star():
    def dr(c):
        pts = [(60 + math.cos(-math.pi/2 + i*math.pi/5)*(56 if i % 2 == 0 else 22), 60 + math.sin(-math.pi/2 + i*math.pi/5)*(56 if i % 2 == 0 else 22)) for i in range(10)]
        c.poly(pts, (245, 245, 236))
    return paper_sprite(120, 120, dr, border=2, shadow=(0, 0), salpha=0)

def rubber_tank(img, x, y, k, sc=1.0, t=0):
    """k 0..1 inflado."""
    if k <= .02:
        d = ImageDraw.Draw(img, "RGBA"); d.ellipse((x - 260*sc, y + 60*sc, x + 260*sc, y + 120*sc), fill=OLIVE + (255,)); return
    spr = tank()
    w = int(spr.width*sc*(1.05 - .05*k)); h = int(spr.height*sc*max(.08, k)*(1 + .03*math.sin(t*6)))
    s2 = spr.resize((max(1, w), max(1, h)), Image.BILINEAR)
    img.alpha_composite(s2, (int(x - w/2), int(y + 130*sc - h))) if (0 <= x - w/2 and x + w/2 <= W) else _clip(img, s2, int(x - w/2), int(y + 130*sc - h))
    if k > .7: put(img, white_star(), x - 20*sc, y + 130*sc - h*.55, sc=sc*.7)
def _clip(img, s, ox, oy):
    from engine import _paste_clip; _paste_clip(img, s, ox, oy)

@cached
def truck(col=(100, 108, 74)):
    def dr(c):
        c.rect((0, 80, 400, 230), col, 16); c.rect((400, 120, 560, 230), col, 16); c.rect((430, 140, 520, 190), (190, 220, 236), 8)
        for x in (90, 300, 470): c.circ(x, 236, 42, (40, 40, 40)); c.circ(x, 236, 16, (150, 150, 150))
        c.rect((0, 70, 400, 100), tuple(int(v*.8) for v in col), 8)
    return paper_sprite(560, 280, dr)

@cached
def cannon(col=(100, 108, 74)):
    def dr(c):
        c.cap((60, 150), (330, 40), 34, col); c.rect((20, 130, 200, 190), tuple(int(v*.8) for v in col), 14)
        for x in (50, 170): c.circ(x, 200, 44, (60, 50, 40)); c.circ(x, 200, 16, (150, 130, 100))
    return paper_sprite(360, 250, dr)

@cached
def bicycle(col=(160, 40, 40)):
    def dr(c):
        for x in (60, 260): c.arc((x - 56, 74, x + 56, 186), 0, 360, (30, 30, 34), 10)
        c.line([(60, 130), (130, 60), (220, 60), (260, 130)], col, 10); c.line([(130, 60), (160, 130), (60, 130)], col, 10); c.line([(160, 130), (220, 60)], col, 10)
        c.line([(220, 60), (230, 30)], col, 8); c.line([(210, 30), (250, 30)], (30, 30, 34), 8); c.rect((110, 48, 150, 60), (30, 30, 34), 4)
    return paper_sprite(320, 200, dr, border=3, shadow=(4, 6))

@cached
def speaker_truck():
    def dr(c):
        col = (100, 108, 74)
        c.rect((0, 220, 460, 380), col, 16); c.rect((460, 260, 620, 380), col, 16); c.rect((490, 280, 580, 330), (190, 220, 236), 8)
        for x in (90, 330, 540): c.circ(x, 386, 44, (40, 40, 40)); c.circ(x, 386, 16, (150, 150, 150))
        c.rect((140, 160, 200, 230), (70, 70, 74)); c.poly([(40, 0), (300, 60), (300, 180), (40, 240)], (80, 82, 88)); c.ell((10, 0, 80, 240), (40, 40, 44))
    return paper_sprite(630, 440, dr)

@cached
def radio_set():
    def dr(c):
        c.rect((0, 40, 360, 260), (90, 96, 76), 18); c.rect((20, 60, 200, 240), (60, 64, 52), 10)
        for i in range(4): c.circ(250 + (i % 2)*60, 110 + (i//2)*80, 22, (200, 200, 190))
        c.line([(300, 40), (340, 0)], (40, 40, 40), 6); c.circ(110, 150, 50, (220, 200, 120))
    return paper_sprite(360, 260, dr)

def headphones(c, h): pass

def brush_hand(c, h):
    x, y = h; c.cap((x, y), (x + 30, y - 90), 10, (150, 100, 50)); c.poly([(x + 22, y - 90), (x + 40, y - 90), (x + 34, y - 130)], (206, 50, 40))

def tape_hand(c, h):
    x, y = h; c.line([(x - 10, y), (x - 40, y + 120)], (240, 210, 70), 12)

def field(img, lt, pan=0):
    img.alpha_composite(grad((150, 196, 230), (230, 236, 226)))
    for i, (x, y, s) in enumerate(((150, 860, .8), (760, 760, .7))):
        put(img, cloud(s, (250, 250, 252), i + 1), (x + lt*12 + pan*.1) % (W + 500) - 250, y)
    put(img, hills((150, 176, 120), 1300, 120, 5, .4, 31), W/2 + pan*.25, H/2)
    for i, x in enumerate((60, 330, 900)): put(img, tree(260 + i*30, (60, 100, 60), 40 + i), x + pan*.4, 1420, anchor="b")
    put(img, hills((110, 150, 84), 1560, 70, 4, 1.4, 32), W/2 + pan*.6, H/2)

def tent_bg(img, wall=(180, 170, 140)):
    img.alpha_composite(grad(wall, tuple(int(v*.8) for v in wall)))
    d = ImageDraw.Draw(img, "RGBA"); d.polygon([(0, 0), (540, 300), (W, 0)], fill=(150, 140, 110, 255)); d.rectangle((0, 1700, W, H), fill=(120, 100, 70, 255))

# ------------------------------------------------------------------ shots
def s0(img, c, lt):
    field(img, lt, -lt*20)
    k = ease((lt - .1)/1.6)
    rubber_tank(img, 540, 1420, k, 1.25, lt)
    for i, (L, x) in enumerate(((GI, 160), (GI2, 920))):
        draw_fig(img, L, mk(**idle(lt, i), t=lt, mouth="grin", wink=lt > 2.5 and i == 1, af=(1.2, .3)), x, 1860, sc=.72, flip=i == 1)
    if COVER: return
    show_label(img, lt, max(1.75, c.wf("Hitler")), "ENGAÑARON A HITLER", 540, 880, fg=(30, 30, 36), size=100, rot=-2)
    show_label(img, lt, max(2.0, c.wf("hinchables")), "¡CON TANQUES DE GOMA!", 540, 1030, size=92, rot=2)
    c.cam = [1.08 - .06*ease(lt/c.T), 540, 1000]
S0SFX = lambda c: [(0, "boom_soft"), (.1, "whoosh_long", .8), (1.75, "pop"), (max(2.0, c.wf("hinchables")), "stamp")]

def s1(img, c, lt):
    tent_bg(img)
    tm = c.wf("mil"); ta = c.wf("artistas"); ts = c.wf("sonido")
    draw_fig(img, GI, mk(**idle(lt), t=lt, mouth="flat"), 540, 1860, sc=.9)
    if lt > ta: draw_fig(img, ART, mk(**idle(lt, 1), t=lt, mouth="grin", af=(2.2, .8), hand_f=brush_hand), 230, 1840, sc=pop(lt, ta)*.8)
    if lt > ts: draw_fig(img, SND, mk(**idle(lt, 2), t=lt, mouth="smile"), 860, 1840, sc=pop(lt, ts)*.8, flip=True)
    show_label(img, lt, .05, "SEGUNDA GUERRA MUNDIAL", 540, 860, fg=(30, 30, 36), size=84, rot=-2)
    show_label(img, lt, c.wf("secreta"), "UNIDAD SECRETA", 540, 1040, size=96, rot=2, t1=tm - .1)
    counter_label(img, lt, tm, tm + .8, 0, 1100, 540, 1040, size=130)
    show_label(img, lt, ta, "ARTISTAS", 260, 1190, fg=(30, 30, 36), size=76, rot=-4)
    show_label(img, lt, ts, "SONIDO", 840, 1210, fg=(30, 30, 36), size=76, rot=4)
    c.cam = [1.02 + .04*ease(lt/c.T), 540, 1000]
S1SFX = lambda c: [(.05, "pop"), (c.wf("secreta"), "stamp"), (c.wf("mil"), "roll:0.8"), (c.wf("artistas"), "pop"), (c.wf("sonido"), "pop")]

def s2(img, c, lt):
    field(img, lt)
    te = c.wf("enorme"); tf = c.wf("Fantasma")
    n = 1 + int(14*clamp((lt - te + .3)/1.2))
    for i in range(n - 1, -1, -1):
        row, col = divmod(i, 5)
        x = 540 + (col - 2)*190 + (row % 2)*90; y = 1860 - row*120; sc = .55 - row*.08
        a = 1.0 if i == 0 else (.55 if lt < tf else .35 + .2*math.sin(lt*4 + i))
        if sc > 0:
            spr, hp, fp = figure(GI, mk(**idle(lt, i), t=0, mouth="flat"))
            put(img, spr, x, y - 380*sc, sc=sc, alpha=a)
    show_label(img, lt, .05, "MISIÓN: FINGIR", 540, 860, fg=(30, 30, 36), size=104, rot=-2)
    show_label(img, lt, te, "UN EJÉRCITO ENORME", 540, 1000, size=90, rot=2, t1=tf - .1)
    show_stamp(img, lt, tf, 540, 1000, "EJÉRCITO FANTASMA", (60, 60, 70))
    c.cam = [1.02, 540, 1000]
S2SFX = lambda c: [(.05, "pop"), (c.wf("enorme") - .3, "whoosh_long", .6), (c.wf("enorme"), "pop"), (c.wf("Fantasma"), "stamp")]

def s3(img, c, lt):
    tl = c.wf("lejos")
    field(img, lt)
    if lt < tl - .1:
        kk = ease((lt - .2)/1.6); k2 = ease((lt - c.wf("camiones"))/1.0)
        rubber_tank(img, 360, 1420, kk, .8, lt)
        if k2 > .02:
            put(img, truck(), 800, 1480, sc=.8*max(.1, k2))
        put(img, cannon(), 540, 1700, sc=pop(lt, c.wf("goma")), rot=0)
        draw_fig(img, GI3, mk(**idle(lt), t=lt, mouth="talk" if (lt*5) % 1 < .5 else "grin", af=(1.4, .8)), 900, 1880, sc=.6, flip=True)
        show_label(img, lt, .05, "TANQUES", 260, 860, fg=(30, 30, 36), size=90, rot=-4)
        show_label(img, lt, c.wf("camiones"), "CAMIONES", 780, 880, fg=(30, 30, 36), size=90, rot=3)
        show_label(img, lt, c.wf("goma"), "¡DE GOMA!", 540, 1040, size=110, rot=-2)
    else:
        # vista desde lejos con prismáticos
        field(img, lt)
        for i, x in enumerate((260, 540, 820)): rubber_tank(img, x, 1440 - i*20, 1, .45, lt)
        for i, x in enumerate((380, 700)): put(img, truck(), x, 1560, sc=.4)
        m = Image.new("L", (W, H), 255); d = ImageDraw.Draw(m); d.ellipse((60, 1000, 560, 1600), fill=0); d.ellipse((520, 1000, 1020, 1600), fill=0)
        blk = Image.new("RGBA", (W, H), (10, 10, 14, 255)); blk.putalpha(m); img.alpha_composite(blk)
        show_label(img, lt, tl, "DE LEJOS...", 540, 860, fg=(30, 30, 36), size=104, rot=-2)
        show_stamp(img, lt, c.wf("verdad"), 540, 1800, "¡DE VERDAD!", (40, 140, 70))
    c.cam = [1.02, 540, 1000]
S3SFX = lambda c: [(.2, "whoosh_long", .7), (c.wf("camiones"), "pop"), (c.wf("goma"), "stamp"), (c.wf("lejos") - .1, "whoosh"), (c.wf("verdad"), "ding", .7)]

def s4(img, c, lt):
    field(img, lt)
    tf = c.wf("franceses"); tl = c.wf("levantar"); tt = c.wf("toneladas")
    up = ease((lt - tl)/.7)
    rubber_tank(img, 560, 1520 - 150*up, 1, .8, lt)
    for i, x in enumerate((370, 480, 640, 750)):
        p = mk(**idle(lt, i), t=lt, mouth="grin", af=(lerp(.4, 3.0, up), .2), ab=(lerp(-.4, -3.0, up), -.2))
        draw_fig(img, (GI, GI2, GI3, GI)[i], p, x, 1880, sc=.55, flip=i > 1)
    bx = lerp(-300, 170, ease((lt - tf + .4)/.8))
    put(img, bicycle(), bx, 1700, sc=.75); put(img, bicycle((40, 90, 160)), bx - 60, 1800, sc=.75)
    shock = lt > tl + .3
    draw_fig(img, FR1, mk(t=lt, eyes="wide" if shock else "open", mouth="o" if shock else "smile", lf=(.6, -.6), lb=(-.3, -.6), af=(2.6, .3) if shock else (.8, .5)), bx + 10, 1660, sc=.45)
    draw_fig(img, FR2, mk(t=lt, eyes="wide" if shock else "open", mouth="o" if shock else "smile", lf=(.6, -.6), lb=(-.3, -.6), af=(.8, .5)), bx - 50, 1760, sc=.45)
    c.cam = [1.02, 540, 1000]
    if COVER: return
    show_label(img, lt, tf, "2 FRANCESES", 540, 860, fg=(30, 30, 36), size=100, rot=-2, t1=tt - .1)
    show_label(img, lt, tt, "¡40 TONELADAS!", 540, 860, size=110, rot=-2)
    c.cam = [1.02, 540, 1000]
S4SFX = lambda c: [(c.wf("franceses") - .4, "whoosh"), (c.wf("franceses"), "pop"), (c.wf("levantar"), "whoosh"), (c.wf("toneladas"), "stamp")]

def s5(img, c, lt):
    field(img, lt)
    rubber_tank(img, 760, 1100, 1, .6, lt)
    draw_fig(img, GI2, mk(**talk(lt), t=lt, wink=lt > c.wf("fuertes")), 780, 1880, sc=.85, flip=True)
    draw_fig(img, FR1, mk(**idle(lt), t=lt, eyes="wide", mouth="o", look=(.6, 0)), 240, 1880, sc=.75)
    draw_fig(img, FR2, mk(**idle(lt, 1), t=lt, eyes="wide", mouth="o", look=(.6, 0)), 420, 1900, sc=.7)
    ta = c.wf("americanos")
    show_label(img, lt, ta - .3, "\"LOS AMERICANOS", 540, 860, fg=(30, 30, 36), size=96, rot=-2)
    show_label(img, lt, c.wf("fuertes"), "SOMOS MUY FUERTES\"", 540, 1000, size=96, rot=2)
    c.cam = [1.0 + .06*ease(lt/c.T), 540, 1000]
S5SFX = lambda c: [(c.wf("americanos") - .3, "pop"), (c.wf("fuertes"), "pop"), (c.wf("fuertes") + .2, "ding", .6)]

def s6(img, c, lt):
    img.alpha_composite(grad((30, 40, 70), (70, 80, 110))); img.alpha_composite(stars_layer(5, 90))
    put(img, hills((40, 56, 60), 1500, 100, 4, .7, 33), W/2, H/2)
    put(img, speaker_truck(), 640, 1500, rot=0)
    ta = c.wf("altavoces")
    d = ImageDraw.Draw(img, "RGBA")
    if lt > ta:
        for i in range(6):
            r = ((lt - ta)*300 + i*90) % 540 + 60
            d.arc((390 - r, 1340 - r, 390 + r, 1340 + r), 150, 210, fill=(255, 230, 140, int(220*(1 - r/600))), width=12)
    show_label(img, lt, ta, "ALTAVOCES GIGANTES", 540, 860, fg=(30, 30, 36), size=90, rot=-2)
    show_label(img, lt, c.wf("motores"), "¡BRRRUM!", 250, 1100, size=80, rot=-8)
    show_label(img, lt, c.wf("veinticuatro"), "SE OÍA A 24 KM", 540, 1000, size=96, rot=2)
    c.cam = [1.02 + .04*ease(lt/c.T), 540, 1000]
S6SFX = lambda c: [(c.wf("altavoces"), "pop"), (c.wf("motores"), "rattle"), (c.wf("motores"), "pop"), (c.wf("veinticuatro"), "stamp")]

def s7(img, c, lt):
    tent_bg(img, (150, 150, 160))
    put(img, radio_set(), 300, 1400, sc=1.0)
    tr = c.wf("radio"); tm = c.wf("falsos")
    draw_fig(img, GI3, mk(**idle(lt), t=lt, mouth="grin", af=(1.3, -.6)), 200, 1880, sc=.7)
    for i in range(4):
        u = ((lt - tr)*.8 + i*.25) % 1
        if lt > tr: put(img, folder("FALSO"), lerp(380, 820, u), 1100 - math.sin(u*math.pi)*200, sc=.35, rot=-10 + i*8, alpha=min(1, (1 - u)*4))
    draw_fig(img, GER, mk(**idle(lt, 2), t=lt, eyes="wide" if lt > tm else "open", mouth="o" if lt > tm else "flat", af=(2.4, 1.4)), 860, 1880, sc=.8, flip=True)
    show_label(img, lt, tr, "POR RADIO", 540, 860, fg=(30, 30, 36), size=100, rot=-2)
    show_stamp(img, lt, tm, 600, 940, "MENSAJES FALSOS")
    c.cam = [1.03, 540, 1000]
S7SFX = lambda c: [(c.wf("radio"), "morse:1.5", .6), (c.wf("radio"), "pop"), (c.wf("falsos"), "stamp")]

def s8(img, c, lt):
    img.alpha_composite(grad((210, 196, 160), (180, 166, 130)))
    tv = c.wf("veinte"); tm = c.wf("mil", nth=0); tt = c.wf("treinta")
    if lt < tm - .15:
        counter_label(img, lt, tv - .3, tv + .5, 0, 20, 540, 1000, fmt="+{:,}", size=170)
        show_label(img, lt, tv + .2, "OPERACIONES", 540, 1180, fg=(30, 30, 36), size=96, rot=2)
        for i in range(8):
            put(img, pin_spr(), 200 + (i % 4)*230, 1440 + (i//4)*180, sc=pop(lt, tv + i*.06)*.9)
    else:
        n = int(lerp(11, 300, ease((lt - tt + .2)/1.4))) if lt > tt - .2 else 11
        for i in range(n):
            row, col = divmod(i, 20)
            x = 70 + col*50 + (row % 2)*20; y = 1080 + row*46
            if y < 1850:
                d = ImageDraw.Draw(img, "RGBA"); real = i < 11
                cl = (60, 70, 50, 255) if real else (90, 100, 70, 150)
                d.ellipse((x - 12, y - 30, x + 12, y - 6), fill=cl); d.rounded_rectangle((x - 16, y - 6, x + 16, y + 30), 8, fill=cl)
        show_label(img, lt, tm, "1.100 HOMBRES", 540, 860, fg=(30, 30, 36), size=96, rot=-2, t1=tt - .1)
        show_label(img, lt, tt, "¡FINGEN SER +30.000!", 540, 860, size=96, rot=-2)
    c.cam = [1.02, 540, 1000]
S8SFX = lambda c: [(c.wf("veinte") - .3, "roll:0.8"), (c.wf("veinte") + .2, "pop"), (c.wf("mil") - .15, "whoosh"), (c.wf("mil"), "pop"), (c.wf("treinta") - .2, "roll:1.4"), (c.wf("treinta"), "stamp")]

def s9(img, c, lt):
    img.alpha_composite(grad((250, 222, 150), (246, 190, 100)))
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(14):
        a = i*math.pi/7 + lt*.2
        d.polygon([(540, 1300), (540 + math.cos(a)*1500, 1300 + math.sin(a)*1500), (540 + math.cos(a + .12)*1500, 1300 + math.sin(a + .12)*1500)], fill=(255, 255, 255, 50))
    tq = c.wf("quince"); tv = c.wf("vidas")
    for i, (L, x) in enumerate(((GI, 300), (GI2, 540), (GI3, 780))):
        draw_fig(img, L, mk(**idle(lt, i), t=lt, mouth="grin", af=(2.7, .3) if lt > tv else (.16, -.12)), x, 1880, sc=.75)
    show_label(img, lt, .05, "SE CALCULA...", 540, 860, fg=(30, 30, 36), size=96, rot=-2)
    show_label(img, lt, tq, "15.000 – 30.000", 540, 1020, size=120, rot=2)
    show_stamp(img, lt, tv, 540, 1220, "VIDAS SALVADAS", (40, 140, 70))
    c.cam = [1.0 + .05*ease(lt/c.T), 540, 1000]
S9SFX = lambda c: [(.05, "pop"), (c.wf("quince"), "pop"), (c.wf("vidas"), "stamp"), (c.wf("vidas") + .2, "sparkle")]

def s10(img, c, lt):
    tb = c.wf("Bill")
    if lt < c.wf("entre") - .1:
        tent_bg(img, (120, 110, 100)); vignette(img, 120)
        put(img, folder("TOP SECRET"), 540, 1300, sc=pop(lt, .05)*1.5, rot=-4)
        show_label(img, lt, .05, "SECRETO", 540, 860, fg=(30, 30, 36), size=110, rot=-2)
        show_label(img, lt, c.wf("décadas"), "DURANTE DÉCADAS", 540, 1000, size=96, rot=2)
    else:
        img.alpha_composite(grad((236, 220, 226), (210, 190, 200)))
        d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1700, W, H), fill=(180, 150, 160, 255))
        draw_fig(img, GI, mk(**idle(lt), t=lt, mouth="smile"), 280, 1880, sc=.8)
        k = ease((lt - tb + .3)/.5)
        draw_fig(img, BLASS, mk(**idle(lt, 1), t=lt, mouth="grin", af=(1.6, .9), hand_f=tape_hand), 780, 1880, sc=.85*max(.05, k), flip=True)
        if lt > tb - .3 and lt - tb < .1: flash(img, .5)
        show_label(img, lt, tb, "BILL BLASS", 540, 860, fg=(30, 30, 36), size=110, rot=-2)
        show_label(img, lt, c.wf("diseñador"), "DISEÑADOR DE MODA", 540, 1000, size=90, rot=2)
    c.cam = [1.02, 540, 1000]
S10SFX = lambda c: [(.05, "stamp"), (c.wf("décadas"), "pop"), (c.wf("entre") - .1, "whoosh"), (c.wf("diseñador"), "pop"), (c.wf("Bill"), "sparkle")]

def s11(img, c, lt): pepe_finale(img, c, lt, card_title="EJÉRCITO FANTASMA")

SHOTS = [dict(beat=0, draw=s0, sfx=S0SFX, cut="white"), dict(beat=1, draw=s1, sfx=S1SFX), dict(beat=2, draw=s2, sfx=S2SFX),
         dict(beat=3, draw=s3, sfx=S3SFX), dict(beat=4, draw=s4, sfx=S4SFX), dict(beat=5, draw=s5, sfx=S5SFX),
         dict(beat=6, draw=s6, sfx=S6SFX), dict(beat=7, draw=s7, sfx=S7SFX), dict(beat=8, draw=s8, sfx=S8SFX),
         dict(beat=9, draw=s9, sfx=S9SFX), dict(beat=10, draw=s10, sfx=S10SFX), dict(beat=11, draw=s11, sfx=FINSFX)]
MOOD = "spy"
TAIL = 1.4
HOOK = dict(lines=["ENGAÑARON A HITLER", "CON TANQUES DE GOMA"], hl=["hitler", "goma"], series="ESPÍAS DE VERDAD #1")
HOOK_T = 1.6
