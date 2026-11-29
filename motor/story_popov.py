from engine import *
from chars import *
from props import *
from extra import pepe_finale, FINSFX
import os
COVER = os.environ.get("NOCAP") == "1"

POPOV = dict(DEF_LOOK); POPOV.update(shirt=(36, 36, 44), shirt_d=(26, 26, 32), pants=(36, 36, 44), lapels=(20, 20, 26), collar=(250, 250, 250),
                                     tie=(30, 30, 34), hair_style="slick", hair=(30, 24, 20), belt=None, boot=(20, 20, 24), skin=(232, 196, 160), cheeks=False)
POPOV_H = dict(POPOV); POPOV_H.update(hat="fedora", hat_col=(50, 46, 44))
GER = dict(DEF_LOOK); GER.update(hat="peaked", hat_col=(112, 118, 110), shirt=(122, 128, 116), shirt_d=(98, 104, 94), pants=(98, 104, 94),
                                 belt=(40, 40, 40), collar=None, epaulets=(200, 180, 90), boot=(30, 30, 30), hair=(200, 170, 110), cheeks=False)
BRIT = dict(DEF_LOOK); BRIT.update(shirt=(60, 70, 96), shirt_d=(48, 56, 80), pants=(60, 70, 96), lapels=(46, 54, 76), tie=(140, 40, 40), collar=(240, 240, 240),
                                   belt=None, mustache=True, hair=(120, 80, 50))
HOOVER = dict(DEF_LOOK); HOOVER.update(shirt=(70, 74, 84), shirt_d=(56, 60, 70), pants=(70, 74, 84), lapels=(56, 60, 70), tie=(120, 40, 40), collar=(250, 250, 250),
                                       belt=None, hair=(30, 26, 24), skin=(226, 186, 156), cheeks=False)
FLEM = dict(DEF_LOOK); FLEM.update(shirt=(30, 40, 70), shirt_d=(24, 32, 56), pants=(30, 40, 70), lapels=(24, 32, 56), tie=(30, 30, 34), collar=(250, 250, 250),
                                   belt=None, hair=(60, 44, 34), hair_style="slick", skin=(234, 200, 170))
FELT = (30, 110, 70); CASINO = ((90, 24, 30), (40, 10, 16))

# ------------------------------------------------------------------ sprites
@cached
def telegram(dot=True):
    def dr(c):
        c.rect((0, 0, 520, 360), (246, 232, 196), 8); c.rect((0, 0, 520, 60), (200, 170, 110), 8)
        c.text((260, 32), "TELEGRAMA", anton(40), (90, 60, 30), anchor="mm")
        for i in range(5): c.rect((40, 100 + i*46, 480 if i % 2 else 400, 116 + i*46), (180, 166, 140))
        if dot: c.circ(330, 116, 7, (20, 20, 24))
    return paper_sprite(520, 360, dr)

@cached
def lens():
    def dr(c):
        c.circ(200, 200, 190, (50, 50, 56)); c.circ(200, 200, 168, (246, 232, 196))
        c.text((200, 120), "PEARL HARBOR", anton(44), (180, 40, 40), anchor="mm")
        for i in range(5): c.rect((70, 170 + i*36, 330 if i % 2 else 290, 182 + i*36), (90, 80, 70))
        c.rect((340, 340, 400, 520), (80, 56, 36), 20)
    return paper_sprite(420, 540, dr)

@cached
def questionnaire():
    def dr(c):
        c.rect((0, 0, 640, 860), (250, 248, 238), 8)
        c.text((320, 70), "PEARL HARBOR", anton(70), (180, 40, 40), anchor="mm")
        c.rect((60, 120, 580, 128), (180, 40, 40))
        qs = ["¿AERÓDROMOS?", "¿HANGARES?", "¿PROFUNDIDAD?", "¿REDES ANTITORPEDO?", "¿BARCOS?"]
        for i, q in enumerate(qs):
            c.text((80, 190 + i*90), f"{i + 1}. {q}", anton(42), (40, 40, 46), anchor="lm")
        c.rect((60, 660, 580, 820), (200, 226, 240), 10)
        c.poly([(160, 760), (230, 700), (330, 690), (420, 720), (480, 780), (380, 800), (250, 800)], (210, 196, 150))
        for x in (230, 330, 420): c.circ(x, 740, 12, (200, 40, 40))
    return paper_sprite(640, 860, dr)

