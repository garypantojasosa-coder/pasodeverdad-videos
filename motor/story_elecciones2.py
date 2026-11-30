"""PV26 v2 · ACTUALIDAD · versión simple (una idea, sin tecnicismos) y con más cambios de plano."""
from engine import *
from chars import *
from props import *
from extra import pepe_finale, FINSFX, cam_keys
from story_popov import phone_share, finger_at
from story_elecciones import (ballot_box, ballot, chair, congress, crown, tally, ballot_big, hemicycle, seat_cols, party_bars, news_bg,
                              PP_C, PSOE_C, VOX_C)
import os
COVER = os.environ.get("NOCAP") == "1"

def source(img, lt, text, y=1840):
    show_label(img, lt, .15, text, 540, y, fg=(60, 60, 70), size=34, rot=0)

@cached
def notebook(txt):
    def dr(c):
        c.rect((0, 0, 620, 440), (250, 248, 236), 10)
        for i in range(7): c.rect((0, 60 + i*56, 620, 62 + i*56), (170, 200, 230))
        c.rect((70, 0, 74, 440), (230, 120, 120)); c.text((330, 220), txt, anton(130), (40, 60, 120), anchor="mm")
    return paper_sprite(620, 440, dr)

@cached
def siren_cal(text):
    def dr(c):
        c.rect((0, 0, 380, 360), (250, 250, 246), 16); c.rect((0, 0, 380, 90), (206, 50, 40), 16)
        c.text((190, 48), "CALENDARIO", anton(46), (255, 255, 255), anchor="mm"); c.text((190, 225), text, anton(110), (30, 30, 36), anchor="mm")
    return paper_sprite(380, 360, dr)

# ------------------------------------------------------------------ shots
def s0(img, c, lt):
    """GANCHO: primerísimo plano de un voto entrando en la urna → corte a plano general con el sillón vacío."""
    news_bg(img, lt)
    tp = c.wf("presidente")
    put(img, ballot_box(), 330, 1460)
    u = clamp(lt/1.0); put(img, ballot(), 330, lerp(1080, 1250, u), sc=.9, alpha=1 - clamp((u - .9)/.1))
    put(img, chair(), 810, 1450, sc=.95, rot=math.sin(lt*2)*2)
    show_label(img, lt, tp, "SIN PRESIDENTE", 800, 1830, size=80, rot=3)
    cam_keys(c, lt, [(0, 1.55, 330, 1200), (1.1, 1.0, 540, 960, "cut"), (tp - .1, 1.25, 800, 1520, "move")])
S0SFX = lambda c: [(0, "whoosh", .5), (.9, "thud", .6), (1.1, "pop"), (c.wf("presidente"), "stamp")]

def s1(img, c, lt):
    news_bg(img, lt)
    tn = c.wf("ciento")
    party_bars(img, lt, [("PP", 132, PP_C, c.wf("PP"), None)])
    show_label(img, lt, .05, "EL MÁS VOTADO", 540, 1300, fg=(30, 30, 36), size=90, rot=-2)
    source(img, lt, "ESCRUTINIO PROVISIONAL 99 % · MINISTERIO DEL INTERIOR")
    cam_keys(c, lt, [(0, 1.0, 540, 960), (tn, 1.7, 880, 1130, "cut")])
S1SFX = lambda c: [(c.wf("PP"), "roll:0.7", .5), (c.wf("ciento"), "pop")]

def s2(img, c, lt):
    news_bg(img, lt)
    t1 = c.wf("PSOE"); t2 = c.wf("Vox")
    party_bars(img, lt, [("PP", 132, PP_C, -5, None), ("PSOE", 116, PSOE_C, t1, None), ("VOX", 52, VOX_C, t2, None)])
    source(img, lt, "ESCRUTINIO PROVISIONAL 99 % · MINISTERIO DEL INTERIOR")
    cam_keys(c, lt, [(0, 1.25, 540, 1130), (t1, 1.25, 540, 1330, "move"), (t2, 1.25, 540, 1530, "move"), (t2 + 1.2, 1.0, 540, 960, "move")])
