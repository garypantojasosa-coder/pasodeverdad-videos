from engine import *
from chars import *
from props import *

GAGE = dict(DEF_LOOK); GAGE.update(hat="cap", hat_col=(70, 70, 84), shirt=(236, 232, 218), shirt_d=(204, 198, 182), pants=(110, 86, 60),
                                   suspenders=(96, 62, 40), sideburns=True, hair=(74, 50, 34), collar=None, belt=None)
DOC = dict(DEF_LOOK); DOC.update(hat="top", hat_col=(40, 40, 46), shirt=(46, 46, 54), shirt_d=(36, 36, 44), pants=(50, 50, 58), lapels=(30, 30, 36),
                                 collar=(240, 240, 240), tie=(150, 40, 40), mustache=True, hair=(150, 150, 150), glasses=True, belt=None)
FR1 = dict(GAGE); FR1.update(shirt=(150, 170, 200), shirt_d=(120, 140, 170), hat_col=(120, 90, 60), sideburns=False, suspenders=None, belt=(80, 60, 40), mustache=True, hair=(40, 30, 26))
FR2 = dict(GAGE); FR2.update(shirt=(200, 140, 110), shirt_d=(170, 110, 86), hat=None, hair=(170, 110, 60), suspenders=(60, 60, 70))
QUARRY = ((236, 190, 140), (250, 226, 190))

def quarry_bg(img, pan=0, t=0):
    landscape(img, pan, t, sky_cols=((140, 190, 230), (240, 230, 210)), trees=True)
    put(img, rock(700, 420, (170, 158, 140), seed=4), 820 + pan*.6, 1330, anchor="b")
    put(img, rock(500, 300, (156, 146, 130), seed=5), 120 + pan*.6, 1360, anchor="b")
    ground(img, pan, (150, 170, 110))

def s0(img, c, lt):
    quarry_bg(img, 0, lt)
    tr = c.w(8); te = c.w(11)
    p = mk(**idle(lt)); p.update(eyes="open", mouth="smile", t=lt)
    if lt > tr:
        p.update(eyes="wide", spike=.6, mouth="o", hat_on=False, brow=14)
        if lt > te: p.update(**talk(lt)); p.update(eyes="wide", spike=.6, hat_on=False)
    head, hand = draw_fig(img, GAGE, p, 540, 2050, sc=1.55)
    # rod: flies in from lower-left, ends crossing the head diagonally (cheek -> top)
    ang = -58
    k = ease((lt - c.w(4))/(tr - c.w(4))) if lt > c.w(4) else 0
    if k > 0:
        ex, ey = head[0] + 30, head[1] - 60
        sx, sy = ex - 1400*(1 - k)*math.cos(math.radians(-ang))*-1, ey + 1400*(1 - k)*math.sin(math.radians(-ang))
        put(img, rod(900, 44), sx, sy, rot=-ang - 0)
    if tr < lt < tr + .1: flash(img, .7)
    if tr < lt < tr + .45: c.shake = 22*(1 - (lt - tr)/.45)
    P = c.P("st")
    if abs(lt - tr) < .02: P.emit(head[0], head[1] - 80, 30, (300, 800), (255, 220, 80, 255), .6, g=900, size=(5, 10))
    P.draw(img)
    show_bubble(img, lt, te + .05, "¡Estoy bien!", 780, 860, 62)
    c.cam = [1.0 + .08*ease(lt/c.T), 540, 1050]
S0SFX = lambda c: [(c.w(4), "whoosh"), (c.w(8), "crack", .8), (c.w(8), "boom_soft", .7), (c.w(11), "pop")]

def s1(img, c, lt):
    pan = -220*ease(lt/c.T)
    quarry_bg(img, pan, lt)
    tx = (lt*260) % (W + 1600) - 800
    put(img, train(.42), W + 300 - tx + pan*.4, 1215, anchor="b")
    put(img, rail(), W/2 + pan*1.1, 1700)
    tw = c.wf("Phineas")
    walkk = clamp((lt - tw + .6)/1.6)
    x = lerp(-200, 560, ease(walkk))
    p = mk(**(walk(lt) if 0 < walkk < 1 else idle(lt))); p["t"] = lt
    if walkk >= 1: p.update(mouth="grin", af=(.5, 2.2))
    draw_fig(img, GAGE, p, x, 1760, sc=.95)
    vb = c.wf("volaba")
    if lt > vb:
        burst(img, 920 + pan*.6, 1060, 200, eout((lt - vb)/.3)*max(0, 1 - (lt - vb - .8)/.6), seed=3)
        P = c.P("rk")
        if lt - vb < 1/30: P.emit(920 + pan*.6, 1080, 14, (300, 700), (140, 130, 120, 255), 1.2, g=1100, size=(10, 22), ang=(-2.8, -.3))
        P.draw(img)
    show_label(img, lt, 0.05, "VERMONT · EE. UU.", 540, 790, fg=(30, 30, 36), size=96, t1=tw - .3)
    show_label(img, lt, c.wf("ochocientos"), "1848", 540, 960, size=130, rot=3, t1=tw - .3)
    name_card(img, lt, tw + .2, "PHINEAS GAGE", "25 AÑOS · OBRERO DEL TREN", y=780)
