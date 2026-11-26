from engine import *
from chars import *
from props import *

GARBO = dict(DEF_LOOK); GARBO.update(shirt=(150, 118, 84), shirt_d=(124, 96, 66), pants=(120, 94, 66), lapels=(112, 86, 60), collar=(240, 240, 236),
                                     tie=(150, 40, 46), mustache=True, hair_style="slick", hair=(40, 30, 26), belt=None, boot=(40, 30, 26))
GARBO_H = dict(GARBO); GARBO_H.update(hat="fedora", hat_col=(80, 64, 50))
GER = dict(DEF_LOOK); GER.update(hat="peaked", hat_col=(112, 118, 110), shirt=(122, 128, 116), shirt_d=(98, 104, 94), pants=(98, 104, 94),
                                 belt=(40, 40, 40), collar=None, epaulets=(200, 180, 90), boot=(30, 30, 30), hair=(200, 170, 110), cheeks=False)
BRIT = dict(DEF_LOOK); BRIT.update(hat="peaked", hat_col=(150, 120, 80), shirt=(170, 140, 96), shirt_d=(146, 118, 80), pants=(146, 118, 80),
                                   belt=(110, 70, 40), collar=(230, 220, 190), tie=(110, 86, 56), mustache=True, hair=(120, 80, 50))
BRIT2 = dict(BRIT); BRIT2.update(hat=None, mustache=False, hair=(60, 40, 30), glasses=True)
KING = dict(DEF_LOOK); KING.update(hat="crown", shirt=(40, 50, 90), shirt_d=(30, 40, 72), pants=(40, 50, 90), sash=(60, 100, 190), epaulets=(230, 190, 70),
                                   belt=None, collar=None, mustache=False, hair=(110, 80, 50), medals=2)
SOLD = dict(GER); SOLD.update(hat="helmet", hat_col=(100, 108, 96), epaulets=None, hair=(120, 90, 60))
OFFICE = (196, 212, 200); OFFICE_G = (200, 200, 196)

@cached
def desk(w=760):
    def dr(c):
        c.rect((0, 0, w, 50), (120, 80, 52), 10); c.rect((30, 50, 230, 330), (100, 66, 42), 6); c.rect((w-230, 50, w-30, 330), (100, 66, 42), 6)
        for y in (110, 200): c.rect((60, y, 200, y + 10), (80, 52, 34))
        c.rect((w*.45, -60, w*.62, 0), (230, 220, 200), 4); c.rect((w*.48, -90, w*.6, -60), (240, 236, 220), 4)
    return paper_sprite(w, 330, dr)

def office(img, wall, lt):
    img.alpha_composite(room_bg(wall, (130, 96, 70), win=True, frame=False, seed=3))

def s0(img, c, lt):
    office(img, (150, 150, 160), lt)
    vignette(img, 120)
    tm = c.wf("medalla"); tw = c.wf("engañó")
    p = mk(**idle(lt), t=lt, wink=lt > tw, mouth="grin" if lt > tw else "smile", look=(.3, 0))
    L = dict(GARBO_H)
    head, _ = draw_fig(img, L, p, 600, 2120, sc=1.45)
    # german officer slides in from right with medal
    k = ease((lt - tm + .7)/.6) if lt > tm - .7 else 0
    if k > 0: draw_fig(img, GER, mk(**idle(lt, 2), af=(.3, 1.6), mouth="flat", look=(-1, 0), t=lt), lerp(1400, 990, k), 2120, sc=1.3, flip=True)
    if lt > tm: put(img, iron_cross(.55), 690, 1560, sc=pop(lt, tm, .35))
    P = c.P("sp")
    if abs(lt - tm) < .02: P.emit(690, 1560, 20, (200, 500), (255, 230, 120, 255), .6, size=(4, 8))
    P.draw(img)
    c.cam = [1.0 + .07*ease(lt/c.T), 540, 1100]
S0SFX = lambda c: [(c.wf("engañó"), "ding", .5), (c.wf("medalla") - .7, "whoosh"), (c.wf("medalla"), "coin")]

def s1(img, c, lt):
    office(img, OFFICE, lt)
    tr = c.wf("rechazaron"); ti = c.wf("ingleses")
    draw_fig(img, BRIT, mk(**idle(lt, 1), t=lt, tilt=(math.sin(lt*12)*.12 if tr < lt < tr + 1.2 else 0), mouth="flat" if lt > tr else "smile",
                           eyes="angry" if lt > tr else "open"), 760, 1660, sc=.9, flip=True)
    put(img, desk(), 760, 1700, anchor="b")
    k = ease(lt/1.6)
    p = mk(**(walk(lt) if k < 1 else idle(lt)), t=lt)
    if lt > tr: p.update(mouth="sad", brow=10)
    draw_fig(img, GARBO, p, lerp(-150, 270, k), 1820, sc=1.0)
    name_card(img, lt, .1, "JUAN PUJOL GARCÍA", "BARCELONA, 1912", y=780)
    show_label(img, lt, ti, "INGLATERRA", 760, 1060, fg=(30, 30, 36), size=80, rot=3)
    show_stamp(img, lt, tr, 540, 1300, "RECHAZADO")
