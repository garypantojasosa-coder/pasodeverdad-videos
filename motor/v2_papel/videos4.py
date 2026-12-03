"""Tanda del 04-12-2026: v13 lemmings (¿PASÓ DE VERDAD?), v14 rejilla centelleante (PRUÉBALO AHORA),
v15 Shackleton parte 1/3 (SUPERVIVENCIA), v16 Nancy Wake (ESPÍAS).
Titular-gancho completo arriba desde el fotograma 0 (HOOK), protagonista grande en el primer plano."""
from videos3 import *
from props4 import *

TEMPO.update({13: 1.08, 14: 1.05, 15: 1.10, 16: 1.08})
REPL.update({
    13: [("lémings", "LEMMINGS"), ("mil novecientos cincuenta y ocho", "1958"), ("mil novecientos ochenta y dos", "1982")],
    14: [("cinco", "5"), ("cuatro", "4"), ("tres", "3"), ("dos", "2"), ("uno", "1"), ("diez", "10"), ("veinte", "20"),
         ("mil novecientos noventa y cuatro", "1994"), ("língelbaj", "LINGELBACH")],
    15: [("mil novecientos quince", "1915"), ("érnest shákelton", "ERNEST SHACKLETON"), ("shákelton", "SHACKLETON"),
         ("endúrans", "ENDURANCE"), ("uédel", "WEDDELL"), ("veintiocho", "28"), ("veintisiete", "27")],
    16: [("nánsi uéik", "NANCY WAKE"), ("cinco millones", "5 MILLONES"), ("mil novecientos cuarenta y tres", "1943"),
         ("mil novecientos cuarenta y cuatro", "1944"), ("quinientos", "500"), ("tres días", "3 DÍAS")],
})
CHIP.update({13: "¿PASÓ DE VERDAD?", 14: "PRUÉBALO AHORA", 15: "SUPERVIVENCIA · PARTE 1/3", 16: "ESPÍAS QUE ENGAÑARON A HITLER"})


def lem_run(x0, y0, vx, t0, n=6, gap=110, s=0.7, flip=False, t1=1e9, hop=14):
    """fila de lemmings corriendo"""
    els = []
    for i in range(n):
        def path(lt, i=i):
            return (x0 + vx * lt - (gap * i if vx > 0 else -gap * i), y0 - abs(math.sin(lt * 10 + i)) * hop)
        els.append(Element(lemming(s, flip=flip), 0, 0, t0, t1=t1, pop=False, path=path))
    return els


def orbit_fx(cx, cy, rx, ry, t0, n=5, s=0.55, speed=1.6):
    spr = lemming(s)
    sprf = lemming(s, flip=True)

    def fx(frame, t, lt):
        if t < t0:
            return
        for i in range(n):
            a = (t - t0) * speed + i * 2 * math.pi / n
            x, y = cx + rx * math.cos(a), cy + ry * math.sin(a)
            paste(frame, sprf if math.sin(a) > 0 else spr, x, y - abs(math.sin(t * 9 + i)) * 8)
    return fx


