"""PV30 · PASÓ DE VERDAD · Espías que engañaron a Hitler, parte 6: Virginia Hall, la espía de la pierna de madera."""
from engine import *
from chars import *
from props import *
from extra import pepe_finale, FINSFX, cam_keys
from story_popov import GER, phone_share, finger_at
import os, random
COVER = os.environ.get("NOCAP") == "1"

HALL = dict(DEF_LOOK); HALL.update(hair_style="long", hair=(120, 62, 36), dress=(64, 74, 104), shirt=(64, 74, 104), shirt_d=(50, 58, 84),
                                   belt=(40, 40, 50), collar=(240, 236, 226), skin=(240, 200, 170), boot=(50, 36, 28))
HALL_C = dict(HALL); HALL_C.update(hat="fedora", hat_col=(80, 50, 40), dress=(150, 110, 70), shirt=(150, 110, 70), shirt_d=(120, 86, 54))  # gabardina
OLD = dict(HALL); OLD.update(hair_style="bun", hair=(196, 196, 200), dress=(110, 92, 70), shirt=(110, 92, 70), shirt_d=(90, 74, 56), collar=(220, 214, 200))

# ------------------------------------------------------------------ sprites
@cached
def wood_leg():
    def dr(c):
        c.rect((60, 0, 200, 90), (120, 80, 50), 20)                       # encaje
        c.poly([(70, 80), (190, 80), (170, 520), (90, 520)], (178, 124, 74))
        for i in range(6): c.line([(95 + i*14, 100), (100 + i*12, 500)], (150, 100, 60), 4)
        c.rect((70, 150, 190, 180), (70, 60, 50)); c.rect((74, 300, 186, 326), (70, 60, 50))  # correas
        c.poly([(80, 510), (180, 510), (250, 590), (60, 600)], (60, 46, 36))  # pie / zapato
    return paper_sprite(270, 620, dr, border=6, shadow=(8, 10))

@cached
def wanted(title="SE BUSCA", sub="LA DAMA QUE COJEA"):
    def dr(c):
        c.rect((0, 0, 520, 700), (236, 222, 180), 6)
        c.text((260, 80), title, anton(92), (120, 30, 30), anchor="mm")
        c.rect((90, 150, 430, 500), (200, 186, 150), 6)
        c.circ(260, 280, 80, (120, 100, 80)); c.chord((140, 360, 380, 560), 180, 360, (120, 100, 80))
        c.text((260, 560), sub, anton(46), (40, 30, 30), anchor="mm")
        c.text((260, 640), "? ? ?", anton(50), (120, 30, 30), anchor="mm")
    return paper_sprite(520, 700, dr, border=6)

@cached
def desk_doc():
    def dr(c):
        c.rect((0, 0, 560, 720), (250, 248, 236), 8)
        c.text((280, 80), "SOLICITUD", anton(70), (30, 30, 36), anchor="mm")
        c.text((280, 150), "CUERPO DIPLOMÁTICO", mont(30, "Bold"), (90, 90, 100), anchor="mm")
        for i in range(8): c.rect((60, 220 + i*50, 500 if i % 3 else 400, 232 + i*50), (196, 196, 200))
    return paper_sprite(560, 720, dr)

@cached
def cheese():
    def dr(c):
        c.poly([(10, 220), (330, 220), (330, 120), (40, 40)], (250, 206, 80)); c.poly([(10, 220), (40, 40), (60, 50), (40, 220)], (226, 180, 60))
        for (x, y, r) in ((120, 160, 22), (230, 180, 16), (270, 140, 12), (180, 110, 14)): c.circ(x, y, r, (220, 170, 50))
    return paper_sprite(340, 240, dr, border=5, shadow=(6, 8))

@cached
def dsc_medal():
    def dr(c):
        c.rect((90, 0, 210, 150), (40, 60, 140)); c.rect((110, 0, 130, 150), (230, 230, 236)); c.rect((170, 0, 190, 150), (200, 40, 50))
        c.poly([(150, 130), (190, 190), (260, 200), (205, 245), (220, 320), (150, 280), (80, 320), (95, 245), (40, 200), (110, 190)], (220, 180, 70))
        c.circ(150, 235, 40, (240, 206, 100))
    return paper_sprite(300, 330, dr, border=6, shadow=(8, 10))

