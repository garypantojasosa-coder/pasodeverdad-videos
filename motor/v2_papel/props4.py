"""Objetos de papel para la tanda del 04-12-2026 (lemmings, rejilla centelleante, Shackleton parte 1, Nancy Wake)"""
from props3 import *

GOLD = (230, 180, 40)
ICE = (236, 244, 252)
ICE_D = (190, 212, 232)


# ------------------------------------------------ LEMMINGS
def lemming(s=1.0, flip=False, scared=False):
    c = Canvas(int(260 * s), int(190 * s))
    k = s
    fur = (196, 140, 80)
    c.rect(70 * k, 140 * k, 92 * k, 186 * k, (90, 60, 40)).rect(170 * k, 140 * k, 192 * k, 186 * k, (90, 60, 40))
    c.ell(130 * k, 110 * k, 110 * k, 70 * k, fur)  # cuerpo
    c.layer([(60 * k, 60 * k), (150 * k, 44 * k), (200 * k, 70 * k), (150 * k, 90 * k), (80 * k, 96 * k)], (60, 44, 36), shadow=False)  # lomo oscuro
    c.ell(212 * k, 96 * k, 46 * k, 42 * k, fur)  # cabeza
    c.ell(196 * k, 58 * k, 16 * k, 14 * k, (150, 100, 60))  # oreja
    c.ell(250 * k, 100 * k, 8 * k, 7 * k, (60, 30, 30), shadow=False)  # nariz
    c.ell(222 * k, 88 * k, 9 * k if scared else 7 * k, 10 * k if scared else 8 * k, INK, shadow=False)
    if scared:
        c.ell(225 * k, 85 * k, 3 * k, 3 * k, WHITE, shadow=False)
    c.ell(30 * k, 120 * k, 14 * k, 8 * k, fur)  # colita
    sp = c.sprite(0.5, 1.0)
    if flip:
        sp = Sprite(sp.img.transpose(Image.FLIP_LEFT_RIGHT), 1 - sp.ax, sp.ay)
    return sp


def cliff(w=700, h=1200, color=(120, 104, 92), side="left"):
    c = Canvas(w, h)
    pts = [(0, 0), (w * 0.82, 0), (w * 0.9, 120), (w * 0.78, 300), (w * 0.95, 520), (w * 0.8, 760), (w, 1000), (w, h), (0, h)]
    c.layer(pts, color)
    c.layer([(0, 0), (w * 0.82, 0), (w * 0.86, 50), (0, 60)], (246, 248, 252), shadow=False)  # nieve arriba
    for (x, y) in ((140, 300), (320, 520), (200, 800), (420, 950)):
        c.line([(x, y), (x + 120, y + 40)], (96, 84, 76), 6)
    sp = c.sprite(0.0, 0.0)
    if side == "right":
        sp = Sprite(sp.img.transpose(Image.FLIP_LEFT_RIGHT), 1.0, 0.0)
    return sp


def movie_camera(s=1.0):
    c = Canvas(int(460 * s), int(520 * s))
    k = s
    for x in (150, 300):
        c.ell(x * k, 90 * k, 80 * k, 80 * k, (50, 50, 56))
        c.ell(x * k, 90 * k, 24 * k, 24 * k, (150, 150, 160), shadow=False)
    c.rect(60 * k, 160 * k, 360 * k, 330 * k, (60, 60, 68))
    c.rect(360 * k, 200 * k, 450 * k, 290 * k, (40, 40, 46))
    c.ell(452 * k, 245 * k, 16 * k, 44 * k, (120, 170, 220), shadow=False)
    c.line([(210 * k, 330 * k), (100 * k, 510 * k)], (90, 70, 50), int(14 * k))
    c.line([(210 * k, 330 * k), (320 * k, 510 * k)], (90, 70, 50), int(14 * k))
    c.line([(210 * k, 330 * k), (210 * k, 515 * k)], (90, 70, 50), int(14 * k))
    return c.sprite(0.5, 1.0)


