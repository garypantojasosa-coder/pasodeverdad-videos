"""Piezas comunes de canal: gancho en pantalla (1,5 s) y cierre con PEPE VERDAD."""
import math
from PIL import Image, ImageDraw
from engine import *
from chars import mk, idle, walk, draw_fig
from props import PEPE, pepe_lupa, pepe_sello

# ------------------------------------------------------------------ gancho en pantalla (se dibuja DESPUÉS de la cámara, ver render.py)
def hook_overlay(img, t, hook, T=1.6):
    """hook = dict(lines=[...], hl=[palabras amarillas], series="SOBREVIVIÓ A LO IMPOSIBLE #1")."""
    if t > T + .25: return
    a = 1.0 if t < T else max(0., 1 - (t - T)/.25)
    k = back(clamp(t/.22)) if t < T else 1.0
    if hook.get("top"): k = 1.0  # visible desde el fotograma 1
    put(img, _hook_spr(tuple(hook["lines"]), tuple(h.lower() for h in hook.get("hl", [])), hook.get("series", ""), hook.get("top", False)), W/2, H/2, sc=max(.02, k), alpha=a)

@cached
def _hook_spr(lines, hl, series, top=False):
    """top=True (desde 29-11): texto arriba, sin banda oscura sobre la escena, para no tapar la imagen del gancho."""
    ov = Image.new("RGBA", (W, H)); d = ImageDraw.Draw(ov)
    y0 = 330 if top else 760; sizes = []
    for ln in lines:
        s = 118 if top else 136
        while d.textlength(ln, font=anton(s)) > W - 110: s -= 4
        sizes.append(s)
    hh = sum(int(s*1.12) for s in sizes)
    for y in (range(0, y0 + hh + 60) if top else range(y0 - 170, y0 + hh + 80)):
        if top: d.line((0, y, W, y), fill=(10, 10, 20, int(170*(1 - y/(y0 + hh + 60))**1.2))); continue
        u = (y - (y0 - 170))/(hh + 250); d.line((0, y, W, y), fill=(10, 10, 20, int(185*math.sin(math.pi*u)**.5)))
    if series:
        f = mont(42, "Black"); tw = d.textlength(series, font=f)
        d.rounded_rectangle((W/2 - tw/2 - 30, y0 - 120, W/2 + tw/2 + 30, y0 - 46), 37, fill=(206, 50, 40, 255))
        d.text((W/2, y0 - 83), series, font=f, fill=(255, 255, 255), anchor="mm")
    y = y0
    for ln, s in zip(lines, sizes):
        f = anton(s); x = (W - d.textlength(ln, font=f))/2
        for w_ in ln.split(" "):
            col = (255, 206, 40) if any(h in w_.lower() for h in hl) else (255, 255, 255)
            d.text((x, y), w_, font=f, fill=col, stroke_width=8, stroke_fill=(20, 20, 26)); x += d.textlength(w_ + " ", font=f)
        y += int(s*1.12)
    return ov

# ------------------------------------------------------------------ cierre con Pepe Verdad
def pepe_finale(img, c, lt, card=None, card_title=None, bg=((250, 222, 140), (246, 190, 90)), bubble="¡Sígueme para más!"):
    """último plano: Pepe entra por la derecha, estampa VERIFICADO sobre el expediente y pide que le sigan."""
    img.alpha_composite(grad(*bg))
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(14):  # rayos suaves
        a0 = i*2*math.pi/14 + lt*.15
        d.polygon([(540, 1250), (540 + math.cos(a0)*1600, 1250 + math.sin(a0)*1600), (540 + math.cos(a0 + .12)*1600, 1250 + math.sin(a0 + .12)*1600)], fill=(255, 255, 255, 40))
    d.rectangle((0, 1700, W, H), fill=(170, 120, 70, 255))
    # expediente
    put(img, _dossier(card_title or "CASO REAL"), 360, 1330, sc=pop(lt, .05)*1.0, rot=-4 + math.sin(lt*1.6)*1.5)
    if card is not None: put(img, card, 400, 1300, sc=pop(lt, .15)*.9, rot=-3)
    # Pepe entra
    tin, tst = .1, 1.0
    k = ease((lt - tin)/.8)
    x = lerp(1350, 850, k)
    if lt < tin + .8: p = mk(**walk(lt), t=lt, hand_f=pepe_sello)
    else:
        u = lt - tst
        up = clamp(1 - abs(u)/.25) if u < .25 else 0
        p = mk(**idle(lt), t=lt, mouth="grin" if lt > tst else "smile", hand_f=pepe_sello, af=(lerp(.9, 2.4, up), -.2) if lt < tst + .3 else (.3, -.1))
        if lt > tst + .6: p.update(mouth="talk" if (lt*6) % 1 < .5 and lt < tst + 1.6 else "grin", af=(2.8, .6), hand_f=pepe_sello)
    draw_fig(img, PEPE, p, x, 1820, sc=.95, flip=True)
    show_stamp(img, lt, tst, 360, 1330, "VERIFICADO")
    if abs(lt - tst) < 1/30 + .001: c.shake = 14
    else: c.shake = max(0, 14*(1 - (lt - tst)/.25)) if 0 < lt - tst < .25 else 0
    show_bubble(img, lt, tst + .45, bubble, 560, 830, size=66)
    c.cam = [1.02, 540, 1000]

FINSFX = lambda c: [(.1, "whoosh"), (.95, "stamp"), (1.45, "pop"), (1.5, "ding", .6)]

@cached
def _dossier(title):
    def dr(c):
        c.rect((0, 40, 600, 480), (214, 180, 110), 14); c.rect((0, 0, 220, 60), (214, 180, 110), 12)
        c.rect((40, 90, 560, 440), (250, 246, 232), 8)
        c.text((300, 150), title, anton(54), (30, 30, 36), anchor="mm")
        for i in range(5): c.rect((80, 210 + i*44, 520 if i % 2 else 440, 224 + i*44), (190, 186, 176))
    return paper_sprite(600, 480, dr)

# ------------------------------------------------------------------ cambios de plano dentro de un mismo plano (desde 30-11)
def cam_keys(c, lt, keys, drift=.015):
    """keys = [(t, zoom, x, y, modo), ...] en tiempo local. modo "cut" = corte seco a ese encuadre (con golpe de zoom),
    "move" = movimiento de cámara suave (0,7 s) desde el encuadre anterior. Entre claves, ligero empuje para que nada esté quieto."""
    cur = keys[0]; prev = keys[0]; tk = 0.0
    for k in keys:
        if lt >= k[0]: prev, cur, tk = cur, k, k[0]
    if len(cur) > 4 and cur[4] == "move" and lt - tk < .7:
        u = ease((lt - tk)/.7); z = lerp(prev[1], cur[1], u); x = lerp(prev[2], cur[2], u); y = lerp(prev[3], cur[3], u)
    else:
        z, x, y = cur[1], cur[2], cur[3]
    z *= 1 + drift*min(3, lt - tk)
    if len(cur) > 4 and cur[4] == "cut" and tk > 0: z += .06*math.exp(-(lt - tk)*9)
    c.cam = [max(1.0, z), x, y]
