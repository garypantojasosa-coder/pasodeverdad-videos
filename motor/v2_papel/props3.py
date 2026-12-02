"""Objetos de papel para la tanda del 03-12-2026 (Einstein, palmar largo, Weathers 3, Joséphine Baker)"""
from props2 import *

DEJAVU = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
SKIN = (236, 200, 170)
SKIN_D = (150, 98, 66)


# ------------------------------------------------ EINSTEIN
def einstein(s=1.0, mood="smile"):
    """caricatura genérica de papel: pelo blanco alborotado, bigote, jersey gris"""
    c = Canvas(int(360 * s), int(700 * s))
    k = s
    c.rect(120 * k, 500 * k, 168 * k, 690 * k, (60, 56, 64)).rect(192 * k, 500 * k, 240 * k, 690 * k, (60, 56, 64))
    c.layer([(70 * k, 230 * k), (290 * k, 230 * k), (314 * k, 520 * k), (46 * k, 520 * k)], (120, 120, 132))  # jersey
    c.layer([(150 * k, 230 * k), (210 * k, 230 * k), (180 * k, 290 * k)], (240, 236, 226), shadow=False)
    # pelo detrás
    c.layer([(60 * k, 140 * k), (40 * k, 60 * k), (90 * k, 90 * k), (100 * k, 20 * k), (150 * k, 70 * k), (180 * k, 0),
             (210 * k, 70 * k), (260 * k, 20 * k), (270 * k, 90 * k), (320 * k, 60 * k), (300 * k, 140 * k),
             (330 * k, 190 * k), (280 * k, 180 * k), (80 * k, 180 * k), (30 * k, 190 * k)], (246, 246, 250))
    c.ell(180 * k, 150 * k, 82 * k, 96 * k, SKIN)
    c.ell(152 * k, 140 * k, 9 * k, 10 * k, INK, shadow=False).ell(208 * k, 140 * k, 9 * k, 10 * k, INK, shadow=False)
    c.layer([(130 * k, 118 * k), (170 * k, 112 * k), (170 * k, 122 * k), (132 * k, 126 * k)], (230, 230, 236), shadow=False)
    c.layer([(190 * k, 112 * k), (230 * k, 118 * k), (228 * k, 126 * k), (190 * k, 122 * k)], (230, 230, 236), shadow=False)
    c.layer([(176 * k, 150 * k), (190 * k, 182 * k), (172 * k, 186 * k)], (220, 176, 146), shadow=False)  # nariz
    c.layer([(132 * k, 196 * k), (180 * k, 186 * k), (228 * k, 196 * k), (220 * k, 214 * k), (180 * k, 206 * k), (140 * k, 214 * k)], (232, 232, 238))  # bigote
    if mood == "laugh":
        c.ell(180 * k, 228 * k, 22 * k, 14 * k, (150, 50, 50), shadow=False)
    else:
        c.line([(164 * k, 228 * k), (196 * k, 228 * k)], (150, 70, 70), int(5 * k))
    return c.sprite(0.5, 1.0)


def clipping():
    c = Canvas(600, 760)
    c.rect(0, 0, 600, 760, (238, 230, 206))
    c.rect(20, 20, 580, 120, INK)
    c.text((300, 70), "¿LO CREES O NO? · 1935", 52, WHITE)
    c.text((300, 200), "EL MAYOR", 92, INK)
    c.text((300, 300), "MATEMÁTICO", 92, INK)
    c.text((300, 400), "SUSPENDIÓ", 92, RED)
    c.text((300, 500), "MATEMÁTICAS", 92, RED)
    d = ImageDraw.Draw(c.img)
    P = c.pad
    for yy in range(580, 740, 30):
        d.line([(40 + P, yy + P), (560 + P, yy + P)], fill=(140, 134, 120), width=9)
    return c.sprite()


