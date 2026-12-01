"""Tanda del 02-12-2026: v5 Bermudas (¿PASÓ DE VERDAD?), v6 efecto Kohnstamm (PRUÉBALO AHORA),
v7 Beck Weathers parte 2/3 (SUPERVIVENCIA), v8 el doble de Montgomery (ESPÍAS)"""
from videos import *
from props2 import *

TEMPO.update({5: 1.08, 6: 1.05, 7: 1.05, 8: 1.08})
REPL.update({
    5: [("mil novecientos cuarenta y cinco", "1945"), ("mil novecientos sesenta y cuatro", "1964"),
        ("vínsent gádis", "VINCENT GADDIS"), ("lári kúshi", "LARRY KUSCHE"), ("lóids", "LLOYD'S")],
    6: [("óskar kónstam", "OSKAR KOHNSTAMM"), ("kónstam", "KOHNSTAMM"), ("mil novecientos quince", "1915"),
        ("veinte", "20"), ("quince", "15"), ("diez", "10"), ("cinco", "5"), ("cuatro", "4"), ("tres", "3"),
        ("dos", "2"), ("uno", "1"), ("treinta", "30")],
    7: [("mil novecientos noventa y seis", "1996"), ("bek uéders", "BECK WEATHERS"), ("uéders", "WEATHERS"),
        ("ocho mil", "8.000"), ("once", "11")],
    8: [("clífton yéims", "CLIFTON JAMES"), ("montgómeri", "MONTGOMERY"), ("yéims", "JAMES"),
        ("mil novecientos cuarenta y cuatro", "1944")],
})
CHIP.update({5: "¿PASÓ DE VERDAD?", 6: "PRUÉBALO AHORA", 7: "SUPERVIVENCIA · PARTE 2/3", 8: "ESPÍAS QUE ENGAÑARON A HITLER"})


def label(text, size=100, color=YELLOW, stroke=7):
    text = text.replace("«", '"').replace("»", '"')
    return big_text(text, size, color, stroke)


def fit_text(text, color=YELLOW, maxw=980, size=110, stroke=7):
    text = text.replace("«", '"').replace("»", '"')
    s = big_text(text, size, color, stroke)
    if s.img.width > maxw:
        s = big_text(text, int(size * maxw / s.img.width), color, stroke)
    return s


def sea_fx(level=1580, color=(30, 90, 140), amp=18, speed=1.4):
    def fx(frame, t, lt):
        d = ImageDraw.Draw(frame)
        pts = [(0, H)]
        for x in range(0, W + 40, 40):
            pts.append((x, level + amp * math.sin(x / 60 + t * speed * 2)))
        pts.append((W, H))
        d.polygon(pts, fill=color + (255,))
        pts2 = [(x, level + 40 + amp * 0.7 * math.sin(x / 50 - t * speed * 2.6)) for x in range(0, W + 40, 40)]
        d.line(pts2, fill=(200, 230, 250, 255), width=6)
    return fx


def combine(*fxs):
    def fx(frame, t, lt):
        for f in fxs:
            f(frame, t, lt)
    return fx