@cached
def tricycle():
    def dr(c):
        c.circ(110, 250, 100, (40, 40, 44)); c.circ(110, 250, 70, (230, 230, 230)); c.circ(110, 250, 14, (40, 40, 44))
        c.circ(360, 300, 50, (40, 40, 44)); c.circ(470, 300, 50, (40, 40, 44))
        c.line([(110, 250), (200, 120), (380, 220), (360, 300)], (200, 40, 40), 22); c.line([(200, 120), (170, 60)], (200, 40, 40), 18)
        c.rect((120, 40, 230, 66), (40, 40, 44), 10); c.rect((330, 190, 440, 216), (40, 40, 44), 10)
    return paper_sprite(530, 360, dr)

@cached
def clipper():
    def dr(c):
        c.ell((0, 60, 620, 170), (210, 214, 220)); c.poly([(560, 90), (660, 20), (680, 40), (620, 120)], (190, 194, 200))
        c.rect((160, 40, 480, 70), (180, 184, 190), 14)
        for x in (220, 300, 360, 420): c.circ(x, 34, 18, (90, 90, 96))
        for x in range(120, 520, 50): c.circ(x, 110, 9, (60, 90, 130))
    return paper_sprite(690, 190, dr)

@cached
def warplane(sc=1.0):
    w, h = int(300*sc), int(140*sc)
    def dr(c):
        k = sc
        c.ell((20*k, 50*k, 280*k, 90*k), (150, 156, 150)); c.poly([(110*k, 60*k), (180*k, 60*k), (150*k, 10*k)], (130, 136, 130))
        c.poly([(110*k, 80*k), (180*k, 80*k), (150*k, 130*k)], (130, 136, 130)); c.poly([(250*k, 60*k), (290*k, 30*k), (290*k, 70*k)], (130, 136, 130))
        c.circ(150*k, 100*k, 12*k, (200, 40, 40)); c.circ(30*k, 70*k, 10*k, (60, 60, 60))
    return paper_sprite(w, h, dr, border=3, shadow=(4, 6))

@cached
def battleship():
    def dr(c):
        c.poly([(0, 120), (900, 120), (840, 220), (60, 220)], (110, 116, 126)); c.rect((280, 40, 620, 120), (130, 136, 146), 8)
        c.rect((420, 0, 470, 40), (90, 96, 106)); c.rect((150, 90, 260, 120), (100, 106, 116)); c.rect((640, 90, 750, 120), (100, 106, 116))
        c.line([(200, 100), (80, 80)], (90, 96, 106), 12); c.line([(700, 100), (820, 80)], (90, 96, 106), 12)
    return paper_sprite(900, 230, dr)

@cached
def smoke(seed=1):
    def dr(c):
        r = random.Random(seed)
        for i in range(7): c.circ(120 + r.uniform(-60, 60), 300 - i*40, 70 - i*4, (70, 70, 76))
    return paper_sprite(260, 400, dr, border=0, shadow=(0, 0), texamt=6)

@cached
def roulette():
    def dr(c):
        c.ell((0, 0, 520, 300), (110, 70, 40)); c.ell((40, 24, 480, 276), (30, 30, 30))
        for i in range(18):
            a = i*2*math.pi/18
            c.poly([(260, 150), (260 + math.cos(a)*210, 150 + math.sin(a)*120), (260 + math.cos(a + .35)*210, 150 + math.sin(a + .35)*120)], (200, 40, 40) if i % 2 else (30, 30, 30))
        c.ell((180, 104, 340, 196), (200, 160, 80)); c.circ(260, 150, 18, (230, 200, 120))
    return paper_sprite(520, 300, dr)