S1SFX = lambda c: [(.1, "pop"), (c.wf("ingleses"), "pop"), (c.wf("rechazaron"), "stamp")]

def s2(img, c, lt):
    office(img, OFFICE_G, lt)
    te = c.wf("espía"); ta = c.wf("alemanes")
    k = ease((lt - .3)/1.2)
    p = mk(**(walk(lt) if 0 < k < 1 else idle(lt)), t=lt, mouth="grin", wink=lt > ta + .3)
    if lt > te: p.update(af=(.9, -.2))
    draw_fig(img, GARBO_H, p, lerp(-150, 380, k), 1800, sc=1.0)
    pg = mk(**idle(lt, 3), t=lt, mouth="grin" if lt > ta else "flat")
    if lt > te: pg.update(af=(.9, -.2))
    draw_fig(img, GER, pg, 760, 1800, sc=1.0, flip=True)
    show_label(img, lt, te, "ESPÍA...", 400, 820, fg=(30, 30, 36), size=110, rot=-3)
    show_label(img, lt, ta, "¡DE LOS ALEMANES!", 600, 980, size=110, rot=2)
S2SFX = lambda c: [(c.wf("espía"), "pop"), (c.wf("alemanes"), "pop"), (c.wf("alemanes") + .3, "ding", .5)]

def s3(img, c, lt):
    tl_ = c.wf("Londres"); tb = c.wf("Lisboa"); ti = c.wf("inventándose")
    if lt < ti - .1:
        img.alpha_composite(grad((60, 80, 100), (40, 56, 72)))
        mx, my = 540, 1250
        put(img, map_card("europe"), mx, my)
        L_ = (mx - 450 + 370, my - 450 + 380); B_ = (mx - 450 + 170, my - 450 + 760)
        if lt > tl_: put(img, pin_spr((90, 90, 100)), L_[0], L_[1] - 50, sc=pop(lt, tl_))
        if lt > tb:
            dashed(img, B_, L_, ease((lt - tb)/.6), (206, 50, 40), 10)
            put(img, pin_spr(), B_[0], B_[1] - 50, sc=pop(lt, tb))
        show_label(img, lt, tl_, "LONDRES (MENTIRA)", 640, 760, fg=(30, 30, 36), size=80, rot=-2)
        show_label(img, lt, tb, "LISBOA (VERDAD)", 440, 1810, size=86, rot=2)
        c.cam = [1.02 + .05*ease(lt/c.T), 540, 1200]
    else:
        u = lt - ti
        office(img, (214, 196, 170), lt)
        put(img, desk(860), 540, 1720, anchor="b")
        put(img, typewriter(), 600, 1360, sc=pop(lt, ti + .1))
        put(img, book((60, 120, 170), "LONDRES"), 230, 1300, rot=8, sc=pop(lt, ti + .25))
        put(img, newspaper(), 900, 1280, rot=-8, sc=pop(lt, ti + .4))
        P = c.P("pp")
        if int(u*30) % 6 == 0 and u > .4: P.emit(600, 1200, 1, (300, 500), (250, 248, 240, 255), 1.4, g=-50, size=(22, 30), ang=(-2.2, -1.0))
        P.draw(img)
        show_label(img, lt, ti + .2, "INFORMES 100% INVENTADOS", 540, 880, size=84, rot=-2)
        c.cam = [1.05, 540, 1250]
S3SFX = lambda c: [(c.wf("Londres"), "pop"), (c.wf("Lisboa"), "pop"), (c.wf("inventándose") - .1, "whoosh"), (c.wf("inventándose") + .3, "typing:2.0", .8)]

def s4(img, c, lt):
    office(img, OFFICE, lt)
    tg = c.wf("Garbo"); td = c.wf("doble")
    draw_fig(img, BRIT2, mk(**idle(lt, 4), t=lt, af=(.8, -.3)), 260, 1800, sc=.95)
    draw_fig(img, GARBO, mk(**idle(lt), t=lt, mouth="grin" if lt > tg else "smile", af=(.7, -.2)), 760, 1800, sc=.95, flip=True)
    put(img, folder(), 520, 1420, sc=pop(lt, .3), rot=math.sin(lt*2)*3)
    show_label(img, lt, td, "AGENTE DOBLE", 540, 800, fg=(30, 30, 36), size=110, rot=-2)
    show_label(img, lt, tg, "NOMBRE EN CLAVE: GARBO", 540, 970, size=96, rot=2)
