"""Fondos, objetos y plantillas para el formato horizontal (1920x1080)."""
from engine import *
from chars import *
from props import *

FLOOR = 930
# ------------------------------------------------------------------ looks
ROY = dict(DEF_LOOK); ROY.update(hat="ranger", hat_col=(178, 126, 62), shirt=(156, 124, 72), shirt_d=(128, 100, 58), pants=(92, 80, 56), hair=(70, 46, 32))
JUL = dict(DEF_LOOK); JUL.update(hair_style="long", hair=(222, 190, 120), dress=(230, 120, 100), shirt=(230, 120, 100), shirt_d=(200, 96, 80), belt=None, collar=(255, 255, 255), glasses=True, boot=(90, 60, 40), skin=(246, 206, 176))
MOM = dict(JUL); MOM.update(hair_style="bun", hair=(170, 130, 80), dress=(110, 140, 110), shirt=(110, 140, 110), shirt_d=(90, 116, 90), glasses=False)
DAD = dict(DEF_LOOK); DAD.update(beard=True, hair=(150, 110, 70), shirt=(150, 160, 110), shirt_d=(126, 134, 90), hat="ranger", hat_col=(200, 180, 130), glasses=True)
VIO = dict(DEF_LOOK); VIO.update(hair_style="bun", hair=(70, 44, 30), dress=(40, 44, 60), shirt=(40, 44, 60), shirt_d=(30, 34, 48), belt=(245, 245, 240), collar=(255, 255, 255), boot=(30, 30, 30))
VIO_N = dict(VIO); VIO_N.update(dress=(240, 240, 236), shirt=(240, 240, 236), shirt_d=(210, 210, 206), belt=(200, 50, 50), hat="cap", hat_col=(250, 250, 250))
VES = dict(DEF_LOOK); VES.update(hair_style="bun", hair=(90, 56, 36), dress=(40, 170, 170), shirt=(40, 170, 170), shirt_d=(30, 140, 140), belt=None, collar=(255, 255, 255), boot=(30, 30, 40), skin=(242, 200, 170))
BRU = dict(DEF_LOOK); BRU.update(hat="cap", hat_col=(80, 70, 60), shirt=(110, 90, 70), shirt_d=(90, 72, 56), pants=(60, 60, 70), mustache=True, hair=(150, 150, 150))
YAM = dict(DEF_LOOK); YAM.update(hair_style="short", hair=(30, 28, 30), shirt=(236, 236, 230), shirt_d=(206, 206, 200), pants=(70, 70, 80), belt=(40, 40, 40), collar=None, skin=(236, 200, 160), cheeks=False)
YAM_B = dict(YAM); YAM_B.update(bandage=True)
BOSS = dict(YAM); BOSS.update(shirt=(60, 62, 72), shirt_d=(48, 50, 58), lapels=(46, 48, 56), tie=(140, 40, 40), collar=(240, 240, 240), glasses=True, hair_style="bald", hair=(60, 60, 60), mustache=True, belt=None)
WRK = dict(DEF_LOOK); WRK.update(hat="cap", hat_col=(200, 180, 120), shirt=(200, 110, 70), shirt_d=(170, 90, 56), pants=(60, 70, 100), skin=(200, 150, 110), hair=(30, 26, 24))