# ============================================================= VIDEO 13 · LEMMINGS
def video13():
    toks, dur, T = load(13)
    sfx = SFX()
    HOOK[13] = dict(lines=[("DISNEY LOS FILMÓ", WHITE), ("TIRÁNDOSE AL MAR", YELLOW), ("…Y GANÓ UN ÓSCAR", WHITE)],
                    t=T("es el famoso") - 0.05, y=380)
    sky = bigbg((150, 190, 225), (225, 235, 245), 131)
    arctic = bigbg((90, 140, 190), (200, 220, 240), 132)
    purple = bigbg((70, 40, 110), (40, 24, 70), 133)
    sepia = bigbg((210, 190, 150), (170, 145, 105), 134)
    dark = bigbg((40, 44, 52), (20, 22, 28), 135)
    red = bigbg((150, 30, 36), (90, 16, 22), 136)
    green = bigbg((80, 130, 90), (40, 80, 50), 137)
    paper = bigbg((236, 226, 200), (214, 200, 170), 138)
    blue = bigbg((40, 70, 120), (20, 36, 70), 139)
    CL = cliff(620, 1200)
    CAM = movie_camera(0.9)
    S = []
    # 1 · gancho: lemmings saltando del acantilado + cámara
    t1 = T("es el famoso")

    def fall(lt, d=0.0):
        lt = (lt + d) % 2.4
        if lt < 1.0:
            return (80 + lt * 380, 1060)
        k = lt - 1.0
        return (460 + k * 160, 1060 + k * k * 600)
    S.append(Scene(0, t1, arctic, [
        Element(CL, -40, 1020, 0.0, pop=False),
        Element(lemming(0.9), 0, 0, 0.0, pop=False, path=lambda lt: fall(lt, 0.0), spin=0),
        Element(lemming(0.9), 0, 0, 0.0, pop=False, path=lambda lt: fall(lt, 0.8)),
        Element(lemming(0.9), 0, 0, 0.0, pop=False, path=lambda lt: fall(lt, 1.6)),
        Element(CAM, 870, 1640, 0.0, pop=False, scale=1.0),
        Element(trophy("ÓSCAR"), 880, 1150, T("ganó"), scale=0.62, wobble=4),
    ], extra=sea_fx(1700, (40, 90, 140), 20, 1.6), cam=(0, 0, 0, -30)))
    sfx += [("whoosh", 0.4), ("whoosh", 1.2), ("ding", T("ganó"))]
    # 2 · el famoso suicidio
    t2 = T("pero pasó de verdad")
    S.append(Scene(t1, t2, dark, lem_run(-100, 1600, 420, t1, 7, 120, 0.75) + [
        Element(fit_text("EL FAMOSO «SUICIDIO»", YELLOW, 960, 104), 540, 900, t1 + 0.05),
        Element(fit_text("DE LOS LEMMINGS", WHITE, 900, 110), 540, 1050, T("de los lémings")),
    ]))
    sfx += [("pop", t1 + 0.05), ("pop", T("de los lémings"))]
    # 3 · ¿pasó de verdad?
    t3 = T("el documental es")
    S.append(Scene(t2, t3, purple, [
        Element(qmark(380), 300, 1250, t2 + 0.05, wobble=6),
        Element(label("¿PASÓ DE VERDAD?", 120), 540, 880, t2 + 0.1),
        Element(fit_text("VAMOS A COMPROBARLO", WHITE, 900, 92), 540, 1060, T("vamos a comprobarlo")),
    ], pepe=dict(x=780, y=1820, mood="think", scale=1.0)))
    sfx += [("pop", t2 + 0.1), ("pop", T("vamos a comprobarlo"))]
    # 4 · el documental de 1958
    t4 = T("en él")
    S.append(Scene(t3, t4, sepia, [
        Element(CAM, 330, 1800, t3 + 0.05, scale=1.25),
        Element(calendar(1958), 790, 1300, T("mil novecientos"), scale=0.8, rot=6),
        Element(fit_text("UN DOCUMENTAL DE DISNEY", INK, 960, 92, 0), 540, 880, t3 + 0.1),
    ]))
    sfx += [("pop", t3 + 0.05), ("pop", t3 + 0.1), ("pop", T("mil novecientos"))]
    # 5 · la marea de lemmings salta
    t5 = T("y el mundo")
    tsal = T("y salta")
    S.append(Scene(t4, t5, arctic, lem_run(1250, 1050, -330, t4, 8, 115, 0.6, flip=True) + [
        Element(cliff(620, 1200, side="right"), 1120, 1020, t4, pop=False),
        Element(sign("OCÉANO ÁRTICO", 520, 130), 300, 1620, T("océano"), slide=(-300, 0)),
        Element(fit_text("¡SALTAN AL VACÍO!", YELLOW, 900, 120), 540, 880, tsal),
    ], extra=sea_fx(1700, (40, 90, 140), 22, 1.8)))
    sfx += [("pop", T("océano")), ("whoosh", tsal), ("thud", tsal + 0.5)]
    # 6 · el mundo se lo creyó
    t6 = T("ahora la verdad")
    S.append(Scene(t5, t6, blue, [
        Element(tv("1958"), 540, 1360, t5 + 0.05, scale=1.05),
        Element(people_row(8, 0, 980), 540, 1830, t5 + 0.2),
        Element(fit_text("DURANTE DÉCADAS…", WHITE, 900, 100), 540, 880, T("durante décadas")),
        Element(fit_text("«SE SUICIDAN»", YELLOW, 900, 120), 540, 1020, T("se suicidan")),
    ]))
    sfx += [("pop", t5 + 0.05), ("pop", t5 + 0.2), ("pop", T("durante décadas")), ("thud", T("se suicidan"))]
    # 7 · ahora, la verdad
    t7 = T("aquella escena")
    S.append(Scene(t6, t7, red, [Element(label("AHORA, LA VERDAD", 130, WHITE), 540, 950, t6 + 0.05)],
                   pepe=dict(x=540, y=1820, mood="point", scale=1.05)))
    sfx += [("ding", t6 + 0.05)]
    # 8 · no era el Ártico: Alberta
    t8 = T("el equipo llevó")
    m1 = mountain_layer(1300, 800, [(100, 420), (380, 160), (700, 380), (980, 120), (1250, 400)], (110, 120, 150), 5)
    S.append(Scene(t7, t8, sky, [
        Element(m1, 540, 1960, t7, pop=False, path=lambda lt: (540 - lt * 8, 1960)),
        Element(build_stamp("NO ERA EL ÁRTICO", RED, 110, -6), 540, 1150, T("no se rodó")),
        Element(sign("ALBERTA, CANADÁ", 620, 140), 540, 1700, T("alberta"), slide=(0, 300)),
        Element(fit_text("AQUÍ NI SIQUIERA VIVEN", INK, 960, 92, 0), 540, 880, T("ni siquiera")),
    ]))
    sfx += [("thud", T("no se rodó")), ("pop", T("alberta")), ("pop", T("ni siquiera"))]
    # 9 · unas pocas decenas
    t9 = T("para que parecieran")
    S.append(Scene(t8, t9, paper, [
        Element(lemming(0.7), 320, 1500, t8 + 0.1),
        Element(lemming(0.7, flip=True), 560, 1460, t8 + 0.3),
        Element(lemming(0.7), 780, 1520, t8 + 0.5),
        Element(lemming(0.7, flip=True), 430, 1700, t8 + 0.7),
        Element(lemming(0.7), 690, 1720, t8 + 0.9),
        Element(fit_text("SOLO UNAS POCAS DECENAS", RED, 960, 96, 0), 540, 900, T("unas pocas")),
    ]))
    sfx += [("pop", t8 + 0.1 + 0.2 * i) for i in range(5)] + [("pop", T("unas pocas"))]
    # 10 · plataforma giratoria
    t10 = T("y el salto")
    S.append(Scene(t9, t10, green, [
        Element(turntable(860), 540, 1520, t9 + 0.05),
        Element(CAM, 880, 1900, T("delante de"), scale=0.85, slide=(300, 0)),
        Element(fit_text("PARA QUE PARECIERAN MILES…", WHITE, 960, 88), 540, 880, t9 + 0.05),
        Element(fit_text("PLATAFORMA GIRATORIA", YELLOW, 960, 104), 540, 1020, T("plataforma")),
    ], extra=orbit_fx(540, 1470, 300, 70, T("plataforma"), 6, 0.5)))
    sfx += [("pop", t9 + 0.05), ("pop", T("plataforma")), ("whoosh", T("vueltas")), ("whoosh", T("delante de"))]
    # 11 · no saltaron: los empujaron
    t11 = T("y aquel océano")
    temp = T("los empujaron")
    S.append(Scene(t10, t11, sky, [
        Element(cliff(620, 1200), -40, 1220, t10, pop=False),
        Element(lemming(1.0, scared=True), 0, 0, t10, pop=False,
                path=lambda lt: (380 + max(0, lt - (temp - t10)) * 260, 1260 + max(0, lt - (temp - t10) - 0.4) ** 2 * 900)),
        Element(arrow(260, RED), 0, 0, temp, pop=False, path=lambda lt: (150 + min(lt, 0.4) * 300, 1180)),
        Element(fit_text("¿Y EL SALTO?", WHITE, 900, 110), 540, 880, t10 + 0.05, t1=T("no saltaron") - 0.05, fade=0.05),
        Element(fit_text("NO SALTARON…", WHITE, 900, 110), 540, 880, T("no saltaron"), t1=temp - 0.05, fade=0.05),
        Element(fit_text("¡LOS EMPUJARON!", YELLOW, 960, 130), 540, 880, temp),
    ], extra=sea_fx(1750, (40, 90, 140), 18, 1.4)))
    sfx += [("pop", t10 + 0.05), ("pop", T("no saltaron")), ("thud", temp), ("whoosh", temp + 0.3)]
    # 12 · el océano era un río
    t12 = T("en mil novecientos ochenta")
    tr = T("era un río")
    S.append(Scene(t11, t12, sky, [
        Element(m1, 540, 1700, t11, pop=False),
        Element(fit_text("EL «OCÉANO ÁRTICO»…", WHITE, 960, 100), 540, 880, t11 + 0.05),
        Element(fit_text("¡ERA UN RÍO!", YELLOW, 900, 140), 540, 1060, tr),
        Element(build_stamp("RÍO", (40, 90, 160), 140, -8), 540, 1340, tr + 0.2),
    ], extra=river_fx(1500)))
    sfx += [("pop", t11 + 0.05), ("thud", tr), ("ding", tr + 0.2)]
    # 13 · 1982 la tele canadiense
    t13 = T("los lémings no")
    S.append(Scene(t12, t13, dark, [
        Element(tv("1982"), 540, 1380, t12 + 0.05, scale=1.1, wobble=2),
        Element(fit_text("LA TELE CANADIENSE", WHITE, 960, 100), 540, 880, T("un programa")),
        Element(fit_text("LO DESTAPÓ TODO", YELLOW, 960, 120), 540, 1020, T("lo destapó")),
    ]))
    sfx += [("pop", t12 + 0.05), ("pop", T("un programa")), ("ding", T("lo destapó"))]
    # 14 · la verdad sobre los lemmings
    t14 = T("veredicto")
    tbus = T("cuando hay")
    S.append(Scene(t13, t14, green, lem_run(-80, 1720, 260, tbus, 5, 140, 0.7, hop=10) + [
        Element(build_stamp("NO SE SUICIDAN", (255, 255, 255), 110, -6), 540, 1150, t13 + 0.1, t1=tbus - 0.05, fade=0.1),
        Element(fit_text("SI HAY DEMASIADOS…", WHITE, 960, 100), 540, 880, tbus),
        Element(fit_text("SE VAN A BUSCAR SITIO", YELLOW, 960, 100), 540, 1020, T("buscar sitio")),
        Element(fit_text("Y ALGUNO SE AHOGA AL CRUZAR EL AGUA", WHITE, 980, 64), 540, 1220, T("alguno se ahoga")),
    ]))
    sfx += [("thud", t13 + 0.1), ("pop", tbus), ("pop", T("buscar sitio")), ("pop", T("alguno se ahoga"))]
    # 15 · veredicto
    t15 = T("envíaselo")
    S.append(Scene(t14, t15, red, [
        Element(label("VEREDICTO", 130, WHITE), 540, 880, t14 + 0.05),
        Element(build_stamp("NO PASÓ DE VERDAD", (255, 255, 255), 120, -8), 540, 1150, T("no pasó", t14)),
    ], pepe=dict(x=800, y=1820, mood="shock", scale=0.9)))
    sfx += [("pop", t14 + 0.05), ("thud", T("no pasó", t14)), ("ding", T("no pasó", t14) + 0.15)]
    S.append(end_card(t15, dur, blue, sfx, "¿TE LO CREÍAS?"))
    return toks, dur, S, sfx, "mystery"