# ============================================================= VIDEO 5 · BERMUDAS
def video5():
    toks, dur, T = load(5)
    sfx = SFX()
    sky = bigbg((90, 150, 210), (170, 205, 235), 51)
    night = stars_on(bigbg((14, 22, 52), (36, 50, 96), 52), 140)
    purple = bigbg((70, 40, 110), (40, 24, 70), 53)
    storm = bigbg((40, 44, 60), (80, 86, 100), 54)
    paper = bigbg((236, 226, 200), (214, 200, 170), 55)
    red = bigbg((150, 30, 36), (90, 16, 22), 56)
    teal = bigbg((30, 110, 120), (16, 70, 80), 57)
    shp = ship(560)
    wp = warplane(380, label="")
    S = []
    # 1 · gancho
    t1 = T("pero pasó de verdad")
    S.append(Scene(0, t1, storm, [
        Element(fit_text("TRIÁNGULO DE LAS BERMUDAS", YELLOW, 980, 96), 540, 860, 0.0, pop=False),
        Element(shp, 0, 0, 0.0, pop=False, path=lambda lt: (560, 1500 + max(0, lt - 1.4) * 90), rot=0, wobble=3,
                ),
        Element(wp, 0, 0, 0.0, pop=False, path=lambda lt: (180 + lt * 260, 1000 + max(0, lt - 1.8) ** 2 * 120), rot=-8),
        Element(fit_text("¡DESAPARECEN SIN RASTRO!", WHITE, 960, 92), 540, 1060, T("sin dejar")),
        Element(bolt(300), 860, 1180, 0.5, t1=0.75, pop=False, fade=0.05),
        Element(bolt(260), 260, 1150, 2.6, t1=2.85, pop=False, fade=0.05),
    ], extra=sea_fx(1580, (30, 70, 110), 26, 2.0)))
    sfx += [("thud", 0.5), ("thud", 2.6), ("pop", T("sin dejar"))]
    # 2
    t2 = T("la leyenda dice")
    S.append(Scene(t1, t2, purple, [
        Element(qmark(380), 300, 1180, t1 + 0.05, wobble=6),
        Element(label("¿PASÓ DE VERDAD?", 120), 540, 860, t1 + 0.1),
        Element(fit_text("VAMOS A COMPROBARLO", WHITE, 900, 92), 540, 1500, T("vamos a comprobarlo")),
    ], pepe=dict(x=780, y=1800, mood="think", scale=1.0)))
    sfx += [("pop", t1 + 0.1), ("pop", T("vamos a comprobarlo"))]
    # 3
    t3 = T("el caso más famoso")
    S.append(Scene(t2, t3, teal, [
        Element(triangle_map(), 540, 1260, t2 + 0.05, scale=0.95),
        Element(label("ZONA «MALDITA»", 120, RED), 540, 860, T("zona maldita")),
    ], cam=(0, 30, 0, -30)))
    sfx += [("paper", t2 + 0.05), ("thud", T("zona maldita"))]
    # 4 · Vuelo 19
    t4 = T("y el avión que sale")
    tv = T("nunca vuelven")
    planes = []
    for k in range(5):
        dx, dy = (k % 3) * 150 - 150, (k // 3) * 130 + k * 20
        planes.append(Element(wp, 0, 0, t3 + 0.05, t1=tv, pop=False,
                              path=lambda lt, dx=dx, dy=dy: (-200 + lt * 230 + dx, 1250 + dy - lt * 25), scale=0.62, wobble=1.5))
    S.append(Scene(t3, t4, sky, planes + [
        Element(calendar(1945), 200, 900, T("mil novecientos cuarenta y cinco"), scale=0.7),
        Element(label("5 AVIONES", 120, YELLOW), 680, 900, T("cinco aviones")),
        Element(sign("FLORIDA", 380, 130), 820, 1720, T("despegan de"), slide=(300, 0)),
        Element(fit_text("…Y NUNCA VUELVEN", RED, 900, 110), 540, 1180, tv),
    ]))
    sfx += [("pop", T("mil novecientos cuarenta y cinco")), ("pop", T("cinco aviones")), ("pop", T("despegan de")), ("thud", tv)]
    # 5 · avión de rescate
    t5 = T("ahora la verdad")
    td = T("también desaparece")
    big = warplane(720, (60, 80, 120))
    S.append(Scene(t4, t5, night, [
        Element(big, 0, 0, t4, t1=td + 0.2, pop=False, path=lambda lt: (160 + lt * 220, 1200), wobble=1.2),
        Element(label("RESCATE", 90, WHITE), 540, 900, t4 + 0.3),
        Element(fit_text("¡TAMBIÉN DESAPARECE!", YELLOW, 960, 110), 540, 1500, td),
    ], extra=sea_fx(1700, (16, 40, 70), 20, 1.2)))
    sfx += [("whoosh", t4 + 0.1), ("thud", td)]
    # 6
    t6 = T("el nombre se lo")
    S.append(Scene(t5, t6, red, [Element(label("AHORA, LA VERDAD", 130), 540, 900, t5 + 0.05)],
                   pepe=dict(x=540, y=1800, mood="point", scale=1.05)))
    sfx += [("ding", t5 + 0.05)]
    # 7 · Gaddis 1964
    t7 = T("un bibliotecario")
    S.append(Scene(t6, t7, paper, [
        Element(magazine("ARGOSY", ["EL TRIÁNGULO", "MORTAL"], "1964"), 400, 1300, t6 + 0.05, rot=-4, scale=0.95),
        Element(build_stamp("NOMBRE INVENTADO", size=90), 420, 1250, T("se lo inventó")),
        Element(calendar(1964, (30, 70, 150)), 870, 1680, T("mil novecientos sesenta"), scale=0.7, rot=6),
        Element(fit_text("UN ESCRITOR DE REVISTAS", INK, 960, 84, 0), 540, 860, T("un escritor")),
    ]))
    sfx += [("paper", t6 + 0.05), ("thud", T("se lo inventó")), ("pop", T("un escritor")), ("pop", T("mil novecientos sesenta"))]
    # 8 · Kusche
    t8 = T("muchos barcos")
    S.append(Scene(t7, t8, paper, [
        Element(librarian(), 320, 1860, t7 + 0.05, scale=1.4),
        Element(book(("EL MISTERIO", "RESUELTO"), "1975"), 770, 1350, t7 + 0.4, rot=5, scale=0.85),
        Element(label("BIBLIOTECARIO", 100, INK, 0), 540, 860, t7 + 0.1),
        Element(fit_text("CASO POR CASO", RED, 700, 90, 5), 760, 1800, T("revisó los casos")),
    ]))
    sfx += [("pop", t7 + 0.05), ("pop", t7 + 0.4), ("pop", T("revisó los casos"))]
    # 9 · tormentas
    t9 = T("y algunos ni")
    ts = T("tormentas")
    S.append(Scene(t8, t9, storm, [
        Element(cloud(620, 240, (70, 72, 90), 3), 0, 0, t8, pop=False, path=lambda lt: (300 + lt * 40, 940)),
        Element(cloud(520, 210, (60, 62, 80), 4), 0, 0, t8, pop=False, path=lambda lt: (820 - lt * 30, 1040)),
        Element(shp, 540, 1480, t8, pop=False, wobble=8, scale=0.8),
        Element(bolt(320), 400, 1200, ts, t1=ts + 0.25, pop=False, fade=0.05),
        Element(label("TORMENTAS", 140, YELLOW), 540, 860, ts),
    ], extra=sea_fx(1560, (30, 70, 110), 34, 2.6)))
    sfx += [("thud", ts), ("pop", ts + 0.05)]
    # 10 · Pacífico
    t10 = T("y los cinco aviones")
    tp = T("en el océano")
    S.append(Scene(t9, t10, teal, [
        Element(fit_text("¡NI SIQUIERA ESTABAN ALLÍ!", WHITE, 960, 96), 540, 860, T("ni siquiera")),
        Element(pacific_map(), 540, 1300, t9 + 0.05, scale=1.1),
        Element(ship(260), 540, 1420, tp, wobble=6),
        Element(build_stamp("EN EL PACÍFICO", size=100), 540, 1660, T("pacífico")),
    ]))
    sfx += [("pop", T("ni siquiera")), ("pop", tp), ("thud", T("pacífico"))]
    # 11 · combustible
    t11 = T("y el avión de rescate")
    tf = T("se quedaron sin")
    gg = gauge()
    nd = needle(170)
    def needle_fx(frame, t, lt):
        k = clamp((t - tf) / 1.4)
        paste(frame, nd, 540, 1500, 1.7, rot=20 + 140 * k)
    S.append(Scene(t10, t11, sky, [
        Element(gg, 540, 1500, t10 + 0.05, pop=False, scale=1.7),
        Element(label("SE DESORIENTARON", 110, WHITE), 540, 860, T("se desorientaron")),
        Element(label("SIN COMBUSTIBLE", 110, RED), 540, 1040, tf + 0.2),
        Element(wp, 0, 0, T("cayeron al mar"), pop=False, path=lambda lt: (300 + lt * 200, 1650 + lt * 160), rot=-25, scale=0.5),
    ], extra=needle_fx))
    sfx += [("pop", T("se desorientaron")), ("beep", tf + 0.3), ("beep", tf + 0.8), ("pop", tf + 0.2), ("whoosh", T("cayeron al mar"))]
    # 12 · explosión
    t12 = T("y la prueba final")
    te = T("explotó")
    S.append(Scene(t11, t12, night, [
        Element(big, 0, 0, t11, t1=te, pop=False, path=lambda lt: (200 + lt * 160, 1150), scale=0.8, fade=0.05),
        Element(burst(260), 540, 1150, te),
        Element(label("¡EXPLOTÓ!", 150, YELLOW), 540, 860, te + 0.05),
        Element(ship(300), 820, 1660, T("un barco"), wobble=3),
        Element(fit_text("UN BARCO LO VIO", WHITE, 560, 70, 5), 360, 1780, T("vio la llamarada")),
    ], extra=sea_fx(1700, (16, 40, 70), 18, 1.2)))
    sfx += [("thud", te), ("pop", te + 0.05), ("pop", T("un barco"))]
    # 13 · Lloyd's
    t13 = T("allí no desaparecen")
    S.append(Scene(t12, t13, paper, [
        Element(policy_doc(), 540, 1300, t12 + 0.1, rot=-3, scale=0.95),
        Element(fit_text("NO COBRA NI UN EURO MÁS", RED, 960, 92, 6), 540, 860, T("no cobra")),
    ]))
    sfx += [("paper", t12 + 0.1), ("pop", T("no cobra"))]
    # 14 · barras
    t14 = T("veredicto")
    S.append(Scene(t13, t14, teal, [
        Element(bars([0.5, 0.5], ["TRIÁNGULO", "OTRAS ZONAS"], [RED, (60, 170, 90)]), 540, 1350, t13 + 0.05),
        Element(fit_text("MISMO RIESGO", YELLOW, 900, 130), 540, 870, T("que en cualquier")),
    ]))
    sfx += [("pop", t13 + 0.05), ("pop", T("que en cualquier"))]
    # 15 · veredicto
    t15 = T("envíaselo")
    S.append(Scene(t14, t15, red, [
        Element(label("VEREDICTO", 130, WHITE), 540, 880, t14 + 0.05),
        Element(build_stamp("NO PASÓ DE VERDAD", (255, 255, 255), 120, -8), 540, 1150, T("no pasó")),
    ], pepe=dict(x=800, y=1820, mood="shock", scale=0.9)))
    sfx += [("pop", t14 + 0.05), ("thud", T("no pasó")), ("ding", T("no pasó") + 0.15)]
    S.append(end_card(t15, dur, storm, sfx, "¿TE LO CREÍAS?"))
    return toks, dur, S, sfx, "mystery"


# ============================================================= VIDEO 6 · KOHNSTAMM
def video6():
    toks, dur, T = load(6)
    sfx = SFX()
    light = bigbg((244, 240, 230), (232, 226, 210), 61, tex=3)
    teal = bigbg((30, 110, 120), (16, 70, 80), 62)
    purple = bigbg((70, 40, 110), (40, 24, 70), 63)
    dark = bigbg((30, 30, 40), (50, 50, 64), 64)
    body = person_front()
    arm = arm_spr()
    wl = wall(900)

    def person_fx(px, py, angle_fn, wall_x=None, sc=1.0, strings=False, under_extra=None):
        def fx(frame, t, lt):
            if wall_x is not None:
                wx = wall_x(t) if callable(wall_x) else wall_x
                paste(frame, wl, wx, 1000, 1.0)
            paste(frame, body, px, py, sc)
            a = angle_fn(t)
            sx, sy = px + 62 * sc, py - 575 * sc
            paste(frame, arm, sx, sy, sc, rot=a)
            if strings:
                d = ImageDraw.Draw(frame)
                L = 290 * sc
                hx = sx + L * math.sin(math.radians(a))
                hy = sy + L * math.cos(math.radians(a))
                d.line([(hx, hy), (hx + 10, 760)], fill=(250, 250, 250), width=4)
                d.line([(sx + 60, sy + 40), (sx + 40, 760)], fill=(250, 250, 250), width=4)
        fx.under = True
        return fx

    S = []
    # 1 · gancho: el brazo sube solo
    t1 = T("lo probamos")
    S.append(Scene(0, t1, teal, [
        Element(fit_text("TU BRAZO VA A SUBIR SOLO", YELLOW, 980, 100), 540, 860, 0.0, pop=False),
        Element(qmark(220), 860, 1250, T("sin que"), wobble=8),
    ], extra=person_fx(470, 1880, lambda t: 6 + 64 * ease_in_out(clamp(t / 2.6)))))
    sfx += [("whoosh", 0.3), ("pop", T("sin que"))]
    # 2
    t2 = T("ponte de pie")
    S.append(Scene(t1, t2, purple, [Element(label("¡LO PROBAMOS!", 170), 540, 1050, t1 + 0.02)]))
    sfx += [("pop", t1 + 0.02)]
    # 3 · de pie junto a la pared
    t3 = T("ahora empuja")
    S.append(Scene(t2, t3, light, [
        Element(fit_text("DE PIE, AL LADO DE UNA PARED", INK, 960, 80, 0), 540, 860, t2 + 0.1),
        Element(fit_text("BRAZO ESTIRADO Y PEGADO", RED, 900, 76, 0), 540, 1000, T("con el brazo")),
    ], extra=person_fx(470, 1880, lambda t: 2, wall_x=680)))
    sfx += [("pop", t2 + 0.1), ("pop", T("con el brazo"))]
    # 4 · empuja
    t4 = T("aguanta mientras")
    tpush = T("empuja la pared")
    S.append(Scene(t3, t4, light, [
        Element(fit_text("EMPUJA HACIA FUERA", RED, 900, 110, 0), 540, 860, tpush),
        Element(arrow(160, RED), 860, 1320, T("dorso de la"), wobble=4),
        Element(fit_text("CON EL DORSO DE LA MANO", INK, 900, 70, 0), 540, 1000, T("dorso de la")),
        Element(fit_text("FUERTE, PERO SIN HACERTE DAÑO", (40, 120, 60), 940, 66, 0), 540, 1120, T("fuerte pero")),
    ], extra=person_fx(470, 1880, lambda t: 9.2 + math.sin(t * 22) * 0.8, wall_x=680)))
    sfx += [("pop", tpush), ("pop", T("dorso de la")), ("pop", T("fuerte pero"))]
    # 5 · cuenta atrás
    t5 = T("ahora sepárate")
    nums = [("veinte", "20"), ("quince", "15"), ("diez", "10"), ("cinco", "5"), ("cuatro", "4"), ("tres", "3"), ("dos", "2"), ("uno", "1")]
    times = [T(w) for w, _ in nums] + [t5]
    els = [Element(fit_text("AGUANTA (MEJOR SI LLEGAS A 30 S)", INK, 900, 64, 0), 540, 880, T("aguanta mientras") + 0.1)]
    for i, (w, n) in enumerate(nums):
        els.append(Element(big_text(n, 300, YELLOW, 12), 790, 1150, times[i], t1=times[i + 1] - 0.06, fade=0.05))
        sfx.append(("tick", times[i]))
    S.append(Scene(t4, t5, light, els, extra=person_fx(330, 1800, lambda t: 10.6 + math.sin(t * 22) * 0.8, wall_x=530, sc=0.85),
                   cam=(0, 0, 0, 0)))
    # 6 · sepárate y relaja
    t6 = T("está subiendo")
    S.append(Scene(t5, t6, light, [
        Element(fit_text("SEPÁRATE DE LA PARED", INK, 900, 90, 0), 540, 860, t5 + 0.05),
        Element(fit_text("RELAJA… Y NO HAGAS NADA", RED, 940, 84, 0), 540, 1000, T("relaja el brazo")),
    ], extra=person_fx(470, 1880, lambda t: 2, wall_x=lambda t: 680 + ease_out(clamp((t - t5) / 0.8)) * 600)))
    sfx += [("whoosh", t5 + 0.05), ("pop", T("relaja el brazo"))]
    # 7 · ¡sube!
    t7 = T("se llama")
    S.append(Scene(t6, t7, teal, [
        Element(fit_text("¿ESTÁ SUBIENDO SOLO?", YELLOW, 960, 110), 540, 860, t6 + 0.05),
    ], extra=person_fx(470, 1880, lambda t: 2 + 55 * ease_in_out(clamp((t - t6) / 1.6)))))
    sfx += [("ding", t6 + 0.6)]
    # 8 · Kohnstamm 1915
    t8 = T("cuando empujas")
    S.append(Scene(t7, t8, light, [
        Element(fit_text("EFECTO KOHNSTAMM", RED, 940, 120, 0), 540, 860, T("efecto")),
        Element(neurologist(), 340, 1860, T("lo describió"), scale=1.3),
        Element(calendar(1915, (30, 70, 150)), 800, 1350, T("mil novecientos quince"), scale=0.75, rot=5),
        Element(fit_text("NEURÓLOGO ALEMÁN", INK, 600, 64, 0), 760, 1700, T("neurólogo")),
    ]))
    sfx += [("pop", T("efecto")), ("pop", T("lo describió")), ("pop", T("mil novecientos quince")), ("pop", T("neurólogo"))]
    # 9-10 · la orden sigue llegando
    t10 = T("o sea")
    tpar = T("y cuando paras")
    def signal_fx(frame, t, lt):
        d = ImageDraw.Draw(frame)
        pts = [(540, 1050), (550, 1230), (520, 1420), (580, 1620), (620, 1760)]
        for k in range(4):
            u = ((t * 0.9) + k * 0.25) % 1.0
            seg = u * (len(pts) - 1)
            i = min(int(seg), len(pts) - 2)
            f = seg - i
            x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f
            y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f
            r = 22
            d.ellipse([x - r, y - r, x + r, y + r], fill=(255, 240, 120), outline=INK, width=4)
    S.append(Scene(t8, t10, dark, [
        Element(nerve_path(), 570, 1420, t8 + 0.05, pop=False, scale=0.95),
        Element(brain(360), 540, 1000, t8 + 0.05, bob=6),
        Element(fit_text("ORDEN: «¡SUBE EL BRAZO!»", YELLOW, 960, 90), 540, 760 + 100, T("mandando la orden")),
        Element(fit_text("…Y SIGUE LLEGANDO", WHITE, 900, 100), 540, 1880, T("sigue llegando")),
        Element(build_stamp("PARAS", size=110), 830, 1300, tpar),
    ], extra=signal_fx))
    sfx += [("pop", t8 + 0.05), ("beep", T("mandando la orden")), ("thud", tpar), ("pop", T("sigue llegando"))]
    # 11 · marioneta
    t11 = T("parece magia")
    S.append(Scene(t10, t11, purple, [
        Element(puppet_bar(), 560, 760, t10 + 0.05, pop=False, slide=(0, -200)),
        Element(fit_text("OBEDECE UNA ORDEN QUE YA NO DAS", YELLOW, 960, 74), 540, 1000, T("tu brazo obedece")),
    ], extra=person_fx(470, 1880, lambda t: 5 + 50 * ease_in_out(clamp((t - t10) / 2.0)), strings=True)))
    sfx += [("whoosh", t10 + 0.05), ("pop", T("tu brazo obedece"))]
    # 12 · magia / retraso
    t12 = T("si no te ha")
    S.append(Scene(t11, t12, teal, [
        Element(label("¿MAGIA?", 170, WHITE), 540, 900, t11 + 0.05),
        Element(fit_text("NO: TU CUERPO VA CON RETRASO", YELLOW, 960, 84), 540, 1100, T("pero es tu")),
    ], pepe=dict(x=760, y=1820, mood="shock", scale=0.95)))
    sfx += [("pop", t11 + 0.05), ("pop", T("pero es tu"))]
    # 13 · consejos
    t13 = T("envíaselo")
    S.append(Scene(t12, t13, light, [
        Element(fit_text("SI NO TE HA FUNCIONADO:", INK, 900, 80, 0), 540, 860, t12 + 0.05),
        Element(big_text("30 S", 220, RED, 10), 300, 1250, T("treinta segundos")),
        Element(rag_arm(), 780, 1350, T("como si fuera"), wobble=10, rot=-10),
        Element(fit_text("BRAZO «DE TRAPO»", INK, 600, 70, 0), 760, 1700, T("de trapo")),
    ]))
    sfx += [("pop", t12 + 0.05), ("pop", T("treinta segundos")), ("pop", T("como si fuera"))]
    S.append(end_card(t13, dur, purple, sfx, "¿TE HA SUBIDO?"))
    return toks, dur, S, sfx, "light"


# ============================================================= VIDEO 7 · WEATHERS PARTE 2
def video7():
    toks, dur, T = load(7)
    sfx = SFX()
    night = stars_on(bigbg((14, 20, 48), (50, 60, 100), 71), 120)
    day = bigbg((90, 150, 220), (190, 215, 240), 72)
    dusk = bigbg((40, 40, 80), (120, 80, 110), 73)
    dawn = bigbg((220, 150, 140), (250, 210, 180), 74)
    black = bigbg((10, 10, 14), (24, 24, 30), 75, tex=4)
    red = bigbg((140, 30, 36), (80, 16, 22), 76)
    m_back = mountain_layer(1300, 900, [(150, 380), (420, 120), (640, 300), (900, 60), (1150, 330)], (120, 130, 170), 1)
    m_front = mountain_layer(1300, 700, [(100, 420), (380, 260), (700, 380), (1000, 200), (1250, 400)], (210, 220, 240), 2)
    m_back_n = mountain_layer(1300, 900, [(150, 380), (420, 120), (640, 300), (900, 60), (1150, 330)], (60, 70, 110), 3)
    m_front_n = mountain_layer(1300, 700, [(100, 420), (380, 260), (700, 380), (1000, 200), (1250, 400)], (150, 160, 190), 4)
    red_c = climber((220, 60, 40))
    blue_c = climber((40, 90, 190))
    green_c = climber((40, 140, 90))
    sit = climber((220, 60, 40), sitting=True)
    tn = tent()
    tn_o = tent(opened=True)

    def mountains(night_=False, t0=0):
        return [Element(m_back_n if night_ else m_back, 540, 1500, t0, pop=False, path=lambda lt: (540 - lt * 6, 1500)),
                Element(m_front_n if night_ else m_front, 540, 1950, t0, pop=False, path=lambda lt: (540 + lt * 10, 1950))]

    def snowfx(strength=1.0, wind=1.0):
        rng = np.random.default_rng(5)
        n = int(140 * strength)
        xs, ys, sp, sz = rng.uniform(0, W, n), rng.uniform(0, H, n), rng.uniform(80, 260, n), rng.uniform(3, 9, n)

        def fx(frame, t, lt):
            d = ImageDraw.Draw(frame)
            for i in range(n):
                y = (ys[i] + t * sp[i]) % H
                x = (xs[i] - t * sp[i] * 0.6 * wind + math.sin(t * 2 + i) * 20) % W
                r = sz[i]
                if wind > 1.5:
                    d.line([(x, y), (x + 30 * wind, y - 12)], fill=(255, 255, 255, 200), width=int(r * 0.6))
                else:
                    d.ellipse([x - r, y - r, x + r, y + r], fill=(255, 255, 255, 220))
        return fx

    def blur_fx(t0, amount=10):
        def fx(frame, t, lt):
            if t >= t0:
                k = clamp((t - t0) / 0.8)
                frame.paste(frame.filter(ImageFilter.GaussianBlur(amount * k)))
                frame.alpha_composite(Image.new("RGBA", (W, H), (255, 255, 255, int(60 * k))))
        return fx

    S = []
    # 1 · gancho
    t1 = T("parte dos")
    S.append(Scene(0, t1, night, mountains(True) + [
        Element(tn, 840, 1780, 0.0, pop=False, scale=1.0),
        Element(red_c, 0, 0, 0.0, pop=False, path=lambda lt: (260 + lt * 90, 1800 + math.sin(lt * 9) * 6), scale=1.7, wobble=4),
        Element(fit_text("LO DIERON POR MUERTO…", WHITE, 940, 100), 540, 860, 0.0, pop=False),
        Element(fit_text("…Y VOLVIÓ ANDANDO", YELLOW, 940, 110), 540, 1040, T("y entró")),
    ], extra=snowfx(0.8)))
    sfx += [("pop", T("y entró"))]
    # 2
    t2 = T("everest once")
    S.append(Scene(t1, t2, black, [
        Element(label("PARTE 2", 220), 540, 1000, t1 + 0.02),
        Element(fit_text("(LA PARTE 1 ESTÁ EN EL PERFIL)", WHITE, 800, 56, 4), 540, 1200, t1 + 0.3),
    ]))
    sfx += [("thud", t1 + 0.02)]
    # 3 · despierta solo
    t3 = T("lleva horas")
    S.append(Scene(t2, t3, dusk, mountains(True) + [
        Element(calendar(1996), 230, 900, t2 + 0.1, scale=0.7),
        Element(sign("8.000 m", 380, 150), 820, 1450, T("casi ocho mil"), slide=(300, 0)),
        Element(sit, 520, 1760, T("despierta"), scale=1.2, rot=60),
        Element(label("SOLO", 150, YELLOW), 640, 960, T("despierta solo") + 0.3),
    ], extra=snowfx(1.0, 1.6)))
    sfx += [("pop", t2 + 0.1), ("pop", T("casi ocho mil")), ("pop", T("despierta solo") + 0.3)]
    # 4 · mano de madera + casi no ve
    t4 = T("pero se levanta")
    tsee = T("y apenas ve")
    S.append(Scene(t3, tsee, night, [
        Element(hand(frozen=True), 540, 1250, t3 + 0.05, wobble=3),
        Element(fit_text("HORAS CONGELÁNDOSE", WHITE, 900, 100), 540, 860, t3 + 0.1),
        Element(fit_text("«DURA COMO LA MADERA»", YELLOW, 940, 96), 540, 1640, T("dura como")),
    ], extra=snowfx(1.2, 2.0)))
    sfx += [("pop", t3 + 0.1), ("thud", T("dura como"))]
    S.append(Scene(tsee, t4, night, mountains(True) + [
        Element(sit, 540, 1760, tsee, pop=False, scale=1.2, rot=60),
    ], extra=combine(snowfx(1.0, 1.6), blur_fx(tsee, 12))))
    sfx += [("whoosh", tsee)]
    # 5 · se levanta
    t5 = T("tropieza")
    tup = T("se levanta")
    S.append(Scene(t4, t5, dawn, mountains(False) + [
        Element(sit, 540, 1760, t4, t1=tup + 0.2, pop=False, scale=1.2, fade=0.1),
        Element(red_c, 540, 1760, tup + 0.25, scale=1.25),
        Element(label("SE LEVANTA", 150, YELLOW), 540, 880, tup + 0.2),
        Element(fit_text("Y EMPIEZA A CAMINAR", WHITE, 900, 96), 540, 1060, T("empieza a")),
    ], extra=snowfx(0.6)))
    sfx += [("pop", tup + 0.25), ("pop", T("empieza a"))]
    # 6 · tropieza / se cae / se levanta
    t6 = T("casi ciego")
    tc, tl = T("se cae"), T("se vuelve")
    S.append(Scene(t5, t6, day, mountains(False) + [
        Element(red_c, 0, 0, t5, pop=False, path=lambda lt: (260 + lt * 120, 1760), scale=1.2, t1=tc, fade=0.01),
        Element(sit, 0, 0, tc, pop=False, path=lambda lt: (260 + (tc - t5) * 120, 1790), scale=1.2, rot=80, t1=tl, fade=0.01),
        Element(red_c, 0, 0, tl, pop=False, path=lambda lt: (260 + (tc - t5) * 120 + lt * 100, 1760), scale=1.2),
        Element(label("TROPIEZA", 120, WHITE), 540, 860, t5 + 0.05, t1=tc - 0.05, fade=0.05),
        Element(label("SE CAE", 140, RED), 540, 860, tc, t1=tl - 0.05, fade=0.05),
        Element(fit_text("SE VUELVE A LEVANTAR", YELLOW, 940, 110), 540, 860, tl),
    ], extra=snowfx(0.7, 1.4)))
    sfx += [("pop", t5 + 0.05), ("thud", tc), ("pop", tl)]
    # 7 · casi ciego hacia el campamento
    t7 = T("cuando los montañeros")
    S.append(Scene(t6, t7, dusk, mountains(True) + [
        Element(tn, 860, 1720, t6, pop=False, scale=0.7),
        Element(tent((60, 140, 200)), 980, 1740, t6, pop=False, scale=0.6),
        Element(red_c, 0, 0, t6, pop=False, path=lambda lt: (200 + lt * 110, 1760 + math.sin(lt * 8) * 8), scale=1.1, wobble=6),
        Element(label("CASI CIEGO", 150, YELLOW), 540, 880, t6 + 0.05),
        Element(arrow(200, YELLOW), 640, 1500, T("donde cree"), bob=10),
    ], extra=combine(snowfx(1.0, 1.8), blur_fx(t6, 3))))
    sfx += [("pop", t6 + 0.05), ("pop", T("donde cree"))]
    # 8 · en el campamento
    t8 = T("tiene la cara")
    S.append(Scene(t7, t8, dawn, mountains(False) + [
        Element(tn, 860, 1720, t7, pop=False, scale=0.75),
        Element(blue_c, 720, 1760, t7 + 0.1, slide=(300, 0)),
        Element(green_c, 900, 1780, t7 + 0.3, slide=(300, 0)),
        Element(red_c, 0, 0, t7, pop=False, path=lambda lt: (180 + min(lt, 2.2) * 120, 1760), scale=1.15, wobble=5),
        Element(fit_text("¡NO SE LO CREEN!", YELLOW, 900, 120), 540, 860, T("no se lo creen")),
        Element(fit_text("«UN MUERTO CAMINANDO»", WHITE, 940, 96), 540, 1040, T("un muerto caminando")),
    ], pepe=dict(x=880, y=1900, mood="shock", scale=0.6, t0=T("no se lo creen"))))
    sfx += [("pop", T("no se lo creen")), ("pop", T("un muerto caminando"))]
    # 9 · cara
    t9 = T("lo meten")
    S.append(Scene(t8, t9, night, [
        Element(face_ice(), 540, 1250, t8 + 0.05, scale=1.1, wobble=2),
        Element(fit_text("CARA QUEMADA POR EL HIELO", WHITE, 960, 96), 540, 860, T("quemada")),
    ], extra=snowfx(0.6)))
    sfx += [("pop", t8 + 0.05), ("pop", T("quemada"))]
    # 10 · tienda
    t10 = T("y esa noche el")
    S.append(Scene(t9, t10, dusk, mountains(True) + [
        Element(tn, 540, 1700, t9 + 0.05, scale=1.2),
        Element(fit_text("«NO PASARÁ DE ESTA NOCHE»", YELLOW, 960, 96), 540, 870, T("todos piensan")),
    ], extra=snowfx(0.9, 1.6)))
    sfx += [("pop", t9 + 0.05), ("pop", T("todos piensan"))]
    # 11 · tormenta abre la tienda
    t11 = T("por segunda vez")
    tab = T("abre su tienda")
    S.append(Scene(t10, t11, night, mountains(True) + [
        Element(tn, 540, 1700, t10, t1=tab, pop=False, scale=1.2, wobble=4, fade=0.05),
        Element(tn_o, 540, 1700, tab, pop=False, scale=1.2, wobble=7),
        Element(fit_text("EL VIENTO ABRE SU TIENDA", WHITE, 960, 92), 540, 860, T("el viento")),
        Element(label("¡AYUDA!", 170, YELLOW), 540, 1100, T("grita"), wobble=6),
        Element(fit_text("NADIE LE OYE", RED, 800, 120), 540, 1300, T("nadie le oye")),
    ], extra=snowfx(1.8, 2.6)))
    sfx += [("whoosh", tab), ("pop", T("grita")), ("thud", T("nadie le oye"))]
    # 12 · muerto por segunda vez
    t12 = T("pero a la mañana")
    S.append(Scene(t11, t12, red, [
        Element(fit_text("POR SEGUNDA VEZ…", WHITE, 900, 110), 540, 880, t11 + 0.05),
        Element(build_stamp("DADO POR MUERTO ×2", (255, 255, 255), 100, -8), 540, 1200, T("lo dan por")),
    ]))
    sfx += [("pop", t11 + 0.05), ("thud", T("lo dan por"))]
    # 13 · sigue vivo
    t13 = T("ahora tiene que")
    tvivo = T("sigue vivo")
    def sun_fx(frame, t, lt):
        d = ImageDraw.Draw(frame)
        k = ease_out(clamp(lt / 2.0))
        y = 1350 - 330 * k
        d.ellipse([800 - 150, y - 150, 800 + 150, y + 150], fill=(255, 220, 120))
    sun_fx.under = True
    S.append(Scene(t12, t13, dawn, mountains(False) + [
        Element(tn_o, 540, 1720, t12, pop=False, scale=1.1),
        Element(label("¡SIGUE VIVO!", 170, YELLOW), 540, 880, tvivo),
    ], extra=sun_fx))
    sfx += [("ding", tvivo)]
    # 14 · bajar con las manos congeladas
    t14 = T("y la única forma")
    S.append(Scene(t13, t14, day, mountains(False) + [
        Element(red_c, 0, 0, t13, pop=False, path=lambda lt: (300 + lt * 60, 1500 + lt * 70), scale=0.9, wobble=5),
        Element(hand(frozen=True), 280, 1150, T("manos congeladas"), scale=0.6, rot=-10),
        Element(hand(frozen=True), 800, 1150, T("manos congeladas") + 0.2, scale=0.6, rot=10),
        Element(fit_text("BAJAR DEL EVEREST", WHITE, 900, 110), 540, 860, t13 + 0.1),
    ], extra=snowfx(0.4)))
    sfx += [("pop", t13 + 0.1), ("pop", T("manos congeladas")), ("pop", T("manos congeladas") + 0.2)]
    # 15 · lo que nadie había hecho
    t15 = T("lo vemos en")
    S.append(Scene(t14, t15, dusk, mountains(True) + [
        Element(heli_shadow(560), 0, 0, T("algo que nadie"), pop=False, path=lambda lt: (760 - lt * 100, 1100 + math.sin(lt * 3) * 10)),
        Element(qmark(300), 540, 1180, T("a esa altura"), wobble=6),
        Element(fit_text("ALGO QUE NADIE HABÍA HECHO", YELLOW, 960, 90), 540, 860, T("algo que nadie")),
    ], extra=snowfx(0.6)))
    sfx += [("whoosh", T("algo que nadie")), ("pop", T("a esa altura"))]
    # 16 · continuará
    t16 = T("tú habrías")
    S.append(Scene(t15, t16, night, mountains(True) + [
        Element(label("CONTINUARÁ…", 170), 540, 900, t15 + 0.05),
        Element(label("PARTE 3", 140, WHITE), 540, 1100, T("parte tres")),
    ], pepe=dict(x=800, y=1820, mood="point", scale=0.85), extra=snowfx(0.5)))
    sfx += [("pop", t15 + 0.05), ("pop", T("parte tres"))]
    S.append(end_card(t16, dur, night, sfx, "¿HABRÍAS SEGUIDO?"))
    return toks, dur, S, sfx, "wind"


# ============================================================= VIDEO 8 · EL DOBLE DE MONTGOMERY
def news_monty():
    c = Canvas(640, 820)
    c.rect(0, 0, 640, 820, (238, 232, 214))
    c.rect(24, 24, 616, 130, INK)
    c.text((320, 78), "DAILY NEWS · 1944", 60, WHITE)
    c.rect(60, 170, 580, 620, (200, 196, 186))
    c.text((320, 680), "¿MONTGOMERY?", 64, RED)
    d = ImageDraw.Draw(c.img)
    P = c.pad
    for yy in range(730, 800, 26):
        d.line([(60 + P, yy + P), (580 + P, yy + P)], fill=(120, 116, 108), width=8)
    return c.sprite()


def video8():
    toks, dur, T = load(8)
    sfx = SFX()
    dark = bigbg((40, 44, 52), (20, 22, 28), 81)
    sepia = bigbg((210, 190, 150), (170, 145, 105), 82)
    blue = bigbg((40, 60, 100), (20, 30, 60), 83)
    sky = bigbg((120, 170, 220), (220, 200, 170), 84)
    red = bigbg((140, 30, 36), (80, 16, 22), 85)
    gen = general()
    gen_s = general(smoking=True)
    S = []
    # 1 · gancho
    t1 = T("espías que engañaron")
    tno = T("pero no era")
    S.append(Scene(0, t1, sepia, [
        Element(gen, 330, 1820, 0.0, pop=False, scale=1.05),
        Element(gen, 750, 1820, 0.0, pop=False, scale=1.05),
        Element(fit_text("¿EL GENERAL MONTGOMERY?", INK, 960, 96, 0), 540, 860, 0.0, pop=False),
        Element(qmark(200), 750, 1080, tno, wobble=6),
        Element(build_stamp("ACTOR", size=150), 750, 1450, T("era un actor")),
    ]))
    sfx += [("pop", tno), ("thud", T("era un actor"))]
    # 2
    t2 = T("mayo de")
    S.append(Scene(t1, t2, dark, [
        Element(fit_text("ESPÍAS QUE ENGAÑARON A HITLER", YELLOW, 980, 100), 540, 1000, t1 + 0.05),
    ], pepe=dict(x=780, y=1800, mood="think", scale=0.95)))
    sfx += [("pop", t1 + 0.05)]
    # 3 · 1944 Normandía
    t3 = T("y necesitan")
    me = map_europe()
    S.append(Scene(t2, t3, blue, [
        Element(calendar(1944), 220, 900, t2 + 0.05, scale=0.7),
        Element(me, 540, 1350, t2 + 0.2, scale=0.95),
        Element(fit_text("DESEMBARCO DE NORMANDÍA", YELLOW, 700, 70), 680, 900, T("el desembarco")),
    ]))
    sfx += [("pop", t2 + 0.05), ("paper", t2 + 0.2), ("pop", T("el desembarco"))]
    # 4 · mirar a otro lado
    t4 = T("entonces alguien")
    S.append(Scene(t3, t4, blue, [
        Element(me, 540, 1350, t3, pop=False, scale=0.95),
        Element(arrow(260, RED), 360, 1640, T("miren hacia"), rot=-120, bob=8),
        Element(fit_text("¡QUE MIREN A OTRO LADO!", YELLOW, 960, 100), 540, 860, T("miren hacia")),
    ]))
    sfx += [("pop", T("miren hacia"))]
    # 5 · foto en el periódico
    t5 = T("se llama")
    S.append(Scene(t4, t5, sepia, [
        Element(news_monty(), 540, 1420, t4 + 0.05, rot=-3, slide=(0, 900)),
        Element(gen, 540, 1500, T("la foto"), scale=0.62),
        Element(fit_text("UN ACTOR DISFRAZADO", RED, 900, 100, 6), 540, 860, T("actor disfrazado")),
    ]))
    sfx += [("paper", t4 + 0.05), ("pop", T("la foto")), ("pop", T("actor disfrazado"))]
    # 6 · Clifton James
    t6 = T("lo meten")
    cur = curtains()
    S.append(Scene(t5, t6, red, [
        Element(cur, 540, 1000, t5, pop=False),
        Element(gen, 540, 1840, t5 + 0.05),
        Element(fit_text("M. E. CLIFTON JAMES", YELLOW, 940, 110), 540, 860, T("clífton")),
        Element(fit_text("TENIENTE · OFICINA DE PAGAS", WHITE, 960, 76), 540, 1010, T("simple teniente")),
    ]))
    sfx += [("pop", t5 + 0.05), ("pop", T("clífton")), ("pop", T("simple teniente"))]
    # 7 · copia gestos
    t7 = T("pero había")
    S.append(Scene(t6, t7, sepia, [
        Element(gen, 330, 1820, t6 + 0.05),
        Element(spy_man(), 0, 0, t6 + 0.3, pop=False, path=lambda lt: (900 - min(lt, 1.0) * 140, 1820)),
        Element(fit_text("SE HACE PASAR POR PERIODISTA", INK, 960, 76, 0), 540, 860, T("periodista")),
        Element(fit_text("COPIA SUS GESTOS Y SU VOZ", RED, 960, 80, 0), 540, 1000, T("copiarle")),
    ]))
    sfx += [("pop", t6 + 0.05), ("pop", T("periodista")), ("pop", T("copiarle"))]
    # 8 · el dedo
    t8 = T("le hicieron")
    S.append(Scene(t7, t8, dark, [
        Element(label("2 PROBLEMAS", 150, YELLOW), 540, 880, t7 + 0.05),
        Element(finger_hand(), 540, 1450, T("le faltaba"), wobble=3, scale=1.5),
        Element(fit_text("1. LE FALTABA UN DEDO", WHITE, 900, 90), 540, 1060, T("le faltaba")),
        Element(fit_text("(EN LA PRIMERA GUERRA MUNDIAL)", WHITE, 900, 64, 4), 540, 1170, T("perdido en")),
    ]))
    sfx += [("pop", t7 + 0.05), ("pop", T("le faltaba")), ("pop", T("perdido en"))]
    # 9 · dedo falso
    t9 = T("y el segundo")
    S.append(Scene(t8, t9, dark, [
        Element(finger_hand(fake=True), 540, 1450, t8 + 0.05, wobble=3, scale=1.5),
        Element(build_stamp("DEDO FALSO", (255, 205, 0), 120), 540, 1000, t8 + 0.3),
    ]))
    sfx += [("thud", t8 + 0.3)]
    # 10 · bebía y fumaba
    t10 = T("a finales")
    tsi = T("yéims sí")
    S.append(Scene(t9, t10, sepia, [
        Element(bottle_cigar(), 760, 1350, T("no bebía"), scale=0.9),
        Element(fit_text("MONTY: NI BEBÍA NI FUMABA", INK, 960, 84, 0), 540, 860, T("no bebía")),
        Element(gen_s, 330, 1820, tsi),
        Element(fit_text("JAMES: SÍ", RED, 600, 130, 6), 540, 1020, tsi),
    ]))
    sfx += [("pop", T("no bebía")), ("pop", tsi), ("thud", tsi + 0.05)]
    # 11 · Gibraltar
    t11 = T("entre el público")
    tg = T("aterriza en")
    S.append(Scene(t10, t11, sky, [
        Element(rock_gibraltar(1100), 540, 1900, t10, pop=False),
        Element(warplane(420, (90, 100, 110)), 0, 0, t10, pop=False, path=lambda lt: (-100 + min(lt, 2.2) * 300, 1100 + min(lt, 2.2) * 200), rot=6),
        Element(sign("GIBRALTAR", 440, 130), 820, 1380, tg),
        Element(gen, 300, 1900, T("vestido de general"), scale=0.75),
        Element(fit_text("VESTIDO DE GENERAL", YELLOW, 900, 100), 540, 860, T("vestido de general")),
    ]))
    sfx += [("whoosh", t10 + 0.1), ("pop", tg), ("pop", T("vestido de general"))]
    # 12 · espía español
    t12 = T("y la noticia")
    S.append(Scene(t11, t12, dark, [
        Element(spy_man(), 540, 1840, t11 + 0.05, scale=1.1),
        Element(fit_text("UN ESPÍA ESPAÑOL…", WHITE, 900, 100), 540, 860, T("un espía")),
        Element(fit_text("…AL SERVICIO DE LOS ALEMANES", YELLOW, 960, 80), 540, 1010, T("al servicio")),
    ]))
    sfx += [("pop", t11 + 0.05), ("pop", T("un espía")), ("pop", T("al servicio"))]
    # 13 · telegrama
    t13 = T("días después")
    S.append(Scene(t12, t13, sepia, [
        Element(telegram(["MONTGOMERY ESTÁ", "EN EL MEDITERRÁNEO"]), 540, 1250, T("vuela"), rot=-3),
        Element(label("LA NOTICIA VUELA", 120, RED), 540, 870, t12 + 0.05),
    ]))
    sfx += [("pop", t12 + 0.05), ("type", T("vuela"))]
    # 14 · Normandía
    t14 = T("y el final")
    def map_arrow(frame, t, lt):
        k = ease_out(clamp((t - T("desembarcan")) / 0.8))
        d = ImageDraw.Draw(frame)
        x0, y0 = 360, 1100
        d.line([(x0 - 120, y0 - 120), (x0 - 120 + 140 * k, y0 - 120 + 130 * k)], fill=(220, 30, 40), width=16)
    S.append(Scene(t13, t14, blue, [
        Element(me, 540, 1350, t13, pop=False, scale=0.95),
        Element(burst(90, RED, YELLOW), 521, 1245, T("desembarcan"), bob=4),
        Element(fit_text("NORMANDÍA: LA OTRA PUNTA", YELLOW, 960, 96), 540, 860, T("en la otra")),
    ]))
    sfx += [("thud", T("desembarcan")), ("pop", T("en la otra"))]
    # 15 · la película
    t15 = T("envíaselo")
    S.append(Scene(t14, t15, dark, [
        Element(clapper("1958"), 540, 1250, T("hizo una película"), rot=-4),
        Element(fit_text("¿Y EL FINAL?", YELLOW, 700, 130), 540, 860, t14 + 0.05, t1=T("hizo una película") - 0.1),
        Element(fit_text("SE INTERPRETÓ A SÍ MISMO…", WHITE, 960, 84), 540, 860, T("interpretándose")),
        Element(gen, 300, 2010, T("y a montgómeri"), scale=0.5),
        Element(gen, 780, 2010, T("y a montgómeri") + 0.15, scale=0.5),
        Element(fit_text("…Y A MONTGOMERY", YELLOW, 800, 90), 540, 1580, T("y a montgómeri")),
    ]))
    sfx += [("pop", t14 + 0.05), ("pop", T("hizo una película")), ("pop", T("interpretándose")), ("ding", T("y a montgómeri"))]
    S.append(end_card(t15, dur, sepia, sfx, "¿TE LO HABRÍAS CREÍDO?"))
    return toks, dur, S, sfx, "tense"


VIDEOS.update({5: video5, 6: video6, 7: video7, 8: video8})