# ------------------------------------------------------------------ backgrounds
def bg(img, kind, t=0, pan=0):
    if kind in ("day", "forest", "garden"):
        img.alpha_composite(grad((120, 180, 232), (226, 238, 240)))
        for i, (x, y, s) in enumerate(((200, 150, .9), (900, 110, .7), (1500, 190, .8))):
            put(img, cloud(s, (250, 250, 252), i + 1), (x + t*10 + pan*.1) % (W + 600) - 300, y)
        put(img, hills((150, 180, 140), 640, 120, 6, .3, 51), W/2 + pan*.2, H/2)
        if kind == "forest":
            for i, x in enumerate(range(-100, W + 200, 230)): put(img, tree(300 + (i % 3)*60, (46, 96, 62), 60 + i % 4), x + pan*.45, 760, anchor="b")
        put(img, hills((110, 160, 90), 800, 80, 5, 1.3, 52), W/2 + pan*.5, H/2)
    elif kind == "storm":
        img.alpha_composite(grad((44, 48, 76), (110, 106, 130)))
        for i, (x, y, s) in enumerate(((150, 120, 1.1), (800, 60, 1.3), (1450, 140, 1.0))):
            put(img, cloud(s, (82, 86, 112), i + 5), (x + t*14 + pan*.1) % (W + 700) - 350, y)
        put(img, hills((70, 96, 80), 680, 120, 6, .3, 53), W/2 + pan*.2, H/2)
        for i, x in enumerate(range(-100, W + 200, 260)): put(img, tree(280 + (i % 3)*50, (34, 70, 50), 70 + i % 4), x + pan*.45, 800, anchor="b")
        put(img, hills((60, 100, 60), 850, 70, 5, 1.3, 54), W/2 + pan*.5, H/2)
    elif kind == "jungle":
        img.alpha_composite(grad((120, 170, 120), (60, 110, 70)))
        for i, x in enumerate(range(-150, W + 200, 170)): put(img, _palm(420 + (i % 3)*90, i), x + pan*.4, 900, anchor="b")
        put(img, hills((40, 96, 50), 880, 60, 6, .8, 55), W/2 + pan*.6, H/2)
    elif kind == "sky":
        img.alpha_composite(grad((80, 140, 220), (200, 226, 246)))
        for i, (x, y, s) in enumerate(((100, 300, 1.1), (900, 650, 1.4), (1500, 250, .9), (400, 850, 1.2))):
            put(img, cloud(s, (250, 250, 252), i + 9), (x + pan) % (W + 800) - 400, (y - t*300) % (H + 500) - 250 if pan == 0 else y)
    elif kind in ("sea", "sea_night"):
        night = kind == "sea_night"
        img.alpha_composite(grad((20, 26, 56) if night else (130, 186, 230), (50, 60, 96) if night else (220, 236, 244)))
        if night: img.alpha_composite(stars_layer(11, 120))
        d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 620, W, H), fill=(26, 50, 90, 255) if night else (50, 110, 160, 255))
        for i in range(7):
            y = 640 + i*65
            d.line([(x, y + math.sin(x/70 + t*1.6 + i)*8) for x in range(0, W + 20, 20)], fill=(90, 130, 180, 200) if night else (140, 190, 220, 200), width=5)
    elif kind == "snow":
        img.alpha_composite(grad((150, 160, 186), (220, 224, 236)))
        for i, x in enumerate(range(-100, W + 200, 210)): put(img, _snowtree(300 + (i % 3)*70, i), x + pan*.45, 860, anchor="b")
        put(img, hills((244, 246, 250), 860, 60, 6, .5, 56), W/2 + pan*.6, H/2)
    elif kind == "night":
        img.alpha_composite(grad((14, 18, 44), (40, 40, 80))); img.alpha_composite(stars_layer(12, 160))
        put(img, _moon(), 1600, 200)
        put(img, hills((30, 40, 60), 800, 90, 5, .6, 57), W/2 + pan*.4, H/2)
    elif kind == "city":
        img.alpha_composite(grad((150, 190, 226), (236, 230, 214)))
        for i, x in enumerate(range(-60, W + 200, 250)): put(img, _jhouse(i), x + pan*.5, 880, anchor="b")
        d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 860, W, H), fill=(170, 160, 140, 255))
    elif kind == "office":
        img.alpha_composite(grad((214, 204, 184), (190, 180, 160)))
        d = ImageDraw.Draw(img, "RGBA")
        for x in range(0, W, 140): d.rectangle((x, 0, x + 70, 860), fill=(206, 196, 176, 255))
        d.rectangle((0, 860, W, H), fill=(140, 104, 76, 255)); d.rectangle((0, 850, W, 870), fill=(110, 80, 56, 255))
        put(img, _window(), 1400, 420)
    elif kind == "hospital":
        img.alpha_composite(grad((220, 236, 232), (196, 214, 210)))
        d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 860, W, H), fill=(170, 190, 190, 255)); put(img, _window(), 1450, 400)
    elif kind == "blue":
        img.alpha_composite(grad((28, 50, 96), (16, 30, 66)))
        d = ImageDraw.Draw(img, "RGBA")
        for x in range(0, W, 60): d.line((x, 0, x, H), fill=(80, 120, 190, 50), width=2)
        for y in range(0, H, 60): d.line((0, y, W, y), fill=(80, 120, 190, 50), width=2)
    elif kind == "dark":
        img.alpha_composite(grad((40, 36, 48), (14, 12, 18)))
    elif kind == "gold":
        img.alpha_composite(grad((250, 214, 120), (240, 160, 70)))
        d = ImageDraw.Draw(img, "RGBA")
        for i in range(20):
            a = i*math.pi/10 + t*.15
            d.polygon([(W/2, H/2), (W/2 + math.cos(a)*2000, H/2 + math.sin(a)*2000), (W/2 + math.cos(a + .1)*2000, H/2 + math.sin(a + .1)*2000)], fill=(255, 255, 255, 36))
    elif kind == "space":
        img.alpha_composite(grad((8, 10, 30), (30, 24, 60))); img.alpha_composite(stars_layer(13, 260))