def circle_fx(x, y, r, t0, t1=1e9, color=YELLOW, width=10):
    def fx(frame, t, lt):
        if t < t0 or t > t1:
            return
        rr = r * (1 + 0.08 * math.sin(t * 8))
        ImageDraw.Draw(frame).ellipse([x - rr, y - rr, x + rr, y + rr], outline=color + (255,), width=width)
    return fx


def zoom_fx(G, t0, gy, z1=2.6, d=1.6):
    def fx(frame, t, lt):
        if t < t0:
            return
        z = 1 + (z1 - 1) * ease_in_out(clamp((t - t0) / d))
        paste(frame, G, 540, gy, z)
    fx.under = True
    return fx


# ============================================================= VIDEO 14 · REJILLA CENTELLEANTE
def video14():
    toks, dur, T = load(14)
    sfx = SFX()
    HOOK[14] = dict(lines=[("TUS OJOS VAN A VER", WHITE), ("PUNTOS NEGROS", YELLOW), ("QUE NO EXISTEN", WHITE)],
                    t=T("lo probamos") - 0.05, y=380)
    black = bigbg((24, 24, 28), (12, 12, 16), 141, tex=3)
    teal = bigbg((30, 110, 120), (16, 70, 80), 142)
    purple = bigbg((70, 40, 110), (40, 24, 70), 143)
    red = bigbg((150, 30, 36), (90, 16, 22), 144)
    sky = bigbg((120, 170, 220), (210, 225, 240), 145)
    pink = bigbg((200, 90, 120), (130, 50, 80), 146)
    dark = bigbg((40, 44, 52), (20, 22, 28), 147)
    G = scint_grid(1000, 1000, 125, 17, 34)
    GY = 1390
    FIX = (0, 0, 0, 0)
    S = []
    # 1 · gancho: la rejilla desde el fotograma 0
    t1 = T("lo probamos")
    S.append(Scene(0, t1, black, [Element(G, 540, GY, 0.0, pop=False)], cam=FIX))
    sfx += [("ding", 0.1)]
    # 2 · lo probamos: cuenta los puntos negros
    t2 = T("tienes cinco")
    S.append(Scene(t1, t2, black, [
        Element(G, 540, GY, t1, pop=False),
        Element(fit_text("CUENTA LOS PUNTOS NEGROS", YELLOW, 980, 84), 540, 835, T("cuenta los")),
    ], cam=FIX))
    sfx += [("pop", T("cuenta los"))]
    # 3 · cuenta atrás
    t3 = T("cuántos has")
    els = [Element(G, 540, GY, t2, pop=False), Element(fit_text("TIENES 5 SEGUNDOS", WHITE, 900, 84), 540, 835, t2 + 0.05, t1=T("cinco", t2 + 0.6) - 0.05, fade=0.05)]
    nums = [("cinco", "5"), ("cuatro", "4"), ("tres", "3"), ("dos", "2"), ("uno", "1")]
    ts = [T(w, t2 + 0.6) for w, _ in nums]
    for i, (w, d) in enumerate(nums):
        te = ts[i + 1] - 0.05 if i + 1 < len(ts) else t3 - 0.05
        els.append(Element(big_text(d, 150, YELLOW, 10), 540, 770, ts[i], t1=te, fade=0.05))
        sfx.append(("tick", ts[i]))
    S.append(Scene(t2, t3, black, els, cam=FIX))
    sfx += [("pop", t2 + 0.05)]
    # 4 · ¿cuántos has contado?
    t4 = T("la respuesta")
    S.append(Scene(t3, t4, purple, [
        Element(G, 540, GY, t3, pop=False, scale=0.8),
        Element(fit_text("¿CUÁNTOS HAS CONTADO?", WHITE, 980, 90), 540, 835, t3 + 0.05),
        Element(label("¿10?", 150, YELLOW), 200, 1090, T("diez"), rot=8),
        Element(label("¿20?", 150, YELLOW), 880, 1090, T("veinte"), rot=-8),
    ]))
    sfx += [("pop", t3 + 0.05), ("pop", T("diez")), ("pop", T("veinte"))]
    # 5 · cero
    t5 = T("míralo otra")
    S.append(Scene(t4, t5, red, [
        Element(big_zero(), 540, 1250, T("cero"), wobble=2),
        Element(fit_text("LA RESPUESTA ES…", WHITE, 900, 100), 540, 860, t4 + 0.05),
        Element(fit_text("NI UN SOLO PUNTO NEGRO", WHITE, 980, 90), 540, 1620, T("no hay ni")),
        Element(fit_text("TODOS SON BLANCOS", YELLOW, 960, 104), 540, 1760, T("todos son")),
    ], pepe=dict(x=900, y=1900, mood="shock", scale=0.7, t0=T("cero"))))
    sfx += [("pop", t4 + 0.05), ("thud", T("cero")), ("pop", T("no hay ni")), ("ding", T("todos son"))]
    # 6 · mira un punto: se vuelve blanco; los negros aparecen donde no miras
    t6 = T("es como si")
    tneg = T("y los negros")
    cx, cy = 540 - 520 + 20 + 437, GY - 520 + 20 + 437  # un cruce cerca del centro (marco de 20 px)
    S.append(Scene(t5, t6, black, [
        Element(G, 540, GY, t5, pop=False),
        Element(fit_text("MIRA UN PUNTO: SE VUELVE BLANCO", YELLOW, 980, 74), 540, 835, T("cuando miras"), t1=tneg - 0.05, fade=0.05),
        Element(fit_text("LOS NEGROS SALEN DONDE NO MIRAS", WHITE, 980, 74), 540, 835, tneg),
    ], extra=circle_fx(cx, cy, 52, T("cuando miras"), tneg), cam=FIX))
    sfx += [("pop", T("cuando miras")), ("pop", tneg)]
    # 7 · como si se escondieran
    t7 = T("se llama")
    S.append(Scene(t6, t7, dark, [
        Element(G, 400, 1350, t6, pop=False, scale=0.6, rot=-6),
        Element(fit_text("COMO SI SE ESCONDIERAN DE TI", YELLOW, 980, 80), 540, 870, t6 + 0.05),
    ], pepe=dict(x=830, y=1860, mood="think", scale=0.85)))
    sfx += [("pop", t6 + 0.05)]
    # 8 · rejilla centelleante
    t8 = T("la descubrieron")
    S.append(Scene(t7, t8, teal, [
        Element(G, 540, 1450, t7, pop=False, scale=0.7, rot=4),
        Element(label("REJILLA", 140, WHITE), 540, 880, T("rejilla")),
        Element(label("CENTELLEANTE", 130, YELLOW), 540, 1040, T("centelleante")),
    ]))
    sfx += [("pop", T("rejilla")), ("ding", T("centelleante"))]
    # 9 · 1994, investigadores alemanes
    t9 = T("tiene que ver")
    S.append(Scene(t8, t9, sky, [
        Element(calendar(1994), 260, 1250, T("mil novecientos"), scale=0.75, rot=-5),
        Element(flag_de(300), 800, 1200, T("alemanes")),
        Element(neurologist(), 380, 1900, T("unos investigadores"), scale=1.0, slide=(-300, 0)),
        Element(librarian(), 740, 1900, T("unos investigadores") + 0.2, scale=1.0, slide=(300, 0)),
        Element(fit_text("LOS LINGELBACH", INK, 900, 110, 0), 540, 880, T("língelbaj")),
    ]))
    sfx += [("pop", T("mil novecientos")), ("pop", T("alemanes")), ("pop", T("unos investigadores")), ("pop", T("língelbaj"))]
    # 10 · el ojo compara la luz
    t10 = T("y aquí viene")
    eye, _ = eye_section(300)
    S.append(Scene(t9, t10, pink, [
        Element(eye, 540, 1350, t9 + 0.05, scale=1.0),
        Element(fit_text("TU OJO COMPARA LA LUZ", WHITE, 980, 96), 540, 870, T("compara")),
        Element(fit_text("CON LO DE ALREDEDOR", YELLOW, 980, 96), 540, 1000, T("alrededor")),
        Element(fit_text("SOBRE TODO DE REOJO", WHITE, 900, 96), 540, 1780, T("de reojo")),
    ], cam=(0, 40, 0, -40)))
    sfx += [("pop", t9 + 0.05), ("pop", T("compara")), ("pop", T("alrededor")), ("pop", T("de reojo"))]
    # 11 · los científicos no se ponen de acuerdo
    t11 = T("un truco")
    S.append(Scene(t10, t11, purple, [
        Element(brain(460), 540, 1380, t10 + 0.05, wobble=3),
        Element(qmark(200), 230, 1200, T("científicos"), wobble=8),
        Element(qmark(200), 860, 1250, T("científicos") + 0.25, wobble=8),
        Element(fit_text("LO MÁS CURIOSO…", YELLOW, 900, 110), 540, 870, t10 + 0.05),
        Element(fit_text("LOS CIENTÍFICOS AÚN NO", WHITE, 980, 90), 540, 1720, T("científicos")),
        Element(fit_text("SABEN DEL TODO POR QUÉ", WHITE, 980, 90), 540, 1830, T("de acuerdo")),
    ]))
    sfx += [("ding", t10 + 0.05), ("pop", T("científicos")), ("pop", T("científicos") + 0.25), ("pop", T("de acuerdo"))]
    # 12 · el truco: acerca el móvil
    t12 = T("envíaselo")
    tac = T("acerca mucho")
    S.append(Scene(t11, t12, black, [
        Element(G, 0, 0, t11, pop=False, path=lambda lt: (540, GY), scale=1.0, t1=tac - 0.02, fade=0.01),
        Element(fit_text("UN TRUCO: ACERCA EL MÓVIL", YELLOW, 980, 84), 540, 835, t11 + 0.05),
    ], extra=zoom_fx(G, tac, GY), cam=FIX))
    sfx += [("pop", t11 + 0.05), ("whoosh", tac)]
    S.append(end_card(t12, dur, teal, sfx, "¿LOS HAS VISTO?"))
    return toks, dur, S, sfx, "light"


