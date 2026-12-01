"""Objetos de papel recortado para la tanda del 02-12 (PV37–PV40)"""
from props import *

KHAKI = (176, 150, 96)
SEA = (40, 110, 160)


def warplane(w=600, color=(110, 124, 92), label=""):
    s = w / 760
    c = Canvas(int(760 * s), int(300 * s))
    c.layer([(560 * s, 120 * s), (640 * s, 20 * s), (700 * s, 20 * s), (690 * s, 130 * s)], tuple(max(0, v - 20) for v in color))
    c.layer([(40 * s, 150 * s), (110 * s, 105 * s), (700 * s, 125 * s), (720 * s, 150 * s), (700 * s, 175 * s), (110 * s, 195 * s)], color)
    c.layer([(150 * s, 112 * s), (230 * s, 80 * s), (330 * s, 82 * s), (340 * s, 118 * s)], (150, 190, 220))
    c.layer([(240 * s, 160 * s), (470 * s, 160 * s), (430 * s, 290 * s), (300 * s, 290 * s)], tuple(max(0, v - 14) for v in color))
    c.ell(38 * s, 150 * s, 14 * s, 60 * s, (60, 60, 66))
    c.ell(400 * s, 150 * s, 26 * s, 26 * s, WHITE, shadow=False)
    c.ell(400 * s, 150 * s, 12 * s, 12 * s, (30, 60, 140), shadow=False)
    if label:
        c.text((560 * s, 150 * s), label, int(40 * s), WHITE)
    return c.sprite()


def ship(w=640, hull=(150, 40, 40)):
    s = w / 640
    c = Canvas(int(640 * s), int(330 * s))
    c.rect(300 * s, 40 * s, 340 * s, 140 * s, (60, 60, 66))
    c.layer([(380 * s, 60 * s), (520 * s, 60 * s), (520 * s, 170 * s), (380 * s, 170 * s)], WHITE)
    for k in range(3):
        c.rect((395 + k * 40) * s, 85 * s, (420 + k * 40) * s, 110 * s, (60, 90, 130), shadow=False)
    for k in range(4):
        c.rect((60 + k * 75) * s, 120 * s, (125 + k * 75) * s, 175 * s, [(60, 120, 170), (210, 160, 50), (90, 150, 90), (200, 90, 50)][k])
    c.layer([(0, 170 * s), (640 * s, 170 * s), (590 * s, 300 * s), (40 * s, 300 * s)], hull)
    c.rect(20 * s, 230 * s, 620 * s, 245 * s, WHITE, shadow=False)
    return c.sprite()


def waves(w=1300, h=260, color=SEA, seed=1):
    c = Canvas(w, h)
    c.seed = seed
    pts = [(0, h)]
    for x in range(0, w + 60, 60):
        pts.append((x, 40 + 30 * math.sin(x / 70 + seed)))
    pts.append((w, h))
    c.layer(pts, color)
    return c.sprite(0.5, 0.0)


def triangle_map():
    c = Canvas(900, 900)
    c.rect(0, 0, 900, 900, (70, 150, 200))
    c.layer([(0, 60), (120, 80), (190, 200), (230, 380), (200, 520), (130, 560), (60, 470), (0, 420)], (150, 190, 110))  # Florida
    c.layer([(520, 760), (700, 740), (720, 790), (540, 800)], (150, 190, 110))  # Puerto Rico
    c.ell(690, 170, 26, 18, (150, 190, 110))  # Bermudas
    d = ImageDraw.Draw(c.img)
    P = c.pad
    pts = [(200 + P, 470 + P), (690 + P, 170 + P), (620 + P, 770 + P)]
    d.line(pts + [pts[0]], fill=(220, 30, 40), width=12, joint="curve")
    for (x, y) in ((200, 470), (690, 170), (620, 770)):
        c.ell(x, y, 18, 18, YELLOW, shadow=False)
    c.text((300, 520), "MIAMI", 46, WHITE, stroke=4, stroke_fill=INK)
    c.text((700, 110), "BERMUDAS", 46, WHITE, stroke=4, stroke_fill=INK)
    c.text((640, 840), "PUERTO RICO", 46, WHITE, stroke=4, stroke_fill=INK)
    return c.sprite()


def bolt(h=320, color=YELLOW):
    c = Canvas(int(h * 0.55), h)
    c.layer([(h * 0.30, 0), (h * 0.55, 0), (h * 0.36, h * 0.42), (h * 0.52, h * 0.42), (h * 0.12, h), (h * 0.24, h * 0.52), (h * 0.06, h * 0.52)], color)
    return c.sprite()