@cached
def _palm(h, seed):
    w = int(h*.7)
    def dr(c):
        c.rect((w*.46, h*.3, w*.54, h), (110, 80, 50))
        r = random.Random(seed)
        for i in range(7):
            a = -math.pi + i*math.pi/6 + r.uniform(-.1, .1); L = w*.48
            c.poly([(w/2, h*.3), (w/2 + math.cos(a)*L, h*.3 + math.sin(a)*L*.6 + 30), (w/2 + math.cos(a)*L*.9, h*.3 + math.sin(a)*L*.6 + 70)], (40 + i*6, 120 + i*5, 60))
    return paper_sprite(w, h, dr, seed=seed)

@cached
def _snowtree(h, seed):
    w = int(h*.56)
    def dr(c):
        c.rect((w*.44, h*.8, w*.56, h), (96, 66, 42))
        for i in range(3):
            y0 = h*(.04 + i*.22); y1 = h*(.44 + i*.2); hw = w*(.28 + i*.11)
            c.poly([(w/2, y0), (w/2-hw, y1), (w/2+hw, y1)], (50, 90, 70)); c.poly([(w/2, y0), (w/2-hw*.4, y0 + (y1-y0)*.35), (w/2+hw*.4, y0 + (y1-y0)*.35)], (250, 250, 252))
    return paper_sprite(w, h, dr, seed=seed)

@cached
def _moon():
    def dr(c): c.circ(70, 70, 66, (250, 240, 200)); c.circ(50, 50, 12, (230, 220, 180)); c.circ(95, 85, 9, (230, 220, 180))
    return paper_sprite(140, 140, dr)

@cached
def _jhouse(i):
    w, h = 220, 300 + (i % 3)*40
    def dr(c):
        cols = [(214, 196, 160), (196, 180, 150), (226, 210, 180)]
        c.rect((10, h*.35, w-10, h), cols[i % 3]); c.poly([(0, h*.38), (w/2, h*.08), (w, h*.38)], (70, 70, 80)); c.poly([(-6, h*.4), (w+6, h*.4), (w-20, h*.32), (20, h*.32)], (60, 60, 70))
        c.rect((40, h*.55, 100, h*.75), (240, 230, 200)); c.rect((130, h*.6, 180, h), (110, 80, 56))
    return paper_sprite(w, h, dr, seed=i)

@cached
def _window():
    def dr(c): c.rect((0, 0, 380, 360), (120, 90, 64)); c.rect((20, 20, 360, 340), (190, 220, 240)); c.rect((182, 20, 198, 340), (120, 90, 64)); c.rect((20, 172, 360, 188), (120, 90, 64))
    return paper_sprite(380, 360, dr)

# ------------------------------------------------------------------ objects
@cached
def liner(kind="olympic", sc=1.0):
    w, h = int(1300*sc), int(440*sc)
    def dr(c):
        k = sc
        hull = (30, 30, 34) if kind != "britannic" else (246, 246, 242)
        c.poly([(0, 230*k), (1300*k, 230*k), (1240*k, 400*k), (60*k, 400*k)], hull)
        if kind == "britannic":
            c.rect((60*k, 300*k, 1240*k, 322*k), (60, 150, 80))
            for x in (300, 700, 1050): c.rect(((x-12)*k, 250*k, (x+12)*k, 300*k), (200, 40, 40)); c.rect(((x-30)*k, 263*k, (x+30)*k, 287*k), (200, 40, 40))
        else: c.rect((40*k, 360*k, 1250*k, 400*k), (170, 50, 40))
        c.rect((120*k, 150*k, 1180*k, 232*k), (250, 248, 240))
        for i in range(18): c.circ((170 + i*56)*k, 192*k, 9*k, (40, 60, 90))
        for i in range(4):
            x = 300 + i*190
            c.poly([((x-34)*k, 150*k), ((x+34)*k, 150*k), ((x+46)*k, 20*k), ((x-22)*k, 20*k)], (230, 170, 80) if kind != "britannic" else (230, 170, 80))
            c.rect(((x-22)*k, 0, (x+46)*k, 34*k), (30, 30, 30))
    return paper_sprite(w, h, dr, border=6)

