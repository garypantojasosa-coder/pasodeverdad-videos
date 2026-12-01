"""Objetos de papel recortado para los 4 videos"""
from engine import *

WHITE = (250, 246, 236)
RED = (205, 40, 45)
DARK = (34, 30, 36)


def stars_on(bg, n=160, seed=4, ymax=None):
    rng = random.Random(seed)
    d = ImageDraw.Draw(bg)
    ymax = ymax or bg.height
    for _ in range(n):
        x, y = rng.uniform(0, bg.width), rng.uniform(0, ymax)
        r = rng.choice([1.5, 2, 2.5, 3.5])
        d.ellipse([x - r, y - r, x + r, y + r], fill=(255, 250, 220, rng.randint(140, 255)))
    return bg


def cloud(w=420, h=170, color=(236, 238, 246), seed=0):
    c = Canvas(w, h)
    c.seed = seed * 10
    c.ell(w * 0.30, h * 0.62, w * 0.24, h * 0.36, color)
    c.ell(w * 0.55, h * 0.45, w * 0.28, h * 0.45, color, shadow=False)
    c.ell(w * 0.78, h * 0.65, w * 0.20, h * 0.30, color, shadow=False)
    c.rect(w * 0.1, h * 0.62, w * 0.92, h * 0.95, color, shadow=False)
    return c.sprite()


def plane(w=760):
    s = w / 760
    c = Canvas(int(760 * s), int(300 * s))
    silver = (214, 220, 228)
    c.layer([(560 * s, 120 * s), (640 * s, 10 * s), (700 * s, 10 * s), (690 * s, 130 * s)], (190, 198, 210))  # cola
    c.layer([(600 * s, 40 * s), (690 * s, 40 * s), (686 * s, 70 * s), (600 * s, 70 * s)], (30, 70, 150), shadow=False)
    c.layer([(40 * s, 150 * s), (90 * s, 110 * s), (700 * s, 120 * s), (720 * s, 150 * s), (700 * s, 180 * s), (90 * s, 190 * s)], silver)  # fuselaje
    c.layer([(40 * s, 150 * s), (90 * s, 110 * s), (130 * s, 112 * s), (110 * s, 150 * s)], (60, 80, 110))  # cabina
    c.rect(110 * s, 150 * s, 700 * s, 162 * s, (30, 70, 150), shadow=False)
    for i in range(9):
        c.ell((170 + i * 52) * s, 136 * s, 11 * s, 11 * s, (70, 100, 140), shadow=False)
    c.layer([(260 * s, 165 * s), (460 * s, 165 * s), (420 * s, 290 * s), (330 * s, 290 * s)], (196, 204, 216))  # ala
    for ex in (300, 390):
        c.rect((ex - 26) * s, 190 * s, (ex + 26) * s, 250 * s, (160, 168, 180))
        c.ell(ex * s, 256 * s, 40 * s, 8 * s, (60, 60, 70), shadow=False)
    c.text((420 * s, 175 * s), "914", int(34 * s), (30, 70, 150))
    return c.sprite()


def radar(r=300):
    c = Canvas(2 * r + 60, 2 * r + 120)
    c.rect(0, 0, 2 * r + 60, 2 * r + 120, (70, 74, 80))
    c.rect(14, 14, 2 * r + 46, 2 * r + 106, (52, 56, 62), shadow=False)
    cx, cy = r + 30, r + 30
    c.ell(cx, cy, r, r, (12, 40, 24))
    d = ImageDraw.Draw(c.img)
    P = c.pad
    for k in (0.33, 0.66, 1.0):
        rr = r * k - 4
        d.ellipse([cx - rr + P, cy - rr + P, cx + rr + P, cy + rr + P], outline=(60, 200, 110), width=3)
    d.line([(cx - r + P, cy + P), (cx + r + P, cy + P)], fill=(60, 200, 110), width=2)
    d.line([(cx + P, cy - r + P), (cx + P, cy + r + P)], fill=(60, 200, 110), width=2)
    c.text((cx, 2 * r + 80), "RADAR · CARACAS", 40, (120, 240, 150))
    return c.sprite(), (cx, cy, r)