S2SFX = lambda c: [(c.wf("PSOE"), "roll:0.7", .5), (c.wf("Vox"), "roll:0.7", .5)]

def s3(img, c, lt):
    news_bg(img, lt, (236, 226, 200), (210, 196, 166))
    tc = c.wf("ciento"); ts = c.wf("solo")
    hemicycle(img, lt, k=lt/1.0, cols=[(170, 170, 176)]*350, line176=lt > tc)
    counter_label(img, lt, tc - .2, c.wf("seis", end=True), 0, 176, 540, 1080, "{:d}", " PARA GOBERNAR", 100)
    show_stamp(img, lt, ts, 540, 1500, "NADIE LLEGA SOLO")
    cam_keys(c, lt, [(0, 1.0, 540, 960), (tc, 1.35, 540, 1150, "move"), (ts, 1.0, 540, 960, "cut")])
S3SFX = lambda c: [(0, "roll:1.0", .4), (c.wf("ciento") - .2, "roll:1.0", .5), (c.wf("solo"), "stamp")]

def blocks(img, lt, t1, t2):
    base = [(170, 170, 176)]*350; cols = seat_cols()
    k1 = clamp((lt - t1)/1.0) if t1 is not None else 1; k2 = clamp((lt - t2)/1.0) if t2 is not None else 0
    mix = [cols[i] if (i >= 164 and (i - 164)/186 < k1) or (i < 164 and (163 - i)/164 < k2) else base[i] for i in range(350)]
    hemicycle(img, lt, cols=mix, line176=True)

def s4(img, c, lt):
    news_bg(img, lt, (236, 226, 200), (210, 196, 166))
    t1 = c.wf("PP")
    blocks(img, lt, t1, None)
    counter_label(img, lt, t1, c.wf("seis", end=True), 0, 186, 780, 1060, "{:d}", "", 130, fg=(40, 100, 180))
    show_label(img, lt, t1 + .2, "PP + VOX + UPN", 780, 1210, fg=(30, 30, 36), size=56, rot=2)
    cam_keys(c, lt, [(0, 1.0, 540, 960), (t1 + .3, 1.4, 780, 1200, "move")])
S4SFX = lambda c: [(c.wf("PP"), "roll:1.0", .5), (c.wf("seis"), "pop")]

def s5(img, c, lt):
    news_bg(img, lt, (236, 226, 200), (210, 196, 166))
    blocks(img, lt, None, .1)
    counter_label(img, lt, 0, 1.0, 186, 186, 780, 1060, "{:d}", "", 130, fg=(40, 100, 180))
    counter_label(img, lt, .2, c.wf("cuatro", end=True), 0, 164, 300, 1060, "{:d}", "", 130, fg=(206, 50, 40))
    show_label(img, lt, .4, "TODOS LOS DEMÁS", 300, 1210, fg=(30, 30, 36), size=56, rot=-2)
    show_label(img, lt, .2, "MAYORÍA: 176", 540, 1840, fg=(30, 30, 36), size=56, rot=0)
    cam_keys(c, lt, [(0, 1.4, 300, 1200), (c.wf("cuatro") + .3, 1.0, 540, 960, "move")])
S5SFX = lambda c: [(.2, "roll:1.0", .5), (c.wf("cuatro"), "pop")]

def s6(img, c, lt):
    tc = c.wf("Congreso")
    if lt < tc - .3:
        img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
        put(img, notebook("186 > 176"), 540, 1300, sc=1.2, rot=-4)
        show_stamp(img, lt, c.wf("basta"), 540, 1500, "NO BASTA")
        cam_keys(c, lt, [(0, 1.3, 540, 1300)])
    else:
        img.alpha_composite(grad((150, 196, 230), (230, 238, 240)))
        d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1700, W, H), fill=(180, 170, 150, 255))
        put(img, congress(), 540, 1440)
        show_label(img, lt, tc - .3, "HAY QUE VOTARLO", 540, 900, size=96, rot=-2)
        cam_keys(c, lt, [(0, 1.3, 540, 1300), (tc - .3, 1.0, 540, 960, "cut")])