@cached
def radio_set():
    def dr(c):
        c.rect((0, 40, 420, 300), (90, 76, 60), 16); c.rect((20, 60, 400, 140), (40, 40, 46), 8)
        for i in range(3): c.circ(80 + i*120, 220, 34, (200, 196, 180))
        c.rect((180, 0, 240, 50), (60, 50, 40), 6); c.line([(380, 40), (420, -60)], (60, 60, 60), 6)
        c.text((210, 100), "RADIO", anton(44), (120, 220, 130), anchor="mm")
    return paper_sprite(440, 320, dr, border=5, shadow=(6, 8))

@cached
def msg_card(text, col=(30, 30, 36)):
    f = anton(64); tw = int(ImageDraw.Draw(Image.new("RGB", (1, 1))).textlength(text, font=f))
    w = min(980, tw + 80)
    def dr(c):
        c.rect((0, 0, w, 150), (246, 236, 200), 6)
        c.text((w/2, 75), text, f, col, anchor="mm")
    return paper_sprite(w, 150, dr, border=5, shadow=(6, 8))

def peaks(img, lt, pan=0, night=True):
    img.alpha_composite(grad((40, 50, 90) if night else (140, 170, 210), (160, 176, 206) if night else (226, 234, 244)))
    d = ImageDraw.Draw(img, "RGBA")
    for layer, (base, col, h, sp) in enumerate(((1250, (120, 130, 160), 520, .2), (1500, (150, 160, 186), 460, .45))):
        pts = [(-200, H)]
        r = random.Random(layer + 3)
        x = -200 - (pan*sp) % 300
        while x < W + 300:
            pts += [(x, base), (x + 150, base - h*r.uniform(.6, 1.0))]; x += 300
        pts += [(W + 300, H)]
        d.polygon(pts, fill=col + (255,))
        for i in range(1, len(pts) - 2, 2):
            px, py = pts[i + 1]; d.polygon([(px, py), (px - 60, py + 110), (px + 60, py + 110)], fill=(246, 248, 252, 255))
    d.rectangle((0, 1780, W, H), fill=(240, 244, 250, 255))

def snow(img, lt, n=80, seed=3):
    d = ImageDraw.Draw(img, "RGBA"); r = random.Random(seed)
    for _ in range(n):
        x, y, v = r.uniform(0, W), r.uniform(0, H), r.uniform(120, 260)
        yy = (y + lt*v) % H; xx = (x + math.sin(lt + y)*30) % W; s = r.uniform(4, 9)
        d.ellipse((xx - s, yy - s, xx + s, yy + s), fill=(255, 255, 255, 220))

def night_city(img, lt):
    img.alpha_composite(grad((24, 28, 56), (60, 56, 90)))
    d = ImageDraw.Draw(img, "RGBA")
    for i, x in enumerate(range(-40, W + 100, 170)):
        h = 380 + (i*137) % 260; d.rectangle((x, 1500 - h, x + 150, 1800), fill=(40, 40, 64, 255))
        for wy in range(1540 - h, 1760, 70):
            for wx in (x + 25, x + 90):
                if (wx + wy + i) % 3: d.rectangle((wx, wy, wx + 34, wy + 40), fill=(250, 214, 120, 200))
    d.rectangle((0, 1780, W, H), fill=(30, 30, 44, 255))

def source(img, lt, text, y=1860):
    show_label(img, lt, .15, text, 540, y, fg=(60, 60, 70), size=30, rot=0)

# ------------------------------------------------------------------ shots
def s0(img, c, lt):
    """GANCHO: primer plano de Virginia en la nieve con el cartel de SE BUSCA → corte a su pierna de madera."""
    peaks(img, lt, pan=lt*80); snow(img, lt)
    tm = c.wf("pierna")
    put(img, wanted("SE BUSCA", "LA ESPÍA MÁS PELIGROSA"), 800, 1180, sc=.85, rot=6 + math.sin(lt*2)*1.5)
    hd, _ = draw_fig(img, HALL_C, mk(**dict(walk(lt, 1.2, .7), blink=False), t=lt, mouth="flat", brow=-4, look=(.4, 0)), 340, 2050, sc=1.35)
    if lt > tm - .2:
        put(img, wood_leg(), 760, 1420, sc=pop(lt, tm - .2)*1.05, rot=-8)
        show_label(img, lt, tm, "¡DE MADERA!", 760, 1820, size=90, rot=3)
    cam_keys(c, lt, [(0, 1.45, 380, 1250), (tm - .2, 1.25, 700, 1420, "cut")])
