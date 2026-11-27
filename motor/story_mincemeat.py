from engine import *
from chars import *
from props import *
import os
COVER = os.environ.get("NOCAP") == "1"

MART = dict(DEF_LOOK); MART.update(hat="peaked", hat_col=(120, 104, 70), shirt=(140, 122, 84), shirt_d=(116, 100, 66), pants=(130, 112, 76),
                                   belt=(100, 80, 50), collar=(220, 210, 180), tie=(90, 76, 50), hair=(70, 50, 36), skin=(226, 206, 186), cheeks=False, boot=(50, 36, 26), epaulets=(160, 140, 90))
MICH = dict(DEF_LOOK); MICH.update(shirt=(110, 96, 80), shirt_d=(90, 78, 64), pants=(80, 76, 72), hair=(60, 44, 34), beard=True, belt=None, collar=None,
                                   skin=(226, 200, 176), cheeks=False, hat="cap", hat_col=(76, 70, 66), boot=(50, 40, 34))
BRIT = dict(DEF_LOOK); BRIT.update(shirt=(60, 70, 96), shirt_d=(48, 56, 80), pants=(60, 70, 96), lapels=(46, 54, 76), tie=(140, 40, 40), collar=(240, 240, 240),
                                   belt=None, mustache=True, hair=(120, 80, 50))
BRIT2 = dict(BRIT); BRIT2.update(mustache=False, glasses=True, hair=(50, 36, 30), tie=(40, 90, 60))
GER = dict(DEF_LOOK); GER.update(hat="peaked", hat_col=(112, 118, 110), shirt=(122, 128, 116), shirt_d=(98, 104, 94), pants=(98, 104, 94),
                                 belt=(40, 40, 40), collar=None, epaulets=(200, 180, 90), boot=(30, 30, 30), hair=(200, 170, 110), cheeks=False)
SPA = dict(DEF_LOOK); SPA.update(hat="cap", hat_col=(40, 50, 80), shirt=(230, 230, 236), shirt_d=(200, 200, 206), pants=(60, 70, 110), skin=(214, 164, 120),
                                 hair=(30, 26, 22), mustache=True, belt=None, collar=None)
SPO = dict(DEF_LOOK); SPO.update(hat="peaked", hat_col=(30, 40, 70), shirt=(40, 50, 84), shirt_d=(30, 40, 70), pants=(40, 50, 84), epaulets=(220, 190, 80),
                                 belt=None, collar=(240, 240, 240), skin=(220, 176, 136), hair=(30, 26, 22), mustache=True)
SOLD = dict(GER); SOLD.update(hat="helmet", hat_col=(100, 108, 96), epaulets=None, hair=(120, 90, 60))

# map coords (local to the 900x900 card)
HUELVA = (110, 520); SICILY = (690, 640); SARD = (470, 450); GREECE = (840, 560); AFRICA = (600, 840); BERLIN = (640, 40)

@cached
def med_map(w=900, h=900):
    sea = (150, 196, 222); land = (226, 210, 166); dk = (206, 188, 140)
    def dr(c):
        c.rect((0, 0, w, h), sea, 16)
        c.poly([(0, 0), (w, 0), (w, 200), (760, 240), (620, 230), (540, 200), (420, 260), (300, 250), (0, 300)], dk)                 # N Europe
        c.poly([(20, 300), (300, 270), (330, 330), (250, 520), (130, 560), (40, 520), (10, 400)], land)                                 # Iberia
        c.poly([(530, 210), (600, 230), (650, 320), (720, 420), (800, 470), (790, 520), (740, 500), (760, 590), (720, 600), (690, 520), (610, 420), (540, 330), (520, 260)], land)  # Italy
        c.poly([(640, 620), (760, 610), (700, 680)], land)                                                                              # Sicily
        c.poly([(450, 390), (500, 395), (505, 500), (455, 505)], land)                                                                  # Sardinia
        c.poly([(780, 240), (w, 220), (w, 700), (860, 680), (820, 600), (840, 520), (800, 440), (770, 330)], land)                     # Balkans/Greece
        c.poly([(0, 760), (300, 700), (520, 720), (700, 780), (w, 760), (w, h), (0, h)], land)                                          # Africa
    return paper_sprite(w, h, dr, border=8)