@cached
def warship(sc=1.0):
    w, h = int(900*sc), int(300*sc)
    def dr(c):
        k = sc; g = (120, 126, 134)
        c.poly([(0, 160*k), (900*k, 170*k), (840*k, 290*k), (60*k, 290*k)], g); c.rect((250*k, 90*k, 600*k, 170*k), (100, 106, 114))
        c.rect((330*k, 20*k, 380*k, 100*k), (80, 84, 90)); c.rect((450*k, 30*k, 500*k, 100*k), (80, 84, 90)); c.rect((640*k, 130*k, 820*k, 150*k), (70, 74, 80))
    return paper_sprite(w, h, dr)

@cached
def iceberg(sc=1.0):
    w, h = int(520*sc), int(460*sc)
    def dr(c):
        k = sc; c.poly([(0, 460*k), (90*k, 220*k), (180*k, 260*k), (260*k, 40*k), (340*k, 180*k), (420*k, 120*k), (520*k, 460*k)], (236, 246, 252))
        c.poly([(260*k, 40*k), (300*k, 460*k), (180*k, 460*k), (180*k, 260*k)], (200, 224, 240))
    return paper_sprite(w, h, dr)

@cached
def lifeboat(sc=1.0):
    w, h = int(520*sc), int(140*sc)
    def dr(c): k = sc; c.poly([(0, 20*k), (520*k, 20*k), (460*k, 140*k), (60*k, 140*k)], (240, 236, 226)); c.rect((0, 10*k, 520*k, 34*k), (170, 120, 70), 8*k)
    return paper_sprite(w, h, dr)

@cached
def propeller(sc=1.0):
    s = int(420*sc)
    def dr(c):
        k = sc
        for i in range(3):
            a = i*2*math.pi/3
            c.poly([(210*k, 210*k), (210*k + math.cos(a - .35)*200*k, 210*k + math.sin(a - .35)*200*k), (210*k + math.cos(a + .25)*190*k, 210*k + math.sin(a + .25)*190*k)], (190, 150, 70))
        c.circ(210*k, 210*k, 46*k, (150, 110, 50))
    return paper_sprite(s, s, dr)

@cached
def sea_mine():
    def dr(c):
        for i in range(8): a = i*math.pi/4; c.cap((110, 110), (110 + math.cos(a)*100, 110 + math.sin(a)*100), 16, (40, 40, 44))
        c.circ(110, 110, 70, (50, 50, 56)); c.circ(90, 90, 16, (90, 90, 100))
    return paper_sprite(220, 220, dr)

@cached
def toothbrush(sc=1.0):
    def dr(c):
        k = sc; c.rect((0, 40*k, 520*k, 76*k), (90, 170, 220), 18*k); c.rect((440*k, 0, 600*k, 44*k), (250, 250, 250), 8*k)
        for i in range(8): c.rect(((450 + i*18)*k, 0, (460 + i*18)*k, 40*k), (220, 240, 250))
    return paper_sprite(int(600*sc), int(80*sc), dr)

@cached
def baby():
    def dr(c): c.ell((0, 30, 160, 130), (250, 240, 220)); c.circ(40, 60, 34, (240, 196, 164)); c.arc((26, 52, 54, 70), 10, 170, (60, 40, 30), 3)
    return paper_sprite(160, 140, dr)