S0SFX = lambda c: [(0, "wind:3.0", .5), (0, "stamp", .6), (c.wf("pierna") - .2, "thud"), (c.wf("pierna"), "pop")]

def s1(img, c, lt):
    img.alpha_composite(grad((140, 190, 150), (80, 130, 90)))
    d = ImageDraw.Draw(img, "RGBA")
    for i, x in enumerate(range(-60, W + 100, 200)): put(img, tree(520 + (i % 3)*80, (46, 96, 62), 60 + i % 4), x, 1700, anchor="b")
    d.rectangle((0, 1700, W, H), fill=(90, 120, 70, 255))
    tc = c.wf("caza"); tp = c.wf("perdió")
    hd, _ = draw_fig(img, HALL, mk(**idle(lt), t=lt, mouth="smile" if lt < tc else "sad", look=(.3, 0)), 540, 1900, sc=.85)
    name_card(img, lt, .2, "VIRGINIA HALL", "ESTADOUNIDENSE", y=880)
    if lt > tc: burst(img, 760, 1600, 160, clamp((lt - tc)/.25), seed=4)
    show_label(img, lt, tp, "ACCIDENTE DE CAZA", 540, 1560, fg=(30, 30, 36), size=70, rot=-3)
    source(img, lt, "TURQUÍA, 1933 · CIA / SMITHSONIAN")
    cam_keys(c, lt, [(0, 1.0, 540, 960), (tc, 1.35, 600, 1480, "cut")])
S1SFX = lambda c: [(.2, "pop"), (c.wf("caza"), "crack", .7), (c.wf("perdió"), "pop")]

def s2(img, c, lt):
    img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
    tn = c.wf("Cuthbert")
    put(img, wood_leg(), 540, 1330, sc=1.4, rot=math.sin(lt*2)*4)
    if lt > tn:
        show_label(img, lt, tn, "CUTHBERT", 540, 960, size=150, rot=-4)
        show_bubble(img, lt, tn + .4, "¡Hola!", 760, 1150, size=56)
    cam_keys(c, lt, [(0, 1.5, 540, 1500), (tn, 1.0, 540, 1100, "cut")])
S2SFX = lambda c: [(c.wf("Cuthbert"), "stamp"), (c.wf("Cuthbert") + .4, "pop")]

def s3(img, c, lt):
    tn = c.wf("negaron"); te = c.wf("espía")
    if lt < te - .2:
        img.alpha_composite(grad((214, 204, 184), (190, 180, 160)))
        put(img, desk_doc(), 540, 1320, rot=-3)
        show_stamp(img, lt, tn, 540, 1400, "RECHAZADA", (200, 30, 30))
        cam_keys(c, lt, [(0, 1.0, 540, 1000), (tn, 1.3, 540, 1350, "cut")])
    else:
        night_city(img, lt)
        draw_fig(img, HALL_C, mk(**idle(lt), t=lt, mouth="grin", look=(1, 0), wink=lt > te + .3), 540, 1880, sc=1.15)
        show_label(img, lt, te - .2, "SE HIZO ESPÍA", 540, 900, size=110, rot=-3)
        cam_keys(c, lt, [(0, 1.4, 540, 1300), (te - .2, 1.0, 540, 1000, "cut")])
S3SFX = lambda c: [(c.wf("negaron"), "stamp"), (c.wf("espía") - .2, "whoosh"), (c.wf("espía"), "pop")]

def s4(img, c, lt):
    night_city(img, lt)
    tf = c.wf("Francia"); td = c.wf("dama")
    put(img, radio_set(), 760, 1580, sc=.9)
    draw_fig(img, HALL_C, mk(**idle(lt), t=lt, mouth="flat", look=(.6, .2), af=(1.2, .6)), 330, 1880, sc=1.0)
    show_label(img, lt, tf, "FRANCIA", 540, 900, fg=(30, 30, 36), size=96, rot=-2, t1=td - .4)
    show_label(img, lt, c.wf("Resistencia"), "LA RESISTENCIA", 760, 1320, size=64, rot=3, t1=td - .4)
    if lt > td - .4:
        put(img, wanted("SE BUSCA", "LA DAMA QUE COJEA"), 540, 1250, sc=pop(lt, td - .4)*1.15, rot=-4)
    cam_keys(c, lt, [(0, 1.0, 540, 1000), (c.wf("Resistencia"), 1.3, 650, 1450, "move"), (td - .4, 1.15, 540, 1250, "cut")])