@cached
def briefcase():
    def dr(c):
        c.rect((0, 50, 340, 260), (90, 56, 34), 18); c.arc((110, 0, 230, 100), 180, 360, (60, 36, 22), 16)
        c.rect((150, 120, 190, 160), (220, 190, 90), 6); c.rect((0, 140, 340, 150), (70, 44, 26))
    return paper_sprite(340, 260, dr)

def chain(img, p0, p1, lt=0):
    d = ImageDraw.Draw(img, "RGBA"); n = 9
    for i in range(n):
        x = lerp(p0[0], p1[0], i/(n - 1)); y = lerp(p0[1], p1[1], i/(n - 1)) + math.sin(i/(n - 1)*math.pi)*30
        if i % 2: d.ellipse((x - 18, y - 10, x + 18, y + 10), outline=(170, 170, 180, 255), width=6)
        else: d.ellipse((x - 10, y - 18, x + 10, y + 18), outline=(150, 150, 160, 255), width=6)

@cached
def letter(heart=True, col=(250, 246, 232)):
    def dr(c):
        c.rect((0, 0, 300, 220), col, 8); c.poly([(0, 0), (150, 110), (300, 0)], tuple(int(v*.92) for v in col))
        if heart: c.circ(132, 140, 22, (210, 50, 70)); c.circ(168, 140, 22, (210, 50, 70)); c.poly([(112, 150), (188, 150), (150, 196)], (210, 50, 70))
    return paper_sprite(300, 220, dr)

@cached
def photo():
    def dr(c):
        c.rect((0, 0, 240, 300), (250, 250, 246), 6); c.rect((20, 20, 220, 240), (170, 160, 150))
        c.circ(120, 110, 50, (220, 200, 180)); c.chord((60, 50, 180, 170), 180, 360, (90, 60, 40)); c.circ(60, 110, 26, (90, 60, 40)); c.circ(180, 110, 26, (90, 60, 40))
        c.chord((50, 160, 190, 300), 180, 360, (120, 70, 90)); c.text((120, 270), "PAM", anton(34), (60, 60, 70), anchor="mm")
    return paper_sprite(240, 300, dr)

@cached
def ticket():
    def dr(c):
        c.rect((0, 0, 320, 140), (240, 200, 90), 10)
        for y in range(10, 140, 26): c.circ(240, y, 6, (200, 160, 60))
        c.text((120, 50), "TEATRO", anton(48), (120, 40, 40), anchor="mm"); c.text((120, 100), "LONDRES", anton(30), (120, 40, 40), anchor="mm")
    return paper_sprite(320, 140, dr)

@cached
def idcard():
    def dr(c):
        c.rect((0, 0, 560, 340), (236, 228, 206), 14); c.rect((0, 0, 560, 60), (60, 70, 110), 14)
        c.text((280, 32), "NAVAL IDENTITY CARD", anton(34), (250, 250, 250), anchor="mm")
        c.rect((30, 90, 200, 300), (200, 196, 186)); c.circ(115, 170, 46, (226, 206, 186)); c.chord((69, 120, 161, 200), 180, 360, (70, 50, 36))
        c.chord((50, 220, 180, 330), 180, 360, (140, 122, 84))
        c.text((380, 130), "MAJOR", anton(40), (30, 30, 36), anchor="mm"); c.text((380, 190), "W. MARTIN", anton(56), (30, 30, 36), anchor="mm")
        c.text((380, 260), "ROYAL MARINES", anton(32), (150, 40, 40), anchor="mm")
    return paper_sprite(560, 340, dr)

@cached
def tank():
    def dr(c):
        c.rect((0, 60, 220, 110), (60, 64, 60), 26); c.rect((20, 30, 200, 70), (100, 108, 96), 10); c.rect((70, 0, 150, 40), (100, 108, 96), 10); c.rect((140, 14, 250, 26), (80, 86, 76), 6)
        for x in (30, 75, 120, 165, 200): c.circ(x, 86, 14, (40, 40, 40))
    return paper_sprite(250, 120, dr, border=4, shadow=(4, 6))