S6SFX = lambda c: [(c.wf("basta"), "stamp"), (c.wf("Congreso") - .3, "pop")]

def s7(img, c, lt):
    img.alpha_composite(grad((150, 196, 230), (230, 238, 240)))
    d = ImageDraw.Draw(img, "RGBA"); d.rectangle((0, 1700, W, H), fill=(180, 170, 150, 255))
    put(img, congress(), 540, 1440)
    put(img, siren_cal("< 1 MES"), 820, 1060, sc=pop(lt, .1)*.9, rot=6)
    source(img, lt, "CONSTITUCIÓN, ART. 68: MÁXIMO 25 DÍAS")
    cam_keys(c, lt, [(0, 1.7, 820, 1060), (c.wf("Congreso"), 1.0, 540, 960, "move")])
S7SFX = lambda c: [(.1, "pop"), (c.wf("Congreso"), "whoosh")]

def s8(img, c, lt):
    news_bg(img, lt, (120, 30, 40), (60, 14, 20))
    tp = c.wf("partidos"); tc = c.wf("candidato")
    for i in range(5):
        if lt > tp + i*.12: put(img, ghost_spy(seed=i), 160 + i*190, 1640, sc=pop(lt, tp + i*.12)*.9)
    put(img, crown(), 540, 1200, sc=pop(lt, .1), rot=math.sin(lt*2)*3)
    show_label(img, lt, tc, "PROPONE UN CANDIDATO", 540, 880, size=80, rot=-2)
    cam_keys(c, lt, [(0, 1.6, 540, 1200), (tp, 1.5, 160, 1640, "cut"), (tp + .3, 1.5, 920, 1640, "move"), (tc, 1.0, 540, 960, "cut")])
S8SFX = lambda c: [(.1, "sparkle"), (c.wf("partidos"), "pop"), (c.wf("candidato"), "pop")]

def s9(img, c, lt):
    news_bg(img, lt)
    t2 = c.wf("tiene")
    if lt < t2:
        put(img, tally("176", "—", "1.ª VOTACIÓN"), 540, 1350, sc=pop(lt, .1))
        cam_keys(c, lt, [(0, 1.0, 540, 960), (c.wf("ciento"), 1.8, 400, 1400, "cut")])
    else:
        put(img, tally("+", "−", "2 DÍAS DESPUÉS"), 540, 1350, sc=pop(lt, t2))
        show_label(img, lt, c.wf("más"), "MÁS SÍES QUE NOES", 540, 1720, size=70, rot=-2)
        cam_keys(c, lt, [(0, 1.0, 540, 960)])
    source(img, lt, "CONSTITUCIÓN, ART. 99")
S9SFX = lambda c: [(.1, "pop"), (c.wf("ciento"), "ding", .5), (c.wf("tiene"), "whoosh"), (c.wf("más"), "pop")]

def s10(img, c, lt):
    news_bg(img, lt)
    tv = c.wf("votar")
    put(img, siren_cal("2 MESES"), 300, 1250, sc=pop(lt, .1)*.9, rot=-5)
    put(img, ballot_box(), 760, 1460, sc=.85)
    for i in range(4):
        if lt > tv: u = ((lt - tv)*1.4 + i/4) % 1; put(img, ballot(), 760 + math.sin(i*2.1)*70, lerp(900, 1200, u), sc=.6, rot=math.sin(i + lt*3)*20)
    show_label(img, lt, tv, "¡OTRA VEZ A VOTAR!", 540, 880, size=96, rot=-2)
    cam_keys(c, lt, [(0, 1.5, 300, 1250), (tv - .2, 1.0, 540, 960, "cut")])
S10SFX = lambda c: [(.1, "pop"), (0, "tick:1.5", .5), (c.wf("votar"), "stamp")]