def exam_paper(mark="SUSPENSO", color=RED, title="EXAMEN"):
    c = Canvas(520, 680)
    c.rect(0, 0, 520, 680, (250, 248, 240))
    c.text((260, 70), title, 70, INK)
    d = ImageDraw.Draw(c.img)
    P = c.pad
    for yy in range(150, 640, 44):
        d.line([(40 + P, yy + P), (480 + P, yy + P)], fill=(150, 180, 220), width=3)
    for yy in range(170, 600, 44):
        d.line([(60 + P, yy + P), (60 + P + ((yy * 37) % 300) + 80, yy + P)], fill=(70, 70, 90), width=6)
    c.text((260, 420), mark, 110, color, rot=12)
    return c.sprite()


def blackboard():
    c = Canvas(820, 520)
    c.rect(0, 0, 820, 520, (120, 84, 50))
    c.rect(24, 24, 796, 496, (40, 80, 60), shadow=False)
    c.text((260, 150), "∫ x² dx = x³/3", 60, (240, 240, 230), fnt=DEJAVU)
    c.text((560, 290), "dy/dx", 66, (240, 240, 230), fnt=DEJAVU)
    c.text((250, 400), "E = ?", 66, (255, 230, 120), fnt=DEJAVU)
    return c.sprite()


def report_card():
    c = Canvas(620, 760)
    c.rect(0, 0, 620, 760, (240, 232, 210))
    c.rect(0, 0, 620, 120, (200, 40, 40))
    c.text((310, 62), "AARAU · 1896", 66, WHITE)
    rows = [("ÁLGEBRA", "6"), ("GEOMETRÍA", "6"), ("FÍSICA", "6"), ("FRANCÉS", "3")]
    for i, (a, b) in enumerate(rows):
        y = 210 + i * 140
        c.text((40, y), a, 70, INK, anchor="lm")
        c.ell(520, y, 52, 52, YELLOW if b == "6" else (220, 214, 200))
        c.text((520, y + 4), b, 84, INK)
    return c.sprite()


def flag_ch(w=300):
    c = Canvas(w, w)
    c.rect(0, 0, w, w, (214, 40, 40))
    a, b = w * 0.4, w * 0.6
    c.rect(a, w * 0.18, b, w * 0.82, WHITE, shadow=False)
    c.rect(w * 0.18, a, w * 0.82, b, WHITE, shadow=False)
    return c.sprite()


def flag_de(w=420):
    h = int(w * 0.6)
    c = Canvas(w, h)
    c.rect(0, 0, w, h / 3, (24, 24, 24))
    c.rect(0, h / 3, w, 2 * h / 3, (210, 30, 30), shadow=False)
    c.rect(0, 2 * h / 3, w, h, (255, 204, 0), shadow=False)
    return c.sprite()


def scale_bar(best="right"):
    c = Canvas(900, 220)
    for i in range(6):
        x = 20 + i * 145
        good = (i == 5) if best == "right" else (i == 0)
        bad = (i == 0) if best == "right" else (i == 5)
        col = (70, 170, 90) if good else (RED if bad else (230, 222, 200))
        c.rect(x, 40, x + 130, 170, col)
        c.text((x + 65, 108), str(i + 1), 90, INK)
    return c.sprite()


def building(sign_text="POLITÉCNICA · ZÚRICH", w=900):
    c = Canvas(w, 640)
    c.rect(40, 140, w - 40, 640, (220, 210, 186))
    c.layer([(20, 160), (w / 2, 20), (w - 20, 160)], (200, 186, 160))
    for k in range(7):
        x = 90 + k * (w - 180) / 6
        c.rect(x - 22, 230, x + 22, 600, (240, 234, 216))
    c.rect(20, 600, w - 20, 640, (180, 166, 140))
    c.rect(w / 2 - 260, 168, w / 2 + 260, 226, INK)
    c.text((w / 2, 198), sign_text, 44, WHITE)
    return c.sprite(0.5, 1.0)


