"""Objetos de papel reutilizables."""
import math, random
from engine import *

@cached
def rod(L=620, w=34):
    def dr(c):
        c.rect((0, 0, L, w), (70, 72, 80), w//2); c.rect((10, 5, L-20, 12), (140, 144, 156), 4)
        c.poly([(L-40, 0), (L, w/2), (L-40, w)], (70, 72, 80))
    return paper_sprite(L, w, dr, border=4, shadow=(6, 8))

@cached
def rock(w=520, h=340, col=(150, 140, 128), hole=False, seed=1):
    r = random.Random(seed)
    def dr(c):
        pts = []
        for i in range(14):
            a = math.pi + i*math.pi/13; rr = r.uniform(.85, 1.0)
            pts.append((w/2 + math.cos(a)*w*.5*rr, h + math.sin(a)*h*rr))
        c.poly(pts + [(w, h), (0, h)], col)
        c.poly([(w*.2, h*.4), (w*.35, h*.25), (w*.45, h*.45)], tuple(int(v*.85) for v in col))
        c.poly([(w*.65, h*.55), (w*.8, h*.4), (w*.85, h*.65)], tuple(int(v*.85) for v in col))
        if hole: c.ell((w*.44, h*.18, w*.56, h*.3), (40, 34, 30)); c.rect((w*.46, h*.24, w*.54, h*.7), (40, 34, 30), 10)
    return paper_sprite(w, h, dr, seed=seed)

@cached
def rail(w=W+600):
    def dr(c):
        for x in range(0, w, 90): c.rect((x, 30, x+44, 110), (110, 78, 52), 6)
        c.rect((0, 40, w, 56), (120, 124, 134), 4); c.rect((0, 90, w, 106), (120, 124, 134), 4)
    return paper_sprite(w, 130, dr, border=4, shadow=(0, 8))

@cached
def train(sc=1.0):
    w, h = int(700*sc), int(260*sc)
    def dr(c):
        k = sc
        c.rect((40*k, 80*k, 330*k, 210*k), (40, 44, 52), 14*k); c.rect((330*k, 40*k, 460*k, 210*k), (170, 50, 44), 10*k)
        c.rect((350*k, 60*k, 440*k, 120*k), (230, 220, 160), 6*k); c.rect((70*k, 30*k, 120*k, 90*k), (40, 44, 52)); c.rect((60*k, 20*k, 130*k, 40*k), (40, 44, 52))
        c.poly([(0, 210*k), (40*k, 150*k), (40*k, 210*k)], (200, 60, 50))
        for x in (90, 200, 300, 410): c.circ(x*k, 214*k, 38*k, (30, 30, 34)); c.circ(x*k, 214*k, 14*k, (200, 60, 50))
        c.rect((480*k, 110*k, 690*k, 210*k), (120, 86, 56), 8*k)
        for x in (520, 650): c.circ(x*k, 214*k, 32*k, (30, 30, 34))
    return paper_sprite(w, h + int(40*sc), dr)

@cached
def flask():
    def dr(c):
        c.poly([(60, 0), (100, 0), (110, 60), (150, 200), (10, 200), (50, 60)], (120, 84, 50)); c.rect((54, 0, 106, 24), (60, 40, 24), 6)
        c.rect((30, 110, 130, 160), (230, 210, 160), 6); c.text((80, 135), "PÓLVORA", mont(18, "Black"), (60, 40, 24), anchor="mm")
    return paper_sprite(160, 210, dr)

@cached
def skull_side(sc=1.0, col=(246, 244, 236), line=(60, 70, 110)):
    w, h = int(560*sc), int(620*sc)
    def dr(c):
        k = sc
        c.ell((40*k, 20*k, 520*k, 460*k), col)
        c.poly([(120*k, 330*k), (470*k, 330*k), (450*k, 470*k), (380*k, 520*k), (300*k, 600*k), (200*k, 610*k), (150*k, 520*k)], col)
        c.ell((340*k, 230*k, 440*k, 320*k), line)                           # eye socket
        c.poly([(470*k, 330*k), (500*k, 380*k), (450*k, 390*k)], line)        # nose
        for i in range(6): c.rect(((220 + i*36)*k, 500*k, (246 + i*36)*k, 540*k), line, 4*k)
        c.ell((150*k, 330*k, 210*k, 390*k), line)                           # ear hole
    return paper_sprite(w, h, dr, border=5)

@cached
def skull_front(sc=1.0):
    w, h = int(360*sc), int(420*sc)
    def dr(c):
        k = sc; col = (240, 232, 214); dk = (70, 60, 56)
        c.ell((10*k, 0, 350*k, 320*k), col); c.rect((70*k, 240*k, 290*k, 400*k), col, 40*k)
        c.ell((70*k, 160*k, 160*k, 250*k), dk); c.ell((200*k, 160*k, 290*k, 250*k), dk)
        c.poly([(180*k, 260*k), (160*k, 310*k), (200*k, 310*k)], dk)
        for i in range(5): c.rect(((112 + i*28)*k, 340*k, (132 + i*28)*k, 380*k), dk, 4*k)
        c.line([(80*k, 60*k), (150*k, 20*k)], (200, 190, 170), 6*k)
        c.circ(240*k, 70*k, 26*k, dk)   # exit hole
    return paper_sprite(w, h, dr)

@cached
def brain(sc=1.0, front=False):
    w, h = int(620*sc), int(440*sc)
    def dr(c):
        k = sc; pk = (240, 160, 170); dk = (210, 120, 136)
        for (x, y, r) in ((160, 200, 140), (300, 150, 150), (450, 190, 140), (250, 280, 130), (420, 290, 120)):
            c.circ(x*k, y*k, r*k, pk)
        if front: c.circ(480*k, 200*k, 130*k, (255, 210, 70))
        for i in range(7):
            x = 120 + i*60; c.arc(((x-40)*k, 120*k, (x+40)*k, 240*k), 200, 340, dk, 8*k); c.arc(((x-30)*k, 230*k, (x+30)*k, 330*k), 20, 160, dk, 8*k)
        c.poly([(260*k, 360*k), (320*k, 360*k), (310*k, 440*k), (280*k, 440*k)], dk)
    return paper_sprite(w, h, dr)

@cached
def case(w=520, h=700):
    def dr(c):
        c.rect((0, h-160, w, h), (110, 76, 50), 10); c.rect((20, h-150, w-20, h-140), (150, 110, 70))
        c.rect((0, 0, w, h-160), (200, 230, 240, 70), 10)
        c.line([(30, 30), (110, 110)], (255, 255, 255, 180), 10); c.line([(60, 20), (150, 110)], (255, 255, 255, 120), 6)
    return paper_sprite(w, h, dr, border=5)

@cached
def doctor_bag():
    def dr(c): c.rect((0, 30, 180, 130), (60, 40, 30), 16); c.arc((50, 0, 130, 60), 180, 360, (60, 40, 30), 12); c.rect((80, 60, 100, 100), (230, 230, 230)); c.rect((70, 70, 110, 90), (230, 230, 230))
    return paper_sprite(180, 130, dr)

@cached
def bulb():
    def dr(c):
        c.circ(90, 90, 80, (255, 220, 80)); c.rect((60, 150, 120, 210), (150, 150, 160), 8)
        for i in range(3): c.line([(60, 166 + i*14), (120, 166 + i*14)], (110, 110, 120), 4)
    return paper_sprite(180, 220, dr)

@cached
def stormcloud():
    def dr(c):
        for (x, y, r) in ((70, 90, 60), (140, 60, 70), (210, 90, 60)): c.circ(x, y, r, (90, 94, 110))
        c.rect((20, 80, 260, 140), (90, 94, 110), 30); c.poly([(150, 140), (120, 200), (150, 200), (130, 250), (190, 180), (160, 180), (180, 140)], (255, 210, 60))
    return paper_sprite(280, 260, dr)

@cached
def map_card(kind="europe", w=900, h=900):
    sea = (150, 196, 222); land = (226, 210, 166); dk = (190, 170, 120)
    def dr(c):
        c.rect((0, 0, w, h), sea, 16)
        if kind == "europe":
            c.poly([(330, 330), (390, 250), (420, 330), (400, 430), (350, 440), (320, 400)], land)   # GB
            c.poly([(260, 300), (300, 280), (310, 340), (270, 350)], land)                          # IE
            c.poly([(420, 470), (520, 430), (640, 430), (700, 380), (900, 360), (900, 900), (560, 900), (520, 760), (430, 680), (400, 560)], land)  # FR+
            c.poly([(140, 640), (430, 640), (440, 720), (330, 860), (180, 860), (130, 780)], land)   # Iberia
            c.poly([(140, 680), (190, 680), (200, 830), (150, 840)], dk)                              # Portugal
        elif kind == "channel":
            c.poly([(0, 0), (w, 0), (w, 260), (700, 300), (520, 330), (300, 300), (0, 340)], land)    # England
            c.poly([(0, h), (0, 600), (220, 560), (300, 640), (460, 620), (560, 500), (720, 440), (w, 380), (w, h)], land)  # France
    return paper_sprite(w, h, dr, border=8)

@cached
def typewriter():
    def dr(c):
        c.rect((20, 120, 400, 300), (50, 54, 60), 30); c.rect((60, 40, 360, 140), (230, 226, 210), 6)
        c.rect((0, 110, 420, 140), (30, 30, 34), 14)
        for r in range(3):
            for i in range(8): c.circ(80 + i*38 + r*12, 190 + r*34, 13, (220, 220, 210))
    return paper_sprite(420, 300, dr)

@cached
def book(col=(60, 120, 170), title="GUÍA"):
    def dr(c): c.rect((0, 0, 220, 280), col, 10); c.rect((14, 0, 30, 280), tuple(int(v*.7) for v in col)); c.text((120, 140), title, anchor_font(), (255, 250, 230), anchor="mm")
    return paper_sprite(220, 280, dr)
def anchor_font(): return anton(52)

@cached
def newspaper():
    def dr(c):
        c.rect((0, 0, 300, 360), (240, 236, 222), 4); c.text((150, 40), "DIARIO", serif(40), (30, 30, 30), anchor="mm")
        c.rect((20, 70, 280, 76), (30, 30, 30))
        for i in range(10): c.rect((20, 100 + i*24, 280 if i % 3 else 200, 110 + i*24), (150, 150, 150))
    return paper_sprite(300, 360, dr)

@cached
def folder(text="TOP SECRET"):
    def dr(c):
        c.rect((0, 30, 420, 320), (214, 180, 110), 12); c.rect((0, 0, 160, 50), (214, 180, 110), 10)
        c.text((210, 175), text, anton(56), (190, 40, 40), anchor="mm")
    return paper_sprite(420, 320, dr)

@cached
def bill(seed=1):
    def dr(c):
        c.rect((0, 0, 220, 110), (150, 190, 140), 8); c.rect((10, 10, 210, 100), (120, 166, 110), 6); c.circ(110, 55, 30, (180, 210, 170)); c.text((110, 55), "$", anton(40), (70, 110, 60), anchor="mm")
    return paper_sprite(220, 110, dr, border=3, shadow=(4, 5))

@cached
def ghost_spy(dashed=False, seed=1):
    def dr(c):
        col = (60, 64, 76) if not dashed else (200, 200, 210)
        c.circ(70, 70, 46, col); c.rect((20, 120, 120, 250), col, 30); c.ell((-6, 32, 146, 56), col); c.rect((30, 0, 110, 44), col, 10)
        c.text((70, 76), "?", anton(56), (255, 255, 255) if not dashed else (150, 150, 160), anchor="mm")
    return paper_sprite(140, 250, dr, border=4, shadow=(4, 6), seed=seed)

@cached
def iron_cross(sc=1.0):
    s = int(260*sc)
    def dr(c):
        k = sc; cx = cy = 130*k
        def arms(R, r_in, w_in, w_out, col):
            for a in range(4):
                ang = a*math.pi/2; ca, sa = math.cos(ang), math.sin(ang)
                pts = [(r_in, -w_in), (R, -w_out), (R, w_out), (r_in, w_in)]
                c.poly([(cx + (x*ca - y*sa)*k, cy + (x*sa + y*ca)*k) for x, y in pts], col)
            c.rect((cx - (w_in + 2)*k, cy - (w_in + 2)*k, cx + (w_in + 2)*k, cy + (w_in + 2)*k), col)
        arms(126, 0, 22, 56, (236, 236, 236)); arms(108, 0, 14, 44, (28, 28, 32))
    return paper_sprite(s, s, dr)

@cached
def round_medal(col=(230, 190, 70), ribbon=((200, 40, 60), (240, 240, 240))):
    def dr(c):
        c.poly([(60, 0), (140, 0), (120, 110), (80, 110)], ribbon[0]); c.rect((92, 0, 108, 110), ribbon[1])
        c.circ(100, 170, 70, col); c.circ(100, 170, 50, tuple(int(v*.85) for v in col)); c.poly([(100, 130), (112, 160), (142, 160), (118, 178), (128, 208), (100, 190), (72, 208), (82, 178), (58, 160), (88, 160)], col)
    return paper_sprite(200, 250, dr)

@cached
def radio(big=False):
    w, h = (420, 300) if big else (300, 200)
    def dr(c):
        c.rect((0, 0, w, h), (120, 80, 50), 24); c.rect((20, 20, w*.6, h-20), (200, 170, 120), 14)
        for i in range(6): c.rect((30, 34 + i*(h-60)/6, w*.6-10, 40 + i*(h-60)/6), (150, 120, 80))
        c.circ(w*.8, h*.35, h*.13, (230, 200, 140)); c.circ(w*.8, h*.72, h*.1, (230, 200, 140))
    return paper_sprite(w, h, dr)

@cached
def sofa(w=900):
    h = int(w*.42)
    def dr(c):
        col = (120, 150, 110); dk = (96, 124, 88)
        c.rect((60, 0, w-60, h*.6), dk, 40); c.rect((0, h*.35, w, h*.85), col, 40)
        c.rect((0, h*.2, 120, h*.85), dk, 40); c.rect((w-120, h*.2, w, h*.85), dk, 40)
        c.rect((60, h*.85, 100, h), (80, 56, 36)); c.rect((w-100, h*.85, w-60, h), (80, 56, 36))
    return paper_sprite(w, h, dr)

@cached
def quilt(w=720):
    h = 190
    def dr(c):
        cols = [(220, 110, 90), (240, 200, 120), (120, 170, 200), (200, 140, 180)]
        c.rect((0, 0, w, h), cols[0], 40)
        for i in range(0, w, 90):
            for j in range(0, h, 95): c.rect((i+10, j+10, i+80, j+85), cols[((i//90) + (j//95)) % 4], 10)
    return paper_sprite(w, h, dr)

@cached
def meteor(sc=1.0, seed=3):
    r = random.Random(seed); s = int(260*sc)
    def dr(c):
        pts = [(s/2 + math.cos(a)*s*.45*r.uniform(.8, 1), s/2 + math.sin(a)*s*.45*r.uniform(.8, 1)) for a in [i*math.pi/7 for i in range(14)]]
        c.poly(pts, (50, 46, 46))
        for _ in range(5):
            x, y, rr = r.uniform(.3, .7)*s, r.uniform(.3, .7)*s, r.uniform(.05, .1)*s; c.circ(x, y, rr, (30, 28, 28)); c.circ(x-2, y-2, rr*.6, (70, 66, 64))
    return paper_sprite(s, s, dr)

def fire_trail(img, x, y, ang, L, t, a=1.0):
    """flame + smoke trail behind object at x,y travelling along ang (rad)."""
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(14, 0, -1):
        k = i/14; px, py = x - math.cos(ang)*L*k, y - math.sin(ang)*L*k
        rr = 70*(1 - k*.6) + 8*math.sin(t*30 + i)
        col = (255, int(220 - 140*k), 60, int(220*(1-k)*a)) if k < .6 else (120, 120, 130, int(120*(1-k)*a))
        d.ellipse((px-rr, py-rr, px+rr, py+rr), fill=col)

@cached
def house(w=620, roof=(170, 70, 56), wall=(236, 224, 196)):
    h = int(w*.9)
    def dr(c):
        c.rect((60, h*.42, w-60, h), wall, 6); c.poly([(20, h*.46), (w/2, 0), (w-20, h*.46)], roof)
        c.rect((w*.42, h*.66, w*.58, h), (120, 80, 56), 6); c.rect((110, h*.55, 230, h*.75), (170, 210, 235), 6); c.rect((w-230, h*.55, w-110, h*.75), (170, 210, 235), 6)
        c.rect((w*.68, h*.08, w*.78, h*.3), (130, 60, 50))
    return paper_sprite(w, h, dr)

@cached
def camera_old():
    def dr(c):
        c.rect((0, 60, 200, 180), (40, 40, 44), 14); c.circ(100, 120, 44, (90, 90, 100)); c.circ(100, 120, 26, (30, 30, 34))
        c.rect((130, 10, 200, 60), (180, 180, 190), 6)
    return paper_sprite(200, 180, dr)

@cached
def calendar(day="30", month="NOV", year="1954"):
    def dr(c):
        c.rect((0, 0, 340, 380), (250, 248, 240), 18); c.rect((0, 0, 340, 100), (206, 50, 40), 18); c.rect((0, 60, 340, 100), (206, 50, 40))
        c.text((170, 52), month, anton(64), (255, 255, 255), anchor="mm"); c.text((170, 220), day, anton(170), (30, 30, 36), anchor="mm")
        c.text((170, 340), year, anton(54), (120, 120, 130), anchor="mm")
    return paper_sprite(340, 380, dr)

@cached
def boat(sc=1.0):
    w, h = int(300*sc), int(140*sc)
    def dr(c):
        k = sc; c.poly([(0, 40*k), (300*k, 40*k), (260*k, 140*k), (30*k, 140*k)], (110, 120, 104)); c.rect((40*k, 0, 260*k, 50*k), (90, 100, 86), 8*k)
        for i in range(5): c.circ((70 + i*40)*k, 0, 16*k, (80, 90, 70))
    return paper_sprite(w, h, dr, border=4, shadow=(4, 6))

@cached
def clock():
    def dr(c): c.circ(110, 110, 104, (250, 248, 240)); c.arc((6, 6, 214, 214), 0, 360, (40, 40, 44), 10)
    return paper_sprite(220, 220, dr)
def clock_hands(img, x, y, t, sc=1.0):
    d = ImageDraw.Draw(img, "RGBA")
    a1 = t*6; a2 = t*.5
    d.line((x, y, x + math.sin(a1)*80*sc, y - math.cos(a1)*80*sc), fill=(30, 30, 34, 255), width=int(8*sc))
    d.line((x, y, x + math.sin(a2)*55*sc, y - math.cos(a2)*55*sc), fill=(30, 30, 34, 255), width=int(12*sc))

# ------------------------------------------------------------------ mascota del canal: PEPE VERDAD (detective)
from chars import DEF_LOOK as _DL
PEPE = dict(_DL); PEPE.update(hat="fedora", hat_col=(60, 50, 44), shirt=(255, 196, 40), shirt_d=(220, 160, 20), pants=(60, 60, 72),
                              lapels=(236, 176, 30), tie=(206, 50, 40), collar=(255, 255, 255), mustache=True, hair=(60, 40, 30), belt=None, boot=(40, 30, 26))
def pepe_lupa(c, h):
    x, y = h; c.cap((x, y), (x + 40, y - 60), 14, (80, 56, 36)); c.circ(x + 62, y - 96, 46, (50, 50, 56)); c.circ(x + 62, y - 96, 36, (200, 230, 245)); c.circ(x + 50, y - 108, 10, (255, 255, 255))
def pepe_sello(c, h):
    x, y = h; c.rect((x - 34, y - 20, x + 34, y + 10), (206, 50, 40), 6); c.cap((x, y - 20), (x, y - 70), 18, (110, 76, 50)); c.circ(x, y - 78, 22, (110, 76, 50))