def turntable(w=820):
    s = w / 820
    c = Canvas(int(820 * s), int(360 * s))
    c.ell(410 * s, 230 * s, 400 * s, 120 * s, (90, 70, 56))
    c.ell(410 * s, 200 * s, 400 * s, 120 * s, (246, 248, 252))
    c.ell(410 * s, 200 * s, 300 * s, 84 * s, (226, 234, 244), shadow=False)
    return c.sprite()


def trophy(text="PREMIO"):
    c = Canvas(380, 560)
    c.rect(90, 470, 290, 540, (80, 50, 30))
    c.rect(160, 330, 220, 470, GOLD)
    c.layer([(50, 40), (330, 40), (300, 220), (230, 330), (150, 330), (80, 220)], GOLD)
    c.layer([(40, 70), (0, 90), (10, 190), (80, 210), (80, 180), (30, 160), (30, 110), (56, 100)], GOLD)
    c.layer([(340, 70), (380, 90), (370, 190), (300, 210), (300, 180), (350, 160), (350, 110), (324, 100)], GOLD)
    c.layer([(120, 70), (150, 70), (140, 220), (120, 200)], (255, 236, 150), shadow=False)
    c.text((190, 505), text, 46, (250, 230, 160))
    return c.sprite(0.5, 1.0)


def river_fx(level=1500, color=(70, 130, 170)):
    def fx(frame, t, lt):
        d = ImageDraw.Draw(frame)
        pts = [(0, H)]
        for x in range(0, W + 40, 40):
            pts.append((x, level + 12 * math.sin(x / 50 + t * 3)))
        pts.append((W, H))
        d.polygon(pts, fill=color + (255,))
        for i in range(6):
            x0 = (i * 220 + t * 260) % (W + 200) - 100
            d.line([(x0, level + 70 + i * 40), (x0 + 120, level + 70 + i * 40)], fill=(210, 235, 250, 255), width=6)
    return fx