@cached
def plane(sc=1.0, broken=False, part=None):
    w, h = int(1100*sc), int(360*sc)
    def dr(c):
        k = sc; body = (240, 240, 236); acc = (40, 120, 190)
        if part in (None, "front"):
            c.rect((120*k, 140*k, (1000 if part is None else 560)*k, 240*k), body, 50*k); c.poly([(1000*k, 140*k), (1100*k, 190*k), (1000*k, 240*k)], body) if part is None else None
            c.rect((120*k, 200*k, (1000 if part is None else 560)*k, 214*k), acc)
            for i in range(10 if part is None else 6): c.circ((220 + i*70)*k, 175*k, 11*k, (60, 90, 130))
            c.poly([(420*k, 210*k), (300*k, 360*k), (380*k, 360*k), (560*k, 210*k)], (200, 200, 206))
        if part in (None, "tail"):
            x0 = 0 if part is None else 0
            if part == "tail": c.rect((60*k, 140*k, 420*k, 240*k), body, 50*k); c.rect((60*k, 200*k, 420*k, 214*k), acc)
            c.poly([(120*k, 150*k), (40*k, 0), (110*k, 0), (230*k, 150*k)], acc); c.poly([(120*k, 200*k), (20*k, 250*k), (150*k, 230*k)], (200, 200, 206))
        if part is None:
            for x in (380, 700):
                c.rect(((x-30)*k, 230*k, (x+50)*k, 270*k), (90, 90, 100), 14*k)
    return paper_sprite(w, h, dr)

@cached
def seat_row():
    def dr(c):
        for i in range(3): c.rect((i*150, 0, i*150 + 140, 260), (60, 90, 150), 24); c.rect((i*150, 200, i*150 + 140, 300), (50, 76, 130), 20)
    return paper_sprite(450, 300, dr)

@cached
def tower():
    def dr(c):
        c.poly([(60, 700), (140, 220), (260, 220), (340, 700)], (0, 0, 0, 0))
        for x0, x1 in ((60, 150), (340, 250)): c.line([(x0, 700), (x1, 230)], (110, 80, 56), 18)
        for y in (330, 450, 570): c.line([(90 + (y - 230)*.05, y), (310 - (y - 230)*.05, y)], (110, 80, 56), 12)
        c.rect((100, 120, 300, 240), (150, 110, 74), 8); c.rect((130, 140, 270, 200), (190, 220, 236)); c.poly([(80, 130), (200, 50), (320, 130)], (120, 70, 56))
    return paper_sprite(400, 700, dr)

@cached
def truck(col=(70, 110, 80)):
    def dr(c):
        c.rect((0, 120, 560, 250), col, 20); c.rect((330, 30, 520, 140), col, 20); c.rect((360, 50, 490, 120), (190, 220, 236), 10)
        for x in (120, 440): c.circ(x, 250, 58, (30, 30, 34)); c.circ(x, 250, 22, (160, 160, 170))
    return paper_sprite(560, 310, dr)

@cached
def certificate(title="RÉCORD GUINNESS", sub=""):
    def dr(c):
        c.rect((0, 0, 700, 480), (250, 246, 230), 10); c.rect((20, 20, 680, 460), (250, 246, 230)); c.arc((20, 20, 680, 460), 0, 0, (0, 0, 0), 1)
        c.rect((24, 24, 676, 456), (250, 246, 230)); c.text((350, 120), title, anton(70), (30, 30, 36), anchor="mm")
        c.text((350, 210), sub, anton(46), (206, 50, 40), anchor="mm")
        c.circ(560, 360, 70, (220, 180, 60)); c.circ(560, 360, 50, (240, 200, 80))
        for i in range(4): c.rect((70, 300 + i*30, 400, 310 + i*30), (190, 186, 170))
    return paper_sprite(700, 480, dr)

@cached
def bat():
    def dr(c):
        c.poly([(80, 40), (0, 0), (20, 40), (0, 70), (60, 60)], (40, 30, 40)); c.poly([(80, 40), (160, 0), (140, 40), (160, 70), (100, 60)], (40, 30, 40))
        c.circ(80, 46, 20, (50, 40, 50))
    return paper_sprite(160, 80, dr, border=3, shadow=(3, 4))

@cached
def candy(col=(230, 80, 90)):
    def dr(c): c.circ(50, 30, 24, col); c.poly([(26, 30), (0, 14), (0, 46)], col); c.poly([(74, 30), (100, 14), (100, 46)], col)
    return paper_sprite(100, 60, dr, border=3, shadow=(3, 4))

