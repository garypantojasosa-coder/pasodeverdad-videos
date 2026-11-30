from engine import *
from chars import *
from props import *
from extra import pepe_finale, FINSFX
from story_popov import phone_share, finger_at
import os
COVER = os.environ.get("NOCAP") == "1"

COOK = dict(DEF_LOOK); COOK.update(shirt=(240, 240, 236), shirt_d=(214, 214, 208), pants=(60, 60, 70), hat=None, hair=(110, 70, 40), apron=None)
GLASS_Y = 1420          # superficie del cristal
STEEL = (120, 124, 132); HOT = (255, 110, 40)

def kitchen(img, lt):
    img.alpha_composite(grad((236, 226, 206), (214, 200, 176)))
    d = ImageDraw.Draw(img, "RGBA")
    for y in range(700, 1300, 90):
        for x in range(0 if (y//90) % 2 else 45, W, 90): d.rectangle((x + 3, y + 3, x + 87, y + 87), fill=(244, 238, 226, 255))
    d.rectangle((0, GLASS_Y + 60, W, H), fill=(150, 112, 80, 255)); d.rectangle((0, GLASS_Y + 50, W, GLASS_Y + 74), fill=(120, 88, 62, 255))

def glass(img, heat=0.0, x0=110, x1=970, cut=False):
    d = ImageDraw.Draw(img, "RGBA")
    if cut:  # corte: se ve lo de debajo
        d.rectangle((x0, GLASS_Y, x1, GLASS_Y + 360), fill=(40, 40, 46, 255))
    col = tuple(int(lerp(a, b, heat)) for a, b in zip((30, 32, 40), (110, 40, 30)))
    d.rounded_rectangle((x0, GLASS_Y - 10, x1, GLASS_Y + 40), 12, fill=col + (255,))
    d.line((x0 + 20, GLASS_Y - 2, x1 - 20, GLASS_Y - 2), fill=(255, 255, 255, 70), width=4)

def coil(img, lt, on=1.0, y=GLASS_Y + 130, cx=540):
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(-5, 6):
        if i == 0: continue
        x = cx + i*58; r = 22
        d.ellipse((x - r, y - r, x + r, y + r), fill=(200, 110, 50, 255), outline=(140, 70, 30, 255), width=4)
        if on > 0:
            s = "•" if (i > 0) ^ (int(lt*8) % 2 == 0) else "×"
            d.text((x, y), s, font=anton(30), fill=(255, 255, 255, int(255*on)), anchor="mm")

def field_lines(img, lt, k=1.0, top=GLASS_Y - 120, cx=540):
    if k <= 0: return
    d = ImageDraw.Draw(img, "RGBA")
    a = int(200*k*(.6 + .4*math.sin(lt*16)))
    for j, w in enumerate((110, 200, 290)):
        h = (GLASS_Y + 130 - top)*(1.0 + j*.15)
        d.arc((cx - w, GLASS_Y + 130 - h, cx + w, GLASS_Y + 130 + h), 180, 360, fill=(90, 170, 255, a), width=8)

def pan(img, x=540, y=GLASS_Y - 10, heat=0.0, sc=1.0, mat="steel", glow=True):
    """sartén vista de lado: fondo en y."""
    d = ImageDraw.Draw(img, "RGBA")
    base = (190, 196, 204) if mat == "alu" else STEEL
    col = tuple(int(lerp(a, b, heat)) for a, b in zip(base, HOT))
    w = 300*sc; h = 90*sc
    d.polygon([(x - w, y - h), (x + w, y - h), (x + w*.86, y), (x - w*.86, y)], fill=col + (255,))
    d.rectangle((x - w*.86, y - 10*sc, x + w*.86, y), fill=tuple(int(v*.8) for v in col) + (255,))
    d.rounded_rectangle((x + w - 10, y - h - 6, x + w + 330*sc, y - h + 26*sc), 14, fill=(40, 36, 34, 255))
    if heat > .3:
        for i in range(4):
            xx = x - 180*sc + i*120*sc; ph = (lt_glob[0]*1.2 + i*.3) % 1
            d.line([(xx + math.sin(ph*6 + k)*14, y - h - 20 - ph*200 - k*20) for k in range(6)], fill=(255, 255, 255, int(160*(1 - ph)*heat)), width=6)
lt_glob = [0.0]

def eddies(img, lt, k=1.0, x=540, y=GLASS_Y - 50):
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(-2, 3):
        cx = x + i*110; r = 38
        d.arc((cx - r, y - r*.6, cx + r, y + r*.6), 0, 360, fill=(255, 240, 120, int(255*k)), width=6)
        a = lt*8 + i; px = cx + math.cos(a)*r; py = y + math.sin(a)*r*.6
        d.ellipse((px - 9, py - 9, px + 9, py + 9), fill=(255, 255, 255, int(255*k)))

@cached
def radiator():
    def dr(c):
        c.rect((0, 0, 420, 260), (230, 230, 226), 20)
        for i in range(7): c.rect((20 + i*56, 20, 60 + i*56, 240), (210, 210, 206), 14)
        c.rect((0, 250, 30, 300), (200, 200, 196)); c.rect((390, 250, 420, 300), (200, 200, 196))
    return paper_sprite(420, 300, dr)

@cached
def magnet():
    def dr(c):
        c.arc((0, 0, 260, 260), 180, 360, (206, 50, 40), 70)
        c.rect((0, 130, 70, 300), (206, 50, 40)); c.rect((190, 130, 260, 300), (206, 50, 40))
        c.rect((0, 240, 70, 300), (220, 220, 226)); c.rect((190, 240, 260, 300), (220, 220, 226))
    return paper_sprite(260, 300, dr, border=4, shadow=(5, 7))

@cached
def tick_spr(ok=True):
    def dr(c):
        col = (40, 160, 80) if ok else (206, 50, 40); c.circ(80, 80, 78, col)
        if ok: c.line([(40, 84), (70, 114), (124, 50)], (255, 255, 255), 22)
        else: c.line([(46, 46), (114, 114)], (255, 255, 255), 22); c.line([(114, 46), (46, 114)], (255, 255, 255), 22)
    return paper_sprite(160, 160, dr, border=4, shadow=(4, 6))

@cached
def flame_spr():
    def dr(c):
        c.poly([(100, 0), (170, 120), (190, 200), (100, 260), (10, 200), (30, 120)], (255, 140, 40)); c.poly([(100, 90), (140, 170), (100, 240), (60, 170)], (255, 220, 90))
    return paper_sprite(200, 260, dr, border=4, shadow=(4, 6))

def eff_bars(img, lt, items, y0=1080):
    d = ImageDraw.Draw(img, "RGBA")
    for i, (name, v, col, t0) in enumerate(items):
        if lt < t0: continue
        y = y0 + i*230; k = ease((lt - t0)/.8)
        d.rounded_rectangle((90, y, 990, y + 150), 26, fill=(255, 255, 255, 140))
        d.rounded_rectangle((90, y, 90 + max(60, 900*v/100*k), y + 150), 26, fill=col + (255,))
        d.text((120, y + 75), name, font=anton(70), fill=(255, 255, 255), anchor="lm", stroke_width=5, stroke_fill=(20, 20, 26))
        d.text((960, y + 75), f"{int(round(v*k))} %", font=anton(84), fill=(20, 20, 26), anchor="rm")

# ------------------------------------------------------------------ shots
def s0(img, c, lt):
    """GANCHO: sartén al rojo con un huevo friéndose y el cristal de debajo frío y oscuro."""
    lt_glob[0] = lt
    kitchen(img, lt); glass(img)
    pan(img, heat=.85, sc=1.25)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse((440, GLASS_Y - 150, 640, GLASS_Y - 104), fill=(255, 255, 255, 255)); d.ellipse((510, GLASS_Y - 146, 570, GLASS_Y - 110), fill=(255, 200, 40, 255))
    show_stamp(img, lt, c.wf("nada"), 540, GLASS_Y + 190, "NO CALIENTA")
    show_label(img, lt, c.wf("sartén"), "¡LA SARTÉN SÍ!", 640, 1110, size=80, rot=3)
    c.cam = [1.22 + .05*ease(lt/c.T), 540, 1300]
S0SFX = lambda c: [(0, "fire", .5), (.05, "pop"), (c.wf("nada"), "stamp"), (c.wf("sartén"), "pop")]

def s1(img, c, lt):
    lt_glob[0] = lt
    kitchen(img, lt)
    glass(img, heat=.6, cut=True)
    d = ImageDraw.Draw(img, "RGBA")
    g = int(160 + 60*math.sin(lt*4))
    for i in range(6): d.arc((540 - 80 - i*40, GLASS_Y + 60 - i*12, 540 + 80 + i*40, GLASS_Y + 200 + i*12), 0, 360, fill=(255, g - 60, 40, 255), width=10)
    show_label(img, lt, .05, "VITRO NORMAL", 540, 880, fg=(30, 30, 36), size=96, rot=-2)
    show_label(img, lt, c.wf("resistencias"), "RESISTENCIAS AL ROJO", 540, 1030, size=80, rot=2)
    if lt > c.wf("radiador"): put(img, radiator(), 820, 1230, sc=pop(lt, c.wf("radiador"))*.6, rot=4)
S1SFX = lambda c: [(.05, "pop"), (c.wf("resistencias"), "fire", .5), (c.wf("radiador"), "pop")]

def s2(img, c, lt):
    kitchen(img, lt)
    k = ease((lt - .2)/.8)
    glass(img, cut=True)
    coil(img, lt, on=0)
    d = ImageDraw.Draw(img, "RGBA")
    d.rounded_rectangle((110, GLASS_Y - 10 - 260*k, 970, GLASS_Y + 40 - 260*k), 12, fill=(30, 32, 40, 200))
    show_label(img, lt, .05, "INDUCCIÓN", 540, 880, fg=(30, 30, 36), size=110, rot=-2)
    show_label(img, lt, c.wf("bobina"), "BOBINA DE COBRE", 540, 1830, size=90, rot=2)
S2SFX = lambda c: [(.2, "whoosh"), (c.wf("bobina"), "ding")]

def s3(img, c, lt):
    kitchen(img, lt); glass(img, cut=True)
    tc = c.wf("corriente"); tm = c.wf("magnético")
    coil(img, lt, on=1.0 if lt > tc else 0)
    field_lines(img, lt, k=clamp((lt - tm + .4)/.5), top=GLASS_Y - 260)
    if lt > tc:
        for i in range(3):
            y = 1830
            d = ImageDraw.Draw(img, "RGBA"); s = 1 if int(lt*8) % 2 else -1
            arrow(img, (540 - s*180, y), (540 + s*180, y), 1.0, (206, 50, 40), 22) if i == 0 else None
    show_label(img, lt, c.wf("miles"), "MILES DE VECES POR SEGUNDO", 540, 880, size=66, rot=-2)
    show_label(img, lt, tm, "CAMPO MAGNÉTICO", 540, 1030, fg=(40, 110, 200), size=90, rot=2)
S3SFX = lambda c: [(c.wf("corriente"), "buzz:2.0", .4), (c.wf("miles"), "pop"), (c.wf("magnético"), "zap")]

def s4(img, c, lt):
    lt_glob[0] = lt
    kitchen(img, lt); glass(img, cut=True); coil(img, lt)
    field_lines(img, lt, top=GLASS_Y - 160)
    pan(img, sc=1.1)
    show_label(img, lt, c.wf("cristal"), "EL CRISTAL, FRÍO", 300, 1830, fg=(40, 110, 200), size=70, rot=-2)
    show_label(img, lt, c.wf("fondo"), "LLEGA A LA SARTÉN", 540, 1040, size=86, rot=2)
S4SFX = lambda c: [(0, "buzz:3.0", .3), (c.wf("cristal"), "pop"), (c.wf("fondo"), "pop")]

def s5(img, c, lt):
    lt_glob[0] = lt
    kitchen(img, lt); glass(img, cut=True); coil(img, lt); field_lines(img, lt, top=GLASS_Y - 160)
    pan(img, sc=1.1, heat=.2*clamp(lt/c.T))
    eddies(img, lt, k=clamp((lt - c.wf("corrientes") + .3)/.4))
    c.cam = [1.0 + .35*ease((lt - .2)/1.0), 540, GLASS_Y - 80]
    show_label(img, lt, c.wf("increíble") - .1, "Y LO INCREÍBLE…", 540, 1180, fg=(30, 30, 36), size=60, rot=-2, t1=c.wf("corrientes") - .2)
    show_label(img, lt, c.wf("corrientes"), "CORRIENTES EN EL METAL", 540, 1180, size=58, rot=-2)
S5SFX = lambda c: [(c.wf("increíble"), "riser:1.2", .4), (c.wf("corrientes"), "zap"), (c.wf("vueltas"), "whoosh")]

def s6(img, c, lt):
    lt_glob[0] = lt
    kitchen(img, lt); glass(img)
    tc = c.wf("calientan"); tf = c.wf("fuego")
    h = clamp((lt - tc + .3)/1.2)
    pan(img, sc=1.25, heat=h)
    if lt > tf: put(img, flame_spr(), 540, GLASS_Y - 320, sc=pop(lt, tf)*.8)
    show_label(img, lt, tf, "LA SARTÉN ES EL FUEGO", 540, 900, size=90, rot=-2)
S6SFX = lambda c: [(c.wf("calientan"), "fire", .6), (c.wf("fuego"), "ding")]

def s7(img, c, lt):
    lt_glob[0] = lt
    kitchen(img, lt); glass(img, heat=.35*clamp(lt/1.5))
    pan(img, sc=1.25, heat=.85)
    for i in range(-2, 3):
        y = GLASS_Y + 10 + ((lt*1.5 + i*.2) % 1)*60
        arrow(img, (540 + i*90, GLASS_Y - 40), (540 + i*90, y), 1.0, (255, 120, 40), 14)
    show_label(img, lt, c.wf("cristal"), "EL CRISTAL SE CALIENTA…", 540, 880, fg=(30, 30, 36), size=72, rot=-2)
    show_label(img, lt, c.wf("encima"), "…POR LA OLLA", 540, 1030, size=90, rot=2)
S7SFX = lambda c: [(c.wf("cristal"), "pop"), (c.wf("encima"), "pop")]

def s8(img, c, lt):
    lt_glob[0] = lt
    kitchen(img, lt); glass(img, cut=True)
    tq = c.wf("quitas"); k = ease((lt - tq)/.7)
    coil(img, lt, on=1 - k)
    field_lines(img, lt, k=1 - k, top=GLASS_Y - 160)
    pan(img, y=GLASS_Y - 10 - 420*k, sc=1.1, heat=.7*(1 - k*.5))
    show_label(img, lt, c.wf("deja"), "SIN OLLA, SE PARA", 540, 880, size=96, rot=-2)
S8SFX = lambda c: [(c.wf("quitas"), "whoosh"), (c.wf("deja"), "beep")]

def s9(img, c, lt):
    lt_glob[0] = lt
    kitchen(img, lt); glass(img)
    pan(img, x=270, sc=.62, mat="alu"); pan(img, x=740, sc=.62)
    ti = c.wf("imanes")
    show_label(img, lt, .1, "NO SIRVE CUALQUIERA", 540, 880, fg=(30, 30, 36), size=90, rot=-2)
    show_label(img, lt, ti, "QUE ATRAIGA AL IMÁN", 540, 1030, size=86, rot=2)
    if lt > ti:
        put(img, tick_spr(False), 280, 1180, sc=pop(lt, ti)*.8); put(img, tick_spr(True), 780, 1180, sc=pop(lt, ti + .2)*.8)
S9SFX = lambda c: [(.1, "pop"), (c.wf("imanes"), "pop"), (c.wf("imanes") + .2, "ding")]

def s10(img, c, lt):
    img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
    lt_glob[0] = lt
    d = ImageDraw.Draw(img, "RGBA")
    # sartén boca abajo, vista del fondo
    d.ellipse((240, 1100, 840, 1700), fill=STEEL + (255,)); d.ellipse((300, 1160, 780, 1640), fill=(140, 144, 152, 255)); d.rounded_rectangle((820, 1350, 1120, 1450), 30, fill=(40, 36, 34, 255))
    tp = c.wf("pega"); k = ease((lt - .3)/max(.3, tp - .3))
    put(img, magnet(), 540, lerp(700, 1300, k), sc=.8, rot=180)
    show_label(img, lt, .1, "EL TRUCO DEL IMÁN", 540, 880, fg=(30, 30, 36), size=96, rot=-2)
    if lt > tp:
        show_stamp(img, lt, tp, 540, 1780, "¡SIRVE!", (40, 150, 80))
S10SFX = lambda c: [(.1, "pop"), (.3, "whoosh"), (c.wf("pega"), "clank"), (c.wf("sirve"), "ding")]

def s11(img, c, lt):
    img.alpha_composite(grad((32, 44, 80), (16, 22, 44)))
    show_label(img, lt, .05, "ENERGÍA APROVECHADA", 540, 880, fg=(30, 30, 36), size=90, rot=-2)
    eff_bars(img, lt, [("INDUCCIÓN", 85, (40, 150, 80), c.wf("ochenta") - .2), ("GAS", 32, (230, 120, 40), c.wf("gas"))])
    show_label(img, lt, .3, "FUENTE: ENERGY STAR (EE. UU.)", 540, 1760, fg=(60, 60, 70), size=40, rot=0)
S11SFX = lambda c: [(c.wf("ochenta") - .2, "roll:1.0", .5), (c.wf("gas"), "roll:0.8", .5)]

def s12(img, c, lt):
    img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
    tp = c.wf("Envíaselo"); tq = c.wf("sabías")
    if lt < tq - .3:
        phone_share(img, lt, tp + 1.3, 540, 1300); finger_at(img, lt, tp + .4)
    else:
        show_label(img, lt, tq - .3, "¿LO SABÍAS?", 540, 900, fg=(30, 30, 36), size=110, rot=-2)
        show_label(img, lt, c.wf("sí"), "SÍ", 330, 1250, fg=(40, 150, 80), size=200, rot=-5)
        show_label(img, lt, c.wf("no.", end=True) - .2, "NO", 750, 1250, size=200, rot=5)
S12SFX = lambda c: [(c.wf("Envíaselo"), "whoosh"), (c.wf("Envíaselo") + 1.3, "pop"), (c.wf("sabías") - .3, "pop"), (c.wf("sí"), "pop"), (c.wf("no.", end=True) - .2, "pop")]

def s13(img, c, lt): pepe_finale(img, c, lt, card_title="CÓMO FUNCIONA #1", bubble="¡Pronto, el número 2!")

SHOTS = [dict(beat=i, draw=f, sfx=s, **({"cut": "none"} if i == 0 else {})) for i, (f, s) in enumerate(
    [(s0, S0SFX), (s1, S1SFX), (s2, S2SFX), (s3, S3SFX), (s4, S4SFX), (s5, S5SFX), (s6, S6SFX), (s7, S7SFX), (s8, S8SFX),
     (s9, S9SFX), (s10, S10SFX), (s11, S11SFX), (s12, S12SFX), (s13, FINSFX)])]
MOOD = "quirky"
TAIL = 3.3
HOOK = dict(lines=["TU PLACA NO CALIENTA", "LO HACE TU SARTÉN"], hl=["no", "sartén"], series="CÓMO FUNCIONA #1", top=True)
HOOK_T = 1.6
KEYWORDS = ["inducción", "sartén", "resistencias", "bobina", "cobre", "magnético", "corrientes", "fuego", "olla", "imán", "imanes", "ochenta", "gas", "envíaselo"]
