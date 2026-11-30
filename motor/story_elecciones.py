from engine import *
from chars import *
from props import *
from extra import pepe_finale, FINSFX
from story_popov import phone_share, finger_at
import os
COVER = os.environ.get("NOCAP") == "1"

# colores habituales de cada partido (mismo estilo y tamaño para todos)
PP_C = (40, 100, 180); PSOE_C = (220, 46, 46); VOX_C = (100, 170, 60); ERC_C = (246, 186, 40); FA_C = (150, 70, 150); OTH_C = (150, 150, 156)
VOTER = dict(DEF_LOOK); VOTER.update(shirt=(90, 120, 160), shirt_d=(72, 98, 136), pants=(70, 70, 80), hair=(60, 40, 30))
VOTER2 = dict(DEF_LOOK); VOTER2.update(shirt=(200, 120, 90), shirt_d=(170, 98, 70), pants=(60, 60, 70), hair=(150, 110, 60), hair_style="long")

# ------------------------------------------------------------------ sprites
@cached
def ballot_box():
    def dr(c):
        c.rect((0, 80, 520, 560), (236, 240, 246), 20); c.rect((0, 60, 520, 120), (200, 210, 224), 16)
        c.rect((150, 76, 370, 100), (60, 64, 76), 8); c.text((260, 330), "URNA", anton(90), (120, 130, 150), anchor="mm")
    return paper_sprite(520, 560, dr)

@cached
def ballot(col=(255, 255, 255)):
    def dr(c):
        c.rect((0, 0, 140, 190), col, 6)
        for i in range(5): c.rect((20, 30 + i*30, 120 if i % 2 else 100, 40 + i*30), (180, 180, 186))
    return paper_sprite(140, 190, dr, border=3, shadow=(3, 4), texamt=6)

@cached
def chair():
    def dr(c):
        c.rect((60, 0, 360, 380), (150, 40, 50), 40); c.rect((90, 30, 330, 350), (180, 60, 70), 30)
        c.rect((20, 360, 400, 460), (150, 40, 50), 20); c.rect((50, 460, 90, 640), (90, 60, 40)); c.rect((330, 460, 370, 640), (90, 60, 40))
        c.text((210, 190), "?", anton(200), (255, 230, 200), anchor="mm")
    return paper_sprite(420, 640, dr)

@cached
def congress():
    def dr(c):
        c.rect((0, 260, 900, 600), (236, 226, 204)); c.poly([(200, 260), (450, 120), (700, 260)], (226, 214, 190))
        c.rect((180, 250, 720, 280), (214, 200, 176))
        for x in range(220, 700, 80): c.rect((x, 280, x + 36, 560), (250, 244, 230))
        c.rect((0, 560, 900, 600), (200, 186, 160))
        for x in (60, 780): c.rect((x, 330, x + 60, 450), (150, 170, 190))
        c.text((450, 220), "CONGRESO", anton(44), (110, 90, 70), anchor="mm")
    return paper_sprite(900, 600, dr)

@cached
def crown():
    def dr(c):
        c.poly([(20, 220), (0, 40), (110, 140), (180, 0), (250, 140), (360, 40), (340, 220)], (240, 196, 60)); c.rect((20, 200, 340, 250), (220, 170, 40), 8)
        for x in (60, 180, 300): c.circ(x, 225, 14, (200, 40, 50))
    return paper_sprite(360, 250, dr)

@cached
def tally(yes, no, title):
    def dr(c):
        c.rect((0, 0, 760, 460), (40, 44, 56), 24); c.text((380, 60), title, anton(52), (230, 230, 236), anchor="mm")
        c.rect((40, 120, 360, 420), (40, 150, 80), 18); c.text((200, 210), "SÍ", anton(80), (255, 255, 255), anchor="mm"); c.text((200, 330), yes, anton(90), (255, 255, 255), anchor="mm")
        c.rect((400, 120, 720, 420), (206, 50, 40), 18); c.text((560, 210), "NO", anton(80), (255, 255, 255), anchor="mm"); c.text((560, 330), no, anton(90), (255, 255, 255), anchor="mm")
    return paper_sprite(760, 460, dr)