@cached
def hut():
    def dr(c): c.rect((40, 160, 460, 360), (150, 110, 70)); c.poly([(0, 180), (250, 0), (500, 180)], (190, 160, 90)); c.rect((200, 230, 300, 360), (80, 56, 36))
    return paper_sprite(500, 360, dr)

@cached
def bed():
    def dr(c): c.rect((0, 100, 900, 220), (240, 240, 244), 20); c.rect((0, 40, 60, 320), (160, 170, 180), 10); c.rect((840, 80, 900, 320), (160, 170, 180), 10); c.rect((60, 60, 260, 130), (255, 255, 255), 30)
    return paper_sprite(900, 320, dr)

@cached
def crutch():
    def dr(c): c.cap((20, 0), (20, 380), 14, (180, 180, 190)); c.cap((0, 10), (40, 10), 12, (90, 90, 100))
    return paper_sprite(40, 390, dr, border=3)

@cached
def guitar():
    def dr(c):
        c.circ(110, 260, 100, (180, 110, 50)); c.circ(110, 170, 76, (180, 110, 50)); c.circ(110, 240, 30, (40, 30, 26))
        c.rect((98, 0, 122, 180), (90, 60, 40)); c.rect((90, 0, 130, 40), (60, 40, 30), 6)
    return paper_sprite(220, 370, dr)

@cached
def japan_map():
    def dr(c):
        c.rect((0, 0, 820, 700), (150, 196, 222), 16)
        c.poly([(560, 40), (640, 60), (660, 200), (620, 330), (520, 420), (420, 470), (330, 470), (300, 430), (420, 400), (520, 330), (580, 200)], (226, 210, 166))
        c.poly([(180, 480), (300, 460), (330, 520), (250, 600), (170, 580)], (226, 210, 166))
        c.poly([(330, 500), (420, 490), (400, 540), (340, 540)], (226, 210, 166))
    return paper_sprite(820, 700, dr, border=8)

@cached
def train_l():
    def dr(c):
        for i in range(3):
            x = i*360; c.rect((x + 10, 40, x + 340, 200), (100, 50, 40) if i else (40, 44, 52), 16)
            for j in range(4): c.rect((x + 40 + j*72, 70, x + 90 + j*72, 120), (230, 220, 170), 6)
            for xx in (x + 70, x + 280): c.circ(xx, 210, 30, (30, 30, 34))
    return paper_sprite(1080, 250, dr)

@cached
def desk_l(w=700):
    def dr(c): c.rect((0, 0, w, 40), (120, 80, 52), 10); c.rect((30, 40, 200, 280), (100, 66, 42), 6); c.rect((w-200, 40, w-30, 280), (100, 66, 42), 6)
    return paper_sprite(w, 280, dr)

@cached
def podium():
    def dr(c): c.poly([(0, 0), (300, 0), (270, 380), (30, 380)], (120, 84, 56)); c.rect((120, -60, 140, 0), (60, 60, 60)); c.circ(130, -70, 16, (40, 40, 40))
    return paper_sprite(300, 380, dr)

@cached
def subscribe_btn(on=False):
    def dr(c):
        c.rect((0, 0, 640, 140), (40, 40, 44) if on else (220, 30, 30), 70)
        c.text((320, 70), "SUSCRITO" if on else "SUSCRÍBETE", anton(78), (255, 255, 255), anchor="mm")
    return paper_sprite(640, 140, dr)

@cached
def bell():
    def dr(c): c.chord((10, 10, 150, 190), 180, 360, (250, 210, 60)); c.rect((10, 100, 150, 140), (250, 210, 60)); c.rect((0, 130, 160, 150), (250, 210, 60), 8); c.circ(80, 162, 16, (250, 210, 60))
    return paper_sprite(160, 180, dr)

@cached
def _bicon():
    def dr(c): c.poly([(46, 0), (10, 60), (34, 60), (20, 110), (70, 40), (44, 40), (60, 0)], (255, 210, 50))
    return paper_sprite(80, 110, dr, border=4, shadow=(4, 6))
class _B:
    def __getattr__(s, k): return getattr(_bicon(), k)
BICON = None