def rabbi():
    c = Canvas(320, 640)
    c.rect(100, 450, 145, 630, (30, 30, 34)).rect(175, 450, 220, 630, (30, 30, 34))
    c.layer([(60, 190), (260, 190), (280, 470), (40, 470)], (36, 36, 44))
    c.ell(160, 120, 62, 72, SKIN)
    c.layer([(104, 140), (216, 140), (200, 250), (160, 280), (120, 250)], (170, 170, 176))  # barba
    c.layer([(70, 80), (250, 80), (220, 64), (210, 10), (110, 10), (100, 64)], (24, 24, 28))  # sombrero
    c.ell(138, 116, 7, 8, INK, shadow=False).ell(182, 116, 7, 8, INK, shadow=False)
    return c.sprite(0.5, 1.0)


# ------------------------------------------------ PALMAR LARGO
def forearm(tendon=0.0, flex=True, skin=SKIN):
    """antebrazo con la palma hacia la cámara, pulgar y meñique juntos; tendón central (0..1)"""
    c = Canvas(560, 1180)
    sk = skin
    dk = tuple(max(0, v - 45) for v in sk)
    c.layer([(160, 1180), (400, 1180), (390, 620), (170, 620)], sk)  # antebrazo
    c.layer([(150, 560), (410, 560), (420, 300), (140, 300)], sk)  # palma
    c.ell(280, 560, 132, 60, sk, shadow=False)
    # índice, corazón y anular estirados
    for i, x in enumerate((205, 275, 345)):
        top = 40 + abs(i - 1) * 45
        c.layer([(x - 32, 320), (x - 30, top + 28), (x, top), (x + 30, top + 28), (x + 32, 320)], sk)
        c.line([(x - 22, 200), (x + 22, 200)], dk, 4)
    # meñique doblado hacia el centro
    c.layer([(410, 330), (440, 250), (400, 232), (330, 300), (300, 360), (335, 378)], sk, outline=dk, width=5)
    # pulgar cruzando la palma hasta el meñique
    c.layer([(150, 560), (110, 470), (150, 420), (250, 350), (300, 352), (305, 385), (240, 430), (200, 520)], sk, outline=dk, width=5)
    c.ell(305, 368, 26, 24, (240, 180, 160), shadow=False)
    c.line([(170, 640), (390, 640)], dk, 6).line([(176, 668), (384, 668)], dk, 4)  # pliegues de la muñeca
    if tendon > 0:
        lay = Image.new("RGBA", c.img.size, (0, 0, 0, 0))
        d = ImageDraw.Draw(lay)
        P = c.pad
        a = int(255 * tendon)
        d.line([(280 + P, 1000 + P), (281 + P, 820 + P), (280 + P, 640 + P), (282 + P, 540 + P)], fill=(255, 236, 214, a), width=26, joint="curve")
        d.line([(293 + P, 1000 + P), (294 + P, 820 + P), (293 + P, 640 + P), (295 + P, 540 + P)], fill=(170, 110, 90, a), width=6, joint="curve")
        c.img.alpha_composite(lay)
    return c.sprite(0.5, 0.5)


def people_row(n=10, red=2, w=980):
    c = Canvas(w, 260)
    step = w / n
    for i in range(n):
        x = step * i + step / 2
        col = RED if i >= n - red else (60, 120, 190)
        c.ell(x, 50, 30, 32, col)
        c.layer([(x - 40, 100), (x + 40, 100), (x + 46, 250), (x - 46, 250)], col)
    return c.sprite()


def surgeon():
    c = Canvas(340, 640)
    green = (70, 150, 140)
    c.rect(110, 450, 155, 630, green).rect(185, 450, 230, 630, green)
    c.layer([(60, 190), (280, 190), (300, 470), (40, 470)], green)
    c.ell(170, 120, 64, 74, SKIN)
    c.layer([(104, 100), (130, 40), (210, 36), (240, 100)], (60, 130, 120))  # gorro
    c.layer([(110, 130), (230, 130), (220, 200), (120, 200)], (210, 236, 236))  # mascarilla
    c.ell(145, 112, 7, 8, INK, shadow=False).ell(195, 112, 7, 8, INK, shadow=False)
    c.rect(260, 260, 330, 300, (200, 200, 210))  # pinzas
    return c.sprite(0.5, 1.0)