@cached
def ballot_big():
    def dr(c):
        c.rect((0, 0, 520, 700), (255, 255, 255), 10); c.text((260, 70), "PAPELETA", anton(64), (40, 40, 46), anchor="mm")
        c.text((260, 140), "CANDIDATOS A DIPUTADO", mont(30, "Black"), (206, 50, 40), anchor="mm")
        for i in range(8): c.rect((60, 200 + i*58, 460 if i % 2 else 400, 220 + i*58), (190, 190, 196))
    return paper_sprite(520, 700, dr)

def ballot_hand(c, h):
    x, y = h; c.rect((x - 34, y - 70, x + 34, y + 20), (255, 255, 255), 4)

# ------------------------------------------------------------------ hemiciclo
def _seats():
    rows = 9; pts = []
    radii = [260 + i*28 for i in range(rows)]; tot = sum(radii); n = [round(350*r/tot) for r in radii]; n[-1] += 350 - sum(n)
    for r, k in zip(radii, n):
        for j in range(k): pts.append((math.pi - math.pi*j/(k - 1), r))
    pts.sort(key=lambda p: -p[0])
    return pts
SEATS = _seats()
LEFT = [(PSOE_C, 116), (ERC_C, 11), (FA_C, 10)] + [(OTH_C, 27)]          # 164
RIGHT = [(VOX_C, 52), (PP_C, 132), ((70, 120, 200), 2)]                  # 186 (UPN-PP)
def seat_cols(split=True):
    cols = []
    for col, n in LEFT + RIGHT: cols += [col]*n
    return cols

def hemicycle(img, lt, cx=540, cy=1760, k=1.0, cols=None, sc=1.0, line176=False):
    d = ImageDraw.Draw(img, "RGBA")
    cols = cols or seat_cols()
    n = int(350*clamp(k))
    for i, (a, r) in enumerate(SEATS[:n]):
        x = cx + math.cos(a)*r*sc*1.06; y = cy - math.sin(a)*r*sc*1.06; rr = 10*sc
        d.ellipse((x - rr, y - rr, x + rr, y + rr), fill=cols[i] + (255,))
    if line176:
        d.line((cx, cy - 560*sc, cx, cy + 20), fill=(30, 30, 36, 255), width=8)

def party_bars(img, lt, items, y0=1060, maxv=140):
    """items = [(nombre, escaños, color, t_aparece, delta)] — mismo formato para todos."""
    for i, (name, v, col, t0, delta) in enumerate(items):
        if lt < t0: continue
        y = y0 + i*200; k = ease((lt - t0)/.7)
        d = ImageDraw.Draw(img, "RGBA")
        d.rounded_rectangle((90, y, 90 + 900, y + 140), 24, fill=(255, 255, 255, 120))
        d.rounded_rectangle((90, y, 90 + max(60, 900*v/maxv*k), y + 140), 24, fill=col + (255,))
        d.text((120, y + 70), name, font=anton(70), fill=(255, 255, 255), anchor="lm", stroke_width=5, stroke_fill=(20, 20, 26))
        d.text((960, y + 70), str(int(round(v*k))), font=anton(90), fill=(20, 20, 26), anchor="rm")
        if delta and lt > t0 + .7: show_label(img, lt, t0 + .7, delta, 900, y - 10, fg=(30, 30, 36), size=46, rot=4)

def source(img, lt, text, y=1830):
    show_label(img, lt, .15, text, 540, y, fg=(60, 60, 70), size=36, rot=0)

def news_bg(img, lt, top=(32, 44, 80), bot=(16, 22, 44)):
    img.alpha_composite(grad(top, bot))
    d = ImageDraw.Draw(img, "RGBA")
    d.rectangle((0, 1780, W, H), fill=(10, 14, 30, 255))