@cached
def chips():
    def dr(c):
        for i, col in enumerate(((200, 40, 40), (40, 80, 160), (230, 230, 230), (30, 30, 30))):
            for j in range(4): c.ell((i*90, 120 - j*22, i*90 + 80, 160 - j*22), col)
    return paper_sprite(360, 170, dr, border=3, shadow=(3, 4))

@cached
def cocktail():
    def dr(c):
        c.poly([(0, 0), (140, 0), (70, 90)], (220, 236, 244)); c.poly([(18, 14), (122, 14), (70, 76)], (240, 200, 90))
        c.rect((64, 88, 76, 170), (220, 236, 244)); c.rect((30, 166, 110, 180), (220, 236, 244), 6); c.circ(110, 10, 14, (60, 140, 60))
    return paper_sprite(140, 182, dr, border=3, shadow=(3, 4))

def cocktail_hand(c, h):
    x, y = h; c.poly([(x - 40, y - 110), (x + 40, y - 110), (x, y - 60)], (240, 200, 90)); c.rect((x - 4, y - 62, x + 4, y), (220, 236, 244))

def paper_hand(c, h):
    x, y = h; c.rect((x - 50, y - 120, x + 50, y + 10), (250, 248, 238), 6); c.rect((x - 36, y - 100, x + 36, y - 88), (180, 40, 40))
    for i in range(3): c.rect((x - 36, y - 70 + i*22, x + 30, y - 62 + i*22), (120, 110, 100))

@cached
def safe():
    def dr(c):
        c.rect((0, 0, 460, 500), (70, 76, 86), 20); c.rect((30, 30, 430, 470), (96, 104, 116), 14)
        c.circ(230, 250, 110, (60, 64, 72)); c.circ(230, 250, 84, (180, 184, 190))
        for i in range(12):
            a = i*math.pi/6; c.line([(230 + math.cos(a)*70, 250 + math.sin(a)*70), (230 + math.cos(a)*84, 250 + math.sin(a)*84)], (60, 64, 72), 6)
        c.rect((380, 200, 410, 300), (180, 184, 190), 8)
    return paper_sprite(460, 500, dr)

@cached
def star_spr():
    def dr(c):
        pts = []
        for i in range(10):
            r = 90 if i % 2 == 0 else 38; a = -math.pi/2 + i*math.pi/5; pts.append((100 + math.cos(a)*r, 100 + math.sin(a)*r))
        c.poly(pts, (255, 206, 40))
    return paper_sprite(200, 200, dr, border=4, shadow=(4, 6))

# ------------------------------------------------------------------ backgrounds
def casino_bg(img, lt):
    img.alpha_composite(grad(*CASINO))
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(5):
        x = 120 + i*210; d.ellipse((x - 50, 160, x + 50, 260), fill=(255, 220, 140, 70 + int(30*math.sin(lt*3 + i))))
        d.line((x, 0, x, 160), fill=(200, 170, 100, 255), width=4)
    d.rectangle((0, 1640, W, H), fill=(60, 20, 26, 255))

def office(img, wall=(186, 196, 206)):
    img.alpha_composite(room_bg(wall, (120, 90, 70), win=True, frame=False, seed=4))