S4SFX = lambda c: [(c.wf("Francia"), "pop"), (c.wf("Resistencia"), "morse:1.2", .4), (c.wf("dama") - .4, "stamp")]

def s5(img, c, lt):
    peaks(img, lt, pan=lt*140); snow(img, lt, 110, 5)
    tp = c.wf("Pirineos"); tm = c.wf("madera")
    x = lerp(200, 700, clamp(lt/c.T))
    draw_fig(img, HALL_C, mk(**dict(walk(lt, 1.1, .6), lean=.12), t=lt, mouth="sad", brow=6), x, 1880, sc=.95)
    show_label(img, lt, .1, "INVIERNO DE 1942", 540, 960, fg=(30, 30, 36), size=90, rot=-2, t1=tp - .2)
    show_label(img, lt, tp, "A PIE POR LOS PIRINEOS", 540, 960, size=80, rot=2, t1=tm - .3)
    if lt > tm - .3:
        show_label(img, lt, tm - .3, "CON LA PIERNA DE MADERA", 540, 960, size=74, rot=-2)
    cam_keys(c, lt, [(0, 1.0, 540, 960), (tp + .6, 1.15, x, 1150, "move"), (tm - .3, 1.0, 540, 960, "move")])
S5SFX = lambda c: [(0, "wind:4.0", .6), (c.wf("Pirineos"), "pop"), (c.wf("madera") - .3, "pop")]

def s6(img, c, lt):
    img.alpha_composite(grad((46, 42, 56), (20, 18, 26)))
    t1 = c.wf("Cuthbert"); t2 = c.wf("contestaron"); t3 = c.wf("sabían")
    put(img, radio_set(), 540, 1620, sc=1.0)
    if lt > t1 - .2: put(img, msg_card("CUTHBERT ME DA PROBLEMAS"), 540, 1000, sc=pop(lt, t1 - .2), rot=-2)
    if lt > t2: put(img, msg_card("SI TE MOLESTA, ELIMÍNALO", (180, 30, 30)), 540, 1230, sc=pop(lt, t2), rot=2)
    if lt > t3 - .2:
        put(img, wood_leg(), 880, 1640, sc=pop(lt, t3 - .2)*.6, rot=12)
        show_stamp(img, lt, t3, 540, 1450, "¡ERA SU PIERNA!")
    cam_keys(c, lt, [(0, 1.3, 540, 1300), (t1, 1.25, 540, 1050, "move"), (t2, 1.25, 540, 1250, "move"), (t3 - .2, 1.0, 540, 1000, "cut")])
S6SFX = lambda c: [(0, "morse:1.5", .5), (c.wf("Cuthbert") - .2, "typing:1.2", .5), (c.wf("contestaron"), "typing:1.2", .5), (c.wf("sabían"), "stamp")]

def s7(img, c, lt):
    img.alpha_composite(grad((160, 200, 150), (110, 150, 100)))
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1720, W, H), fill=(120, 96, 60, 255))
    tv = c.wf("volvió"); tg = c.wf("gris"); tq = c.wf("queso")
    old = lt > tg
    if lt < tq - .3:
        draw_fig(img, OLD if old else HALL, mk(**idle(lt), t=lt, mouth="smile", brow=4 if old else 0, lean=.1 if old else 0), 540, 1850, sc=1.25)
        if old and lt < tg + .3: burst(img, 540, 1150, 260, clamp((lt - tg)/.3), cols=((250, 250, 250), (210, 210, 220), (180, 180, 190)), seed=7)
        show_label(img, lt, tv, "¡VOLVIÓ!", 540, 880, size=110, rot=-3, t1=tg - .1)
        show_label(img, lt, c.wf("disfrazó"), "DISFRAZADA DE ANCIANA", 540, 880, fg=(30, 30, 36), size=80, rot=2)
        cam_keys(c, lt, [(0, 1.0, 540, 1000), (tg, 1.5, 540, 1200, "cut"), (c.wf("disfrazó"), 1.0, 540, 960, "cut")])
    else:
        draw_fig(img, OLD, mk(**idle(lt), t=lt, mouth="grin", af=(1.4, .2), lean=.1, wink=True), 330, 1850, sc=1.05)
        draw_fig(img, GER, mk(**idle(lt, 2), t=lt, mouth="smile", af=(1.2, .2)), 790, 1850, sc=1.05, flip=True)
        put(img, cheese(), 560, 1300 + math.sin(lt*3)*10, sc=pop(lt, tq - .3)*.9)
        show_label(img, lt, tq, "LES VENDIÓ QUESO", 540, 1000, size=96, rot=-2)
        cam_keys(c, lt, [(0, 1.15, 560, 1150)])