# ------------------------------------------------------------------ shots
def s0(img, c, lt):
    """GANCHO: la urna llena de votos y, al lado, el sillón vacío con una interrogación."""
    news_bg(img, lt)
    tp = c.wf("presidente"); tq = c.wf("Por")
    put(img, ballot_box(), 330, 1460, sc=1.0)
    for i in range(6):
        u = (lt*1.3 + i/6) % 1
        put(img, ballot(), 330 + math.sin(i*2.1)*80, lerp(820, 1240, u), sc=.7, rot=math.sin(i + lt*3)*20, alpha=1 - max(0, u - .85)/.15)
    put(img, chair(), 810, 1450, sc=.95, rot=math.sin(lt*2)*2)
    show_label(img, lt, tp, "SIN PRESIDENTE", 800, 1830, size=80, rot=3)
    show_stamp(img, lt, tq, 540, 1100, "¿POR QUÉ?")
    c.cam = [1.0 + .05*ease(lt/c.T), 540, 1300]
S0SFX = lambda c: [(0, "whoosh_long", .5), (.1, "pop"), (c.wf("presidente"), "pop"), (c.wf("Por"), "stamp")]

def s1(img, c, lt):
    news_bg(img, lt)
    show_label(img, lt, .05, "ESCRUTINIO PROVISIONAL · 99 %", 540, 880, fg=(30, 30, 36), size=66, rot=-2)
    party_bars(img, lt, [("PP", 132, PP_C, c.wf("PP"), "-5 vs 2023")])
    source(img, lt, "FUENTE: MINISTERIO DEL INTERIOR (ESCRUTINIO DEL 29-N)")
S1SFX = lambda c: [(.05, "pop"), (c.wf("PP"), "roll:0.7", .5), (c.wf("escaños"), "pop")]

def s2(img, c, lt):
    news_bg(img, lt)
    show_label(img, lt, 0, "ESCRUTINIO PROVISIONAL · 99 %", 540, 880, fg=(30, 30, 36), size=66, rot=-2)
    party_bars(img, lt, [("PP", 132, PP_C, -5, "-5 vs 2023"), ("PSOE", 116, PSOE_C, c.wf("PSOE"), "-5 vs 2023"), ("VOX", 52, VOX_C, c.wf("Vox"), "+19 vs 2023")])
    source(img, lt, "FUENTE: MINISTERIO DEL INTERIOR (ESCRUTINIO DEL 29-N)")
S2SFX = lambda c: [(c.wf("PSOE"), "roll:0.7", .5), (c.wf("Vox"), "roll:0.7", .5), (c.wf("cincuenta"), "pop")]

def s3(img, c, lt):
    news_bg(img, lt)
    party_bars(img, lt, [("ERC", 11, ERC_C, c.wf("ERC"), None), ("FRENTE AMPLIO", 10, FA_C, c.wf("Frente"), None)], y0=1060, maxv=140)
    show_label(img, lt, c.wf("Frente") + .6, "+ OTROS 8 PARTIDOS: 27 ESCAÑOS", 540, 1560, fg=(30, 30, 36), size=56, rot=-1)
    source(img, lt, "FUENTE: MINISTERIO DEL INTERIOR (ESCRUTINIO DEL 29-N)")
S3SFX = lambda c: [(c.wf("ERC"), "pop"), (c.wf("Frente"), "pop")]

def s4(img, c, lt):
    news_bg(img, lt, (236, 226, 200), (210, 196, 166))
    hemicycle(img, lt, k=lt/1.2, cols=[(170, 170, 176)]*350, line176=lt > c.wf("ciento"))
    counter_label(img, lt, c.wf("ciento") - .2, c.wf("seis", end=True), 0, 176, 540, 900, "{:d}", " ESCAÑOS", 120)
    show_label(img, lt, c.wf("mayoría"), "MAYORÍA ABSOLUTA", 540, 1060, fg=(30, 30, 36), size=80, rot=2)
    show_label(img, lt, .3, "350 DIPUTADOS", 540, 1840, fg=(30, 30, 36), size=60, rot=-1)
S4SFX = lambda c: [(0, "roll:1.2", .4), (c.wf("ciento") - .2, "roll:1.0", .5), (c.wf("mayoría"), "ding")]