S1SFX = lambda c: [(c.wf("ochocientos"), "pop"), (c.wf("Phineas") + .2, "pop"), (c.wf("volaba"), "boom_soft", .8)]

def rock_scene(img, c, lt, tamp_from, spark=None, boom=None):
    sky(img, (120, 160, 200), (230, 214, 180))
    put(img, hills((176, 160, 136), 1250, 120, 4, .7, 31), W/2, H/2)
    ground(img, 0, (166, 150, 120), 1500)
    put(img, rock(820, 520, (160, 148, 132), hole=True, seed=7), 540, 1700, anchor="b")
    hx, hy = 540, 1700 - 520 + 520*.24 + 20
    # rod tamping
    if lt > tamp_from:
        u = lt - tamp_from; dy = -abs(math.sin(u*7))*90
        put(img, rod(560, 40), hx, hy - 260 + dy, rot=90)
        p = mk(af=(2.6, .4), ab=(2.4, .5), mouth="flat", t=lt, look=(-.5, .6), **{k: v for k, v in idle(lt).items() if k != "bob"})
        draw_fig(img, GAGE, p, 760, 1760, sc=.9, flip=True)
    else:
        draw_fig(img, GAGE, mk(**idle(lt), look=(-.6, .6)), 780, 1760, sc=.9, flip=True)
    return hx, hy

def s2(img, c, lt):
    tp = c.wf("pólvora"); ta = c.wf("apretarla")
    hx, hy = rock_scene(img, c, lt, ta)
    P = c.P("pw")
    if tp < lt < ta - .1:
        k = clamp((lt - tp)/.3)
        put(img, flask(), hx - 40, hy - 260, rot=-120*k)
        if int(lt*30) % 2 == 0: P.emit(hx - 10, hy - 170, 4, (40, 120), (30, 26, 24, 255), .5, g=1400, size=(4, 7), ang=(1.3, 1.8))
    P.draw(img)
    show_label(img, lt, tp, "1 · PÓLVORA", 540, 860, fg=(30, 30, 36), size=90, rot=-2)
    show_label(img, lt, ta, "2 · BARRA DE HIERRO", 540, 1000, size=90, rot=2)
    c.cam = [1.08, 540, 1250]
S2SFX = lambda c: [(c.wf("pólvora"), "pop"), (c.wf("pólvora") + .3, "sand"), (c.wf("apretarla"), "pop"), (c.wf("apretarla") + .2, "clank"), (c.wf("apretarla") + .65, "clank", .7)]

def s3(img, c, lt):
    ts = c.wf("chispa"); tb = c.wf("explotó")
    hx, hy = rock_scene(img, c, lt, -1)
    P = c.P("sp"); S = c.P("sm")
    if ts < lt < ts + 1/30 + .001: P.emit(hx, hy - 20, 26, (200, 600), (255, 230, 90, 255), .5, g=600, size=(4, 9))
    if lt > tb:
        k = eout((lt - tb)/.35)
        burst(img, hx, hy - 40, 560, k*max(.0, 1 - (lt - tb - 1.2)/.8), seed=8)
        if lt - tb < 1.2 and int(lt*30) % 2 == 0: S.emit(hx + random.uniform(-200, 200), hy - 60, 1, (80, 220), (120, 116, 118, 110), 1.2, size=(22, 36), grow=True, ang=(-2.6, -.5))
        c.shake = 30*max(0, 1 - (lt - tb)/.6)
        if lt - tb < .12: flash(img, .9)
    S.draw(img); P.draw(img)
    dim = clamp((lt - ts + .3)/.5)*(1 - clamp((lt - tb)/.1))
    if dim > 0: img.alpha_composite(Image.new("RGBA", (W, H), (10, 10, 30, int(120*dim))))
    z = 1.08 + .3*ease((lt - ts)/1.2) if lt < tb else 1.25
    c.cam = [z, hx, hy + 120]