def harbor(img, lt, hz=1250):
    img.alpha_composite(grad((140, 190, 230), (236, 230, 210)))
    d = ImageDraw.Draw(img, "RGBA")
    d.polygon([(0, hz - 120), (260, hz - 260), (520, hz - 150), (760, hz - 300), (W, hz - 140), (W, hz), (0, hz)], fill=(110, 150, 100, 255))
    d.rectangle((0, hz, W, H), fill=(60, 120, 160, 255))
    for i in range(8):
        y = hz + 30 + i*i*10
        d.line([(x, y + math.sin(x/60 + lt*1.4 + i)*(4 + i)) for x in range(0, W + 20, 20)], fill=(255, 255, 255, 60 + i*6), width=3 + i//3)

def sky_ocean(img, lt):
    img.alpha_composite(grad((120, 176, 226), (226, 238, 246)))
    for i, (x, y, s) in enumerate(((150, 600, .9), (760, 450, .7), (1000, 900, .8))): put(img, cloud(s, (250, 250, 252), i + 3), (x - lt*60) % (W + 600) - 300, y)
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1500, W, H), fill=(50, 110, 160, 255))

# ------------------------------------------------------------------ shots
def s0(img, c, lt):
    """GANCHO: Pearl Harbor detrás, aviones llegando; Popov en primer plano con el aviso en la mano."""
    harbor(img, lt, 1300)
    put(img, battleship(), 300, 1290, sc=.7); put(img, battleship(), 860, 1330, sc=.6)
    for i in range(5):
        x = 1050 - lt*420 + i*190; y = 760 + i*55 + math.sin(lt*2 + i)*8
        put(img, warplane(.8), x, y, rot=-6)
    tn = c.wf("nadie")
    p = mk(**dict(idle(lt), blink=False), t=lt, hand_f=paper_hand, af=(1.4, 1.6), mouth="o" if lt < tn else "sad", eyes="wide", brow=8 if lt > tn else 0, look=(.4, -.2))
    draw_fig(img, POPOV_H, p, 430, 2180, sc=1.35)
    show_label(img, lt, c.wf("cuatro"), "4 MESES ANTES", 760, 1520, size=96, rot=4)
    show_stamp(img, lt, tn, 760, 1700, "IGNORADO")
    if abs(lt - tn) < 1/30 + .001: c.shake = 14
    elif 0 < lt - tn < .3: c.shake = 14*(1 - (lt - tn)/.3)
    c.cam = [1.0 + .05*ease(lt/c.T), 540, 1150]
S0SFX = lambda c: [(0, "whoosh_long", .6), (c.wf("cuatro"), "pop"), (c.wf("nadie"), "stamp")]

def s1(img, c, lt):
    casino_bg(img, lt)
    put(img, roulette(), 760, 1640, sc=.9)
    draw_fig(img, GER, mk(**idle(lt, 2), t=lt, look=(-1, 0), mouth="flat"), 860, 1640, sc=.7, flip=True)
    draw_fig(img, POPOV, mk(**idle(lt), t=lt, hand_f=cocktail_hand, af=(1.3, 1.5), mouth="grin", wink=(lt % 2.5) < .25), 360, 1880, sc=1.0)
    name_card(img, lt, c.wf("Dusko"), "DUSKO POPOV", "PLAYBOY YUGOSLAVO", y=870)
    show_label(img, lt, c.wf("Hitler"), "ESPÍA DE HITLER", 790, 1110, fg=(30, 30, 36), size=66, rot=3)
S1SFX = lambda c: [(c.wf("Dusko"), "pop"), (c.wf("Hitler"), "pop"), (.1, "coin", .4)]

def s2(img, c, lt):
    office(img, (196, 206, 214))
    tb = c.wf("británicos"); tt = c.wf("Triciclo")
    draw_fig(img, BRIT, mk(**idle(lt, 1), t=lt, look=(-1, 0), mouth="smile" if lt > tb else "flat"), 820, 1840, sc=.9, flip=True)
    draw_fig(img, POPOV, mk(**idle(lt), t=lt, wink=lt > tb, mouth="grin", look=(1, 0)), 330, 1840, sc=.95)
    show_label(img, lt, c.wf("doble"), "AGENTE DOBLE", 540, 870, size=110, rot=-2, t1=tt - .35)
    if lt > tt - .3:
        put(img, tricycle(), 560, 900, sc=pop(lt, tt - .3, .35)*.8, rot=math.sin(lt*4)*3)
        show_label(img, lt, tt, "NOMBRE EN CLAVE: TRICICLO", 540, 1480, fg=(30, 30, 36), size=66, rot=2)