def under(f):
    f.under = True
    return f


def front_ice_fx(level=1500, color=ICE):
    f = ice_field_fx(level, color)
    def fx(frame, t, lt):
        f(frame, t, lt)
    return fx


def shake_path(x, y, amp, t0=0.0, freq=23):
    return lambda lt: (x + (math.sin(lt * freq) * amp if lt > t0 else 0), y + (math.cos(lt * freq * 1.3) * amp * 0.5 if lt > t0 else 0))


def cube_fx(x, y, w, h, t0):
    def fx(frame, t, lt):
        if t < t0:
            return
        a = clamp((t - t0) / 0.4)
        lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        d = ImageDraw.Draw(lay)
        d.rounded_rectangle([x - w / 2, y - h / 2, x + w / 2, y + h / 2], 40, fill=(200, 230, 255, int(110 * a)), outline=(240, 250, 255, int(255 * a)), width=12)
        d.line([(x - w / 2 + 50, y - h / 2 + 60), (x - w / 2 + 50, y - h / 2 + 260)], fill=(255, 255, 255, int(200 * a)), width=14)
        frame.alpha_composite(lay)
    return fx


def snow_fx(n=120, seed=7, speed=1.0):
    rng = np.random.default_rng(seed)
    xs, ys, sp, sz = rng.uniform(0, W, n), rng.uniform(0, H, n), rng.uniform(60, 200, n), rng.uniform(3, 8, n)

    def fx(frame, t, lt):
        d = ImageDraw.Draw(frame)
        for i in range(n):
            y = (ys[i] + t * sp[i] * speed) % H
            x = (xs[i] - t * sp[i] * 0.4 + math.sin(t * 2 + i) * 18) % W
            d.ellipse([x - sz[i], y - sz[i], x + sz[i], y + sz[i]], fill=(255, 255, 255, 220))
    return fx