S3SFX = lambda c: [(c.wf("chispa"), "zap", .6), (c.wf("chispa") - .8, "riser:0.8", .5), (c.wf("explotó"), "boom"), (c.wf("explotó"), "crack", .5)]

def s4(img, c, lt):
    sky(img, (90, 150, 220), (200, 226, 245))
    for i, (x, y) in enumerate(((150, 1300), (700, 1600), (900, 900))): put(img, cloud(.9, (248, 248, 252), i+4), (x - lt*900) % (W + 600) - 300, y)
    speedlines(img, lt, 540, 1250, a=.6 + .4*clamp((lt - c.wf("bala"))/.2) if lt > c.wf("bala") else .6)
    put(img, rod(800, 48), 540 + math.sin(lt*3)*20, 1250 + math.cos(lt*2.4)*16, rot=58 + lt*6)
    show_label(img, lt, c.wf("metro"), "+1 METRO", 300, 820, size=120, rot=-4)
    show_label(img, lt, c.wf("kilos"), "6 KG", 800, 980, fg=(30, 30, 36), size=140, rot=4)
    c.cam = [1.0 + .1*ease(lt/c.T), 540, 1150]
S4SFX = lambda c: [(0, "whoosh_long", .8), (c.wf("metro"), "pop"), (c.wf("kilos"), "thud", .7), (c.wf("bala"), "whoosh")]

def s5(img, c, lt):
    img.alpha_composite(grad((28, 50, 96), (16, 30, 66)))
    d = ImageDraw.Draw(img, "RGBA")
    for x in range(0, W, 60): d.line((x, 0, x, H), fill=(80, 120, 190, 60), width=2)
    for y in range(0, H, 60): d.line((0, y, W, y), fill=(80, 120, 190, 60), width=2)
    sx, sy = 540, 1240
    put(img, skull_side(1.25), sx, sy)
    p0 = (sx + 260, sy + 520); p1 = (sx + 150, sy + 110); p2 = (sx - 10, sy - 480)  # below jaw -> cheek -> top
    te = c.wf("entró"); tm = c.wf("mejilla"); tc = c.wf("cabeza")
    if lt > te:
        k1 = ease((lt - te)/max(.2, tm - te)); dashed(img, p0, p1, k1, (255, 210, 60), 12)
        if lt > tm: dashed(img, p1, p2, ease((lt - tm)/max(.2, tc - tm)), (255, 210, 60), 12)
        k = clamp((lt - te)/max(.2, tc - te + .2))
        px, py = (lerp(p0[0], p1[0], k*2), lerp(p0[1], p1[1], k*2)) if k < .5 else (lerp(p1[0], p2[0], (k - .5)*2), lerp(p1[1], p2[1], (k - .5)*2))
        ang = math.degrees(math.atan2(-(p2[1] - p0[1]), p2[0] - p0[0]))
        put(img, rod(300, 40), px, py, rot=ang)
    show_label(img, lt, tm, "MEJILLA", 860, 1500, fg=(30, 30, 36), size=90, rot=3)
    show_label(img, lt, tc, "¡SALIÓ POR ARRIBA!", 540, 820, size=96, rot=-3)
    c.cam = [1.02, 540, 1150]
S5SFX = lambda c: [(c.wf("entró"), "whoosh"), (c.wf("mejilla"), "pop"), (c.wf("cabeza"), "crack", .5), (c.wf("cabeza"), "pop")]

def s6(img, c, lt):
    quarry_bg(img, 0, lt)
    tp = c.wf("perdió"); th = c.wf("hablando")
    L = dict(GAGE); L.update(hat=None, bandage=True)
    p = mk(**idle(lt), t=lt)
    p.update(eyes="spiral" if lt < tp + .2 else "open", mouth="wobble" if lt < tp + .2 else "smile")
    if lt > th - .4: p.update(**talk(lt))
    draw_fig(img, L, p, 380, 1780, sc=1.0)
    pd = mk(**idle(lt, 2), eyes="wide", mouth="o", brow=16, look=(-1, 0), t=lt)
    draw_fig(img, DOC, pd, 820, 1780, sc=1.0, flip=True)
    put(img, doctor_bag(), 980, 1730, anchor="b")
    show_label(img, lt, tp, "¡NI SE DESMAYÓ!", 540, 820, size=110, rot=-3)
    show_bubble(img, lt, th, "¡Buenas, doctor!", 360, 1000, 58)
S6SFX = lambda c: [(c.wf("perdió"), "ding", .6), (c.wf("hablando"), "pop")]