def calendar(year, color=RED):
    c = Canvas(360, 400)
    c.rect(0, 30, 360, 400, WHITE)
    c.rect(0, 30, 360, 120, color)
    for x in (70, 290):
        c.rect(x - 12, 0, x + 12, 60, (70, 70, 80))
    c.text((180, 76), "AÑO", 56, WHITE)
    c.text((180, 262), str(year), 150, INK)
    return c.sprite()


def newspaper():
    c = Canvas(700, 880)
    c.rect(0, 0, 700, 880, (238, 232, 214))
    c.rect(30, 30, 670, 150, INK)
    c.text((350, 92), "WEEKLY WORLD NEWS", 72, WHITE)
    c.text((350, 205), "¡APARECE EL VUELO 914", 62, RED)
    c.text((350, 275), "37 AÑOS DESPUÉS!", 62, RED)
    c.rect(40, 330, 400, 600, (180, 180, 186))
    c.text((220, 465), "FOTO", 60, (120, 120, 130))
    d = ImageDraw.Draw(c.img)
    P = c.pad
    for yy in range(340, 840, 26):
        d.line([(430 + P, yy + P), (660 + P, yy + P)], fill=(120, 116, 108), width=8)
    for yy in range(630, 840, 26):
        d.line([(40 + P, yy + P), (400 + P, yy + P)], fill=(120, 116, 108), width=8)
    return c.sprite()


def polaroid(label="¿PAN AM?"):
    c = Canvas(420, 480)
    c.rect(0, 0, 420, 480, WHITE)
    c.rect(26, 26, 394, 360, (150, 190, 220))
    c.layer([(60, 230), (90, 205), (330, 210), (350, 230), (330, 250), (90, 252)], (220, 224, 230))
    c.layer([(290, 215), (320, 160), (345, 160), (340, 222)], (200, 205, 212))
    c.layer([(170, 238), (250, 238), (235, 300), (195, 300)], (205, 210, 218))
    c.text((210, 420), label, 56, INK)
    return c.sprite()


def tv(text="1961"):
    c = Canvas(520, 470)
    c.line([(200, 20), (250, 90)], (60, 60, 60), 8).line([(320, 20), (270, 90)], (60, 60, 60), 8)
    c.rect(0, 90, 520, 430, (130, 84, 46))
    c.rect(36, 120, 400, 400, (40, 44, 50))
    c.rect(54, 138, 382, 382, (180, 190, 200))
    c.text((218, 260), text, 110, INK)
    c.ell(460, 190, 26, 26, (220, 190, 120)).ell(460, 270, 26, 26, (220, 190, 120))
    c.rect(60, 430, 110, 466, (90, 60, 30)).rect(410, 430, 460, 466, (90, 60, 30))
    return c.sprite()


def qmark(size=360, color=YELLOW):
    c = Canvas(size, int(size * 1.3))
    c.text((size / 2, size * 0.65), "?", int(size * 1.15), color, stroke=10, stroke_fill=INK)
    return c.sprite()


def big_text(text, size=150, color=WHITE, stroke=10, rot=0, w=None):
    f = font(FONT_ANTON, size)
    bb = f.getbbox(text, stroke_width=stroke)
    ww = w or (bb[2] - bb[0] + 40)
    c = Canvas(ww, bb[3] - bb[1] + 40)
    c.text((ww / 2, (bb[3] - bb[1] + 40) / 2), text, size, color, stroke=stroke, stroke_fill=INK, rot=rot)
    return c.sprite()


def arrow(w=260, color=YELLOW):
    c = Canvas(w, 120)
    c.layer([(0, 40), (w - 80, 40), (w - 80, 0), (w, 60), (w - 80, 120), (w - 80, 80), (0, 80)], color)
    return c.sprite()


def phone_spr(text="LLAMADA"):
    c = Canvas(300, 560)
    c.rect(0, 0, 300, 560, (40, 40, 48))
    c.rect(18, 50, 282, 500, (70, 160, 110))
    c.ell(150, 210, 70, 70, WHITE)
    c.text((150, 214), "☎", 80, (70, 160, 110), fnt="/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf")
    c.text((150, 340), text, 50, WHITE)
    c.ell(150, 530, 18, 18, (90, 90, 100))
    return c.sprite()