# ============================================================= VIDEO 15 · SHACKLETON PARTE 1
def video15():
    toks, dur, T = load(15)
    sfx = SFX()
    HOOK[15] = dict(lines=[("ATRAPADOS EN EL HIELO", WHITE), ("Y EL HIELO EMPEZÓ", YELLOW), ("A APLASTAR SU BARCO", YELLOW)],
                    t=T("parte uno") - 0.05, y=380)
    polar = bigbg((120, 150, 190), (200, 215, 235), 151)
    night = stars_on(bigbg((12, 18, 44), (40, 50, 90), 152), 150)
    storm = bigbg((60, 70, 90), (110, 120, 140), 153)
    sepia = bigbg((210, 190, 150), (170, 145, 105), 154)
    sea = bigbg((50, 100, 150), (120, 170, 210), 155)
    red = bigbg((140, 30, 36), (80, 16, 22), 156)
    teal = bigbg((30, 110, 120), (16, 70, 80), 157)
    dark = bigbg((30, 34, 44), (14, 16, 22), 158)
    SHIP = endurance(760)
    CR = endurance(760, crushed=1.0)
    LEAD = explorer((40, 60, 90), 1.0, leader=True)
    MEN = [explorer(c, 0.6) for c in ((150, 70, 40), (60, 100, 70), (120, 60, 90), (90, 90, 110), (160, 120, 50))]
    S = []
    # 1 · gancho: barco aplastado por el hielo
    t1 = T("parte uno")
    S.append(Scene(0, t1, storm, [
        Element(SHIP, 0, 0, 0.0, pop=False, path=shake_path(560, 1560, 6, 1.5), wobble=1.5),
        Element(ice_floe(560, 160, 3), 0, 0, 0.0, pop=False, path=lambda lt: (-60 + min(lt, 4) * 30, 1560)),
        Element(ice_floe(560, 160, 4), 0, 0, 0.0, pop=False, path=lambda lt: (1140 - min(lt, 4) * 30, 1580)),
    ], extra=combine(ice_field_fx(1560), snow_fx(90)), cam=(0, -20, 0, 20)))
    sfx += [("whoosh", 0.1), ("thud", 1.5), ("thud", 3.2), ("thud", 4.6)]
    # 2 · 1915, Shackleton quiere cruzar la Antártida
    t2 = T("su barco se")
    S.append(Scene(t1, t2, polar, [
        Element(label("PARTE 1", 130, YELLOW), 540, 880, t1 + 0.02, t1=T("mil novecientos") + 0.6, fade=0.05),
        Element(calendar(1915), 250, 1250, T("mil novecientos"), scale=0.7, rot=-6),
        Element(LEAD, 700, 1900, T("érnest"), scale=2.2, slide=(400, 0)),
        Element(fit_text("ERNEST SHACKLETON", YELLOW, 960, 110), 540, 880, T("érnest")),
        Element(fit_text("CRUZAR LA ANTÁRTIDA A PIE", WHITE, 960, 84), 540, 1010, T("cruzar la")),
    ], extra=ice_field_fx(1700)))
    sfx += [("pop", t1 + 0.02), ("pop", T("mil novecientos")), ("whoosh", T("érnest")), ("pop", T("cruzar la"))]
    # 3 · el barco Endurance y 28 hombres
    t3 = T("pero en enero")
    men_els = [Element(MEN[i % 5], 140 + i * 115, 1900, T("veintiocho") + 0.07 * i, scale=0.9) for i in range(8)]
    S.append(Scene(t2, t3, sea, [
        Element(SHIP, 0, 0, t2, pop=False, path=lambda lt: (430 + lt * 35, 1350 + math.sin(lt * 2) * 10), scale=0.9),
        Element(fit_text("ENDURANCE", YELLOW, 900, 130), 540, 880, T("endúrans")),
        Element(fit_text("= «RESISTENCIA»", WHITE, 900, 100), 540, 1020, T("resistencia")),
        Element(fit_text("28 HOMBRES", WHITE, 700, 110), 540, 1640, T("veintiocho")),
    ] + men_els, extra=sea_fx(1450, (40, 90, 140), 16, 1.2)))
    sfx += [("pop", T("endúrans")), ("pop", T("resistencia")), ("ding", T("veintiocho"))]
    # 4 · enero, mar de Weddell: el hielo se cierra
    t4 = T("pasan los meses")
    tci = T("el hielo se cierra")
    S.append(Scene(t3, t4, sea, [
        Element(map_antarctica(), 540, 1300, t3, pop=False, scale=1.0, t1=tci - 0.05, fade=0.15),
        Element(fit_text("ENERO DE 1915 · MAR DE WEDDELL", WHITE, 980, 76), 540, 870, t3 + 0.05, t1=tci - 0.05, fade=0.05),
        Element(SHIP, 540, 1560, tci, pop=False, scale=0.85),
        Element(ice_floe(620, 180, 5), 0, 0, tci, pop=False, path=lambda lt: (-300 + min(lt, 1.2) * 300, 1600)),
        Element(ice_floe(620, 180, 6), 0, 0, tci, pop=False, path=lambda lt: (1380 - min(lt, 1.2) * 300, 1610)),
        Element(fit_text("EL HIELO SE CIERRA…", WHITE, 960, 104), 540, 870, tci),
        Element(fit_text("…Y YA NO LO SUELTA", YELLOW, 960, 104), 540, 1000, T("y ya no")),
    ], extra=crack_fx(0, 0, 1e9)))
    sfx += [("paper", t3), ("whoosh", tci), ("thud", tci + 1.2), ("pop", T("y ya no"))]
    # 5 · pasan los meses: invierno antártico
    t5 = T("el barco va")
    S.append(Scene(t4, t5, night, [
        Element(SHIP, 540, 1560, t4, pop=False, scale=0.85),
        Element(fit_text("PASAN LOS MESES…", WHITE, 900, 110), 540, 870, t4 + 0.05),
        Element(fit_text("INVIERNO ANTÁRTICO", YELLOW, 960, 100), 540, 1000, T("llega el")),
        Element(fit_text("OSCURIDAD Y FRÍO EXTREMO", WHITE, 960, 80), 540, 1830, T("oscuridad")),
    ], extra=combine(ice_field_fx(1560, (200, 210, 230)), snow_fx(140, 9, 1.4)), cam=(0, 30, 0, -30)))
    sfx += [("pop", t4 + 0.05), ("pop", T("llega el")), ("pop", T("oscuridad"))]
    # 6 · como un juguete en un cubito de hielo
    t6 = T("y entonces")
    S.append(Scene(t5, t6, teal, [
        Element(SHIP, 0, 0, t5, pop=False, path=lambda lt: (540 + math.sin(lt * 1.3) * 40, 1420), scale=0.62, wobble=3),
        Element(fit_text("A LA DERIVA", WHITE, 900, 120), 540, 870, t5 + 0.05),
        Element(fit_text("COMO UN JUGUETE EN UN CUBITO", YELLOW, 980, 80), 540, 1800, T("como un")),
    ], extra=cube_fx(540, 1360, 640, 560, T("como un"))))
    sfx += [("pop", t5 + 0.05), ("ding", T("como un"))]
    # 7 · el hielo aprieta: crujen, se dobla
    t7 = T("el veintisiete")
    tdob = T("el casco se")
    S.append(Scene(t6, t7, storm, [
        Element(SHIP, 0, 0, t6, pop=False, path=shake_path(560, 1560, 9, 0.3), t1=tdob - 0.02, fade=0.01),
        Element(CR, 0, 0, tdob, pop=False, path=shake_path(560, 1590, 7, 0.0), scale=1.0),
        Element(ice_floe(600, 200, 7), 0, 0, t6, pop=False, path=lambda lt: (-80 + min(lt, 3) * 45, 1580)),
        Element(ice_floe(600, 200, 8), 0, 0, t6, pop=False, path=lambda lt: (1160 - min(lt, 3) * 45, 1600)),
        Element(fit_text("EL HIELO APRIETA", WHITE, 900, 110), 540, 870, t6 + 0.05),
        Element(fit_text("LAS MADERAS CRUJEN", YELLOW, 960, 96), 540, 1000, T("las maderas")),
        Element(build_stamp("¡CRACK!", RED, 120, -10), 830, 1150, tdob),
    ], extra=ice_field_fx(1570), cam=(0, 0, 0, -20)))
    sfx += [("pop", t6 + 0.05), ("thud", T("las maderas")), ("thud", tdob), ("thud", tdob + 0.35)]
    # 8 · 27 de octubre: abandonen el barco
    t8 = T("sacan los botes")
    S.append(Scene(t7, t8, red, [
        Element(LEAD, 330, 1920, t7 + 0.05, scale=2.4),
        Element(fit_text("27 DE OCTUBRE", WHITE, 900, 110), 540, 870, t7 + 0.05),
        Element(fit_text("«¡ABANDONEN", YELLOW, 700, 120), 730, 1180, T("abandonen")),
        Element(fit_text("EL BARCO!»", YELLOW, 700, 120), 730, 1320, T("abandonen") + 0.3),
    ], cam=(0, 40, 0, -40)))
    sfx += [("pop", t7 + 0.05), ("thud", T("abandonen")), ("pop", T("abandonen") + 0.3)]
    # 9 · botes, comida, perros: acampan sobre el hielo
    t9 = T("en medio del")
    S.append(Scene(t8, t9, polar, [
        Element(lifeboat(440), 300, 1640, T("los botes"), slide=(-400, 0)),
        Element(suitcase(), 760, 1600, T("la comida"), scale=0.6),
        Element(dog(1.0), 260, 1880, T("los perros"), slide=(-300, 0)),
        Element(dog(0.9), 520, 1890, T("los perros") + 0.2, slide=(-300, 0)),
        Element(tent((230, 150, 40), 300), 820, 1880, T("y acampan")),
        Element(fit_text("SACAN LOS BOTES, LA COMIDA…", WHITE, 980, 80), 540, 870, t8 + 0.05),
        Element(fit_text("…Y ACAMPAN SOBRE EL HIELO", YELLOW, 980, 88), 540, 1000, T("y acampan")),
    ], extra=ice_field_fx(1650)))
    sfx += [("pop", T("los botes")), ("pop", T("la comida")), ("pop", T("los perros")), ("pop", T("y acampan"))]
    # 10 · en medio del océano (plano general)
    t10 = T("un mes después")
    S.append(Scene(t9, t10, sea, [
        Element(ice_floe(860, 160, 11), 540, 1400, t9, pop=False),
        Element(tent((230, 150, 40), 200), 420, 1420, t9, pop=False),
        Element(tent((200, 90, 40), 180), 660, 1425, t9, pop=False),
        Element(ice_floe(260, 80, 12), 0, 0, t9, pop=False, path=lambda lt: (150 + lt * 20, 1700)),
        Element(ice_floe(300, 90, 13), 0, 0, t9, pop=False, path=lambda lt: (900 - lt * 15, 1240)),
        Element(fit_text("EN MEDIO DEL OCÉANO", YELLOW, 960, 110), 540, 870, t9 + 0.05),
    ], extra=under(sea_fx(1430, (40, 90, 140), 10, 0.8)), cam=(0, -60, 0, 60)))
    sfx += [("pop", t9 + 0.05)]
    # 11 · el Endurance se hunde
    t11 = T("ahora están")
    th = T("se hunde")
    S.append(Scene(t10, t11, storm, [
        Element(CR, 0, 0, t10, pop=False, path=lambda lt: (620, 1500 + max(0, lt - (th - t10)) ** 1.5 * 170), spin=0),
        Element(MEN[0], 160, 1680, t10 + 0.1, scale=1.3),
        Element(MEN[1], 320, 1690, t10 + 0.2, scale=1.25),
        Element(fit_text("UN MES DESPUÉS…", WHITE, 900, 110), 540, 870, t10 + 0.05),
        Element(fit_text("SE HUNDE DELANTE DE ELLOS", YELLOW, 980, 88), 540, 1000, th),
    ], extra=front_ice_fx(1640)))
    sfx += [("pop", t10 + 0.05), ("whoosh", th), ("thud", th + 0.6)]
    # 12 · solos
    t12 = T("y debajo de")
    S.append(Scene(t11, t12, dark, [
        Element(ice_floe(520, 120, 14), 540, 1480, t11, pop=False),
        Element(MEN[2], 470, 1520, t11, pop=False, scale=0.8),
        Element(MEN[3], 600, 1520, t11, pop=False, scale=0.8),
        Element(fit_text("SOLOS", WHITE, 700, 150), 540, 880, T("solos")),
        Element(fit_text("SIN BARCO · SIN AYUDA", YELLOW, 960, 96), 540, 1040, T("sin forma")),
        Element(fit_text("A CIENTOS DE KM DE TIERRA", WHITE, 980, 80), 540, 1800, T("a cientos")),
    ], extra=under(sea_fx(1500, (20, 50, 90), 10, 0.8)), cam=(0, -40, 0, 40)))
    sfx += [("thud", T("solos")), ("pop", T("sin forma")), ("pop", T("a cientos"))]
    # 13 · el hielo se rompe bajo las tiendas
    t13 = T("lo que hicieron")
    tro = T("a romperse")
    S.append(Scene(t12, t13, night, [
        Element(tent((230, 150, 40), 300), 330, 1700, t12, pop=False),
        Element(tent((200, 90, 40), 280), 760, 1710, t12, pop=False),
        Element(fit_text("Y DEBAJO DE SUS TIENDAS…", WHITE, 980, 90), 540, 870, t12 + 0.05),
        Element(fit_text("EL HIELO SE ROMPE", YELLOW, 960, 120), 540, 1010, tro),
    ], extra=combine(ice_field_fx(1650), crack_fx(560, 1660, tro - 0.3, 300, 18)), cam=(0, 0, 0, -30)))
    sfx += [("pop", t12 + 0.05), ("thud", tro - 0.3), ("thud", tro + 0.2)]
    # 14 · continuará
    t14 = T("envíaselo")
    S.append(Scene(t13, t14, teal, [
        Element(fit_text("LO QUE HICIERON DESPUÉS…", WHITE, 980, 90), 540, 880, t13 + 0.05),
        Element(label("PARTE 2", 170, YELLOW), 540, 1080, T("la parte dos")),
        Element(fit_text("¡SÍGUENOS!", WHITE, 700, 110), 400, 1300, T("síguenos")),
    ], pepe=dict(x=820, y=1850, mood="point", scale=0.9)))
    sfx += [("pop", t13 + 0.05), ("ding", T("la parte dos")), ("pop", T("síguenos"))]
    S.append(end_card(t14, dur, polar, sfx, "¿HABRÍAS AGUANTADO?"))
    return toks, dur, S, sfx, "tense"