@cached
def grave(two=False):
    def dr(c):
        c.rect((0, 120, 520, 640), (226, 224, 216), 10); c.chord((0, 0, 520, 260), 180, 360, (226, 224, 216))
        c.circ(260, 110, 10, (150, 150, 150)); c.line([(260, 70), (260, 160)], (150, 150, 150), 10); c.line([(220, 100), (300, 100)], (150, 150, 150), 10)
        c.text((260, 220), "WILLIAM MARTIN", anton(50), (60, 60, 66), anchor="mm")
        c.text((260, 280), "MAYOR · ROYAL MARINES", anton(28), (90, 90, 96), anchor="mm")
        for y in (330, 360): c.rect((120, y, 400, y + 8), (190, 188, 180))
        if two:
            c.rect((40, 430, 480, 440), (180, 160, 110))
            c.text((260, 490), "GLYNDWR MICHAEL", anton(50), (150, 40, 40), anchor="mm")
            c.text((260, 550), "SIRVIÓ COMO EL MAYOR MARTIN", anton(26), (90, 90, 96), anchor="mm")
    return paper_sprite(520, 640, dr)

@cached
def cypress(h=700, seed=1):
    def dr(c): c.ell((0, 0, 160, h - 40), (40, 84, 54)); c.rect((70, h - 60, 90, h), (90, 66, 44))
    return paper_sprite(160, h, dr, seed=seed)

