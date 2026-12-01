"""Motor de animación PASÓ DE VERDAD: estilo papel recortado, 1080x1920, 30 fps."""
import json, math, os, random, re, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops

W, H, FPS = 1080, 1920, 30
FONT_ANTON = "/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf"
FONT_ARCH = "/usr/share/fonts/truetype/google-fonts/ofl/archivoblack/ArchivoBlack-Regular.ttf"
if not os.path.exists(FONT_ARCH):
    import glob
    FONT_ARCH = glob.glob("/usr/share/fonts/truetype/google-fonts/ofl/archivoblack/*.ttf")[0]
YELLOW = (255, 205, 0)
INK = (30, 26, 24)
_font_cache = {}


def font(path, size):
    k = (path, size)
    if k not in _font_cache:
        _font_cache[k] = ImageFont.truetype(path, size)
    return _font_cache[k]


# ---------------------------------------------------------------- easing
def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))


def ease_out_back(x, s=1.70158):
    x = clamp(x) - 1
    return x * x * ((s + 1) * x + s) + 1


def ease_in_out(x):
    x = clamp(x)
    return 0.5 - 0.5 * math.cos(math.pi * x)


def ease_out(x):
    x = clamp(x)
    return 1 - (1 - x) ** 3


# ---------------------------------------------------------------- textures
def paper_texture(w, h, color, seed=1, strength=10):
    rng = np.random.default_rng(seed)
    base = np.ones((h, w, 3), np.float32) * np.array(color, np.float32)
    fine = rng.normal(0, 1, (h, w, 1)).astype(np.float32)
    small = rng.normal(0, 1, (h // 24 + 2, w // 24 + 2)).astype(np.float32)
    blot = np.array(Image.fromarray(((small - small.min()) / (np.ptp(small) + 1e-6) * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), np.float32) / 255 - 0.5
    base += fine * strength * 0.35 + blot[..., None] * strength * 1.6
    # fibras
    img = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8))
    d = ImageDraw.Draw(img)
    for _ in range(int(w * h / 9000)):
        x, y = rng.integers(0, w), rng.integers(0, h)
        L = rng.integers(6, 22)
        a = rng.uniform(0, math.pi)
        c = tuple(int(v) for v in np.clip(np.array(color) + rng.normal(0, 14), 0, 255))
        d.line([(x, y), (x + L * math.cos(a), y + L * math.sin(a))], fill=c, width=1)
    return img.convert("RGBA")


def vgrad(w, h, top, bottom):
    t = np.linspace(0, 1, h, dtype=np.float32)[:, None, None]
    arr = np.array(top, np.float32) * (1 - t) + np.array(bottom, np.float32) * t
    arr = np.repeat(arr, w, axis=1)
    return Image.fromarray(arr.astype(np.uint8)).convert("RGBA")


def textured(img, seed=3, amount=10):
    """añade grano de papel a un RGBA"""
    a = np.array(img).astype(np.int16)
    rng = np.random.default_rng(seed)
    n = rng.normal(0, amount * 0.5, a.shape[:2]).astype(np.int16)
    for c in range(3):
        a[..., c] = np.clip(a[..., c] + n, 0, 255)
    return Image.fromarray(a.astype(np.uint8), "RGBA")


# ---------------------------------------------------------------- sprites
class Sprite:
    def __init__(self, img, ax=0.5, ay=0.5):
        self.img = img
        self.ax, self.ay = ax, ay

    @property
    def size(self):
        return self.img.size


def jitter_poly(pts, amt=2.0, seed=0):
    rng = random.Random(seed)
    out = []
    for i in range(len(pts)):
        x0, y0 = pts[i]
        x1, y1 = pts[(i + 1) % len(pts)]
        out.append((x0 + rng.uniform(-amt, amt), y0 + rng.uniform(-amt, amt)))
        seg = math.hypot(x1 - x0, y1 - y0)
        n = int(seg / 28)
        for k in range(1, n):
            t = k / n
            out.append((x0 + (x1 - x0) * t + rng.uniform(-amt, amt), y0 + (y1 - y0) * t + rng.uniform(-amt, amt)))
    return out


def ellipse_pts(cx, cy, rx, ry, n=48, a0=0, a1=2 * math.pi):
    return [(cx + rx * math.cos(a0 + (a1 - a0) * i / n), cy + ry * math.sin(a0 + (a1 - a0) * i / n)) for i in range(n + (0 if a1 - a0 >= 2 * math.pi - 1e-6 else 1))]


class Canvas:
    """lienzo para construir un sprite de papel recortado capa a capa"""

    def __init__(self, w, h, pad=30):
        self.pad = pad
        self.w, self.h = w, h
        self.img = Image.new("RGBA", (w + 2 * pad, h + 2 * pad), (0, 0, 0, 0))
        self.seed = 0

    def P(self, pts):
        return [(x + self.pad, y + self.pad) for x, y in pts]

    def layer(self, pts, color, jit=1.6, shadow=True, outline=None, width=0):
        self.seed += 1
        pts = jitter_poly(self.P(pts), jit, self.seed) if jit else self.P(pts)
        lay = Image.new("RGBA", self.img.size, (0, 0, 0, 0))
        d = ImageDraw.Draw(lay)
        d.polygon(pts, fill=tuple(color) + ((255,) if len(color) == 3 else ()))
        if outline:
            d.line(pts + [pts[0]], fill=outline, width=width, joint="curve")
        if shadow:
            sh = lay.split()[3].filter(ImageFilter.GaussianBlur(4))
            shimg = Image.new("RGBA", self.img.size, (0, 0, 0, 0))
            shimg.putalpha(sh.point(lambda v: int(v * 0.38)))
            self.img.alpha_composite(shimg, (3, 5))
        self.img.alpha_composite(textured(lay, self.seed, 9))
        return self

    def rect(self, x0, y0, x1, y1, color, **kw):
        return self.layer([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], color, **kw)

    def ell(self, cx, cy, rx, ry, color, **kw):
        return self.layer(ellipse_pts(cx, cy, rx, ry), color, **kw)

    def line(self, pts, color, width=6):
        d = ImageDraw.Draw(self.img)
        d.line(self.P(pts), fill=color, width=width, joint="curve")
        return self

    def text(self, xy, s, size, color=INK, fnt=None, anchor="mm", stroke=0, stroke_fill=None, rot=0):
        f = font(fnt or FONT_ANTON, size)
        if rot:
            tmp = Image.new("RGBA", self.img.size, (0, 0, 0, 0))
            ImageDraw.Draw(tmp).text((xy[0] + self.pad, xy[1] + self.pad), s, font=f, fill=color, anchor=anchor, stroke_width=stroke, stroke_fill=stroke_fill)
            tmp = tmp.rotate(rot, center=(xy[0] + self.pad, xy[1] + self.pad), resample=Image.BICUBIC)
            self.img.alpha_composite(tmp)
        else:
            ImageDraw.Draw(self.img).text((xy[0] + self.pad, xy[1] + self.pad), s, font=f, fill=color, anchor=anchor, stroke_width=stroke, stroke_fill=stroke_fill)
        return self

    def sprite(self, ax=0.5, ay=0.5):
        bb = self.img.getbbox() or (0, 0, 1, 1)
        im = self.img.crop(bb)
        # anchor en coords del lienzo original
        axp = (self.pad + ax * self.w - bb[0]) / im.width
        ayp = (self.pad + ay * self.h - bb[1]) / im.height
        return Sprite(im, axp, ayp)


def paste(frame, spr, x, y, scale=1.0, rot=0.0, alpha=1.0):
    if alpha <= 0.01 or scale <= 0.01:
        return
    im = spr.img
    ax, ay = spr.ax * im.width, spr.ay * im.height
    if abs(scale - 1) > 0.003:
        nw, nh = max(1, int(im.width * scale)), max(1, int(im.height * scale))
        im = im.resize((nw, nh), Image.BILINEAR)
        ax, ay = ax * scale, ay * scale
    if abs(rot) > 0.05:
        # rotar alrededor del ancla
        w0, h0 = im.size
        big = max(w0, h0) * 2 + 4
        tmp = Image.new("RGBA", (int(big), int(big)), (0, 0, 0, 0))
        ox, oy = int(big / 2 - ax), int(big / 2 - ay)
        tmp.paste(im, (ox, oy))
        tmp = tmp.rotate(rot, resample=Image.BICUBIC, center=(big / 2, big / 2))
        bb = tmp.getbbox()
        if not bb:
            return
        im = tmp.crop(bb)
        ax, ay = big / 2 - bb[0], big / 2 - bb[1]
    if alpha < 0.999:
        a = im.split()[3].point(lambda v: int(v * alpha))
        im = im.copy()
        im.putalpha(a)
    px, py = int(round(x - ax)), int(round(y - ay))
    # recorte a pantalla
    x0, y0 = max(0, px), max(0, py)
    x1, y1 = min(frame.width, px + im.width), min(frame.height, py + im.height)
    if x1 <= x0 or y1 <= y0:
        return
    if (x0, y0, x1, y1) != (px, py, px + im.width, py + im.height):
        im = im.crop((x0 - px, y0 - py, x1 - px, y1 - py))
    frame.alpha_composite(im, (x0, y0))


# ---------------------------------------------------------------- Pepe Verdad
def build_pepe(s=1.0):
    """detective de papel con gabardina amarilla. devuelve dict de partes con pivotes"""
    parts = {}
    # piernas
    c = Canvas(int(150 * s), int(170 * s))
    c.rect(20 * s, 0, 62 * s, 150 * s, (52, 46, 58)).rect(88 * s, 0, 130 * s, 150 * s, (52, 46, 58))
    c.layer([(8 * s, 140 * s), (70 * s, 140 * s), (74 * s, 168 * s), (4 * s, 168 * s)], (28, 24, 22))
    c.layer([(80 * s, 140 * s), (142 * s, 140 * s), (146 * s, 168 * s), (76 * s, 168 * s)], (28, 24, 22))
    parts["legs"] = c.sprite(0.5, 0.0)
    # cuerpo / gabardina
    c = Canvas(int(260 * s), int(300 * s))
    coat = (246, 196, 30)
    c.layer([(70 * s, 0), (190 * s, 0), (238 * s, 290 * s), (22 * s, 290 * s)], coat)
    c.layer([(70 * s, 0), (130 * s, 0), (130 * s, 290 * s), (40 * s, 290 * s)], (232, 178, 20), shadow=False)
    c.layer([(96 * s, 0), (164 * s, 0), (130 * s, 90 * s)], (250, 246, 236))  # camisa
    c.layer([(122 * s, 10 * s), (138 * s, 10 * s), (142 * s, 80 * s), (130 * s, 96 * s), (118 * s, 80 * s)], (180, 30, 40))  # corbata
    c.layer([(70 * s, 0), (112 * s, 0), (130 * s, 110 * s), (84 * s, 80 * s)], (255, 214, 60))  # solapa
    c.layer([(190 * s, 0), (148 * s, 0), (130 * s, 110 * s), (176 * s, 80 * s)], (255, 214, 60))
    c.rect(40 * s, 150 * s, 220 * s, 172 * s, (150, 100, 20))  # cinturón
    c.rect(118 * s, 146 * s, 142 * s, 176 * s, (240, 220, 150))
    for yy in (200, 240):
        c.ell(104 * s, yy * s, 7 * s, 7 * s, (120, 80, 10), shadow=False)
    parts["body"] = c.sprite(0.5, 1.0)
    # cabeza
    c = Canvas(int(200 * s), int(210 * s))
    c.ell(100 * s, 120 * s, 78 * s, 82 * s, (247, 214, 180))
    c.ell(28 * s, 124 * s, 14 * s, 20 * s, (240, 200, 165))
    c.ell(172 * s, 124 * s, 14 * s, 20 * s, (240, 200, 165))
    c.ell(102 * s, 140 * s, 16 * s, 12 * s, (236, 180, 150))  # nariz
    c.ell(52 * s, 150 * s, 14 * s, 9 * s, (250, 170, 160), shadow=False)
    c.ell(152 * s, 150 * s, 14 * s, 9 * s, (250, 170, 160), shadow=False)
    c.line([(80 * s, 172 * s), (100 * s, 180 * s), (124 * s, 172 * s)], INK, int(5 * s))
    parts["head"] = c.sprite(0.5, 0.95)
    # ojos (abiertos / cerrados)
    c = Canvas(int(120 * s), int(40 * s))
    c.ell(22 * s, 20 * s, 12 * s, 15 * s, INK, shadow=False).ell(98 * s, 20 * s, 12 * s, 15 * s, INK, shadow=False)
    c.ell(26 * s, 14 * s, 4 * s, 4 * s, (255, 255, 255), shadow=False, jit=0).ell(102 * s, 14 * s, 4 * s, 4 * s, (255, 255, 255), shadow=False, jit=0)
    parts["eyes"] = c.sprite(0.5, 0.5)
    c = Canvas(int(120 * s), int(40 * s))
    c.line([(10 * s, 22 * s), (34 * s, 22 * s)], INK, int(5 * s)).line([(86 * s, 22 * s), (110 * s, 22 * s)], INK, int(5 * s))
    parts["eyes_closed"] = c.sprite(0.5, 0.5)
    # sombrero
    c = Canvas(int(250 * s), int(110 * s))
    c.layer([(0, 80 * s), (250 * s, 80 * s), (230 * s, 100 * s), (20 * s, 100 * s)], (110, 72, 40))
    c.layer([(50 * s, 84 * s), (60 * s, 10 * s), (125 * s, 0), (190 * s, 10 * s), (200 * s, 84 * s)], (126, 84, 48))
    c.rect(52 * s, 58 * s, 198 * s, 80 * s, (40, 30, 26))
    parts["hat"] = c.sprite(0.5, 0.85)
    # brazo derecho con lupa
    c = Canvas(int(220 * s), int(80 * s))
    c.layer([(0, 10 * s), (130 * s, 0), (136 * s, 50 * s), (0, 58 * s)], (238, 186, 24))
    c.ell(150 * s, 30 * s, 22 * s, 22 * s, (247, 214, 180))
    c.rect(168 * s, 22 * s, 200 * s, 38 * s, (90, 60, 30))
    parts["arm_r"] = c.sprite(0.03, 0.4)
    c = Canvas(int(130 * s), int(130 * s))
    c.ell(65 * s, 65 * s, 58 * s, 58 * s, (60, 50, 50))
    c.ell(65 * s, 65 * s, 46 * s, 46 * s, (200, 235, 250))
    c.layer(ellipse_pts(55 * s, 55 * s, 26 * s, 26 * s, 20, math.pi * 1.05, math.pi * 1.6) + [(55 * s, 55 * s)], (255, 255, 255), shadow=False, jit=0)
    parts["lens"] = c.sprite(0.5, 0.5)
    # brazo izquierdo
    c = Canvas(int(170 * s), int(70 * s))
    c.layer([(170 * s, 10 * s), (40 * s, 0), (34 * s, 50 * s), (170 * s, 58 * s)], (238, 186, 24))
    c.ell(22 * s, 28 * s, 22 * s, 22 * s, (247, 214, 180))
    parts["arm_l"] = c.sprite(0.97, 0.4)
    return parts


class Pepe:
    def __init__(self, s=1.0):
        self.s = s
        self.p = build_pepe(s)

    def draw(self, frame, x, y, t, mood="talk", scale=1.0, flip=False, wave=0.0, point=0.0):
        """x,y = pies. mood: talk|think|point|shock"""
        s = self.s * scale
        sc = scale
        bob = math.sin(t * 2 * math.pi * 1.6) * 5 * s
        lean = math.sin(t * 2 * math.pi * 0.7) * 2.5
        if mood == "shock":
            bob += abs(math.sin(t * 18)) * 6 * s
        hipy = y - 150 * s
        paste(frame, self.p["legs"], x, hipy, sc)
        # brazo izquierdo (detrás)
        sh_y = hipy - 260 * s
        la = -20 + math.sin(t * 3.1) * 8 + (40 if mood == "shock" else 0)
        paste(frame, self.p["arm_l"], x - 70 * s, sh_y + bob + 30 * s, sc, rot=-la)
        paste(frame, self.p["body"], x, hipy + 10 * s + bob * 0.4, sc, rot=lean)
        # brazo derecho con lupa
        if mood == "point":
            ra = 25 + math.sin(t * 4) * 4
        elif mood == "think":
            ra = 70 + math.sin(t * 2) * 5
        elif mood == "shock":
            ra = 60 + math.sin(t * 9) * 10
        else:
            ra = 20 + math.sin(t * 2.4) * 18 + wave * math.sin(t * 12) * 20
        rx, ry = x + 70 * s, sh_y + bob + 30 * s
        paste(frame, self.p["arm_r"], rx, ry, sc, rot=ra)
        ang = math.radians(ra)
        L = 190 * s
        lx, ly = rx + L * math.cos(ang), ry - L * math.sin(ang)
        paste(frame, self.p["lens"], lx + 28 * s * math.cos(ang), ly - 28 * s * math.sin(ang), sc)
        # cabeza
        hx, hy = x + lean * 2, sh_y + 28 * s + bob
        tilt = math.sin(t * 2 * math.pi * 0.9) * 5 + (8 if mood == "think" else 0)
        paste(frame, self.p["head"], hx, hy, sc, rot=tilt)
        blink = (t % 3.7) < 0.12
        ey = hy - 85 * s
        paste(frame, self.p["eyes_closed" if blink else "eyes"], hx + math.sin(math.radians(-tilt)) * 85 * s, ey, sc * (1.25 if mood == "shock" else 1), rot=tilt)
        paste(frame, self.p["hat"], hx + math.sin(math.radians(-tilt)) * 150 * s, hy - 150 * s + (-14 * s if mood == "shock" else 0), sc, rot=tilt)


# ---------------------------------------------------------------- subtítulos
def norm(w):
    return re.sub(r"[^\wáéíóúüñ]", "", w.lower())


def build_tokens(words, replacements, tempo):
    """words: lista de dicts (text,start,end,type). replacements: lista de (frase_normalizada, texto_mostrar)"""
    ws = [w for w in words if w.get("type", "word") == "word"]
    toks = []
    i = 0
    reps = [(r.split(), d) for r, d in replacements]
    while i < len(ws):
        hit = None
        for rw, disp in reps:
            n = len(rw)
            if [norm(x["text"]) for x in ws[i:i + n]] == rw:
                hit = (n, disp)
                break
        if hit:
            n, disp = hit
            last = ws[i + n - 1]["text"]
            punct = re.findall(r"[\.\,\?\!…:;]+$", last)
            toks.append({"t": disp + (punct[0] if punct else ""), "s": ws[i]["start"] / tempo, "e": ws[i + n - 1]["end"] / tempo})
            i += n
        else:
            toks.append({"t": ws[i]["text"], "s": ws[i]["start"] / tempo, "e": ws[i]["end"] / tempo})
            i += 1
    return toks


def chunk_tokens(toks, maxw=3, maxc=17):
    chunks, cur = [], []
    for tk in toks:
        clean = tk["t"]
        if cur and (len(cur) >= maxw or sum(len(c["t"]) + 1 for c in cur) + len(clean) > maxc):
            chunks.append(cur)
            cur = []
        cur.append(tk)
        if re.search(r"[\.\?\!…:]$", clean):
            chunks.append(cur)
            cur = []
    if cur:
        chunks.append(cur)
    out = []
    for i, c in enumerate(chunks):
        st = c[0]["s"] - 0.05
        en = chunks[i + 1][0]["s"] - 0.05 if i + 1 < len(chunks) else c[-1]["e"] + 0.6
        en = min(en, c[-1]["e"] + 0.9)
        out.append({"toks": c, "s": st, "e": en})
    return out


class Subs:
    def __init__(self, chunks, y=560, size=104):
        self.chunks = chunks
        self.y = y
        self.size = size
        self.cache = {}

    def word_img(self, txt, active):
        k = (txt, active)
        if k not in self.cache:
            f = font(FONT_ANTON, self.size)
            txt_u = txt.upper()
            bb = f.getbbox(txt_u, stroke_width=10)
            im = Image.new("RGBA", (bb[2] - bb[0] + 18, bb[3] - bb[1] + 18), (0, 0, 0, 0))
            d = ImageDraw.Draw(im)
            # sombra
            d.text((12 - bb[0] + 5, 12 - bb[1] + 7), txt_u, font=f, fill=(0, 0, 0, 120), stroke_width=10, stroke_fill=(0, 0, 0, 120))
            d.text((12 - bb[0], 12 - bb[1]), txt_u, font=f, fill=YELLOW if active else (255, 255, 255), stroke_width=10, stroke_fill=(15, 12, 10))
            self.cache[k] = im
        return self.cache[k]

    def draw(self, frame, t):
        for ch in self.chunks:
            if ch["s"] <= t < ch["e"]:
                vis = [tk for tk in ch["toks"] if tk["s"] - 0.04 <= t]
                if not vis:
                    return
                imgs = []
                for tk in vis:
                    active = tk["s"] - 0.04 <= t < (tk["e"] + 0.05) or tk is vis[-1]
                    imgs.append((tk, self.word_img(tk["t"], active)))
                gap = 6
                totw = sum(im.width for _, im in imgs) + gap * (len(imgs) - 1)
                # si no cabe, escala
                sc = min(1.0, (W - 80) / max(1, totw))
                x = (W - totw * sc) / 2
                for tk, im in imgs:
                    pop = ease_out_back((t - tk["s"]) / 0.16, 2.2)
                    s2 = sc * (0.75 + 0.25 * pop)
                    paste(frame, Sprite(im, 0.5, 0.5), x + im.width * sc / 2, self.y, s2)
                    x += (im.width + gap) * sc
                return


# ---------------------------------------------------------------- UI de marca
def build_chip(text, bg=YELLOW, fg=INK, size=46):
    f = font(FONT_ANTON, size)
    bb = f.getbbox(text)
    w, h = bb[2] - bb[0] + 60, bb[3] - bb[1] + 34
    c = Canvas(w, h, pad=14)
    c.rect(0, 0, w, h, bg)
    c.text((w / 2, h / 2), text, size, fg)
    return c.sprite()


def build_logo(size=120):
    c = Canvas(size, size, pad=14)
    c.ell(size / 2, size / 2, size / 2, size / 2, YELLOW)
    c.ell(size / 2, size / 2, size / 2 - 8, size / 2 - 8, (255, 220, 40), shadow=False)
    c.text((size / 2, size / 2 + 2), "PV", int(size * 0.55), INK)
    return c.sprite()


def build_stamp(text, color=(205, 30, 40), size=150, rot=-12):
    f = font(FONT_ANTON, size)
    bb = f.getbbox(text)
    w, h = bb[2] - bb[0] + 80, bb[3] - bb[1] + 60
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([6, 6, w - 6, h - 6], 18, outline=color + (255,), width=12)
    d.text((w / 2, h / 2), text, font=f, fill=color + (255,), anchor="mm")
    # textura de sello: agujeros
    a = np.array(im)
    rng = np.random.default_rng(7)
    mask = rng.random(a.shape[:2]) < 0.10
    a[..., 3][mask] = (a[..., 3][mask] * 0.25).astype(np.uint8)
    im = Image.fromarray(a).rotate(rot, expand=True, resample=Image.BICUBIC)
    return Sprite(im)


# ---------------------------------------------------------------- escena
class Element:
    def __init__(self, spr, x, y, t0, t1=1e9, pop=True, bob=0.0, rot=0.0, wobble=0.0, path=None, scale=1.0, fade=0.25, slide=None, spin=0.0):
        self.spr, self.x, self.y, self.t0, self.t1 = spr, x, y, t0, t1
        self.pop, self.bob, self.rot, self.wobble, self.path, self.scale, self.fade, self.slide, self.spin = pop, bob, rot, wobble, path, scale, fade, slide, spin

    def draw(self, frame, t):
        if t < self.t0 or t > self.t1 + self.fade:
            return
        lt = t - self.t0
        x, y = self.x, self.y
        if self.path:
            x, y = self.path(lt)
        sc = self.scale
        alpha = 1.0
        if self.pop:
            sc *= 0.2 + 0.8 * ease_out_back(lt / 0.35, 2.0)
            alpha = clamp(lt / 0.12)
        if self.slide:
            dx, dy = self.slide
            k = 1 - ease_out(lt / 0.45)
            x += dx * k
            y += dy * k
            alpha = min(alpha, clamp(lt / 0.15))
        if t > self.t1:
            alpha *= 1 - clamp((t - self.t1) / self.fade)
        y += math.sin(lt * 2.2 + self.x * 0.01) * self.bob
        r = self.rot + math.sin(lt * 1.7 + self.y * 0.01) * self.wobble + self.spin * lt
        paste(frame, self.spr, x, y, sc, r, alpha)


class Scene:
    def __init__(self, t0, t1, bg, elements=None, pepe=None, extra=None, cam=(0, 0, 0, -40)):
        """bg: imagen RGBA más grande que la pantalla (para paneo); cam=(x0,y0,x1,y1) desplazamiento"""
        self.t0, self.t1, self.bg = t0, t1, bg
        self.elements = elements or []
        self.pepe = pepe  # dict(x,y,mood,scale,t0,t1)
        self.extra = extra  # función(frame, t_global, t_local)
        self.cam = cam

    def render(self, t, pepe_obj):
        lt = t - self.t0
        dur = max(0.01, self.t1 - self.t0)
        k = ease_in_out(lt / dur)
        cx = self.cam[0] + (self.cam[2] - self.cam[0]) * k
        cy = self.cam[1] + (self.cam[3] - self.cam[1]) * k
        bw, bh = self.bg.size
        ox = int((bw - W) / 2 + cx)
        oy = int((bh - H) / 2 + cy)
        frame = self.bg.crop((ox, oy, ox + W, oy + H))
        if self.extra and getattr(self.extra, "under", False):
            self.extra(frame, t, lt)
        for e in self.elements:
            e.draw(frame, t)
        if self.extra and not getattr(self.extra, "under", False):
            self.extra(frame, t, lt)
        if self.pepe and pepe_obj:
            p = self.pepe
            if p.get("t0", self.t0) <= t <= p.get("t1", 1e9):
                plt = t - p.get("t0", self.t0)
                ent = ease_out_back(plt / 0.45, 1.6)
                px = p["x"] + (1 - ent) * p.get("from_dx", 420)
                pepe_obj.draw(frame, px, p["y"], t, p.get("mood", "talk"), p.get("scale", 1.0))
        return frame


def bigbg(top, bottom, seed=1, tex=8, margin=160):
    g = vgrad(W + margin, H + margin, top, bottom)
    tx = paper_texture(W + margin, H + margin, (128, 128, 128), seed, tex)
    a = np.array(g).astype(np.int16)
    b = np.array(tx).astype(np.int16) - 128
    a[..., :3] = np.clip(a[..., :3] + b[..., :3], 0, 255)
    return Image.fromarray(a.astype(np.uint8), "RGBA")


# ---------------------------------------------------------------- render
def render_video(name, scenes, subs, duration, outdir, chip=None, pepe_scale=1.0, transitions=None, overlay=None):
    pepe = Pepe(pepe_scale)
    logo = build_logo(110)
    chip_spr = build_chip(chip) if chip else None
    nframes = int(math.ceil(duration * FPS))
    os.makedirs(outdir, exist_ok=True)
    tmp = os.path.join(outdir, f"{name}_video.tmp.mp4")
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
           "-c:v", "libx264", "-preset", "veryfast", "-crf", "19", "-pix_fmt", "yuv420p", tmp]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    sc_i = 0
    for fi in range(nframes):
        t = fi / FPS
        while sc_i + 1 < len(scenes) and t >= scenes[sc_i + 1].t0:
            sc_i += 1
        sc = scenes[sc_i]
        frame = sc.render(t, pepe)
        # transición: barrido de papel al cambiar de escena
        if sc_i > 0:
            lt = t - sc.t0
            if lt < 0.28:
                prev = scenes[sc_i - 1].render(t, pepe)
                k = ease_in_out(lt / 0.28)
                cut = int(W * k)
                prev = prev.crop((cut, 0, W, H))
                frame.alpha_composite(prev, (cut, 0)) if False else None
                frame.paste(prev, (cut, 0))
                # borde rasgado
                d = ImageDraw.Draw(frame)
                rng = random.Random(fi)
                pts = [(cut + rng.uniform(-10, 10), yy) for yy in range(0, H + 40, 40)]
                d.line(pts, fill=(250, 246, 236), width=14)
        if overlay:
            overlay(frame, t)
        # UI
        paste(frame, logo, 84, 150, 1.0)
        if chip_spr:
            paste(frame, chip_spr, W / 2 + 40, 150, 1.0, rot=-2)
        subs.draw(frame, t)
        # barra de progreso
        d = ImageDraw.Draw(frame)
        d.rectangle([0, 0, W, 12], fill=(0, 0, 0))
        d.rectangle([0, 0, int(W * t / duration), 12], fill=YELLOW)
        p.stdin.write(frame.convert("RGB").tobytes())
        if fi % 300 == 0:
            print(name, fi, "/", nframes, flush=True)
    p.stdin.close()
    p.wait()
    if p.returncode == 0:
        os.replace(tmp, os.path.join(outdir, f"{name}_video.mp4"))
    return p.returncode


def render_still(scenes, subs, t, chip=None, pepe_scale=1.0, overlay=None):
    pepe = Pepe(pepe_scale)
    sc = [s for s in scenes if s.t0 <= t][-1]
    frame = sc.render(t, pepe)
    if overlay:
        overlay(frame, t)
    paste(frame, build_logo(110), 84, 150)
    if chip:
        paste(frame, build_chip(chip), W / 2 + 40, 150, rot=-2)
    subs.draw(frame, t)
    return frame