def magazine(title="ARGOSY", head=["EL TRIÁNGULO", "MORTAL"], year="1964"):
    c = Canvas(560, 760)
    c.rect(0, 0, 560, 760, (240, 200, 60))
    c.rect(20, 20, 540, 150, (180, 30, 40))
    c.text((280, 88), title, 96, WHITE)
    c.layer([(140, 620), (280, 260), (420, 620)], (40, 60, 100))
    c.layer([(190, 560), (280, 360), (370, 560)], (70, 150, 200), shadow=False)
    for i, ln in enumerate(head):
        c.text((280, 200 + i * 0), "", 10)
    c.text((280, 670), head[0], 58, INK)
    c.text((280, 725), head[1] + " · " + year, 40, INK)
    return c.sprite()


def book(lines=("EL MISTERIO", "RESUELTO"), year="1975", color=(30, 70, 120)):
    c = Canvas(460, 640)
    c.rect(0, 0, 460, 640, color)
    c.rect(0, 0, 50, 640, tuple(max(0, v - 30) for v in color), shadow=False)
    c.rect(80, 80, 420, 330, (236, 226, 200))
    c.text((250, 160), lines[0], 46, INK)
    c.text((250, 240), lines[1], 58, RED)
    c.text((250, 470), year, 120, YELLOW, stroke=4, stroke_fill=INK)
    return c.sprite()


def librarian():
    c = Canvas(320, 560)
    c.rect(100, 400, 145, 560, (60, 60, 80)).rect(175, 400, 220, 560, (60, 60, 80))
    c.layer([(70, 170), (250, 170), (270, 420), (50, 420)], (120, 140, 100))
    c.ell(160, 110, 66, 74, (236, 200, 170))
    c.layer([(96, 80), (160, 36), (224, 80), (226, 60), (160, 26), (94, 60)], (110, 80, 50))
    c.ell(132, 112, 22, 20, WHITE, outline=INK, width=4).ell(188, 112, 22, 20, WHITE, outline=INK, width=4)
    c.ell(132, 112, 6, 6, INK, shadow=False).ell(188, 112, 6, 6, INK, shadow=False)
    c.line([(140, 150), (180, 150)], (150, 70, 70), 5)
    return c.sprite(0.5, 1.0)


def gauge(level=0.0):
    c = Canvas(420, 300)
    c.layer(ellipse_pts(210, 230, 200, 200, 40, math.pi, 2 * math.pi), (40, 40, 46))
    c.layer(ellipse_pts(210, 230, 180, 180, 40, math.pi, 2 * math.pi), (236, 230, 214), shadow=False)
    c.text((60, 200), "E", 70, RED)
    c.text((360, 200), "F", 70, INK)
    c.text((210, 150), "COMBUSTIBLE", 34, INK)
    c.rect(20, 230, 400, 290, (40, 40, 46))
    return c.sprite(0.5, 230 / 300)


def needle(len_=160):
    c = Canvas(len_ + 20, 24, pad=6)
    c.layer([(0, 4), (len_, 10), (len_, 14), (0, 20)], RED, shadow=False)
    return Sprite(c.img, 6 / c.img.width, 0.5)


def burst(r=260, color=(255, 150, 40), inner=YELLOW):
    c = Canvas(2 * r, 2 * r)
    pts = []
    for k in range(24):
        a = k * math.pi / 12
        rr = r if k % 2 == 0 else r * 0.55
        pts.append((r + rr * math.cos(a), r + rr * math.sin(a)))
    c.layer(pts, color)
    pts2 = [(r + (rr * 0.6) * math.cos(k * math.pi / 12), r + (rr * 0.6) * math.sin(k * math.pi / 12)) for k, rr in enumerate([r if i % 2 == 0 else r * 0.55 for i in range(24)])]
    c.layer(pts2, inner, shadow=False)
    return c.sprite()


def policy_doc():
    c = Canvas(560, 720)
    c.rect(0, 0, 560, 720, WHITE)
    c.rect(0, 0, 560, 130, (30, 50, 90))
    c.text((280, 66), "LLOYD'S · LONDRES", 56, WHITE)
    c.text((280, 200), "SEGURO DE BARCO", 50, INK)
    c.text((280, 300), "TRIÁNGULO:", 46, (120, 120, 120))
    c.text((280, 380), "+0 €", 120, (40, 140, 70))
    for yy in range(470, 680, 40):
        c.rect(60, yy, 500, yy + 12, (200, 196, 186), shadow=False, jit=0)
    return c.sprite()