# ------------------------------------------------------------------ templates
@cached
def medallion(name, ring=(255, 206, 40)):
    L = LOOKS[name]
    spr, hp, _ = figure(L, mk(mouth="smile"))
    box = (int(hp[0] - 190), int(hp[1] - 230), int(hp[0] + 190), int(hp[1] + 150))
    face = spr.crop(box).resize((340, 340), Image.LANCZOS)
    m = Image.new("L", (340, 340), 0); ImageDraw.Draw(m).ellipse((0, 0, 339, 339), fill=255)
    out = Image.new("RGBA", (380, 380), (0, 0, 0, 0)); d = ImageDraw.Draw(out)
    d.ellipse((0, 0, 379, 379), fill=ring + (255,)); d.ellipse((14, 14, 365, 365), fill=(250, 244, 230, 255))
    out.paste(face, (20, 20), m)
    return cutout(out, 0, (8, 10), 8)
LOOKS = dict(roy=ROY, jul=JUL, vio=VIO, ves=VES, yam=YAM)

def chapter(img, c, lt, num, name, sub, key, kind):
    bg(img, kind, lt)
    img.alpha_composite(Image.new("RGBA", (W, H), (10, 10, 20, 120)))
    vignette(img, 160)
    put(img, label(f"#{num}", (255, 255, 255), 260, bg=(206, 50, 40), rot=-4), 430, 470, sc=pop(lt, 0, .35))
    put(img, medallion(key), 430, 470, sc=0) if False else None
    put(img, medallion(key), 1380, 470, sc=pop(lt, .2, .4)*1.15, rot=math.sin(lt*1.5)*3)
    tn = c.wf(name.split()[0].lower()) if any(name.split()[0].lower() in w["text"].lower() for w in c.bw) else .5
    show_label(img, lt, tn, name.upper(), 760, 680, fg=(30, 30, 36), size=110, rot=-1)
    show_label(img, lt, tn + .6, sub.upper(), 760, 815, size=72, rot=1)

def tally(img, n, lt=0, t_new=None):
    for i in range(7):
        on = i < n
        sc = .7 if on else .45
        if on and t_new is not None and i == n - 1: sc *= pop(lt, t_new, .3) if lt >= t_new else 0
        put(img, _bicon() if on else _bicon_off(), 1820 - (6 - i)*70, 150, sc=sc)

@cached
def _bicon_off():
    def dr(c): c.poly([(46, 0), (10, 60), (34, 60), (20, 110), (70, 40), (44, 40), (60, 0)], (255, 255, 255, 90))
    c = Canvas(80, 110); dr(c); return c.done()

def lightning(img, x0, y0, x1, y1, lt, t0, dur=.45, seed=1, glow=True):
    if not (t0 - .02 <= lt < t0 + dur): return
    pts = bolt_pts(x0, y0, x1, y1, int(lt*30) + seed, 10, 50)
    if glow:
        g = Image.new("RGBA", (W, H)); ImageDraw.Draw(g).line(pts, fill=(255, 240, 160, 210), width=60)
        img.alpha_composite(g.filter(ImageFilter.GaussianBlur(24)))
    d = ImageDraw.Draw(img, "RGBA"); d.line(pts, fill=(255, 216, 60, 255), width=24, joint="curve"); d.line(pts, fill=(255, 255, 240, 255), width=10, joint="curve")

def zap(img, c, lt, t0, head, dur=.5):
    """strike flash + shake + sparks at head."""
    if lt >= t0:
        if lt - t0 < .1: flash(img, .85)
        c.shake = max(c.shake, 22*max(0, 1 - (lt - t0)/dur))
    P = c.P("zap%d" % int(t0*10))
    if t0 <= lt < t0 + 1/30: P.emit(head[0], head[1], 30, (300, 800), (255, 220, 80, 255), .6, g=900, size=(5, 10))
    P.draw(img)

def dots_grid(img, lt, n, t0, t_fade, cols=23, x0=330, y0=380, step=56, keep=0):
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(n):
        r_, cc = divmod(i, cols); x = x0 + cc*step; y = y0 + r_*step
        k = clamp((lt - t0 - i*.01)/.2)
        if k <= 0: continue
        fade = clamp((lt - t_fade)/.6) if i != keep else 0
        a = int(255*(1 - .82*fade)); rr = 20*k*(1.6 if (i == keep and lt > t_fade) else 1)
        col = (255, 206, 40) if (i == keep and lt > t_fade) else (240, 240, 244)
        d.ellipse((x - rr, y - rr, x + rr, y + rr), fill=col + (a,))