def s5(img, c, lt):
    news_bg(img, lt, (236, 226, 200), (210, 196, 166))
    t1 = c.wf("PP"); t2 = c.wf("resto")
    base = [(170, 170, 176)]*350; cols = seat_cols()
    k1 = clamp((lt - t1)/1.0); k2 = clamp((lt - t2)/1.0)
    mix = [cols[i] if (i >= 164 and (i - 164)/186 < k1) or (i < 164 and (163 - i)/164 < k2) else base[i] for i in range(350)]
    hemicycle(img, lt, cols=mix, line176=True)
    counter_label(img, lt, t1, c.wf("seis", end=True), 0, 186, 780, 1000, "{:d}", "", 130, fg=(40, 100, 180))
    show_label(img, lt, t1 + .2, "PP + VOX + UPN", 780, 1160, fg=(30, 30, 36), size=56, rot=2)
    counter_label(img, lt, t2, c.wf("cuatro", end=True), 0, 164, 300, 1000, "{:d}", "", 130, fg=(206, 50, 40))
    show_label(img, lt, t2 + .2, "RESTO DE PARTIDOS", 300, 1160, fg=(30, 30, 36), size=52, rot=-2)
    show_label(img, lt, .2, "MAYORÍA: 176", 540, 1840, fg=(30, 30, 36), size=56, rot=0)
S5SFX = lambda c: [(c.wf("PP"), "roll:1.0", .5), (c.wf("seis"), "pop"), (c.wf("resto"), "roll:1.0", .5), (c.wf("cuatro"), "pop")]

def s6(img, c, lt):
    news_bg(img, lt)
    put(img, chair(), 540, 1400, sc=1.15, rot=math.sin(lt*2)*3)
    show_label(img, lt, c.wf("escaños"), "LOS ESCAÑOS NO BASTAN", 540, 900, size=84, rot=-2)
S6SFX = lambda c: [(.1, "whoosh"), (c.wf("escaños"), "pop")]

def step_tag(img, lt, n, text):
    show_label(img, lt, .05, f"PASO {n}", 540, 880, fg=(255, 255, 255), size=70, rot=-3, bg=(206, 50, 40))
    show_label(img, lt, .25, text, 540, 1020, fg=(30, 30, 36), size=72, rot=2)

def s7(img, c, lt):
    img.alpha_composite(grad((150, 196, 230), (230, 238, 240)))
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1700, W, H), fill=(180, 170, 150, 255))
    step_tag(img, lt, 1, "SE FORMAN LAS CORTES")
    put(img, congress(), 540, 1440, sc=1.0)
    counter_label(img, lt, c.wf("máximo"), c.wf("días", end=True), 0, 25, 860, 1180, "{:d}", " DÍAS", 80)
    source(img, lt, "FUENTE: CONSTITUCIÓN ESPAÑOLA, ART. 68", 1790)
S7SFX = lambda c: [(.05, "pop"), (c.wf("máximo"), "roll:0.8", .5), (c.wf("Congreso"), "pop")]

def s8(img, c, lt):
    news_bg(img, lt, (120, 30, 40), (60, 14, 20))
    step_tag(img, lt, 2, "RONDA DE CONSULTAS")
    put(img, crown(), 540, 1300, sc=pop(lt, .2)*1.0, rot=math.sin(lt*2)*3)
    for i in range(5):
        t0 = c.wf("partidos") + i*.12
        if lt > t0: put(img, ghost_spy(seed=i), 160 + i*190, 1640, sc=pop(lt, t0)*.9)
    show_label(img, lt, c.wf("candidato"), "PROPONE UN CANDIDATO", 540, 1830, size=60, rot=-1)
S8SFX = lambda c: [(.05, "pop"), (.2, "sparkle"), (c.wf("partidos"), "pop"), (c.wf("candidato"), "pop")]