def s7(img, c, lt):
    landscape(img, 0, lt, sky_cols=((150, 170, 200), (230, 226, 214)))
    ground(img, 0, (110, 150, 90))
    tp = c.wf("amigos"); tm = c.wf("mismo")
    L = dict(GAGE); L.update(hat=None, bandage=True)
    ang = lt > tp
    p = mk(**idle(lt), t=lt, eyes="angry" if ang else "open", mouth="flat" if ang else "grin")
    head, _ = draw_fig(img, L, p, 540, 1760, sc=1.0)
    if ang: put(img, stormcloud(), head[0] + math.sin(lt*5)*8, head[1] - 300, sc=pop(lt, tp, .4))
    back_k = ease((lt - tp)/.8) if lt > tp else 0
    for L2, x0, fl in ((FR1, 220, False), (FR2, 860, True)):
        x = x0 + (-110 if not fl else 110)*back_k
        draw_fig(img, L2, mk(**idle(lt, x0), mouth="sad" if lt > tp else "smile", eyes="wide" if lt > tp else "open", t=lt, brow=10 if lt > tp else 0), x, 1800, sc=.85, flip=fl)
    show_stamp(img, lt, 0.1, 540, 900, "SOBREVIVIÓ", (40, 140, 70))
    show_label(img, lt, tm, "YA NO ERA EL MISMO", 540, 1120, size=100, rot=2)
S7SFX = lambda c: [(0.1, "stamp"), (c.wf("amigos"), "thunder", .35), (c.wf("mismo"), "pop")]

def s8(img, c, lt):
    img.alpha_composite(grad((40, 70, 80), (26, 50, 58)))
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(14): d.line((60 + i*70, 1500, 90 + i*70, 1530), fill=(255, 255, 255, 30), width=4)
    td = c.wf("descubrió"); tf = c.wf("delantera"); tp = c.wf("personalidad")
    glow = lt > tf
    put(img, brain(1.3, front=glow and (int(lt*4) % 2 == 0 or lt > tf + 1)), 540, 1280)
    if glow: arrow(img, (900, 980), (820, 1130), ease((lt - tf)/.3), (255, 210, 60))
    put(img, bulb(), 200, 900, sc=pop(lt, td, .35), rot=8)
    show_label(img, lt, tf, "LÓBULO FRONTAL", 640, 860, fg=(30, 30, 36), size=96, rot=-2)
    show_label(img, lt, tp, "= PERSONALIDAD", 540, 1640, size=110, rot=2)
    c.cam = [1.0 + .06*ease(lt/c.T), 540, 1200]
S8SFX = lambda c: [(c.wf("descubrió"), "ding", .7), (c.wf("delantera"), "pop"), (c.wf("personalidad"), "sparkle")]

def s9(img, c, lt):
    img.alpha_composite(grad((60, 40, 46), (30, 22, 26)))
    d = ImageDraw.Draw(img, "RGBA")
    d.polygon([(420, 0), (660, 0), (900, 1700), (180, 1700)], fill=(255, 240, 200, 40))
    tk = c.wf("cráneo"); tb = c.wf("barra"); th = c.wf("Harvard")
    put(img, case(640, 820), 540, 1300)
    put(img, skull_front(.95), 440, 1160, sc=pop(lt, tk - .2, .4))
    put(img, rod(560, 40), 720, 1120, rot=90, sc=pop(lt, tb, .4))
    show_label(img, lt, th, "MUSEO · HARVARD", 540, 1760, fg=(30, 30, 36), size=96, rot=-1)
    show_stamp(img, lt, th + .9, 760, 860)
    c.cam = [1.0 + .08*ease(lt/c.T), 540, 1200]
S9SFX = lambda c: [(c.wf("cráneo") - .2, "pop"), (c.wf("barra"), "pop"), (c.wf("Harvard"), "ding", .7), (c.wf("Harvard") + .9, "stamp")]

SHOTS = [dict(beat=0, draw=s0, sfx=S0SFX, cut="none"), dict(beat=1, draw=s1, sfx=S1SFX), dict(beat=2, draw=s2, sfx=S2SFX),
         dict(beat=3, draw=s3, sfx=S3SFX), dict(beat=4, draw=s4, sfx=S4SFX), dict(beat=5, draw=s5, sfx=S5SFX),
         dict(beat=6, draw=s6, sfx=S6SFX), dict(beat=7, draw=s7, sfx=S7SFX), dict(beat=8, draw=s8, sfx=S8SFX), dict(beat=9, draw=s9, sfx=S9SFX)]
MOOD = "mystery"