def bars(vals, labels, colors, w=760, h=560):
    c = Canvas(w, h)
    n = len(vals)
    bw = w / (n * 1.6)
    for i, (v, lb, col) in enumerate(zip(vals, labels, colors)):
        x0 = w * (i + 0.5) / n - bw / 2
        c.rect(x0, h - 100 - v * (h - 160), x0 + bw, h - 100, col)
        c.text((x0 + bw / 2, h - 50), lb, 44, WHITE, stroke=4, stroke_fill=INK)
    c.rect(0, h - 100, w, h - 90, INK, shadow=False)
    return c.sprite()


def pacific_map():
    c = Canvas(760, 520)
    c.rect(0, 0, 760, 520, (70, 150, 200))
    c.layer([(0, 0), (160, 0), (200, 140), (150, 300), (60, 380), (0, 360)], (150, 190, 110))
    c.layer([(560, 0), (760, 0), (760, 520), (620, 460), (600, 300), (540, 160)], (150, 190, 110))
    c.text((380, 260), "PACÍFICO", 84, WHITE, stroke=5, stroke_fill=INK)
    return c.sprite()


# ------------------------------------------------ PRUÉBALO: brazo
def person_front(shirt=(60, 120, 190)):
    """de frente; el brazo derecho (lado derecho de la pantalla) va aparte: hombro en (+62, -575)"""
    c = Canvas(300, 760)
    c.rect(100, 470, 145, 750, (50, 54, 70)).rect(155, 470, 200, 750, (50, 54, 70))
    c.layer([(78, 180), (222, 180), (222, 480), (78, 480)], shirt)
    c.rect(40, 190, 92, 330, shirt).rect(46, 320, 88, 450, (236, 200, 170))
    c.ell(67, 470, 30, 34, (236, 200, 170))
    c.ell(150, 100, 70, 80, (236, 200, 170))
    c.layer([(78, 90), (110, 30), (190, 24), (224, 90), (210, 70), (150, 50), (92, 70)], (70, 50, 40))
    c.ell(126, 104, 8, 10, INK, shadow=False).ell(174, 104, 8, 10, INK, shadow=False)
    c.line([(132, 140), (168, 140)], (170, 70, 70), 5)
    return c.sprite(0.5, 1.0)


def arm_spr(shirt=(60, 120, 190)):
    c = Canvas(110, 330, pad=12)
    c.rect(20, 0, 90, 150, shirt)
    c.rect(28, 140, 82, 270, (236, 200, 170))
    c.ell(55, 290, 34, 40, (236, 200, 170))
    return Sprite(c.img, (12 + 55) / c.img.width, 12 / c.img.height + 0.04)