S2SFX = lambda c: [(c.wf("doble"), "pop"), (c.wf("Triciclo") - .3, "pop"), (c.wf("Triciclo"), "ding", .5)]

def s3(img, c, lt):
    tm = c.wf("micropunto")
    if lt < tm - .4:
        sky_ocean(img, lt)
        put(img, clipper(), lerp(1200, 300, ease(lt/max(.5, tm - .4))), 1100, rot=-3)
        show_label(img, lt, .15, "AGOSTO 1941", 540, 880, fg=(30, 30, 36), size=110, rot=-2)
        show_label(img, lt, c.wf("Estados"), "RUMBO A EE. UU.", 540, 1450, size=86, rot=2)
    else:
        img.alpha_composite(grad((90, 70, 56), (60, 46, 36)))
        put(img, telegram(), 540, 1250, sc=1.5)
        k = ease((lt - tm + .2)/.6)
        put(img, lens(), lerp(1200, 700, k), lerp(1500, 1180, k), sc=.95)
        show_label(img, lt, tm, "MICROPUNTO", 540, 880, size=120, rot=-2)
        show_label(img, lt, c.wf("diminuto"), "UN PUNTO DIMINUTO", 540, 1700, fg=(30, 30, 36), size=76, rot=2)
        c.cam = [1.0 + .1*k, 540, 1250]
S3SFX = lambda c: [(0, "whoosh_long", .5), (.15, "pop"), (c.wf("micropunto") - .4, "whoosh"), (c.wf("micropunto"), "ding", .5), (c.wf("diminuto"), "pop")]

def s4(img, c, lt):
    img.alpha_composite(grad((90, 70, 56), (60, 46, 36)))
    put(img, questionnaire(), 540, 1420, sc=pop(lt, .05, .35)*1.15, rot=-2)
    show_label(img, lt, c.wf("entera"), "UNA PÁGINA ENTERA", 540, 860, size=96, rot=-2)
    tr = c.wf("redes")
    if lt > tr: d = ImageDraw.Draw(img, "RGBA"); d.ellipse((150, 1340, 940, 1500), outline=(220, 30, 30, 255), width=10)
    c.cam = [1.0 + .08*ease(lt/c.T), 540, 1250]
S4SFX = lambda c: [(.05, "whoosh"), (c.wf("entera"), "pop"), (c.wf("aeródromos"), "pop", .5), (c.wf("redes"), "pop")]

def s5(img, c, lt):
    img.alpha_composite(grad((40, 36, 48), (14, 12, 18)))
    ta = c.wf("ataque")
    p = mk(**idle(lt), t=lt, eyes="wide", mouth="o" if lt > ta else "flat", brow=10, hand_f=paper_hand, af=(1.2, 1.4))
    head, _ = draw_fig(img, POPOV, p, 540, 2150, sc=1.25)
    put(img, bulb(), head[0] + 250, head[1] - 220, sc=pop(lt, c.wf("claro")))
    show_label(img, lt, ta, "¡UN ATAQUE!", 540, 880, size=140, rot=-3)
    if lt > ta: c.shake = 10*max(0, 1 - (lt - ta)/.3)
S5SFX = lambda c: [(c.wf("claro"), "ding"), (c.wf("ataque"), "boom_soft")]