S4SFX = lambda c: [(.3, "whoosh"), (c.wf("doble"), "pop"), (c.wf("Garbo"), "stamp")]

def s5(img, c, lt):
    img.alpha_composite(grad((70, 74, 92), (40, 42, 56)))
    ti = c.wf("inventados"); tp = c.wf("pagaba"); tv = c.wf("veintisiete")
    for i in range(27):
        r, col = divmod(i, 9)
        x = 100 + col*110; y = 1100 + r*220
        t0 = tv + i*.04 - .3
        put(img, ghost_spy(dashed=lt > ti + i*.02, seed=i % 3 + 1), x, y, sc=.72*pop(lt, t0, .25))
    counter_label(img, lt, tv - .3, tv + .8, 0, 27, 540, 820, "{:d}", " ESPÍAS", 110, (30, 30, 36))
    show_label(img, lt, ti, "¡TODOS INVENTADOS!", 540, 1780, size=100, rot=-2)
    if lt > tp:
        r = random.Random(4)
        for i in range(16):
            u = lt - tp - i*.07
            if u > 0: put(img, bill(), r.uniform(80, 1000), -100 + u*900, rot=r.uniform(-30, 30) + u*80, sc=.7)
S5SFX = lambda c: [(c.wf("veintisiete") + i*.04 - .3, "pop", .5) for i in range(0, 27, 3)] + [(c.wf("inventados"), "ding", .6), (c.wf("pagaba"), "coin"), (c.wf("pagaba") + .4, "coin", .7)]

def beach(img, lt, boats=True):
    sky(img, (150, 170, 190), (220, 220, 214))
    put(img, cloud(1.0, (220, 222, 230), 7), (200 + lt*10) % 1400 - 200, 260)
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1150, W, H), fill=(70, 110, 140, 255))
    for i in range(7):
        y = 1170 + i*70; ph = lt*1.5 + i
        d.line([(x, y + math.sin(x/60 + ph)*8) for x in range(0, W + 20, 20)], fill=(140, 180, 200, 200), width=5)
    if boats:
        for i, (x, y, s) in enumerate(((180, 1300, .7), (560, 1380, .9), (900, 1270, .6), (360, 1500, 1.1), (800, 1560, 1.2))):
            put(img, boat(s), x + math.sin(lt + i)*10, y + math.sin(lt*2 + i)*8 - lt*30)
    put(img, hills((224, 206, 160), 1780, 60, 3, .5, 41), W/2, H/2)

def s6(img, c, lt):
    td = c.wf("Desembarco")
    beach(img, lt)
    put(img, calendar("6", "JUN", "1944"), 540, 980, sc=pop(lt, .15)*(1 - clamp((lt - td + .2)/.3)))
    show_label(img, lt, td, "DESEMBARCO DE NORMANDÍA", 540, 900, size=90, rot=-2)
    c.cam = [1.0 + .08*ease(lt/c.T), 540, 1200]
S6SFX = lambda c: [(.15, "pop"), (0, "wind:4", .6), (c.wf("Desembarco"), "boom_soft", .8)]

def s7(img, c, lt):
    img.alpha_composite(grad((60, 80, 100), (40, 56, 72)))
    mx, my = 540, 1220
    put(img, map_card("channel"), mx, my)
    N_ = (mx - 450 + 300, my - 450 + 620); C_ = (mx - 450 + 760, my - 450 + 420); E_ = (mx - 450 + 420, my - 450 + 160)
    td = c.wf("distracción"); tv = c.wf("verdad")
    if lt > .2: arrow(img, E_, N_, ease((lt - .2)/.6), (140, 140, 150), 20)
    show_label(img, lt, td, "¿DISTRACCIÓN?", 300, 1640, fg=(30, 30, 36), size=80, rot=-3)
    if lt > tv: arrow(img, (E_[0] + 160, E_[1]), C_, ease((lt - tv)/.5), (206, 50, 40), 34)
    show_label(img, lt, tv + .2, "¡EL ATAQUE REAL!", 760, 800, size=96, rot=2)
    put(img, radio(), 880, 1720, sc=pop(lt, .4))
    if lt > .5:
        d = ImageDraw.Draw(img, "RGBA")
        for i in range(3):
            r = 60 + ((lt*120 + i*50) % 150); d.arc((880 - r, 1600 - r, 880 + r, 1600 + r), 220, 320, fill=(255, 255, 255, int(200*(1 - r/210))), width=6)