# -------------------------- ojo / cerebro
def eye_section(r=330):
    c = Canvas(2 * r + 300, 2 * r + 40)
    cx, cy = r + 20, r + 20
    c.ell(cx, cy, r, r, WHITE)
    c.ell(cx, cy, r - 26, r - 26, (250, 210, 200), shadow=False)  # retina
    c.ell(cx, cy, r - 60, r - 60, (210, 230, 245), shadow=False)  # humor vítreo
    c.ell(cx - r + 30, cy, 46, 110, (130, 190, 230))  # córnea/iris
    c.ell(cx - r + 90, cy, 40, 80, (230, 240, 250))  # cristalino
    # nervio óptico
    c.layer([(cx + r - 40, cy + 40), (cx + r + 270, cy + 70), (cx + r + 270, cy + 170), (cx + r - 30, cy + 120)], (240, 190, 90))
    c.ell(cx + r - 34, cy + 80, 30, 46, RED)  # punto ciego
    return c.sprite(), (cx, cy, r)


def brain(w=420):
    c = Canvas(w, int(w * 0.8))
    pink = (240, 160, 175)
    c.ell(w * 0.5, w * 0.4, w * 0.48, w * 0.36, pink)
    d = ImageDraw.Draw(c.img)
    P = c.pad
    rng = random.Random(3)
    for gx in range(5):
        for gy in range(4):
            x0 = w * (0.08 + gx * 0.17) + rng.uniform(-10, 10)
            y0 = w * (0.10 + gy * 0.15) + rng.uniform(-8, 8)
            dx = (x0 + w * 0.08) - w * 0.5
            dy = (y0 + w * 0.05) - w * 0.4
            if (dx / (w * 0.44)) ** 2 + (dy / (w * 0.32)) ** 2 > 0.85:
                continue
            d.arc([x0 + P, y0 + P, x0 + w * 0.16 + P, y0 + w * 0.10 + P], rng.randint(150, 200), rng.randint(330, 390), fill=(205, 110, 130), width=7)
    c.line([(w * 0.5, w * 0.06), (w * 0.5, w * 0.74)], (205, 110, 130), 7)
    return c.sprite()


def puzzle_piece(color=YELLOW, s=1.0):
    c = Canvas(int(220 * s), int(220 * s))
    c.rect(30 * s, 50 * s, 190 * s, 210 * s, color)
    c.ell(110 * s, 46 * s, 34 * s, 34 * s, color, shadow=False)
    c.ell(194 * s, 130 * s, 30 * s, 30 * s, color, shadow=False)
    return c.sprite()


# -------------------------- montaña
def mountain_layer(w, h, peaks, color, seed=0, snow=True):
    c = Canvas(w, h)
    c.seed = seed
    pts = [(0, h)] + peaks + [(w, h)]
    c.layer(pts, color)
    if snow:
        for (px, py) in peaks:
            if py < h * 0.6:
                c.layer([(px - 70, py + 110), (px, py), (px + 80, py + 120), (px + 30, py + 90), (px - 10, py + 125)], (248, 250, 255), shadow=False)
    return c.sprite(0.5, 1.0)


def climber(color=(220, 60, 40), sitting=False, s=1.0):
    c = Canvas(int(200 * s), int(300 * s))
    if sitting:
        c.layer([(40 * s, 200 * s), (170 * s, 200 * s), (190 * s, 260 * s), (20 * s, 260 * s)], (60, 60, 80))
        c.layer([(50 * s, 90 * s), (150 * s, 90 * s), (170 * s, 220 * s), (30 * s, 220 * s)], color)
        c.ell(100 * s, 60 * s, 44 * s, 46 * s, color)
        c.ell(100 * s, 68 * s, 28 * s, 28 * s, (230, 200, 170), shadow=False)
        c.rect(70 * s, 56 * s, 130 * s, 76 * s, (40, 50, 70), shadow=False)
    else:
        c.rect(60 * s, 190 * s, 92 * s, 290 * s, (60, 60, 80)).rect(108 * s, 190 * s, 140 * s, 290 * s, (60, 60, 80))
        c.layer([(50 * s, 80 * s), (150 * s, 80 * s), (160 * s, 200 * s), (40 * s, 200 * s)], color)
        c.layer([(140 * s, 90 * s), (200 * s, 40 * s), (196 * s, 160 * s), (150 * s, 170 * s)], (120, 90, 60))  # mochila
        c.ell(100 * s, 50 * s, 40 * s, 42 * s, color)
        c.ell(100 * s, 58 * s, 26 * s, 26 * s, (230, 200, 170), shadow=False)
        c.line([(40 * s, 120 * s), (10 * s, 280 * s)], (90, 90, 100), int(8 * s))
    return c.sprite(0.5, 1.0)