def s6(img, c, lt):
    office(img, (176, 186, 196))
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((660, 740, 980, 880), fill=(30, 50, 90, 255)); d.text((820, 810), "FBI", font=anton(110), fill=(240, 220, 120), anchor="mm")
    tf = c.wf("fió")
    draw_fig(img, HOOVER, mk(**idle(lt, 2), t=lt, eyes="angry" if lt > tf else "open", mouth="flat", look=(-1, 0), af=(-.3, 1.9) if lt > tf else (.16, -.12)), 820, 1880, sc=.98, flip=True)
    draw_fig(img, POPOV, mk(**talk(lt), t=lt), 290, 1880, sc=.95)
    show_label(img, lt, c.wf("Hoover"), "EDGAR HOOVER", 820, 990, fg=(30, 30, 36), size=70, rot=3)
    for i, (w_, spr) in enumerate((("fiestas", cocktail()), ("casinos", chips()), ("actrices", star_spr()))):
        tw = c.wf(w_)
        if lt > tw: put(img, spr, 130 + i*170, 900, sc=pop(lt, tw)*.75, rot=(i - 1)*8)
    show_stamp(img, lt, tf, 560, 1480, "NO ME FÍO")
S6SFX = lambda c: [(c.wf("FBI"), "pop"), (c.wf("fiestas"), "pop"), (c.wf("casinos"), "coin"), (c.wf("actrices"), "pop"), (c.wf("fió"), "stamp")]

def s7(img, c, lt):
    harbor(img, lt, 1300)
    put(img, battleship(), 320, 1300, sc=.75); put(img, battleship(), 860, 1340, sc=.65)
    tp = c.wf("atacan")
    for i in range(7):
        x = 1150 - lt*300 + i*170; y = 680 + i*45
        put(img, warplane(.9), x, y, rot=-8)
    if lt > tp:
        for i, (x, y) in enumerate(((300, 1080), (800, 1120), (560, 1060))):
            put(img, smoke(i + 1), x, y - (lt - tp)*40, sc=pop(lt, tp + i*.2, .4), alpha=.9)
    put(img, calendar("7", "DIC", "1941"), 220, 980, sc=pop(lt, .1), rot=-4)
    show_label(img, lt, c.wf("Pearl"), "PEARL HARBOR", 680, 900, size=96, rot=3)
    c.cam = [1.03 + .05*ease(lt/c.T), 540, 1100]
S7SFX = lambda c: [(.1, "pop"), (0, "whoosh_long", .6), (c.wf("atacan"), "boom_soft"), (c.wf("Pearl"), "thud", .6)]

def s8(img, c, lt):
    casino_bg(img, lt)
    put(img, roulette(), 540, 1500, sc=1.2)
    put(img, chips(), 700, 1660, sc=.8)
    tf = c.wf("Fleming")
    draw_fig(img, POPOV, mk(**idle(lt), t=lt, mouth="grin", af=(1.5, -.4)), 300, 1880, sc=.9)
    k = ease((lt - c.wf("vigilaba") + .5)/.8) if lt > c.wf("vigilaba") - .5 else 0
    if k > 0:
        draw_fig(img, FLEM, mk(**idle(lt, 3), t=lt, look=(-1, 0), eyes="open", mouth="flat"), lerp(1300, 830, k), 1700, sc=.8, flip=True)
    show_label(img, lt, c.wf("Portugal"), "CASINO · PORTUGAL", 540, 880, size=90, rot=-2)
    if lt > tf:
        d = ImageDraw.Draw(img, "RGBA"); d.ellipse((620, 860, 1040, 1720), outline=(255, 206, 40, 255), width=10)
        show_label(img, lt, tf, "IAN FLEMING", 790, 960, fg=(30, 30, 36), size=80, rot=3)
S8SFX = lambda c: [(c.wf("increíble"), "riser:1.0", .4), (c.wf("Portugal"), "coin"), (c.wf("vigilaba") - .5, "whoosh"), (c.wf("Fleming"), "ding")]