def s9(img, c, lt):
    news_bg(img, lt)
    t2 = c.wf("logra")
    step_tag(img, lt, 3, "INVESTIDURA")
    if lt < t2:
        put(img, tally("176", "—", "1.ª VOTACIÓN"), 540, 1400, sc=pop(lt, .4)*1.0)
    else:
        put(img, tally("+", "−", "2.ª VOTACIÓN · 48 H DESPUÉS"), 540, 1400, sc=pop(lt, t2)*1.0)
        show_label(img, lt, c.wf("más"), "MÁS SÍES QUE NOES", 540, 1720, size=70, rot=-2)
    source(img, lt, "FUENTE: CONSTITUCIÓN ESPAÑOLA, ART. 99", 1840)
S9SFX = lambda c: [(.4, "pop"), (c.wf("síes"), "ding", .5), (c.wf("logra"), "whoosh"), (c.wf("más"), "pop")]

def s10(img, c, lt):
    news_bg(img, lt)
    tr = c.wf("repiten")
    put(img, calendar("2", "MESES", "SIN GOBIERNO"), 300, 1350, sc=pop(lt, .1)*1.1, rot=-4)
    if lt > tr - .3:
        put(img, ballot_box(), 790, 1420, sc=pop(lt, tr - .3)*.8)
    show_label(img, lt, tr, "ELECCIONES OTRA VEZ", 540, 900, size=90, rot=-2)
S10SFX = lambda c: [(.1, "pop"), (0, "tick:2.0", .5), (c.wf("repiten") - .3, "thud"), (c.wf("repiten"), "stamp")]

def s11(img, c, lt):
    img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
    tv = c.wf("Votas"); te = c.wf("eligen")
    show_label(img, lt, c.wf("sabe") - .2, "LO QUE POCOS SABEN…", 540, 880, fg=(30, 30, 36), size=80, rot=-2, t1=c.wf("presidente") - .1)
    show_label(img, lt, c.wf("presidente"), "NO VOTAS AL PRESIDENTE", 540, 880, size=84, rot=-2)
    if lt < te - .2:
        put(img, ballot_big(), 540, 1400, sc=pop(lt, .05)*1.0, rot=-3)
        if lt > tv: show_stamp(img, lt, tv, 540, 1420, "DIPUTADOS")
    else:
        hemicycle(img, lt, cx=540, cy=1800, cols=seat_cols(), sc=.7)
        put(img, chair(), 540, 1300, sc=pop(lt, te - .2)*.6)
        arrow(img, (540, 1640), (540, 1520), clamp((lt - te)/.4), (206, 50, 40), 24)
        show_label(img, lt, te, "ELLOS LO ELIGEN", 540, 1030, fg=(30, 30, 36), size=80, rot=2)
S11SFX = lambda c: [(c.wf("sabe") - .2, "riser:1.0", .4), (c.wf("presidente"), "pop"), (c.wf("Votas"), "stamp"), (c.wf("eligen"), "ding")]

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

def s13(img, c, lt): pepe_finale(img, c, lt, card_title="ACTUALIDAD · 29-N", bubble="¡Sígueme!")

SHOTS = [dict(beat=i, draw=f, sfx=s, **({"cut": "none"} if i == 0 else {})) for i, (f, s) in enumerate(
    [(s0, S0SFX), (s1, S1SFX), (s2, S2SFX), (s3, S3SFX), (s4, S4SFX), (s5, S5SFX), (s6, S6SFX), (s7, S7SFX), (s8, S8SFX),
     (s9, S9SFX), (s10, S10SFX), (s11, S11SFX), (s12, S12SFX), (s13, FINSFX)])]
MOOD = "tense"
TAIL = 3.3
HOOK = dict(lines=["ESPAÑA YA HA VOTADO", "¿POR QUÉ NO HAY PRESIDENTE?"], hl=["votado", "presidente"], series="ACTUALIDAD · ELECCIONES 29-N", top=True)
HOOK_T = 1.6
KEYWORDS = ["presidente", "escaños", "ciento", "setenta", "seis", "mayoría", "absoluta", "veinticinco", "rey", "candidato", "síes", "repiten", "diputados", "envíaselo"]