# ------------------------------------------------------------------ helpers
def night_sea(img, lt, hz=1150):
    img.alpha_composite(grad((14, 20, 48), (44, 50, 90))); img.alpha_composite(stars_layer(5, 140))
    g = Image.new("RGBA", (W, H)); ImageDraw.Draw(g).ellipse((760, 260, 920, 420), fill=(250, 240, 200, 255)); img.alpha_composite(g.filter(ImageFilter.GaussianBlur(3)))
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, hz, W, H), fill=(22, 40, 76, 255))
    for i in range(9):
        y = hz + 20 + i*i*12
        d.line([(x, y + math.sin(x/(50 + i*8) + lt*1.4 + i)*(5 + i*1.5)) for x in range(0, W + 20, 20)], fill=(120, 150, 200, 60 + i*8), width=4 + i//2)

def lying(img, L, p, cx, cy, sc=.7, rot=0):
    spr, hp, fp = figure(L, p)
    spr = spr.rotate(90 + rot, expand=True, resample=Image.BICUBIC)
    put(img, spr, cx, cy, sc=sc)

def mapscene(img, lt, cx=540, cy=1250):
    img.alpha_composite(grad((60, 80, 100), (40, 56, 72)))
    put(img, med_map(), cx, cy)
    return lambda p: (cx - 450 + p[0], cy - 450 + p[1])

def office(img, wall=(196, 212, 200)):
    img.alpha_composite(room_bg(wall, (130, 96, 70), win=True, frame=False, seed=3))

# ------------------------------------------------------------------ shots
def s0(img, c, lt):
    night_sea(img, lt)
    bob = math.sin(lt*2)*12
    lying(img, MART, mk(t=lt, eyes="sleep", mouth="flat", af=(.4, 0), ab=(-.2, 0)), 540, 1480 + bob, sc=.62, rot=-4)
    put(img, briefcase(), 760, 1420 + bob, sc=.5, rot=8)
    d = ImageDraw.Draw(img, "RGBA"); pts = [(x, 1520 + math.sin(x/60 + lt*3)*10) for x in range(0, W + 20, 20)]
    d.polygon(pts + [(W, H), (0, H)], fill=(22, 40, 76, 200)); d.line(pts, fill=(180, 200, 240, 160), width=6)
    P = c.P("spl")
    if lt < 1/30 + .001: P.emit(540, 1500, 40, (300, 900), (220, 235, 255, 230), 1.0, g=1400, size=(12, 26), ang=(-2.8, -.3))
    P.draw(img)
    if COVER: c.shake = 0; return
    show_label(img, lt, .05, "UN MUERTO...", 540, 780, fg=(30, 30, 36), size=110, rot=-2)
    show_label(img, lt, c.wf("Hitler"), "...ENGAÑÓ A HITLER", 540, 930, size=110, rot=2)
    if lt > c.wf("Huelva"):
        put(img, pin_spr(), 300, 1150, sc=pop(lt, c.wf("Huelva")))
        show_label(img, lt, c.wf("Huelva"), "HUELVA", 300, 1290, fg=(30, 30, 36), size=80, rot=-3)
    c.shake = 16*max(0, 1 - lt/.4)
    c.cam = [1.1 - .07*ease(lt/c.T), 540, 1250]
S0SFX = lambda c: [(0, "boom_soft"), (0, "wind:3.4", .5), (.05, "pop"), (c.wf("Hitler"), "stamp"), (c.wf("Huelva"), "pop")]

def s1(img, c, lt):
    M = mapscene(img, lt)
    ti = c.wf("invadir"); te = c.wf("esperaban")
    show_label(img, lt, .05, "1943", 540, 780, fg=(30, 30, 36), size=130, rot=-3)
    if lt > ti: arrow(img, M(AFRICA), M(SICILY), ease((lt - ti)/.7), (60, 120, 200), 30)
    if lt > c.wf("Sicilia"): put(img, pin_spr(), M(SICILY)[0], M(SICILY)[1] - 50, sc=pop(lt, c.wf("Sicilia")))
    show_label(img, lt, c.wf("Sicilia"), "SICILIA", M(SICILY)[0] - 220, M(SICILY)[1] + 40, size=80, rot=-3)
    if lt > te:
        for i, (dx, dy) in enumerate(((-140, -120), (0, -160), (130, -110))):
            k_ = pop(lt, te + i*.12)
            if k_ > .05: draw_fig(img, SOLD, mk(**idle(lt, i), t=lt, mouth="flat", look=(0, .5)), M(SICILY)[0] + dx, M(SICILY)[1] + dy + 40, sc=.26*k_)
        show_label(img, lt, te + .3, "LOS ESPERABAN", 540, 1820, size=90, rot=2)
    c.cam = [1.02 + .05*ease(lt/c.T), 540, 1250]
S1SFX = lambda c: [(.05, "pop"), (c.wf("invadir"), "whoosh"), (c.wf("Sicilia"), "pop"), (c.wf("esperaban"), "pop", .6), (c.wf("esperaban") + .12, "pop", .6), (c.wf("esperaban") + .3, "thud", .7)]

def s2(img, c, lt):
    office(img)
    ti = c.wf("idea"); tc = c.wf("cadáver")
    draw_fig(img, BRIT, mk(**(talk(lt) if lt < ti else idle(lt)), t=lt), 280, 1820, sc=.95)
    p2 = mk(**idle(lt, 2), t=lt, eyes="wide" if lt > ti else "open", mouth="grin" if lt > ti else "flat")
    if lt > ti: p2.update(af=(2.6, .3))
    draw_fig(img, BRIT2, p2, 780, 1820, sc=.95, flip=True)
    if lt > ti:
        put(img, bulb(), 780, 900, sc=pop(lt, ti, .35))
        g = Image.new("RGBA", (W, H)); ImageDraw.Draw(g).ellipse((640, 760, 920, 1040), fill=(255, 240, 150, int(120*clamp((lt - ti)/.3)))); img.alpha_composite(g.filter(ImageFilter.GaussianBlur(30)))
    show_label(img, lt, .1, "ESPÍAS BRITÁNICOS", 540, 780, fg=(30, 30, 36), size=96, rot=-2, t1=ti - .1)
    show_label(img, lt, tc, "¡USAR UN CADÁVER!", 440, 1150, size=104, rot=-3)
S2SFX = lambda c: [(.1, "pop"), (c.wf("idea"), "ding"), (c.wf("cadáver"), "stamp")]

def s3(img, c, lt):
    img.alpha_composite(grad((110, 110, 122), (70, 70, 80)))
    d = ImageDraw.Draw(img, "RGBA")
    for r in range(0, 1700, 70):
        off = 0 if (r//70) % 2 else 70
        for x in range(-70 + off, W, 140): d.rectangle((x + 4, r + 4, x + 136, r + 66), fill=(130, 112, 104, 255))
    d.rectangle((0, 1700, W, H), fill=(70, 70, 76, 255))
    tg = c.wf("Glyndwr")
    draw_fig(img, MICH, mk(**idle(lt), t=lt, mouth="flat", look=(.3, .2)), 540, 1860, sc=1.0)
    show_label(img, lt, tg, "GLYNDWR MICHAEL", 540, 780, fg=(30, 30, 36), size=104, rot=-2)
    show_label(img, lt, c.wf("hogar"), "SIN HOGAR", 300, 940, size=84, rot=-3)
    show_label(img, lt, c.wf("Gales"), "GALES", 800, 960, size=84, rot=3)
    c.cam = [1.0 + .07*ease(lt/c.T), 540, 1250]
S3SFX = lambda c: [(0, "rain:3", .3), (c.wf("Glyndwr"), "pop"), (c.wf("hogar"), "pop"), (c.wf("Gales"), "pop")]

def s4(img, c, lt):
    office(img, (180, 190, 210))
    tm = c.wf("mayor")
    L = MART if lt > tm else MICH
    draw_fig(img, L, mk(**idle(lt), t=lt, mouth="flat", eyes="open"), 300, 1860, sc=.95)
    if lt - tm < .2 and lt > tm: flash(img, .8*(1 - (lt - tm)/.2))
    P = c.P("sp")
    if abs(lt - tm) < 1/30: P.emit(300, 1300, 30, (200, 600), (255, 230, 120, 255), .7, size=(5, 10))
    P.draw(img)
    show_label(img, lt, c.wf("identidad"), "IDENTIDAD FALSA", 540, 780, size=104, rot=-2)
    if lt > tm + .2: put(img, idcard(), 700, 1200, sc=pop(lt, tm + .2)*.9, rot=5)
    show_label(img, lt, c.wf("Royal"), "ROYAL MARINES", 720, 1480, fg=(30, 30, 36), size=80, rot=-2)
S4SFX = lambda c: [(c.wf("identidad"), "pop"), (c.wf("mayor"), "sparkle"), (c.wf("mayor") + .2, "pop"), (c.wf("Royal"), "pop")]

def s5(img, c, lt):
    img.alpha_composite(grad((140, 122, 84), (110, 96, 64)))
    d = ImageDraw.Draw(img, "RGBA")
    d.rounded_rectangle((140, 1000, 940, 1800), 40, fill=(126, 108, 72, 255)); d.rectangle((140, 1000, 940, 1120), fill=(116, 98, 64, 255))
    for x in (300, 780): d.ellipse((x - 26, 1040, x + 26, 1092), fill=(200, 180, 110, 255))
    ta = c.wf("amor"); tn = c.wf("novia"); tt = c.wf("teatro")
    put(img, letter(), 320, 1300, sc=pop(lt, ta), rot=-8 + math.sin(lt*2)*3)
    put(img, letter(True, (240, 230, 250)), 420, 1420, sc=pop(lt, ta + .2), rot=6)
    put(img, photo(), 760, 1350, sc=pop(lt, tn)*.95, rot=7 + math.sin(lt*2 + 1)*3)
    put(img, ticket(), 540, 1650, sc=pop(lt, tt), rot=-4)
    show_label(img, lt, .05, "EN SUS BOLSILLOS", 540, 780, fg=(30, 30, 36), size=96, rot=-2)
    show_label(img, lt, tn, "NOVIA INVENTADA", 640, 940, size=90, rot=3)
    c.cam = [1.03, 540, 1250]
S5SFX = lambda c: [(.05, "pop"), (c.wf("amor"), "pop"), (c.wf("amor") + .2, "pop"), (c.wf("novia"), "pop"), (c.wf("novia") + .1, "ding", .5), (c.wf("teatro"), "pop")]

def s6(img, c, lt):
    tg = c.wf("Grecia")
    if lt < tg - .1:
        office(img, (170, 160, 170)); vignette(img, 110)
        tm = c.wf("muñeca"); tc = c.wf("cartas")
        put(img, briefcase(), 680, 1500, sc=pop(lt, .1)*1.2, rot=math.sin(lt*2)*2)
        draw_fig(img, MART, mk(**idle(lt), t=lt, eyes="sleep", mouth="flat", af=(.5, -.2)), 260, 1900, sc=.9)
        if lt > tm: chain(img, (390, 1330), (560, 1380))
        if lt > tc: put(img, folder("TOP SECRET"), 680, 1080, sc=pop(lt, tc), rot=-4)
        show_label(img, lt, tm, "ATADO A LA MUÑECA", 540, 780, fg=(30, 30, 36), size=90, rot=-2)
        show_label(img, lt, tc + .3, "CARTAS FALSAS", 640, 1270, size=80, rot=3)
    else:
        M = mapscene(img, lt)
        tc_ = c.wf("Cerdeña")
        for t0, pos, name, dx, dy in ((tg, GREECE, "GRECIA", -120, -200), (tc_, SARD, "CERDEÑA", -150, 70)):
            if lt > t0:
                put(img, pin_spr(), M(pos)[0], M(pos)[1] - 50, sc=pop(lt, t0))
                show_label(img, lt, t0, name, M(pos)[0] + dx, M(pos)[1] + dy, size=72, rot=-3)
        put(img, pin_spr((120, 120, 130)), M(SICILY)[0], M(SICILY)[1] - 50)
        show_stamp(img, lt, tc_ + .5, 540, 800, "MENTIRA")
        c.cam = [1.02, 540, 1250]
S6SFX = lambda c: [(.1, "thud"), (c.wf("muñeca"), "rattle"), (c.wf("cartas"), "pop"), (c.wf("Grecia") - .1, "whoosh"), (c.wf("Grecia"), "pop"), (c.wf("Cerdeña"), "pop"), (c.wf("Cerdeña") + .5, "stamp")]

def s7(img, c, lt):
    tp = c.wf("pescador")
    if lt < tp - .1:
        night_sea(img, lt)
        put(img, _sub_surface(), 760, 1180)
        k = ease(lt/(tp - .1))
        bob = math.sin(lt*2)*10
        lying(img, MART, mk(t=lt, eyes="sleep", mouth="flat"), lerp(650, 300, k), 1350 + 200*k + bob, sc=.42)
        d = ImageDraw.Draw(img, "RGBA"); pts = [(x, 1440 + 200*k + math.sin(x/60 + lt*3)*10) for x in range(0, W + 20, 20)]
        d.polygon(pts + [(W, H), (0, H)], fill=(22, 40, 76, 180))
        show_label(img, lt, c.wf("submarino"), "SUBMARINO BRITÁNICO", 540, 800, fg=(30, 30, 36), size=90, rot=-2)
        show_label(img, lt, c.wf("Huelva"), "FRENTE A HUELVA", 540, 950, size=96, rot=2)
    else:
        img.alpha_composite(grad((250, 200, 150), (250, 230, 200)))
        d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1150, W, 1400), fill=(60, 120, 170, 255))
        d.polygon([(0, 1400), (W, 1360), (W, H), (0, H)], fill=(232, 210, 160, 255))
        lying(img, MART, mk(t=lt, eyes="sleep", mouth="flat"), 380, 1560, sc=.5)
        put(img, briefcase(), 560, 1540, sc=.4)
        draw_fig(img, SPA, mk(**idle(lt), t=lt, eyes="wide", mouth="o", af=(2.4, .3), look=(-.5, .5)), 820, 1800, sc=.8, flip=True)
        show_label(img, lt, tp, "UN PESCADOR", 540, 800, fg=(30, 30, 36), size=96, rot=-2)
        show_label(img, lt, tp + .3, "30 DE ABRIL DE 1943", 540, 950, size=80, rot=2)