def spare_box():
    c = Canvas(560, 420)
    c.rect(0, 100, 560, 420, (196, 150, 90))
    c.layer([(0, 100), (90, 0), (470, 0), (560, 100)], (220, 176, 110))
    c.rect(60, 180, 500, 280, (240, 236, 220), shadow=False)
    c.text((280, 232), "REPUESTO", 80, RED)
    c.line([(80, 340), (480, 360)], (255, 236, 214), 22)
    return c.sprite()


def branch():
    c = Canvas(1200, 300)
    c.layer([(0, 120), (1200, 80), (1200, 180), (0, 220)], (120, 84, 50))
    for x in (200, 520, 860):
        c.ell(x, 60, 120, 70, (70, 140, 70))
    return c.sprite()


# ------------------------------------------------ HELICÓPTERO
def helicopter(w=640, body=(236, 236, 230), stripe=(200, 40, 40)):
    s = w / 640
    c = Canvas(int(640 * s), int(330 * s))
    c.rect(380 * s, 150 * s, 620 * s, 182 * s, body)  # cola
    c.rect(588 * s, 100 * s, 620 * s, 190 * s, stripe)
    c.ell(260 * s, 170 * s, 170 * s, 86 * s, body)
    c.layer([(110 * s, 170 * s), (170 * s, 112 * s), (240 * s, 108 * s), (240 * s, 180 * s)], (120, 170, 210), shadow=False)  # cristal
    c.rect(150 * s, 200 * s, 400 * s, 222 * s, stripe, shadow=False)
    c.rect(250 * s, 70 * s, 272 * s, 100 * s, (60, 60, 66))
    c.rect(170 * s, 250 * s, 186 * s, 300 * s, (60, 60, 66)).rect(330 * s, 250 * s, 346 * s, 300 * s, (60, 60, 66))
    c.rect(120 * s, 298 * s, 400 * s, 312 * s, (60, 60, 66))
    return c.sprite()


def rotor_fx(get_xy, w=560, scale=1.0):
    """dibuja las palas girando encima de un helicóptero (get_xy(t, lt) -> centro del eje)"""
    def fx(frame, t, lt):
        p = get_xy(t, lt)
        if p is None:
            return
        x, y = p
        d = ImageDraw.Draw(frame)
        k = abs(math.cos(t * 26))
        hw = w * scale * (0.25 + 0.75 * k) / 2
        d.line([(x - hw, y), (x + hw, y)], fill=(40, 40, 46, 255), width=int(12 * scale))
        d.line([(x - w * scale / 2, y - 3), (x + w * scale / 2, y - 3)], fill=(90, 90, 96, 90), width=int(4 * scale))
    return fx


def face_new_nose(stage=0):
    """cara de montañero vendado; stage 1 = nariz nueva en la frente"""
    c = Canvas(420, 480)
    c.ell(210, 250, 160, 190, SKIN)
    c.layer([(60, 90), (210, 20), (360, 90), (370, 140), (50, 140)], (200, 60, 40))  # gorro
    c.ell(150, 250, 12, 14, INK, shadow=False).ell(270, 250, 12, 14, INK, shadow=False)
    c.rect(170, 280, 250, 350, (250, 250, 250))  # venda donde estaba la nariz
    c.line([(176, 300), (244, 300)], (210, 200, 200), 4).line([(176, 330), (244, 330)], (210, 200, 200), 4)
    c.line([(170, 400), (250, 400)], (150, 70, 70), 7)
    if stage:
        c.layer([(196, 150), (224, 150), (236, 196), (184, 196)], (226, 176, 150))  # nariz nueva
    return c.sprite()