def wall(h=1500):
    c = Canvas(200, h)
    c.rect(0, 0, 200, h, (190, 170, 150))
    for yy in range(0, h, 80):
        off = 0 if (yy // 80) % 2 else 50
        for xx in range(-50 + off, 200, 100):
            c.rect(xx + 4, yy + 4, xx + 96, yy + 76, (176, 120, 96), shadow=False, jit=0.8)
    return c.sprite(0.5, 0.0)


def neurologist():
    c = Canvas(340, 600)
    c.rect(110, 440, 155, 600, (40, 40, 50)).rect(185, 440, 230, 600, (40, 40, 50))
    c.layer([(70, 180), (270, 180), (290, 460), (50, 460)], (236, 236, 230))
    c.layer([(150, 180), (190, 180), (170, 300)], (40, 40, 60), shadow=False)
    c.ell(170, 110, 70, 80, (236, 200, 170))
    c.layer([(104, 90), (120, 40), (170, 30), (220, 40), (236, 90), (226, 70), (170, 54), (114, 70)], (90, 90, 96))
    c.layer([(130, 140), (170, 128), (210, 140), (200, 154), (170, 146), (140, 154)], (90, 90, 96))  # bigote
    c.ell(145, 110, 7, 8, INK, shadow=False).ell(195, 110, 7, 8, INK, shadow=False)
    return c.sprite(0.5, 1.0)


def nerve_path():
    c = Canvas(700, 900)
    c.line([(350, 60), (360, 300), (330, 520), (380, 760), (420, 880)], (255, 230, 120), 18)
    return c.sprite()


def puppet_bar():
    c = Canvas(520, 60)
    c.rect(0, 0, 520, 60, (140, 96, 56))
    c.rect(230, -10, 290, 70, (120, 80, 46))
    return c.sprite()


def rag_arm():
    c = Canvas(160, 520)
    col = (236, 200, 170)
    c.layer([(40, 0), (120, 0), (130, 120), (100, 220), (126, 330), (96, 440), (110, 520), (50, 520), (62, 430), (34, 330), (60, 220), (30, 120)], col)
    for yy in (100, 220, 340):
        c.line([(40, yy), (120, yy + 10)], (150, 110, 90), 4)
    return c.sprite()


# ------------------------------------------------ EVEREST
def tent(color=(230, 150, 40), w=360, opened=False):
    c = Canvas(w, int(w * 0.62))
    h = w * 0.62
    c.layer([(0, h), (w * 0.5, 0), (w, h)], color)
    if opened:
        c.layer([(w * 0.5, 0), (w * 0.36, h), (w * 0.64, h)], (40, 30, 30), shadow=False)
        c.layer([(w * 0.5, 0), (w * 0.8, h * 0.4), (w * 0.64, h)], tuple(max(0, v - 50) for v in color))
    else:
        c.layer([(w * 0.5, 0), (w * 0.42, h), (w * 0.58, h)], tuple(max(0, v - 50) for v in color), shadow=False)
    return c.sprite(0.5, 1.0)


def heli_shadow(w=640):
    s = w / 640
    c = Canvas(int(640 * s), int(300 * s))
    k = (20, 20, 26)
    c.ell(260 * s, 170 * s, 170 * s, 80 * s, k)
    c.rect(380 * s, 150 * s, 620 * s, 185 * s, k)
    c.rect(590 * s, 110 * s, 620 * s, 190 * s, k)
    c.rect(20 * s, 70 * s, 500 * s, 82 * s, k)
    c.rect(250 * s, 70 * s, 270 * s, 100 * s, k)
    c.rect(150 * s, 245 * s, 380 * s, 258 * s, k)
    return c.sprite()


# ------------------------------------------------ DOBLE DE MONTGOMERY
def general(s=1.0, smoking=False):
    c = Canvas(int(320 * s), int(640 * s))
    c.rect(105 * s, 450 * s, 150 * s, 630 * s, (120, 100, 66)).rect(170 * s, 450 * s, 215 * s, 630 * s, (120, 100, 66))
    c.layer([(70 * s, 190 * s), (250 * s, 190 * s), (270 * s, 470 * s), (50 * s, 470 * s)], KHAKI)
    c.rect(100 * s, 230 * s, 150 * s, 250 * s, (200, 40, 40), shadow=False).rect(170 * s, 230 * s, 220 * s, 250 * s, (40, 90, 170), shadow=False)
    c.layer([(140 * s, 190 * s), (180 * s, 190 * s), (160 * s, 260 * s)], (150, 120, 80), shadow=False)
    c.ell(160 * s, 120 * s, 64 * s, 74 * s, (236, 200, 170))
    c.layer([(84 * s, 96 * s), (120 * s, 50 * s), (200 * s, 40 * s), (250 * s, 70 * s), (246 * s, 92 * s), (90 * s, 104 * s)], (24, 24, 28))  # boina
    c.ell(196 * s, 76 * s, 12 * s, 12 * s, (220, 190, 80), shadow=False).ell(222 * s, 80 * s, 10 * s, 10 * s, (220, 190, 80), shadow=False)
    c.ell(138 * s, 120 * s, 7 * s, 8 * s, INK, shadow=False).ell(182 * s, 120 * s, 7 * s, 8 * s, INK, shadow=False)
    c.layer([(140 * s, 150 * s), (160 * s, 144 * s), (180 * s, 150 * s), (176 * s, 158 * s), (144 * s, 158 * s)], (110, 90, 70), shadow=False)
    if smoking:
        c.rect(180 * s, 164 * s, 250 * s, 176 * s, (140, 90, 50), shadow=False)
        c.ell(255 * s, 170 * s, 7 * s, 7 * s, (240, 110, 40), shadow=False)
    return c.sprite(0.5, 1.0)


def finger_hand(fake=False):
    c = Canvas(300, 360)
    skin = (236, 200, 170)
    c.rect(60, 170, 240, 360, skin)
    xs = (70, 112, 154, 196)
    for i, x in enumerate(xs):
        top = 40 + abs(i - 1.5) * 22
        if i == 2 and not fake:
            c.ell(x + 16, 168, 18, 10, (210, 160, 140), shadow=False)
            continue
        c.rect(x, top, x + 34, 190, (200, 190, 170) if (fake and i == 2) else skin)
    c.layer([(10, 190), (66, 170), (76, 270), (30, 280)], skin)
    return c.sprite()


def bottle_cigar():
    c = Canvas(420, 460)
    c.rect(60, 120, 180, 440, (60, 120, 70))
    c.rect(95, 30, 145, 130, (60, 120, 70))
    c.rect(70, 230, 170, 330, (236, 226, 200), shadow=False)
    c.text((120, 280), "GIN", 50, INK)
    c.layer([(220, 360), (400, 300), (410, 322), (230, 384)], (140, 90, 50))
    c.ell(405, 310, 10, 12, (240, 110, 40), shadow=False)
    return c.sprite()


def rock_gibraltar(w=1100):
    c = Canvas(w, 520)
    c.layer([(0, 520), (80, 300), (300, 120), (420, 40), (560, 140), (760, 300), (1000, 380), (w, 520)], (150, 140, 120))
    c.layer([(380, 80), (420, 40), (470, 90), (430, 130)], (190, 180, 160), shadow=False)
    return c.sprite(0.5, 1.0)


def spy_man():
    c = Canvas(300, 600)
    c.rect(100, 430, 140, 590, (40, 40, 46)).rect(160, 430, 200, 590, (40, 40, 46))
    c.layer([(70, 170), (230, 170), (250, 450), (50, 450)], (90, 84, 70))
    c.layer([(150, 170), (170, 170), (160, 300)], (60, 56, 48), shadow=False)
    c.ell(150, 110, 60, 68, (236, 200, 170))
    c.layer([(60, 90), (240, 90), (210, 70), (200, 20), (100, 20), (90, 70)], (50, 46, 40))  # sombrero
    c.ell(128, 112, 6, 7, INK, shadow=False).ell(172, 112, 6, 7, INK, shadow=False)
    c.line([(130, 146), (170, 146)], (150, 70, 70), 4)
    c.rect(200, 250, 270, 290, (240, 236, 220))  # libreta
    return c.sprite(0.5, 1.0)


def map_europe():
    c = Canvas(760, 820)
    c.rect(0, 0, 760, 820, (70, 150, 200))
    c.layer([(140, 470), (300, 430), (360, 520), (330, 650), (220, 700), (120, 640), (100, 540)], (170, 200, 120))  # Iberia
    c.layer([(300, 430), (380, 300), (470, 260), (560, 300), (620, 260), (760, 240), (760, 640), (560, 600), (470, 540), (360, 520)], (170, 200, 120))  # Europa
    c.layer([(250, 120), (330, 80), (360, 200), (320, 300), (240, 280)], (170, 200, 120))  # GB
    c.ell(232, 700, 14, 14, YELLOW)
    c.ell(360, 300, 14, 14, YELLOW)
    c.text((230, 760), "GIBRALTAR", 44, WHITE, stroke=4, stroke_fill=INK)
    c.text((480, 330), "NORMANDÍA", 44, WHITE, stroke=4, stroke_fill=INK)
    return c.sprite()


def clapper(text="1958"):
    c = Canvas(520, 460)
    c.rect(0, 120, 520, 460, (30, 30, 34))
    c.layer([(0, 40), (520, 0), (520, 70), (0, 110)], (30, 30, 34))
    for k in range(6):
        x = k * 90
        c.layer([(x, 40 - k * 7), (x + 45, 36 - k * 7), (x + 45, 102 - k * 7), (x, 106 - k * 7)], WHITE, shadow=False, jit=0)
    c.text((260, 230), "I WAS MONTY'S", 54, WHITE)
    c.text((260, 300), "DOUBLE", 54, WHITE)
    c.text((260, 395), text, 80, YELLOW)
    return c.sprite()


def curtains():
    c = Canvas(1240, 1500)
    for k in range(6):
        x = k * 100
        c.rect(x, 0, x + 110, 1500, (160 - (k % 2) * 30, 20, 30), jit=0.5)
        c.rect(1240 - x - 110, 0, 1240 - x, 1500, (160 - (k % 2) * 30, 20, 30), jit=0.5)
    c.rect(0, 0, 1240, 120, (190, 150, 50))
    return c.sprite()