S7SFX = lambda c: [(.5, "morse:3", .7), (c.wf("distracción"), "pop"), (c.wf("verdad"), "whoosh"), (c.wf("verdad") + .2, "pop")]

def s8(img, c, lt):
    sky(img, (150, 170, 190), (226, 226, 220))
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1300, W, H), fill=(70, 110, 140, 255))
    for i in range(5):
        y = 1330 + i*80; d.line([(x, y + math.sin(x/60 + lt*1.4 + i)*8) for x in range(0, W + 20, 20)], fill=(140, 180, 200, 200), width=5)
    put(img, hills((150, 160, 110), 1560, 50, 3, .9, 42), W/2, H/2)
    tn = c.wf("nunca")
    for i, x in enumerate((140, 400, 660, 920)):
        yawn = (i == 2 and 1.2 < lt < 2.4)
        draw_fig(img, SOLD, mk(**idle(lt, i), t=lt, look=(0, -.2), mouth="yawn" if yawn else "flat", eyes="sleep" if yawn else "open"), x, 1820, sc=.62, key=None)
    put(img, clock(), 880, 860, sc=.8)
    clock_hands(img, 880, 860, lt*4, .8)
    show_label(img, lt, tn, "NUNCA LLEGÓ", 380, 900, size=110, rot=-3)
S8SFX = lambda c: [(0, "tick:4", .8), (c.wf("nunca"), "thud", .6)]

def s9(img, c, lt):
    img.alpha_composite(grad((40, 40, 48), (16, 16, 22)))
    rays = ImageDraw.Draw(img, "RGBA")
    for i in range(16):
        a = i*math.pi/8 + lt*.2
        rays.polygon([(540, 1200), (540 + math.cos(a)*1400, 1200 + math.sin(a)*1400), (540 + math.cos(a + .12)*1400, 1200 + math.sin(a + .12)*1400)], fill=(255, 220, 140, 22))
    put(img, iron_cross(1.6), 540, 1200, sc=pop(lt, .1, .4), rot=math.sin(lt*2)*4)
    show_label(img, lt, c.wf("Cruz"), "CRUZ DE HIERRO", 540, 1650, size=110, rot=-2)
S9SFX = lambda c: [(.1, "sparkle"), (c.wf("Cruz"), "pop")]

def s10(img, c, lt):
    office(img, (210, 190, 200), lt)
    tr = c.wf("rey"); tc = c.wf("condecoró"); tm = c.wf("Medallas"); tg = c.wf("guerra")
    k = ease((lt - tr + .2)/.7) if lt > tr - .2 else 0
    draw_fig(img, KING, mk(**idle(lt, 5), t=lt, af=(.3, 1.6) if lt < tc + .6 else (.16, -.12), mouth="smile"), lerp(1400, 800, k), 1840, sc=1.0, flip=True)
    L = dict(GARBO)
    p = mk(**idle(lt), t=lt, mouth="grin" if lt > tc else "smile", wink=lt > tg)
    draw_fig(img, L, p, 380, 1840, sc=1.0)
    put(img, iron_cross(.42), 330, 1290)
    if lt > tc: put(img, round_medal(), 450, 1290, sc=.55*pop(lt, tc))
    show_label(img, lt, tm, "ALEMANIA", 300, 800, fg=(30, 30, 36), size=90, rot=-3)
    show_label(img, lt, tm + .3, "INGLATERRA", 760, 930, size=90, rot=3)
    show_stamp(img, lt, tg + .5, 560, 1090)
    c.cam = [1.0 + .05*ease(lt/c.T), 540, 1150]
S10SFX = lambda c: [(c.wf("rey") - .2, "whoosh"), (c.wf("condecoró"), "coin"), (c.wf("Medallas"), "pop"), (c.wf("Medallas") + .3, "pop"), (c.wf("guerra") + .5, "stamp")]

SHOTS = [dict(beat=0, draw=s0, sfx=S0SFX, cut="none"), dict(beat=1, draw=s1, sfx=S1SFX), dict(beat=2, draw=s2, sfx=S2SFX),
         dict(beat=3, draw=s3, sfx=S3SFX), dict(beat=4, draw=s4, sfx=S4SFX), dict(beat=5, draw=s5, sfx=S5SFX),
         dict(beat=6, draw=s6, sfx=S6SFX), dict(beat=7, draw=s7, sfx=S7SFX), dict(beat=8, draw=s8, sfx=S8SFX),
         dict(beat=9, draw=s9, sfx=S9SFX), dict(beat=10, draw=s10, sfx=S10SFX)]
MOOD = "spy"