# ============================================================= VIDEO 16 · NANCY WAKE
def video16():
    toks, dur, T = load(16)
    sfx = SFX()
    HOOK[16] = dict(lines=[("LA GESTAPO PAGABA", WHITE), ("5 MILLONES POR ELLA", YELLOW), ("…Y NUNCA LA ATRAPÓ", WHITE)],
                    t=T("espías que") - 0.05, y=380)
    dark = bigbg((40, 44, 52), (20, 22, 28), 161)
    sepia = bigbg((210, 190, 150), (170, 145, 105), 162)
    blue = bigbg((40, 60, 100), (20, 30, 60), 163)
    red = bigbg((140, 30, 36), (80, 16, 22), 164)
    sky = bigbg((120, 170, 220), (210, 225, 240), 165)
    night = stars_on(bigbg((18, 26, 64), (40, 52, 110), 166), 130)
    green = bigbg((70, 110, 70), (40, 70, 44), 167)
    gold = bigbg((120, 90, 40), (70, 50, 20), 168)
    gray = bigbg((90, 94, 104), (50, 54, 62), 169)
    NC = nancy(1.0)
    NA = nancy(1.0, "agent")
    GES = (38, 38, 44)
    S = []
    # 1 · gancho
    t1 = T("espías que")
    S.append(Scene(0, t1, dark, [
        Element(officer(1.0, GES), 120, 1920, 0.0, pop=False, scale=1.1),
        Element(officer(1.0, GES), 960, 1920, 0.0, pop=False, scale=1.1),
        Element(NC, 380, 1900, 0.0, pop=False, scale=1.55, wobble=1.2),
        Element(wanted_reward(), 0, 0, 0.0, pop=False, path=lambda lt: (790, 1330 + math.sin(lt * 2) * 12), rot=6, scale=0.66),
    ], cam=(0, 0, 0, -30)))
    sfx += [("thud", 0.05), ("ding", T("nunca la"))]
    # 2 · serie
    t2 = T("se llamaba")
    S.append(Scene(t1, t2, dark, [Element(fit_text("ESPÍAS QUE ENGAÑARON A HITLER", YELLOW, 980, 100), 540, 1000, t1 + 0.05)],
                   pepe=dict(x=780, y=1800, mood="think", scale=0.95)))
    sfx += [("pop", t1 + 0.05)]
    # 3 · quién era
    t3 = T("pero cuando")
    S.append(Scene(t2, t3, sepia, [
        Element(NC, 330, 1900, t2 + 0.05, scale=1.3),
        Element(man_suit(1.0), 0, 0, T("se casó"), pop=False, path=lambda lt: (1100 - min(lt, 0.6) / 0.6 * 340, 1900), scale=1.25),
        Element(fit_text("NANCY WAKE", RED, 900, 130, 0), 540, 880, T("nánsi")),
        Element(fit_text("NUEVA ZELANDA · PERIODISTA EN PARÍS", INK, 980, 70, 0), 540, 1010, T("nació"), t1=T("se casó") - 0.05, fade=0.05),
        Element(fit_text("SE CASA EN MARSELLA", INK, 960, 80, 0), 540, 1010, T("se casó")),
    ], cam=(0, 40, 0, -30)))
    sfx += [("pop", t2 + 0.05), ("pop", T("nánsi")), ("pop", T("nació")), ("whoosh", T("se casó"))]
    # 4 · Francia ocupada: doble vida
    t4 = T("esconde a")
    S.append(Scene(t3, t4, gray, [
        Element(map_france(), 540, 1350, t3 + 0.05, scale=1.1),
        Element(fit_text("FRANCIA OCUPADA", WHITE, 900, 120), 540, 870, T("ocupan")),
        Element(build_stamp("DOBLE VIDA", RED, 130, -8), 540, 1700, T("doble vida")),
    ]))
    sfx += [("paper", t3 + 0.05), ("pop", T("ocupan")), ("thud", T("doble vida"))]
    # 5 · esconde soldados y refugiados
    t5 = T("la gestapo la")
    walk = [Element(person_front(c), 0, 0, t4 + 0.2 + 0.15 * i, pop=False,
                    path=lambda lt, i=i: (-120 - i * 170 + lt * 260, 1880 - abs(math.sin(lt * 7 + i)) * 10), scale=0.95)
            for i, c in enumerate(((110, 120, 80), (60, 120, 190), (120, 100, 80), (110, 120, 80)))]
    S.append(Scene(t4, t5, night, walk + [
        Element(NC, 0, 0, t4, pop=False, path=lambda lt: (60 + lt * 260, 1900), scale=1.05),
        Element(fit_text("ESCONDE A SOLDADOS ALIADOS", WHITE, 980, 84), 540, 870, t4 + 0.05),
        Element(fit_text("Y LOS AYUDA A ESCAPAR", YELLOW, 960, 100), 540, 1000, T("los ayuda")),
    ]))
    sfx += [("pop", t4 + 0.05), ("pop", T("los ayuda"))]
    # 6 · la Gestapo la vigila
    t6 = T("por eso")
    tesc = T("siempre se")
    S.append(Scene(t5, t6, dark, [
        Element(officer(1.0, GES), 220, 1900, t5 + 0.05, scale=1.3),
        Element(officer(1.0, GES), 470, 1910, t5 + 0.2, scale=1.25),
        Element(NC, 0, 0, t5, pop=False, path=lambda lt: (820 + max(0, lt - (tesc - t5)) * 500, 1900), scale=1.2),
        Element(fit_text("LA GESTAPO LA VIGILA…", WHITE, 960, 100), 540, 870, t5 + 0.05),
        Element(fit_text("…Y SE LES ESCURRE", YELLOW, 960, 110), 540, 1000, tesc),
    ]))
    sfx += [("pop", t5 + 0.05), ("pop", t5 + 0.2), ("whoosh", tesc + 0.2)]
    # 7 · la Ratita Blanca
    t7 = T("en mil novecientos cuarenta y tres")
    S.append(Scene(t6, t7, blue, [
        Element(white_mouse(1.6), 540, 1560, T("la ratita"), wobble=3),
        Element(fit_text("LA LLAMABAN…", WHITE, 900, 100), 540, 870, t6 + 0.05),
        Element(fit_text("«LA RATITA BLANCA»", YELLOW, 980, 120), 540, 1010, T("la ratita")),
    ], pepe=dict(x=880, y=1900, mood="point", scale=0.7)))
    sfx += [("pop", t6 + 0.05), ("ding", T("la ratita"))]
    # 8 · Pirineos a pie
    t8 = T("y en vez")
    mp = mountain_layer(1300, 900, [(100, 420), (330, 140), (600, 330), (860, 90), (1200, 380)], (90, 100, 130), 8)
    S.append(Scene(t7, t8, sky, [
        Element(mp, 540, 2000, t7, pop=False),
        Element(calendar(1943), 200, 1250, t7 + 0.05, scale=0.6, rot=-6),
        Element(NC, 0, 0, t7, pop=False, path=lambda lt: (250 + lt * 120, 1820 - lt * 70), scale=0.6),
        Element(fit_text("HUYE A PIE POR LOS PIRINEOS", WHITE, 980, 84), 540, 870, T("tiene que")),
        Element(sign("ESPAÑA", 360, 130), 860, 1640, T("hasta españa"), slide=(300, 0)),
    ], extra=snow_fx(60, 3, 0.8)))
    sfx += [("pop", t7 + 0.05), ("pop", T("tiene que")), ("pop", T("hasta españa"))]
    # 9 · Londres: agente secreta
    t9 = T("en abril")
    S.append(Scene(t8, t9, gray, [
        Element(sign("LONDRES", 440, 140), 280, 1700, t8 + 0.05),
        Element(NA, 760, 1900, T("se hace"), scale=1.2, slide=(400, 0)),
        Element(fit_text("EN VEZ DE QUEDARSE A SALVO…", WHITE, 980, 84), 540, 870, t8 + 0.05),
        Element(build_stamp("AGENTE SECRETA", RED, 110, -8), 540, 1040, T("agente secreta")),
    ]))
    sfx += [("pop", t8 + 0.05), ("whoosh", T("se hace")), ("thud", T("agente secreta"))]
    # 10 · paracaídas 1944
    t10 = T("según contó")
    tg = T("miles de")
    PA = parachute(520)
    S.append(Scene(t9, t10, night, [
        Element(PA, 0, 0, t9, pop=False, path=lambda lt: (560 + math.sin(lt * 1.5) * 40, 1000 + lt * 90)),
        Element(NA, 0, 0, t9, pop=False, path=lambda lt: (560 + math.sin(lt * 1.5) * 40, 1000 + lt * 90 + 300), scale=0.55),
        Element(fit_text("ABRIL DE 1944", YELLOW, 900, 110), 540, 870, t9 + 0.05),
        Element(people_row(10, 0, 980), 540, 1880, tg),
        Element(fit_text("MILES DE GUERRILLEROS", WHITE, 960, 96), 540, 1000, tg),
    ]))
    sfx += [("whoosh", t9 + 0.05), ("pop", tg)]
    # 11 · 500 km en bici
    t11 = T("pero hay")
    S.append(Scene(t10, t11, green, [
        Element(bicycle(520), 0, 0, t10, pop=False, path=lambda lt: (170 + lt * 105, 1880 - abs(math.sin(lt * 8)) * 6)),
        Element(NA, 0, 0, t10, pop=False, path=lambda lt: (200 + lt * 105, 1720), scale=0.75),
        Element(radio_set(), 820, 1380, T("por radio"), scale=0.75),
        Element(fit_text("SEGÚN CONTÓ ELLA…", WHITE, 900, 84), 540, 870, t10 + 0.05),
        Element(fit_text("500 KM EN 3 DÍAS", YELLOW, 960, 130), 540, 1010, T("quinientos")),
    ]))
    sfx += [("pop", t10 + 0.05), ("ding", T("quinientos")), ("pop", T("por radio"))]
    # 12 · el final amargo
    t12 = T("terminó siendo")
    tdet = T("la gestapo lo")
    S.append(Scene(t11, t12, red, [
        Element(man_suit(1.0), 540, 1900, T("su marido"), scale=1.4),
        Element(heart_broken(), 0, 0, tdet, pop=True, path=lambda lt: (840, 1300), scale=0.55),
        Element(fit_text("UN FINAL AMARGO", WHITE, 900, 110), 540, 870, t11 + 0.05),
        Element(fit_text("SU MARIDO SE QUEDÓ EN MARSELLA", YELLOW, 980, 74), 540, 1000, T("su marido"), t1=tdet - 0.05, fade=0.05),
        Element(fit_text("LA GESTAPO LO DETUVO", YELLOW, 980, 96), 540, 1000, tdet),
    ]))
    sfx += [("pop", t11 + 0.05), ("pop", T("su marido")), ("thud", tdet)]
    # 13 · condecorada
    t13 = T("envíaselo")
    S.append(Scene(t12, t13, gold, [
        Element(NA, 540, 1920, t12, pop=False, scale=1.4),
        Element(medal(), 210, 1350, t12 + 0.3, scale=0.9, wobble=3),
        Element(croix(), 870, 1350, t12 + 0.5, scale=0.9, wobble=3),
        Element(fit_text("UNA DE LAS MUJERES", WHITE, 960, 96), 540, 870, t12 + 0.05),
        Element(fit_text("MÁS CONDECORADAS", YELLOW, 960, 120), 540, 1000, T("más condecoradas")),
    ], cam=(0, 40, 0, -30)))
    sfx += [("pop", t12 + 0.05), ("ding", t12 + 0.3), ("ding", t12 + 0.5), ("pop", T("más condecoradas"))]
    S.append(end_card(t13, dur, dark, sfx, "¿LA CONOCÍAS?"))
    return toks, dur, S, sfx, "tense"


VIDEOS.update({13: video13, 14: video14, 15: video15, 16: video16})