def sign(text, w=420, h=170, color=(130, 84, 46)):
    c = Canvas(w, h + 120)
    c.rect(w / 2 - 14, h - 10, w / 2 + 14, h + 120, (100, 66, 36))
    c.rect(0, 0, w, h, color)
    c.rect(14, 14, w - 14, h - 14, (160, 110, 62), shadow=False)
    c.text((w / 2, h / 2), text, int(h * 0.55), WHITE, stroke=4, stroke_fill=INK)
    return c.sprite(0.5, 1.0)


def hand(glove=False, frozen=False):
    c = Canvas(260, 300)
    col = (60, 90, 160) if glove else ((170, 200, 230) if frozen else (240, 205, 175))
    c.rect(50, 120, 210, 300, col)
    for i, x in enumerate((60, 100, 140, 180)):
        c.rect(x - 4, 20 + abs(i - 1.5) * 18, x + 30, 150, col)
    c.layer([(10, 150), (60, 130), (70, 220), (30, 230)], col)
    if frozen:
        for (x, y) in ((90, 60), (150, 90), (120, 200), (180, 230)):
            c.text((x, y), "❄", 46, WHITE, fnt="/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf")
    return c.sprite()


def face_ice():
    c = Canvas(380, 420)
    c.ell(190, 220, 150, 170, (190, 210, 230))
    c.ell(130, 200, 26, 8, (90, 100, 120)).ell(250, 200, 26, 8, (90, 100, 120))
    c.line([(150, 300), (230, 300)], (90, 100, 120), 8)
    for (x, y, r) in ((90, 150, 30), (280, 270, 40), (170, 120, 24), (220, 350, 30)):
        c.ell(x, y, r, r * 0.7, (236, 246, 255), shadow=False)
    c.layer([(40, 120), (190, 30), (340, 120), (300, 80), (190, 50), (80, 80)], (200, 60, 40))  # gorro
    return c.sprite()


# -------------------------- espía
def spy_woman(s=1.0, disguise=False):
    c = Canvas(int(300 * s), int(620 * s))
    coat = (120, 90, 70) if disguise else (70, 80, 96)
    c.rect(95 * s, 440 * s, 135 * s, 600 * s, (240, 210, 180))  # pierna buena
    c.rect(165 * s, 440 * s, 205 * s, 600 * s, (176, 120, 66))  # pierna de madera
    c.layer([(80 * s, 160 * s), (220 * s, 160 * s), (262 * s, 470 * s), (38 * s, 470 * s)], coat)
    c.layer([(140 * s, 160 * s), (160 * s, 160 * s), (150 * s, 470 * s)], (50, 56, 70) if not disguise else (100, 72, 52), shadow=False)
    c.ell(150 * s, 110 * s, 62 * s, 70 * s, (240, 210, 180))
    if disguise:
        c.layer([(70 * s, 120 * s), (90 * s, 40 * s), (150 * s, 20 * s), (210 * s, 40 * s), (230 * s, 120 * s), (240 * s, 190 * s), (60 * s, 190 * s)], (150, 40, 50))  # pañuelo
        c.ell(150 * s, 116 * s, 50 * s, 58 * s, (240, 210, 180), shadow=False)
        c.line([(120 * s, 140 * s), (130 * s, 146 * s)], (150, 110, 90), 4).line([(170 * s, 140 * s), (180 * s, 146 * s)], (150, 110, 90), 4)
    else:
        c.layer([(70 * s, 80 * s), (150 * s, 30 * s), (240 * s, 70 * s), (230 * s, 96 * s), (80 * s, 100 * s)], (170, 30, 40))  # boina
        c.layer([(86 * s, 90 * s), (100 * s, 170 * s), (120 * s, 120 * s)], (90, 60, 40), shadow=False)
        c.layer([(214 * s, 90 * s), (200 * s, 170 * s), (180 * s, 120 * s)], (90, 60, 40), shadow=False)
    c.ell(126 * s, 112 * s, 7 * s, 9 * s, INK, shadow=False).ell(174 * s, 112 * s, 7 * s, 9 * s, INK, shadow=False)
    c.line([(134 * s, 146 * s), (166 * s, 146 * s)], (170, 70, 70), int(5 * s))
    return c.sprite(0.5, 1.0)