# ------------------------------------------------ JOSÉPHINE BAKER
def singer(s=1.0, dress=(255, 205, 0), mic=True):
    """estrella de cabaret de papel (caricatura genérica): pelo corto y brillante, vestido de lentejuelas"""
    k = s
    c = Canvas(int(340 * k), int(700 * k))
    c.rect(130 * k, 520 * k, 160 * k, 690 * k, SKIN_D).rect(185 * k, 520 * k, 215 * k, 690 * k, SKIN_D)
    c.layer([(110 * k, 220 * k), (230 * k, 220 * k), (250 * k, 380 * k), (290 * k, 560 * k), (50 * k, 560 * k), (90 * k, 380 * k)], dress)
    for i in range(14):
        x = 90 * k + (i * 53 % 180) * k
        y = 260 * k + (i * 97 % 280) * k
        c.ell(x, y, 6 * k, 6 * k, (255, 250, 220), shadow=False)
    c.rect(150 * k, 180 * k, 190 * k, 230 * k, SKIN_D)
    c.ell(170 * k, 130 * k, 60 * k, 70 * k, SKIN_D)
    c.layer([(108 * k, 130 * k), (112 * k, 80 * k), (150 * k, 56 * k), (210 * k, 60 * k), (234 * k, 100 * k), (230 * k, 120 * k),
             (190 * k, 96 * k), (130 * k, 112 * k)], (20, 18, 20))  # pelo engominado
    c.ell(150 * k, 136 * k, 7 * k, 8 * k, INK, shadow=False).ell(192 * k, 136 * k, 7 * k, 8 * k, INK, shadow=False)
    c.layer([(150 * k, 168 * k), (192 * k, 168 * k), (186 * k, 180 * k), (156 * k, 180 * k)], (190, 40, 60), shadow=False)
    for i in range(7):  # collar de perlas
        a = math.pi * (0.15 + 0.7 * i / 6)
        c.ell(170 * k + 42 * k * math.cos(a), 222 * k + 30 * k * math.sin(a), 7 * k, 7 * k, (250, 248, 240), shadow=False)
    c.layer([(230 * k, 230 * k), (300 * k, 170 * k), (310 * k, 186 * k), (244 * k, 250 * k)], SKIN_D)  # brazo levantado
    if mic:
        c.rect(300 * k, 120 * k, 320 * k, 190 * k, (50, 50, 56))
        c.ell(310 * k, 112 * k, 20 * k, 20 * k, (120, 120, 130))
    return c.sprite(0.5, 1.0)


def officer(s=1.0, col=(110, 116, 112)):
    """oficial genérico de uniforme gris (sin símbolos)"""
    k = s
    c = Canvas(int(320 * k), int(640 * k))
    c.rect(105 * k, 450 * k, 150 * k, 630 * k, (40, 40, 44)).rect(170 * k, 450 * k, 215 * k, 630 * k, (40, 40, 44))
    c.layer([(70 * k, 190 * k), (250 * k, 190 * k), (270 * k, 470 * k), (50 * k, 470 * k)], col)
    for yy in (240, 300, 360, 420):
        c.ell(160 * k, yy * k, 7 * k, 7 * k, (200, 190, 140), shadow=False)
    c.ell(160 * k, 120 * k, 64 * k, 74 * k, SKIN)
    c.layer([(80 * k, 86 * k), (240 * k, 86 * k), (226 * k, 40 * k), (160 * k, 24 * k), (94 * k, 40 * k)], tuple(max(0, v - 20) for v in col))
    c.rect(80 * k, 86 * k, 240 * k, 100 * k, (20, 20, 24), shadow=False)
    c.ell(138 * k, 124 * k, 7 * k, 8 * k, INK, shadow=False).ell(182 * k, 124 * k, 7 * k, 8 * k, INK, shadow=False)
    c.rect(220 * k, 250 * k, 250 * k, 330 * k, (220, 230, 236))  # copa
    return c.sprite(0.5, 1.0)