def s9(img, c, lt):
    img.alpha_composite(grad((236, 226, 206), (210, 196, 170)))
    tb = c.wf("Bond"); tp = c.wf("Popov")
    draw_fig(img, FLEM, mk(**idle(lt), t=lt, look=(.8, .6), mouth="smile", af=(1.6, -.2)), 300, 1880, sc=.95)
    put(img, typewriter(), 720, 1500, sc=1.0)
    show_label(img, lt, c.wf("Años"), "AÑOS DESPUÉS…", 540, 880, fg=(30, 30, 36), size=90, rot=-2)
    show_label(img, lt, tb, "JAMES BOND", 720, 1180, size=130, rot=3)
    if lt > tp:
        put(img, label("¿INSPIRADO EN POPOV?", (30, 30, 36), 70), 540, 1030, sc=pop(lt, tp))
S9SFX = lambda c: [(0, "typing:2.0", .5), (c.wf("Bond"), "ding"), (c.wf("Popov"), "pop")]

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

def s10(img, c, lt):
    img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
    tp = c.wf("Envíaselo"); tq = c.wf("creído")
    if lt < tq - .3:
        phone_share(img, lt, tp + 1.5, 540, 1300); finger_at(img, lt, tp + .5)
    else:
        show_label(img, lt, tq - .3, "¿LE HABRÍAS CREÍDO?", 540, 900, fg=(30, 30, 36), size=96, rot=-2)
        show_label(img, lt, c.wf("sí", nth=0) if True else 0, "SÍ", 330, 1250, fg=(40, 150, 80), size=200, rot=-5)
        show_label(img, lt, c.wf("no", end=True) - .2, "NO", 750, 1250, size=200, rot=5)
S10SFX = lambda c: [(c.wf("Envíaselo"), "whoosh"), (c.wf("Envíaselo") + 1.5, "pop"), (c.wf("creído") - .3, "pop"), (c.wf("sí"), "pop"), (c.wf("no", end=True) - .2, "pop")]

def s11(img, c, lt):
    img.alpha_composite(grad((40, 36, 48), (14, 12, 18)))
    put(img, safe(), 540, 1350, sc=pop(lt, .05, .35), rot=math.sin(lt*2)*2)
    show_label(img, lt, c.wf("parte"), "PARTE 5", 540, 870, size=150, rot=-3)
    show_label(img, lt, c.wf("ladrón"), "EL LADRÓN QUE", 540, 1040, fg=(30, 30, 36), size=80, rot=2)
    show_label(img, lt, c.wf("engañó"), "ENGAÑÓ A HITLER", 540, 1700, fg=(30, 30, 36), size=80, rot=-2)
S11SFX = lambda c: [(.05, "thud"), (c.wf("parte"), "pop"), (c.wf("ladrón"), "pop"), (c.wf("engañó"), "ding", .5)]

def s12(img, c, lt): pepe_finale(img, c, lt, card_title="DUSKO POPOV", bubble="¡Mañana, la parte 5!")

SHOTS = [dict(beat=0, draw=s0, sfx=S0SFX, cut="none"), dict(beat=1, draw=s1, sfx=S1SFX), dict(beat=2, draw=s2, sfx=S2SFX),
         dict(beat=3, draw=s3, sfx=S3SFX), dict(beat=4, draw=s4, sfx=S4SFX), dict(beat=5, draw=s5, sfx=S5SFX),
         dict(beat=6, draw=s6, sfx=S6SFX), dict(beat=7, draw=s7, sfx=S7SFX), dict(beat=8, draw=s8, sfx=S8SFX),
         dict(beat=9, draw=s9, sfx=S9SFX), dict(beat=10, draw=s10, sfx=S10SFX), dict(beat=11, draw=s11, sfx=S11SFX),
         dict(beat=11, at=69.75, draw=s12, sfx=FINSFX)]
MOOD = "spy"
TAIL = 3.4
HOOK = dict(lines=["AVISÓ DE PEARL HARBOR", "Y NADIE LE CREYÓ"], hl=["pearl", "harbor", "nadie"], series="ESPÍAS VS HITLER · PARTE 4", top=True)
HOOK_T = 1.6
KEYWORDS = ["pearl", "harbor", "popov", "triciclo", "micropunto", "ataque", "hoover", "fleming", "bond", "envíaselo"]