S7SFX = lambda c: [(0, "wind:3", .5), (c.wf("submarino"), "pop"), (c.wf("Huelva"), "pop"), (c.wf("pescador") - .1, "whoosh"), (c.wf("pescador"), "pop"), (c.wf("pescador") + .3, "pop")]

@cached
def _sub_surface():
    def dr(c):
        g = (80, 88, 96); c.chord((0, 80, 700, 260), 180, 360, g); c.rect((260, 0, 400, 130), (66, 72, 80), 16); c.rect((320, -10, 334, 20), (50, 54, 60))
    return paper_sprite(700, 180, dr)

def s8(img, c, lt):
    office(img, (190, 186, 170))
    tc = c.wf("copias"); ta = c.wf("alemanes"); tcr = c.wf("creyó")
    draw_fig(img, SPO, mk(**idle(lt), t=lt, af=(.9, -.2) if lt > tc else (.16, -.12)), 260, 1820, sc=.9)
    k = ease((lt - ta + .5)/.6) if lt > ta - .5 else 0
    pg = mk(**idle(lt, 3), t=lt, mouth="grin" if lt > tcr else "flat", eyes="wide" if lt > tcr else "open", af=(.9, -.2))
    draw_fig(img, GER, pg, lerp(1400, 820, k), 1820, sc=.9, flip=True)
    if lt > tc:
        for i in range(3):
            u = clamp((lt - tc - i*.15)/.8)
            put(img, letter(False), lerp(380, 700, u), 1280 - 120*math.sin(u*math.pi) + i*20, sc=.55, rot=-10 + i*10)
    if lt > tc + .3 and (lt - tc)*3 % 1 < .07: flash(img, .3)
    show_label(img, lt, tc, "COPIAS PARA ALEMANIA", 540, 780, fg=(30, 30, 36), size=90, rot=-2)
    show_stamp(img, lt, tcr, 540, 1000, "¡SE LO CREYÓ!")