def wooden_leg(label="CUTHBERT"):
    c = Canvas(300, 600)
    c.layer([(90, 0), (210, 0), (190, 120), (110, 120)], (190, 140, 90))
    c.layer([(120, 110), (180, 110), (168, 560), (132, 560)], (176, 120, 66))
    c.layer([(100, 540), (200, 540), (220, 600), (80, 600)], (120, 80, 40))
    d = ImageDraw.Draw(c.img)
    P = c.pad
    for yy in range(150, 540, 40):
        d.line([(136 + P, yy + P), (164 + P, yy + 14 + P)], fill=(140, 90, 45), width=3)
    tag = Canvas(260, 90, pad=10)
    tag.rect(0, 0, 260, 90, YELLOW).text((130, 45), label, 52, INK)
    c.img.alpha_composite(tag.img.rotate(8, expand=False), (40 + P - 10, 230 + P - 10))
    return c.sprite()


def wanted_poster():
    c = Canvas(560, 760)
    c.rect(0, 0, 560, 760, (232, 220, 190))
    c.text((280, 80), "SE BUSCA", 110, INK)
    c.rect(80, 150, 480, 520, (200, 186, 156))
    c.ell(280, 300, 90, 104, (150, 130, 110))
    c.layer([(150, 520), (180, 400), (380, 400), (410, 520)], (120, 104, 90))
    c.layer([(180, 230), (280, 170), (390, 220), (380, 250), (190, 260)], (90, 70, 60))
    c.text((280, 590), "«LA MUJER", 64, RED)
    c.text((280, 670), "QUE COJEA»", 64, RED)
    return c.sprite()


def telegram(lines, w=780):
    h = 140 + 70 * len(lines)
    c = Canvas(w, h)
    c.rect(0, 0, w, h, (238, 226, 190))
    c.rect(0, 0, w, 90, (200, 176, 120))
    c.text((w / 2, 46), "TELEGRAMA", 60, INK)
    for i, ln in enumerate(lines):
        c.text((w / 2, 140 + i * 70), ln, 44, INK, fnt=FONT_ARCH)
    return c.sprite()


def medal():
    c = Canvas(300, 480)
    c.layer([(80, 0), (220, 0), (200, 180), (100, 180)], (30, 60, 150))
    c.layer([(130, 0), (170, 0), (165, 180), (135, 180)], (210, 40, 50), shadow=False)
    cx, cy = 150, 320
    pts = []
    for k in range(4):
        a = k * math.pi / 2
        for da, rr in ((-0.32, 140), (0.32, 140), (0.18, 50), (-0.18, 50)):
            pass
    c.layer([(cx - 40, cy - 150), (cx + 40, cy - 150), (cx + 30, cy - 40), (cx + 150, cy - 40), (cx + 150, cy + 40), (cx + 30, cy + 40), (cx + 40, cy + 150), (cx - 40, cy + 150), (cx - 30, cy + 40), (cx - 150, cy + 40), (cx - 150, cy - 40), (cx - 30, cy - 40)], (214, 170, 60))
    c.ell(cx, cy, 44, 44, (240, 200, 80))
    return c.sprite()


def footprints(n=6):
    c = Canvas(700, 300)
    for i in range(n):
        x = 40 + i * 110
        y = 200 - i * 28 + (20 if i % 2 else 0)
        if i % 2:
            c.ell(x, y, 26, 14, (205, 215, 230), shadow=False)
        else:
            c.layer([(x - 30, y + 6), (x + 30, y - 6), (x + 32, y + 4), (x - 28, y + 14)], (205, 215, 230), shadow=False)  # arrastre
    return c.sprite()


def map_france():
    c = Canvas(560, 560)
    pts = [(250, 10), (330, 40), (420, 60), (470, 140), (520, 200), (490, 300), (520, 400), (470, 470), (380, 520), (300, 540), (220, 520), (140, 520), (120, 440), (60, 360), (40, 260), (90, 200), (30, 140), (110, 110), (180, 90)]
    c.layer(pts, (110, 140, 190))
    c.text((280, 280), "FRANCIA", 70, WHITE, stroke=3, stroke_fill=INK)
    c.ell(380, 360, 14, 14, RED)
    return c.sprite()