# ------------------------------------------------ REJILLA CENTELLEANTE
def scint_grid(w=1000, h=1000, step=125, line=17, dot=34, bg=(0, 0, 0), gray=(128, 128, 128), dots=True, dotcol=(255, 255, 255)):
    """rejilla centelleante (Schrauf, Lingelbach y Wist 1997): fondo negro, calles grises, discos blancos en los cruces.
    Sin textura ni jitter: tiene que ser nítida para que la ilusión funcione."""
    im = Image.new("RGBA", (w, h), bg + (255,))
    d = ImageDraw.Draw(im)
    off = step // 2
    xs = list(range(off, w, step))
    ys = list(range(off, h, step))
    for x in xs:
        d.rectangle([x - line // 2, 0, x + line // 2, h], fill=gray + (255,))
    for y in ys:
        d.rectangle([0, y - line // 2, w, y + line // 2], fill=gray + (255,))
    if dots:
        r = dot / 2
        for x in xs:
            for y in ys:
                d.ellipse([x - r, y - r, x + r, y + r], fill=dotcol + (255,))
    # marco de papel
    fr = Image.new("RGBA", (w + 40, h + 40), (250, 246, 236, 255))
    fr.alpha_composite(im, (20, 20))
    return Sprite(fr)


def grid_pts(w=1000, h=1000, step=125):
    off = step // 2
    return [(x, y) for x in range(off, w, step) for y in range(off, h, step)]


def big_zero():
    return big_text("0", 520, YELLOW, 18)


def scientist_pair():
    c = Canvas(560, 640)
    return None


# ------------------------------------------------ SHACKLETON
def endurance(w=760, crushed=0.0):
    """barco de madera de tres palos (genérico); crushed 0..1 inclina y quiebra"""
    s = w / 760
    c = Canvas(int(760 * s), int(620 * s))
    hull = (40, 36, 34)
    # palos
    for i, x in enumerate((210, 380, 540)):
        top = 40 if i == 1 else 80
        c.rect((x - 8) * s, top * s, (x + 8) * s, 430 * s, (110, 80, 50))
        for j, yy in enumerate((top + 60, top + 150, top + 240)):
            if yy < 400:
                ww = 120 - j * 20
                c.rect((x - ww) * s, yy * s, (x + ww) * s, (yy + 14) * s, (110, 80, 50), shadow=False)
                c.layer([((x - ww + 10) * s, (yy + 14) * s), ((x + ww - 10) * s, (yy + 14) * s), ((x + ww - 30) * s, (yy + 40) * s), ((x - ww + 30) * s, (yy + 40) * s)], (236, 228, 206), shadow=False)
    c.line([(40 * s, 430 * s), (210 * s, 90 * s)], (110, 80, 50), int(6 * s))
    c.line([(540 * s, 90 * s), (740 * s, 440 * s)], (110, 80, 50), int(5 * s))
    # casco
    c.layer([(0, 400 * s), (760 * s, 420 * s), (700 * s, 560 * s), (60 * s, 560 * s)], hull)
    c.rect(20 * s, 430 * s, 740 * s, 450 * s, (230, 200, 120), shadow=False)
    c.layer([(0, 400 * s), (-30 * s, 380 * s), (60 * s, 420 * s)], hull)
    c.text((600 * s, 500 * s), "ENDURANCE", int(36 * s), (230, 200, 120))
    sp = c.sprite(0.5, 0.88)
    if crushed > 0:
        im = sp.img.rotate(-12 * crushed, expand=True, resample=Image.BICUBIC)
        sp = Sprite(im, 0.5, 0.85)
    return sp


def ice_floe(w=500, h=120, seed=1, color=ICE):
    rng = random.Random(seed)
    c = Canvas(w, h + 40)
    c.seed = seed
    pts = [(0, 30 + rng.uniform(-10, 10))]
    for x in range(60, w, 60):
        pts.append((x, rng.uniform(10, 34)))
    pts += [(w, 30 + rng.uniform(-10, 10)), (w - 20, h), (20, h)]
    c.layer(pts, color)
    c.layer([(10, h - 30), (w - 10, h - 30), (w - 20, h), (20, h)], ICE_D, shadow=False)
    return c.sprite(0.5, 0.25)


def ice_field_fx(level=1450, color=ICE, crack_t0=None, crack_x=540):
    """campo de hielo que ocupa la parte baja; crack_t0 = momento en que aparece una grieta"""
    def fx(frame, t, lt):
        d = ImageDraw.Draw(frame)
        pts = [(0, H)] + [(x, level + 8 * math.sin(x / 90)) for x in range(0, W + 40, 40)] + [(W, H)]
        d.polygon(pts, fill=color + (255,))
        d.line([(x, level + 50 + 6 * math.sin(x / 70)) for x in range(0, W + 40, 40)], fill=ICE_D + (255,), width=5)
        if crack_t0 is not None and t >= crack_t0:
            k = clamp((t - crack_t0) / 1.2)
            rng = random.Random(5)
            y = level + 10
            x = crack_x
            seg = [(x, y)]
            n = int(14 * k)
            for i in range(n):
                x += rng.uniform(-60, 60)
                y += 60
                seg.append((x, y))
            if len(seg) > 1:
                d.line(seg, fill=(30, 60, 100, 255), width=16, joint="curve")
    fx.under = True
    return fx


def explorer(coat=(150, 70, 40), s=1.0, leader=False):
    c = Canvas(int(220 * s), int(420 * s))
    k = s
    c.rect(60 * k, 290 * k, 100 * k, 410 * k, (60, 56, 60)).rect(120 * k, 290 * k, 160 * k, 410 * k, (60, 56, 60))
    c.rect(52 * k, 392 * k, 104 * k, 418 * k, (90, 60, 40)).rect(116 * k, 392 * k, 168 * k, 418 * k, (90, 60, 40))
    c.layer([(40 * k, 120 * k), (180 * k, 120 * k), (200 * k, 310 * k), (20 * k, 310 * k)], coat)
    c.ell(110 * k, 80 * k, 62 * k, 66 * k, (220, 214, 200))  # capucha de piel
    c.ell(110 * k, 88 * k, 40 * k, 44 * k, SKIN, shadow=False)
    c.ell(96 * k, 82 * k, 5 * k, 6 * k, INK, shadow=False).ell(124 * k, 82 * k, 5 * k, 6 * k, INK, shadow=False)
    c.layer([(84 * k, 104 * k), (136 * k, 104 * k), (128 * k, 128 * k), (92 * k, 128 * k)], (120, 90, 70), shadow=False)  # barba
    if leader:
        c.layer([(60 * k, 40 * k), (110 * k, 10 * k), (160 * k, 40 * k), (150 * k, 60 * k), (70 * k, 60 * k)], (60, 70, 90))  # gorro
    return c.sprite(0.5, 1.0)


def lifeboat(w=420):
    s = w / 420
    c = Canvas(int(420 * s), int(130 * s))
    c.layer([(0, 20 * s), (420 * s, 20 * s), (360 * s, 120 * s), (60 * s, 120 * s)], (140, 96, 56))
    c.rect(10 * s, 20 * s, 410 * s, 36 * s, (200, 170, 110), shadow=False)
    for x in (100, 210, 320):
        c.rect((x - 6) * s, 36 * s, (x + 6) * s, 110 * s, (110, 74, 40), shadow=False)
    return c.sprite(0.5, 1.0)


def dog(s=1.0):
    c = Canvas(int(220 * s), int(170 * s))
    k = s
    col = (150, 150, 160)
    for x in (50, 80, 150, 175):
        c.rect(x * k, 110 * k, (x + 18) * k, 166 * k, col)
    c.ell(110 * k, 100 * k, 80 * k, 40 * k, col)
    c.ell(110 * k, 112 * k, 60 * k, 22 * k, WHITE, shadow=False)
    c.ell(186 * k, 66 * k, 34 * k, 32 * k, col)
    c.layer([(166 * k, 44 * k), (176 * k, 14 * k), (188 * k, 44 * k)], col)
    c.layer([(190 * k, 42 * k), (204 * k, 12 * k), (210 * k, 46 * k)], col)
    c.ell(196 * k, 62 * k, 5 * k, 5 * k, INK, shadow=False)
    c.ell(216 * k, 76 * k, 6 * k, 5 * k, INK, shadow=False)
    c.layer([(30 * k, 90 * k), (0, 40 * k), (20 * k, 40 * k), (44 * k, 84 * k)], col)
    return c.sprite(0.5, 1.0)


def map_antarctica():
    c = Canvas(900, 800)
    c.rect(0, 0, 900, 800, (60, 110, 160))
    c.layer([(140, 330), (260, 200), (420, 230), (500, 160), (640, 200), (770, 330), (800, 480), (700, 640), (520, 700),
             (330, 690), (180, 590), (120, 470), (300, 470), (390, 380), (300, 330)], (246, 248, 252))
    c.layer([(300, 330), (390, 380), (300, 470), (120, 470), (140, 330)], (60, 110, 160), shadow=False)  # mar de Weddell
    c.text((540, 480), "ANTÁRTIDA", 70, (60, 90, 130))
    c.text((250, 410), "MAR DE WEDDELL", 34, WHITE)
    return c.sprite()


def crack_fx(x0, y0, t0, length=500, width=14, seed=3, color=(30, 50, 80)):
    def fx(frame, t, lt):
        if t < t0:
            return
        k = clamp((t - t0) / 0.9)
        rng = random.Random(seed)
        pts = [(x0, y0)]
        x, y = x0, y0
        n = int(10 * k)
        for i in range(n):
            x += rng.uniform(-50, 50)
            y += length / 10
            pts.append((x, y))
        if len(pts) > 1:
            ImageDraw.Draw(frame).line(pts, fill=color + (255,), width=width, joint="curve")
    return fx


# ------------------------------------------------ NANCY WAKE
def nancy(s=1.0, outfit="coat"):
    """caricatura genérica: pelo oscuro ondulado, labios rojos; outfit coat|agent"""
    c = Canvas(int(300 * s), int(640 * s))
    k = s
    coat = (40, 56, 90) if outfit == "coat" else (120, 116, 76)
    c.rect(100 * k, 450 * k, 136 * k, 620 * k, (60, 50, 50) if outfit == "agent" else SKIN)
    c.rect(164 * k, 450 * k, 200 * k, 620 * k, (60, 50, 50) if outfit == "agent" else SKIN)
    c.rect(92 * k, 600 * k, 140 * k, 630 * k, (40, 30, 30)).rect(160 * k, 600 * k, 208 * k, 630 * k, (40, 30, 30))
    c.layer([(80 * k, 170 * k), (220 * k, 170 * k), (262 * k, 470 * k), (38 * k, 470 * k)], coat)
    if outfit == "agent":
        c.rect(60 * k, 300 * k, 240 * k, 322 * k, (80, 70, 50), shadow=False)  # cinturón
        c.rect(120 * k, 200 * k, 180 * k, 240 * k, (90, 86, 56), shadow=False)
    else:
        c.layer([(140 * k, 170 * k), (160 * k, 170 * k), (150 * k, 470 * k)], (30, 40, 66), shadow=False)
    # pelo detrás
    c.layer([(70 * k, 100 * k), (90 * k, 40 * k), (150 * k, 20 * k), (215 * k, 40 * k), (236 * k, 110 * k), (240 * k, 200 * k),
             (210 * k, 190 * k), (90 * k, 190 * k), (58 * k, 200 * k)], (50, 34, 28))
    c.ell(150 * k, 120 * k, 60 * k, 70 * k, SKIN)
    c.layer([(86 * k, 100 * k), (120 * k, 56 * k), (200 * k, 56 * k), (214 * k, 100 * k), (170 * k, 80 * k), (130 * k, 86 * k)], (50, 34, 28), shadow=False)
    if outfit == "coat":
        c.layer([(84 * k, 64 * k), (150 * k, 30 * k), (226 * k, 56 * k), (220 * k, 78 * k), (90 * k, 84 * k)], (180, 30, 40))  # boina
    c.ell(128 * k, 122 * k, 7 * k, 9 * k, INK, shadow=False).ell(172 * k, 122 * k, 7 * k, 9 * k, INK, shadow=False)
    c.ell(150 * k, 158 * k, 16 * k, 7 * k, (200, 30, 50), shadow=False)
    return c.sprite(0.5, 1.0)


def wanted_reward(amount="5.000.000 F"):
    c = Canvas(560, 780)
    c.rect(0, 0, 560, 780, (232, 220, 190))
    c.text((280, 80), "SE BUSCA", 110, INK)
    c.rect(80, 150, 480, 500, (200, 186, 156))
    c.layer([(170, 280), (200, 190), (280, 160), (360, 190), (390, 280), (390, 380), (170, 380)], (90, 70, 60))
    c.ell(280, 290, 78, 92, (150, 130, 110))
    c.layer([(150, 500), (180, 400), (380, 400), (410, 500)], (120, 104, 90))
    c.text((280, 570), "RECOMPENSA", 60, INK)
    c.text((280, 670), amount, 78, RED)
    return c.sprite()


def white_mouse(s=1.0):
    c = Canvas(int(300 * s), int(200 * s))
    k = s
    col = (250, 250, 248)
    c.line([(40 * k, 140 * k), (0, 100 * k), (10 * k, 60 * k)], (240, 170, 170), int(8 * k))
    c.ell(130 * k, 130 * k, 96 * k, 60 * k, col)
    c.ell(222 * k, 110 * k, 50 * k, 42 * k, col)
    c.ell(206 * k, 64 * k, 28 * k, 28 * k, col)
    c.ell(206 * k, 64 * k, 16 * k, 16 * k, (246, 190, 196), shadow=False)
    c.ell(236 * k, 100 * k, 7 * k, 8 * k, INK, shadow=False)
    c.ell(272 * k, 116 * k, 8 * k, 7 * k, (240, 140, 150), shadow=False)
    return c.sprite(0.5, 1.0)


def parachute(w=520):
    s = w / 520
    c = Canvas(int(520 * s), int(420 * s))
    c.layer(ellipse_pts(260 * s, 170 * s, 250 * s, 160 * s, 40, math.pi, 2 * math.pi) + [(510 * s, 175 * s), (10 * s, 175 * s)], (240, 236, 226))
    for i in range(1, 5):
        x = 10 * s + i * 100 * s
        c.layer([(x - 50 * s, 172 * s), (x, 40 * s), (x + 50 * s, 172 * s)], (220, 210, 190), shadow=False)
    for x in (20, 140, 380, 500):
        c.line([(x * s, 175 * s), (260 * s, 410 * s)], (90, 90, 90), int(3 * s))
    return c.sprite(0.5, 1.0)


def bicycle(w=520, col=(40, 90, 140)):
    s = w / 520
    im = Image.new("RGBA", (int(560 * s), int(330 * s)), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    for cx in (120, 420):
        d.ellipse([(cx - 100) * s, 120 * s, (cx + 100) * s, 320 * s], outline=(40, 40, 44, 255), width=int(16 * s))
        d.ellipse([(cx - 12) * s, 208 * s, (cx + 12) * s, 232 * s], fill=(80, 80, 86, 255))
    d.line([(120 * s, 220 * s), (250 * s, 220 * s), (380 * s, 110 * s), (200 * s, 110 * s), (120 * s, 220 * s)], fill=col + (255,), width=int(16 * s))
    d.line([(250 * s, 220 * s), (200 * s, 90 * s)], fill=col + (255,), width=int(16 * s))
    d.line([(380 * s, 110 * s), (420 * s, 220 * s)], fill=col + (255,), width=int(16 * s))
    d.line([(370 * s, 70 * s), (380 * s, 110 * s)], fill=col + (255,), width=int(14 * s))
    d.line([(340 * s, 66 * s), (410 * s, 66 * s)], fill=(40, 40, 44, 255), width=int(14 * s))
    d.rectangle([170 * s, 74 * s, 240 * s, 92 * s], fill=(60, 40, 30, 255))
    return Sprite(textured(im, 7, 6), 0.5, 1.0)


def radio_set():
    c = Canvas(460, 380)
    c.rect(0, 80, 460, 380, (90, 80, 60))
    c.rect(30, 110, 430, 350, (60, 56, 44), shadow=False)
    c.ell(120, 200, 50, 50, (200, 190, 160))
    c.ell(250, 200, 34, 34, (200, 190, 160))
    c.rect(320, 160, 410, 240, (120, 170, 120), shadow=False)
    c.rect(60, 280, 400, 320, (30, 28, 24), shadow=False)
    c.line([(400, 80), (450, 0)], (60, 60, 60), 8)
    return c.sprite()


def man_suit(s=1.0):
    c = Canvas(int(260 * s), int(640 * s))
    k = s
    c.rect(80 * k, 440 * k, 120 * k, 630 * k, (40, 40, 48)).rect(140 * k, 440 * k, 180 * k, 630 * k, (40, 40, 48))
    c.layer([(60 * k, 170 * k), (200 * k, 170 * k), (220 * k, 460 * k), (40 * k, 460 * k)], (50, 50, 60))
    c.layer([(110 * k, 170 * k), (150 * k, 170 * k), (130 * k, 260 * k)], WHITE, shadow=False)
    c.rect(124 * k, 180 * k, 136 * k, 250 * k, (150, 30, 40), shadow=False)
    c.ell(130 * k, 110 * k, 58 * k, 66 * k, SKIN)
    c.layer([(74 * k, 90 * k), (100 * k, 50 * k), (160 * k, 44 * k), (188 * k, 90 * k), (170 * k, 76 * k), (90 * k, 80 * k)], (40, 30, 26), shadow=False)
    c.ell(110 * k, 112 * k, 6 * k, 7 * k, INK, shadow=False).ell(150 * k, 112 * k, 6 * k, 7 * k, INK, shadow=False)
    c.layer([(108 * k, 140 * k), (152 * k, 140 * k), (148 * k, 148 * k), (112 * k, 148 * k)], (60, 40, 30), shadow=False)
    return c.sprite(0.5, 1.0)


def heart_broken():
    c = Canvas(400, 360)
    c.layer([(200, 340), (20, 150), (30, 60), (110, 20), (200, 80), (290, 20), (370, 60), (380, 150)], (200, 40, 50))
    c.line([(200, 80), (170, 150), (220, 200), (180, 270), (200, 340)], (40, 20, 20), 12)
    return c.sprite()