S8SFX = lambda c: [(c.wf("copias"), "pop"), (c.wf("copias") + .3, "shutter"), (c.wf("copias") + .63, "shutter"), (c.wf("alemanes") - .5, "whoosh"), (c.wf("creyó"), "stamp")]

def s9(img, c, lt):
    M = mapscene(img, lt)
    tt = c.wf("tanques"); tj = c.wf("julio")
    for i in range(4):
        u = ease((lt - tt - i*.15)/1.4)
        if lt > tt + i*.15:
            x = lerp(M((560, 120))[0], M(GREECE)[0] - 20, u) + (i % 2)*60 - 30; y = lerp(M((560, 120))[1], M(GREECE)[1], u) + (i//2)*70 - 40
            put(img, tank(), x, y, sc=.45, rot=-10)
    show_label(img, lt, tt, "TANQUES A GRECIA", 540, 780, fg=(30, 30, 36), size=96, rot=-2, t1=tj - .1)
    if lt > tj:
        arrow(img, M(AFRICA), M(SICILY), ease((lt - tj)/.6), (206, 50, 40), 40)
        burst(img, M(SICILY)[0], M(SICILY)[1], 160, clamp((lt - tj - .6)/.4), n=12)
        show_label(img, lt, tj, "JULIO 1943", 540, 780, size=110, rot=-2)
        show_label(img, lt, c.wf("Sicilia"), "¡POR SICILIA!", 540, 1820, size=104, rot=2)
    c.cam = [1.02 + .05*ease(lt/c.T), 540, 1250]
S9SFX = lambda c: [(c.wf("tanques"), "rattle"), (c.wf("tanques"), "pop"), (c.wf("julio"), "whoosh_long"), (c.wf("julio") + .6, "boom"), (c.wf("Sicilia"), "pop")]

def s10(img, c, lt):
    img.alpha_composite(grad((140, 190, 236), (250, 236, 210)))
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1500, W, H), fill=(214, 196, 160, 255))
    d.rectangle((0, 1380, W, 1520), fill=(240, 236, 226, 255))
    for i, x in enumerate((90, 990)): put(img, cypress(760 + i*40, i), x, 1540, anchor="b")
    td = c.wf("dos"); tf = c.wf("falso"); tv = c.wf("verdad")
    put(img, grave(lt > tv), 540, 1420)
    if lt > tv and lt - tv < .15: flash(img, .7*(1 - (lt - tv)/.15))
    show_label(img, lt, .05, "CEMENTERIO DE HUELVA", 540, 780, fg=(30, 30, 36), size=84, rot=-2, t1=td - .1)
    show_label(img, lt, td, "DOS NOMBRES", 540, 780, size=110, rot=-2)
    if lt > tf: arrow(img, (170, 1110), (280, 1250), ease((lt - tf)/.4), (30, 30, 36), 18); show_label(img, lt, tf, "EL FALSO", 200, 1020, fg=(30, 30, 36), size=70, rot=-4)
    if lt > tv: arrow(img, (540, 1790), (540, 1660), ease((lt - tv)/.4), (206, 50, 40), 18); show_label(img, lt, tv, "EL DE VERDAD", 540, 1830, size=80, rot=2)
    c.cam = [1.0 + .07*ease(lt/c.T), 540, 1350]
S10SFX = lambda c: [(.05, "pop"), (c.wf("dos"), "pop"), (c.wf("falso"), "pop"), (c.wf("verdad"), "sparkle"), (c.wf("verdad"), "ding", .7)]

SHOTS = [dict(beat=0, draw=s0, sfx=S0SFX, cut="white"), dict(beat=1, draw=s1, sfx=S1SFX), dict(beat=2, draw=s2, sfx=S2SFX),
         dict(beat=3, draw=s3, sfx=S3SFX), dict(beat=4, draw=s4, sfx=S4SFX), dict(beat=5, draw=s5, sfx=S5SFX),
         dict(beat=6, draw=s6, sfx=S6SFX), dict(beat=7, draw=s7, sfx=S7SFX), dict(beat=8, draw=s8, sfx=S8SFX),
         dict(beat=9, draw=s9, sfx=S9SFX), dict(beat=10, draw=s10, sfx=S10SFX)]
MOOD = "spy"