def sheet_music(secret=0.0):
    c = Canvas(600, 780)
    c.rect(0, 0, 600, 780, (246, 240, 222))
    c.text((300, 60), "CHANSON", 56, INK)
    d = ImageDraw.Draw(c.img)
    P = c.pad
    rng = random.Random(3)
    for sidx in range(5):
        y0 = 140 + sidx * 125
        for l in range(5):
            d.line([(40 + P, y0 + l * 14 + P), (560 + P, y0 + l * 14 + P)], fill=(60, 56, 60), width=2)
        for nx in range(80, 540, 62):
            ny = y0 + rng.randint(0, 6) * 7
            d.ellipse([nx + P - 11, ny + P - 8, nx + P + 11, ny + P + 8], fill=(30, 26, 24))
            d.line([(nx + 10 + P, ny + P), (nx + 10 + P, ny - 44 + P)], fill=(30, 26, 24), width=3)
    if secret > 0:
        lay = Image.new("RGBA", c.img.size, (0, 0, 0, 0))
        dl = ImageDraw.Draw(lay)
        f = font(FONT_ANTON, 50)
        a = int(255 * secret)
        for i, ln in enumerate(["TROPAS ALEMANAS:", "3 DIVISIONES → BREST", "PUERTO: 12 BARCOS"]):
            dl.text((300 + P, 230 + i * 150 + P), ln, font=f, fill=(20, 110, 220, a), anchor="mm")
        c.img.alpha_composite(lay)
    return c.sprite()


def eiffel(h=900):
    c = Canvas(500, h)
    col = (70, 64, 70)
    c.layer([(60, h), (210, h * 0.45), (250, 0), (290, h * 0.45), (440, h), (380, h), (250, h * 0.62), (120, h)], col)
    c.rect(150, h * 0.62, 350, h * 0.66, col)
    c.rect(200, h * 0.42, 300, h * 0.45, col)
    return c.sprite(0.5, 1.0)


def suitcase():
    c = Canvas(560, 420)
    c.rect(180, 0, 380, 60, (90, 60, 40))
    c.rect(0, 50, 560, 420, (150, 96, 56))
    c.rect(0, 200, 560, 240, (110, 70, 40), shadow=False)
    c.ell(120, 300, 50, 50, (230, 70, 70), shadow=False)
    c.text((120, 300), "PARIS", 28, WHITE)
    c.ell(400, 140, 60, 40, (70, 130, 200), shadow=False)
    c.text((400, 140), "LISBOA", 28, WHITE)
    return c.sprite()


def map_iberia():
    c = Canvas(820, 860)
    c.rect(0, 0, 820, 860, (70, 150, 200))
    c.layer([(260, 60), (560, 40), (720, 160), (700, 380), (560, 420), (420, 380), (300, 300)], (200, 190, 140))  # Francia
    c.layer([(120, 430), (420, 380), (560, 420), (600, 520), (500, 760), (300, 800), (180, 760), (160, 600)], (220, 170, 100))  # España
    c.layer([(80, 450), (160, 440), (180, 600), (170, 760), (90, 760), (70, 600)], (130, 180, 110))  # Portugal
    c.text((520, 230), "FRANCIA", 50, WHITE, stroke=4, stroke_fill=INK)
    c.text((380, 600), "ESPAÑA", 50, WHITE, stroke=4, stroke_fill=INK)
    c.ell(100, 670, 14, 14, YELLOW)
    c.text((130, 820), "LISBOA", 44, WHITE, stroke=4, stroke_fill=INK)
    return c.sprite()


def pantheon(w=960):
    c = Canvas(w, 820)
    st = (232, 224, 204)
    c.ell(w / 2, 250, 190, 170, (210, 200, 180))
    c.rect(w / 2 - 210, 240, w / 2 + 210, 330, st)
    c.rect(w / 2 - 20, 40, w / 2 + 20, 100, st)
    c.layer([(60, 440), (w / 2, 330), (w - 60, 440)], st)
    c.rect(80, 440, w - 80, 480, (214, 206, 186))
    for k in range(8):
        x = 120 + k * (w - 240) / 7
        c.rect(x - 22, 480, x + 22, 770, (244, 238, 222))
    c.rect(40, 770, w - 40, 820, (200, 190, 170))
    return c.sprite(0.5, 1.0)


def croix():
    c = Canvas(300, 420)
    c.rect(100, 0, 200, 120, (40, 120, 60))
    c.rect(130, 0, 170, 120, (200, 40, 40), shadow=False)
    c.layer([(150, 140), (180, 230), (270, 260), (180, 290), (150, 400), (120, 290), (30, 260), (120, 230)], (210, 170, 70))
    c.ell(150, 262, 40, 40, (230, 200, 110), shadow=False)
    return c.sprite()