def s11(img, c, lt):
    img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
    tp = c.wf("presidente"); tv = c.wf("votas", nth=1); te = c.wf("eligen")
    show_label(img, lt, .1, "EL DATO QUE CASI NADIE SABE", 540, 960, fg=(30, 30, 36), size=70, rot=-2, t1=tp - .1)
    show_label(img, lt, tp, "NO VOTAS AL PRESIDENTE", 540, 960, size=84, rot=-2)
    if lt < te - .2:
        put(img, ballot_big(), 540, 1460, sc=1.0, rot=-3)
        if lt > tv: show_stamp(img, lt, tv, 540, 1480, "DIPUTADOS")
        cam_keys(c, lt, [(0, 1.0, 540, 960), (tv, 1.0, 540, 960, "cut")])
    else:
        hemicycle(img, lt, cx=540, cy=1800, cols=seat_cols(), sc=.7)
        put(img, chair(), 540, 1300, sc=pop(lt, te - .2)*.6)
        arrow(img, (540, 1640), (540, 1520), clamp((lt - te)/.4), (206, 50, 40), 24)
        show_label(img, lt, te, "ELLOS LO ELIGEN", 540, 1030, fg=(30, 30, 36), size=80, rot=2)
        cam_keys(c, lt, [(0, 1.0, 540, 960)])
S11SFX = lambda c: [(.1, "riser:1.0", .4), (c.wf("presidente"), "pop"), (c.wf("votas", nth=1), "stamp"), (c.wf("eligen"), "ding")]

def s12(img, c, lt):
    img.alpha_composite(grad((250, 222, 140), (246, 190, 90)))
    tp = c.wf("Envíaselo"); tq = c.wf("sabías")
    if lt < tq - .3:
        phone_share(img, lt, tp + 1.3, 540, 1300); finger_at(img, lt, tp + .4)
        cam_keys(c, lt, [(0, 1.0, 540, 960), (tp + .9, 1.5, 540, 1380, "move")])
    else:
        show_label(img, lt, tq - .3, "¿LO SABÍAS?", 540, 900, fg=(30, 30, 36), size=110, rot=-2)
        show_label(img, lt, c.wf("sí"), "SÍ", 330, 1250, fg=(40, 150, 80), size=200, rot=-5)
        show_label(img, lt, c.wf("no.", end=True) - .2, "NO", 750, 1250, size=200, rot=5)
        cam_keys(c, lt, [(0, 1.0, 540, 960)])
S12SFX = lambda c: [(c.wf("Envíaselo"), "whoosh"), (c.wf("Envíaselo") + 1.3, "pop"), (c.wf("sabías") - .3, "pop"), (c.wf("sí"), "pop"), (c.wf("no.", end=True) - .2, "pop")]

def s13(img, c, lt): pepe_finale(img, c, lt, card_title="ACTUALIDAD · 29-N", bubble="¡Sígueme!")

SHOTS = [dict(beat=i, draw=f, sfx=s, **({"cut": "none"} if i == 0 else {})) for i, (f, s) in enumerate(
    [(s0, S0SFX), (s1, S1SFX), (s2, S2SFX), (s3, S3SFX), (s4, S4SFX), (s5, S5SFX), (s6, S6SFX), (s7, S7SFX), (s8, S8SFX),
     (s9, S9SFX), (s10, S10SFX), (s11, S11SFX), (s12, S12SFX), (s13, FINSFX)])]
MOOD = "tense"
TAIL = 3.3
HOOK = dict(lines=["ESPAÑA VOTÓ AYER…", "Y HOY NO HAY PRESIDENTE"], hl=["votó", "presidente"], series="ACTUALIDAD · ELECCIONES 29-N", top=True)
HOOK_T = 1.6
KEYWORDS = ["presidente", "pp", "psoe", "vox", "ciento", "solo", "sumar", "congreso", "rey", "candidato", "votar", "diputados", "envíaselo"]