S7SFX = lambda c: [(c.wf("volvió"), "pop"), (c.wf("gris"), "sparkle"), (c.wf("queso") - .3, "pop"), (c.wf("queso"), "ding", .5)]

def s8(img, c, lt):
    img.alpha_composite(grad((250, 214, 120), (240, 160, 70)))
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(16):
        a = i*math.pi/8 + lt*.15
        d.polygon([(540, 1300), (540 + math.cos(a)*2000, 1300 + math.sin(a)*2000), (540 + math.cos(a + .1)*2000, 1300 + math.sin(a + .1)*2000)], fill=(255, 255, 255, 40))
    tu = c.wf("única")
    put(img, dsc_medal(), 540, 1300, sc=pop(lt, .1)*1.3, rot=math.sin(lt*2)*4)
    show_label(img, lt, .4, "CRUZ POR SERVICIO DISTINGUIDO", 540, 880, fg=(30, 30, 36), size=60, rot=-2, t1=tu - .2)
    show_label(img, lt, tu, "LA ÚNICA MUJER CIVIL", 540, 880, size=96, rot=2)
    source(img, lt, "1945 · FUENTES: CIA, SMITHSONIAN")
    cam_keys(c, lt, [(0, 1.0, 540, 960), (tu, 1.15, 540, 1100, "cut")])
S8SFX = lambda c: [(.1, "sparkle"), (.4, "pop"), (c.wf("única"), "ding")]

def s9(img, c, lt):
    img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
    tp = c.wf("Envíaselo"); tq = c.wf("vuelto")
    if lt < tq - .3:
        phone_share(img, lt, tp + 1.3, 540, 1300); finger_at(img, lt, tp + .4)
        cam_keys(c, lt, [(0, 1.0, 540, 960), (tp + .9, 1.5, 540, 1380, "move")])
    else:
        show_label(img, lt, tq - .3, "¿TÚ HABRÍAS VUELTO?", 540, 900, fg=(30, 30, 36), size=96, rot=-2)
        show_label(img, lt, c.wf("sí"), "SÍ", 330, 1250, fg=(40, 150, 80), size=200, rot=-5)
        show_label(img, lt, c.wf("no.", end=True) - .2, "NO", 750, 1250, size=200, rot=5)
        cam_keys(c, lt, [(0, 1.0, 540, 960)])
S9SFX = lambda c: [(c.wf("Envíaselo"), "whoosh"), (c.wf("Envíaselo") + 1.3, "pop"), (c.wf("vuelto") - .3, "pop"), (c.wf("sí"), "pop"), (c.wf("no.", end=True) - .2, "pop")]

def s10(img, c, lt): pepe_finale(img, c, lt, card_title="ESPÍAS VS HITLER #6", bubble="¡La parte 7, muy pronto!")

SHOTS = [dict(beat=i, draw=f, sfx=s, **({"cut": "none"} if i == 0 else {})) for i, (f, s) in enumerate(
    [(s0, S0SFX), (s1, S1SFX), (s2, S2SFX), (s3, S3SFX), (s4, S4SFX), (s5, S5SFX), (s6, S6SFX), (s7, S7SFX), (s8, S8SFX), (s9, S9SFX), (s10, FINSFX)])]
MOOD = "spy"
TAIL = 1.6
HOOK = dict(lines=["LA ESPÍA MÁS PELIGROSA", "TENÍA UNA PIERNA DE MADERA"], hl=["peligrosa", "madera"], series="ESPÍAS VS HITLER · PARTE 6", top=True)
HOOK_T = 1.6
KEYWORDS = ["peligrosa", "madera", "Cuthbert", "espía.", "cojea.", "Pirineos", "elimínalo.", "pierna.", "anciana", "queso", "única", "envíaselo"]
