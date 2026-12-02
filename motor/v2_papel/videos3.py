"""Tanda del 03-12-2026: v9 Einstein (¿PASÓ DE VERDAD?), v10 palmar largo (PRUÉBALO AHORA),
v11 Beck Weathers parte 3/3 (SUPERVIVENCIA), v12 Joséphine Baker (ESPÍAS).
Novedad: titular-gancho completo arriba desde el fotograma 0 (HOOK), como los Reels que mejor retuvieron (PV21/PV22)."""
from videos2 import *
from props3 import *

TEMPO.update({9: 1.08, 10: 1.05, 11: 1.08, 12: 1.08})
REPL.update({
    9: [("mil novecientos treinta y cinco", "1935"), ("rípliz", "RIPLEY'S"), ("quince", "15"), ("dieciséis", "16"),
        ("árau", "AARAU"), ("seis", "6")],
    10: [("tres", "3"), ("dos", "2"), ("uno", "1"), ("diez", "10")],
    11: [("bek uéders", "BECK WEATHERS"), ("uéders", "WEATHERS"), ("seis mil", "6.000"), ("madan ka ce", "MADAN K. C."),
         ("ka ce", "K. C.")],
    12: [("josefín béiker", "JOSÉPHINE BAKER"), ("béiker", "BAKER"), ("yak abté", "JACQUES ABTEY"), ("abté", "ABTEY"),
         ("mil novecientos treinta y nueve", "1939"), ("dos mil veintiuno", "2021")],
})
CHIP.update({9: "¿PASÓ DE VERDAD?", 10: "PRUÉBALO AHORA", 11: "SUPERVIVENCIA · PARTE 3/3", 12: "ESPÍAS QUE ENGAÑARON A HITLER"})
HOOK = {}


def hook_overlay(h):
    sprs = []
    for text, col in h["lines"]:
        s = big_text(text.replace("«", '"').replace("»", '"'), 128, col, 11)
        sprs.append((s, min(1.0, 1000 / s.img.width)))

    def ov(frame, t):
        if t > h["t"] + 0.25:
            return
        a = 1.0 if t <= h["t"] else 1 - (t - h["t"]) / 0.25
        y = h.get("y", 400)
        for i, (s, sc) in enumerate(sprs):
            k = 1.0 + 0.03 * math.sin(t * 5 + i)
            paste(frame, s, 540, y, sc * k, alpha=a)
            y += int(s.img.height * sc) + 18
    return ov


def ring_fx(x, y, r, t0, color=YELLOW):
    def fx(frame, t, lt):
        if t < t0:
            return
        d = ImageDraw.Draw(frame)
        rr = r * (1 + 0.06 * math.sin(t * 7))
        d.ellipse([x - rr, y - rr * 0.7, x + rr, y + rr * 0.7], outline=color + (255,), width=12)
    return fx


# ============================================================= VIDEO 9 · EINSTEIN
def video9():
    toks, dur, T = load(9)
    sfx = SFX()
    HOOK[9] = dict(lines=[("EINSTEIN SUSPENDIÓ", WHITE), ("MATEMÁTICAS", YELLOW)], t=T("lo has oído") - 0.05)
    blue = bigbg((40, 70, 120), (20, 36, 70), 91)
    purple = bigbg((70, 40, 110), (40, 24, 70), 92)
    paper = bigbg((236, 226, 200), (214, 200, 170), 93)
    sepia = bigbg((210, 190, 150), (170, 145, 105), 94)
    green = bigbg((40, 90, 70), (20, 50, 40), 95)
    red = bigbg((150, 30, 36), (90, 16, 22), 96)
    sky = bigbg((120, 170, 220), (210, 225, 240), 97)
    dark = bigbg((40, 44, 52), (20, 22, 28), 98)
    E1 = einstein(1.0)
    EL = einstein(1.0, "laugh")
    S = []
    # 1 · gancho
    t1 = T("lo has oído")
    S.append(Scene(0, t1, blue, [
        Element(E1, 400, 1900, 0.0, pop=False, scale=1.45),
        Element(exam_paper("SUSPENSO"), 830, 1300, 0.0, pop=False, rot=8, wobble=3, scale=0.8),
        Element(qmark(200), 870, 900, 0.6, wobble=8),
    ], cam=(0, 0, 0, -30)))
    sfx += [("thud", 0.05), ("pop", 0.6)]
    # 2 · lo has oído mil veces
    t2 = T("pero pasó de verdad")
    bubbles = []
    for i, (x, y) in enumerate([(260, 1100), (800, 1000), (330, 1500), (760, 1420), (540, 1760)]):
        cv = Canvas(380, 150)
        cv.rect(0, 0, 380, 150, WHITE).text((190, 75), "¡SUSPENDIÓ!", 62, RED)
        bubbles.append(Element(cv.sprite(), x, y, t1 + 0.15 + i * 0.25, rot=(-6 if i % 2 else 6), wobble=3))
        sfx.append(("pop", t1 + 0.15 + i * 0.25))
    S.append(Scene(t1, t2, dark, bubbles + [Element(fit_text("LO HAS OÍDO MIL VECES", YELLOW, 960, 100), 540, 860, t1 + 0.05)]))
    # 3 · ¿pasó de verdad?
    t3 = T("la frase se hizo")
    S.append(Scene(t2, t3, purple, [
        Element(qmark(380), 300, 1250, t2 + 0.05, wobble=6),
        Element(label("¿PASÓ DE VERDAD?", 120), 540, 880, t2 + 0.1),
        Element(fit_text("VAMOS A COMPROBARLO", WHITE, 900, 92), 540, 1060, T("vamos a comprobarlo")),
    ], pepe=dict(x=780, y=1820, mood="think", scale=1.0)))
    sfx += [("pop", t2 + 0.1), ("pop", T("vamos a comprobarlo"))]
    # 4 · 1935, columna de curiosidades
    t4 = T("el mayor matemático")
    S.append(Scene(t3, t4, sepia, [
        Element(calendar(1935), 250, 1250, T("mil novecientos"), scale=0.8, rot=-5),
        Element(clipping(), 720, 1400, T("una columna"), slide=(0, 900), rot=4, scale=0.6),
        Element(fit_text("UNA COLUMNA DE CURIOSIDADES", INK, 960, 80, 0), 540, 870, T("una columna")),
        Element(fit_text("RIPLEY'S · EE. UU.", RED, 700, 90, 0), 540, 1000, T("rípliz")),
    ]))
    sfx += [("pop", T("mil novecientos")), ("paper", T("una columna")), ("pop", T("rípliz"))]
    # 5 · el titular
    t5 = T("un rabino")
    S.append(Scene(t4, t5, paper, [
        Element(clipping(), 540, 1340, t4, pop=False, scale=1.05, wobble=1.5),
        Element(build_stamp("¿FAKE?", size=120), 830, 1700, T("suspendió matemáticas") + 0.3),
    ], cam=(0, 60, 0, -40)))
    sfx += [("paper", t4), ("thud", T("suspendió matemáticas") + 0.3)]
    # 6 · el rabino le enseña el recorte
    t6 = T("y él se rio")
    S.append(Scene(t5, t6, blue, [
        Element(rabbi(), 300, 1880, t5 + 0.05, scale=1.15),
        Element(clipping(), 560, 1250, T("le enseñó"), scale=0.38, rot=-8, slide=(-200, 0)),
        Element(E1, 800, 1900, T("al propio"), scale=1.15, slide=(400, 0)),
        Element(sign("PRINCETON", 460, 140), 540, 1060, t5 + 0.2, scale=0.9) if False else Element(fit_text("PRINCETON, EE. UU.", WHITE, 800, 90), 540, 870, T("princeton")),
    ]))
    sfx += [("pop", t5 + 0.05), ("paper", T("le enseñó")), ("pop", T("al propio"))]
    # 7 · se rio
    t7 = T("antes de los quince")
    S.append(Scene(t6, t7, purple, [
        Element(EL, 540, 2230, t6, pop=False, scale=1.5, wobble=2),
        Element(fit_text("«YO NUNCA SUSPENDÍ", WHITE, 960, 100), 540, 860, T("yo nunca")),
        Element(fit_text("MATEMÁTICAS»", YELLOW, 900, 120), 540, 1000, T("yo nunca") + 0.3),
    ], cam=(0, -40, 0, 20)))
    sfx += [("pop", T("yo nunca")), ("pop", T("yo nunca") + 0.3)]
    # 8 · cálculo antes de los 15
    t8 = T("pero hay algo")
    S.append(Scene(t7, t8, green, [
        Element(blackboard(), 540, 1320, t7 + 0.05, scale=1.1),
        Element(fit_text("ANTES DE LOS 15: DOMINABA EL CÁLCULO", YELLOW, 980, 80), 540, 870, T("dominaba")),
    ]))
    sfx += [("paper", t7 + 0.05), ("pop", T("dominaba"))]
    # 9 · pero hay algo de verdad
    t9 = T("con dieciséis")
    S.append(Scene(t8, t9, red, [Element(label("PERO HAY ALGO", 130), 540, 880, t8 + 0.05),
                                 Element(label("DE VERDAD…", 130, WHITE), 540, 1050, T("de verdad", t8))],
                   pepe=dict(x=540, y=1820, mood="point", scale=1.05)))
    sfx += [("ding", t8 + 0.05)]
    # 10 · examen en Zúrich
    t10 = T("y suspendió")
    S.append(Scene(t9, t10, sky, [
        Element(building(), 560, 1760, t9, pop=False, scale=1.05),
        Element(E1, 0, 0, t9, pop=False, path=lambda lt: (120 + min(lt, 3.0) * 70, 1900), scale=0.75),
        Element(label("16 AÑOS", 130, YELLOW), 540, 870, T("dieciséis"), t1=T("examen de entrada") - 0.05, fade=0.05),
        Element(fit_text("2 AÑOS ANTES DE LO NORMAL", WHITE, 960, 84), 540, 1010, T("casi dos años")),
        Element(fit_text("EXAMEN DE ENTRADA", YELLOW, 900, 110), 540, 870, T("examen de entrada")),
    ]))
    sfx += [("pop", T("dieciséis")), ("pop", T("casi dos años")), ("pop", T("examen de entrada"))]
    # 11 · suspendió... pero no por las mates
    t11 = T("le fallaron")
    tno = T("pero no por")
    S.append(Scene(t10, t11, paper, [
        Element(exam_paper("SUSPENSO"), 540, 1350, t10, scale=1.0, rot=-3),
        Element(label("¡SUSPENDIÓ!", 140, RED, 7), 540, 870, t10 + 0.05, t1=tno - 0.05, fade=0.05),
        Element(fit_text("PERO NO POR LAS MATES", INK, 960, 100, 0), 540, 870, tno),
        Element(build_stamp("MATES: MUY BIEN", (40, 140, 70), 100, -8), 540, 1650, T("muy bien")),
    ]))
    sfx += [("thud", t10 + 0.05), ("pop", tno), ("ding", T("muy bien"))]
    # 12 · francés, botánica, zoología
    t12 = T("así que pasó")
    S.append(Scene(t11, t12, dark, [
        Element(fit_text("LE FALLARON:", WHITE, 900, 110), 540, 870, t11 + 0.05),
        Element(fit_text("FRANCÉS", RED, 700, 130), 540, 1150, T("el francés")),
        Element(fit_text("BOTÁNICA", RED, 700, 130), 540, 1350, T("la botánica")),
        Element(fit_text("ZOOLOGÍA", RED, 700, 130), 540, 1550, T("la zoología")),
    ]))
    sfx += [("pop", t11 + 0.05), ("thud", T("el francés")), ("thud", T("la botánica")), ("thud", T("la zoología"))]
    # 13 · un año en Aarau
    t13 = T("y allí sacó")
    S.append(Scene(t12, t13, sky, [
        Element(flag_ch(300), 300, 1300, t12 + 0.05, wobble=4),
        Element(E1, 760, 1900, t12 + 0.2, scale=1.0),
        Element(fit_text("1 AÑO EN UN INSTITUTO SUIZO", INK, 960, 84, 0), 540, 870, T("un instituto")),
        Element(sign("AARAU", 380, 140), 300, 1750, T("árau"), slide=(-300, 0)),
    ]))
    sfx += [("pop", t12 + 0.05), ("pop", T("un instituto")), ("pop", T("árau"))]
    # 14 · seis, seis, seis
    t14 = T("un seis eso")
    S.append(Scene(t13, t14, paper, [
        Element(report_card(), 540, 1350, t13, scale=1.05),
        Element(build_stamp("6", (40, 140, 70), 150, -10), 890, 1150, T("álgebra"), scale=0.55),
        Element(build_stamp("6", (40, 140, 70), 150, -10), 890, 1295, T("geometría"), scale=0.55),
        Element(build_stamp("6", (40, 140, 70), 150, -10), 890, 1440, T("física"), scale=0.55),
    ]))
    sfx += [("paper", t13), ("pop", T("álgebra")), ("pop", T("geometría")), ("pop", T("física"))]
    # 15 · ¿un seis? ¿es malo?
    t15 = T("en suiza")
    S.append(Scene(t14, t15, purple, [
        Element(big_text("¿UN 6?", 260, YELLOW, 12), 540, 1150, t14 + 0.02),
        Element(fit_text("¿ESO ES MALO?", WHITE, 900, 120), 540, 1450, T("eso es malo")),
        Element(fit_text("¡AL REVÉS!", (120, 230, 140), 800, 140), 540, 1700, T("al revés")),
    ]))
    sfx += [("pop", t14 + 0.02), ("pop", T("eso es malo")), ("ding", T("al revés"))]
    # 16 · Suiza: el 6 es la mejor
    t16 = T("y en alemania")
    S.append(Scene(t15, t16, sky, [
        Element(flag_ch(260), 540, 1110, t15 + 0.05),
        Element(scale_bar("right"), 540, 1460, t15 + 0.2),
        Element(fit_text("SUIZA: EL 6 ES LA MEJOR NOTA", INK, 960, 84, 0), 540, 870, T("nota más alta")),
        Element(arrow(160, (40, 140, 70)), 905, 1650, T("nota más alta"), rot=-90, bob=10),
    ]))
    sfx += [("pop", t15 + 0.05), ("pop", t15 + 0.2), ("ding", T("nota más alta"))]
    # 17 · Alemania: el 6 es la peor
    t17 = T("veredicto")
    S.append(Scene(t16, t17, dark, [
        Element(flag_de(380), 540, 1110, t16 + 0.05),
        Element(scale_bar("left"), 540, 1460, t16 + 0.2),
        Element(fit_text("ALEMANIA: EL 6 ERA LA PEOR", YELLOW, 960, 90), 540, 870, T("era la peor")),
        Element(arrow(160, RED), 905, 1650, T("era la peor"), rot=-90, bob=10),
    ]))
    sfx += [("pop", t16 + 0.05), ("pop", t16 + 0.2), ("thud", T("era la peor"))]
    # 18 · veredicto
    t18 = T("envíaselo")
    S.append(Scene(t17, t18, red, [
        Element(label("VEREDICTO", 130, WHITE), 540, 880, t17 + 0.05),
        Element(build_stamp("NO PASÓ DE VERDAD", (255, 255, 255), 120, -8), 540, 1150, T("no pasó", t17)),
    ], pepe=dict(x=800, y=1820, mood="shock", scale=0.9)))
    sfx += [("pop", t17 + 0.05), ("thud", T("no pasó", t17)), ("ding", T("no pasó", t17) + 0.15)]
    S.append(end_card(t18, dur, blue, sfx, "¿TE LO CREÍAS?"))
    return toks, dur, S, sfx, "mystery"


# ============================================================= VIDEO 10 · PALMAR LARGO
def video10():
    toks, dur, T = load(10)
    sfx = SFX()
    HOOK[10] = dict(lines=[("JUNTA ESTOS 2 DEDOS", WHITE), ("¿TIENES UN MÚSCULO", YELLOW), ("QUE NO SIRVE PARA NADA?", YELLOW)],
                    t=T("lo probamos") - 0.05, y=380)
    teal = bigbg((30, 110, 120), (16, 70, 80), 101)
    purple = bigbg((70, 40, 110), (40, 24, 70), 102)
    light = bigbg((244, 240, 230), (232, 226, 210), 103, tex=3)
    dark = bigbg((30, 30, 40), (50, 50, 64), 104)
    red = bigbg((150, 30, 36), (90, 16, 22), 105)
    green = bigbg((60, 130, 80), (30, 80, 50), 106)
    A0 = forearm(0.0)
    A1 = forearm(1.0)
    S = []
    # 1 · gancho
    t1 = T("lo probamos")
    S.append(Scene(0, t1, teal, [
        Element(A1, 540, 1420, 0.0, pop=False, scale=0.95, wobble=1.2),
        Element(arrow(200, YELLOW), 820, 1480, 0.3, rot=180, bob=10),
    ], extra=ring_fx(540, 1480, 110, 0.0)))
    sfx += [("whoosh", 0.05), ("pop", 0.3)]
    # 2
    t2 = T("junta la punta")
    S.append(Scene(t1, t2, purple, [Element(label("¡LO PROBAMOS!", 170), 540, 1050, t1 + 0.02)],
                   pepe=dict(x=800, y=1820, mood="point", scale=0.9)))
    sfx += [("pop", t1 + 0.02)]
    # 3 · pulgar + meñique
    t3 = T("aprieta un poco")
    S.append(Scene(t2, t3, light, [
        Element(A0, 540, 1420, t2, pop=False, scale=0.95),
        Element(fit_text("PULGAR + MEÑIQUE", RED, 900, 120, 0), 540, 870, T("del pulgar")),
        Element(arrow(150, RED), 250, 1040, T("del pulgar"), rot=30, bob=8),
        Element(arrow(150, RED), 830, 1040, T("del meñique"), rot=150, bob=8),
    ], cam=(0, 40, 0, -20)))
    sfx += [("pop", T("del pulgar")), ("pop", T("del meñique"))]
    # 4 · aprieta
    t4 = T("ahora dobla")
    S.append(Scene(t3, t4, light, [
        Element(A0, 540, 1420, t3, pop=False, scale=0.95, wobble=2.5),
        Element(fit_text("APRIETA UN POCO", INK, 900, 120, 0), 540, 870, t3 + 0.05),
    ]))
    sfx += [("pop", t3 + 0.05)]
    # 5 · dobla la muñeca
    t5 = T("y mírate")
    S.append(Scene(t4, t5, light, [
        Element(A0, 0, 0, t4, pop=False, path=lambda lt: (540, 1420 - 60 * ease_out(clamp(lt / 0.8))),
                scale=0.95),
        Element(fit_text("DOBLA LA MUÑECA HACIA TI", RED, 960, 100, 0), 540, 870, T("dobla la")),
        Element(arrow(180, RED), 540, 1960, T("hacia ti"), rot=-90, bob=12) if False else Element(arrow(180, RED), 860, 1300, T("hacia ti"), rot=-90, bob=12),
    ]))
    sfx += [("pop", T("dobla la")), ("whoosh", T("hacia ti"))]
    # 6 · mira el centro (zoom)
    t6 = T("tres")
    S.append(Scene(t5, t6, light, [
        Element(A0, 540, 1400, t5, pop=False, scale=1.35),
    ], extra=ring_fx(540, 1520, 120, T("el centro")), cam=(0, 0, 0, 0)))
    S[-1].elements.append(Element(fit_text("MIRA EL CENTRO DE LA MUÑECA", INK, 960, 84, 0), 540, 870, T("el centro")))
    sfx += [("pop", T("el centro"))]
    # 7 · cuenta atrás
    t7 = T("te sale")
    nums = [("tres", "3"), ("dos", "2"), ("uno", "1")]
    times = [T(w, t6 - 0.01) for w, _ in nums] + [t7]
    els = [Element(A0, 540, 1400, t6, pop=False, scale=1.35)]
    for i, (w, n_) in enumerate(nums):
        els.append(Element(big_text(n_, 300, YELLOW, 14), 870, 1150, times[i], t1=times[i + 1] - 0.06, fade=0.05))
        sfx.append(("tick", times[i]))
    S.append(Scene(t6, t7, light, els, extra=ring_fx(540, 1520, 120, t6), cam=(0, 0, 0, 0)))
    # 8 · aparece la cuerda
    t8 = T("si sale")
    S.append(Scene(t7, t8, light, [
        Element(A0, 540, 1400, t7, pop=False, scale=1.35),
        Element(A1, 540, 1400, t7 + 0.5, pop=False, scale=1.35, fade=0.01),
        Element(fit_text("¿UNA CUERDA FINA EN EL MEDIO?", RED, 960, 84, 0), 540, 870, t7 + 0.05),
    ], extra=ring_fx(540, 1520, 120, t7), cam=(0, 0, 0, 0)))
    sfx += [("pop", t7 + 0.05), ("ding", t7 + 0.5)]
    # 9 · palmar largo
    t9 = T("es un tendón")
    S.append(Scene(t8, t9, green, [
        Element(label("¡PALMAR LARGO!", 150, YELLOW), 540, 1000, T("tienes el")),
        Element(fit_text("SI SALE, LO TIENES", WHITE, 900, 100), 540, 1220, t8 + 0.05),
    ], pepe=dict(x=800, y=1820, mood="shock", scale=0.85)))
    sfx += [("pop", t8 + 0.05), ("ding", T("tienes el"))]
    # 10 · del antebrazo a la palma
    t10 = T("y aquí viene")
    t_line = T("del antebrazo")

    def tendon_draw(frame, t, lt):
        k = ease_in_out(clamp((t - t_line) / 1.4))
        if k <= 0:
            return
        d = ImageDraw.Draw(frame)
        y0, y1 = 1920, 1080
        d.line([(545, y0), (545, y0 - (y0 - y1) * k)], fill=(255, 205, 0, 255), width=24)
    S.append(Scene(t9, t10, teal, [
        Element(A1, 540, 1420, t9, pop=False, scale=0.95),
        Element(fit_text("UN TENDÓN", YELLOW, 700, 130), 540, 870, t9 + 0.05),
        Element(fit_text("DEL ANTEBRAZO A LA PALMA", WHITE, 960, 84), 540, 1010, t_line),
    ], extra=tendon_draw))
    sfx += [("pop", t9 + 0.05), ("whoosh", t_line)]
    # 11 · 1-2 de cada 10
    t11 = T("y a algunas")
    S.append(Scene(t10, t11, dark, [
        Element(fit_text("Y AQUÍ VIENE LO CURIOSO", YELLOW, 900, 100), 540, 870, t10 + 0.05),
        Element(people_row(10, 2), 540, 1350, T("entre una"), scale=1.0),
        Element(fit_text("1-2 DE CADA 10 NO LO TIENEN", WHITE, 960, 84), 540, 1620, T("no lo tienen")),
    ]))
    sfx += [("pop", t10 + 0.05), ("pop", T("entre una")), ("thud", T("no lo tienen"))]
    # 12 · prueba con las dos manos
    t12 = T("y para qué")
    S.append(Scene(t11, t12, light, [
        Element(A1, 300, 1400, t11 + 0.05, scale=0.62),
        Element(A0, 780, 1400, t11 + 0.3, scale=0.62),
        Element(label("SÍ", 120, (40, 140, 70), 7), 300, 1830, T("solo en")),
        Element(label("NO", 120, RED, 7), 780, 1830, T("solo en") + 0.2),
        Element(fit_text("PRUEBA CON LAS DOS MANOS", INK, 960, 92, 0), 540, 870, T("prueba con")),
    ]))
    sfx += [("pop", t11 + 0.05), ("pop", t11 + 0.3), ("pop", T("prueba con"))]
    # 13 · ¿para qué sirve?
    t13 = T("lo heredamos")
    S.append(Scene(t12, t13, purple, [
        Element(label("¿PARA QUÉ SIRVE?", 130), 540, 950, t12 + 0.05),
        Element(fit_text("CASI PARA NADA", WHITE, 800, 140), 540, 1200, T("casi para")),
    ], pepe=dict(x=800, y=1820, mood="think", scale=0.85)))
    sfx += [("pop", t12 + 0.05), ("thud", T("casi para"))]
    # 14 · antepasados
    t14 = T("hoy si no")
    S.append(Scene(t13, t14, green, [
        Element(branch(), 540, 1200, t13, pop=False),
        Element(hand(), 420, 1270, t13 + 0.2, rot=180, scale=1.0),
        Element(hand(), 700, 1260, t13 + 0.4, rot=180, scale=0.9),
        Element(fit_text("HERENCIA DE ANTEPASADOS MUY LEJANOS", YELLOW, 980, 76), 540, 870, T("antepasados")),
    ], cam=(-30, 0, 30, -30)))
    sfx += [("pop", t13 + 0.2), ("pop", t13 + 0.4), ("pop", T("antepasados"))]
    # 15 · misma fuerza
    t15 = T("pero espera")
    S.append(Scene(t14, t15, teal, [
        Element(hand(), 300, 1350, t14 + 0.05, scale=1.3, wobble=3),
        Element(hand(), 780, 1350, t14 + 0.2, scale=1.3, wobble=3),
        Element(label("=", 220, WHITE), 540, 1350, t14 + 0.3),
        Element(fit_text("SIN ÉL, LA MISMA FUERZA", YELLOW, 960, 100), 540, 870, T("la misma fuerza")),
    ]))
    sfx += [("pop", t14 + 0.05), ("pop", t14 + 0.2), ("pop", T("la misma fuerza"))]
    # 16 · el giro
    t16 = T("este tendón")
    S.append(Scene(t15, t16, red, [Element(label("¡EL GIRO!", 190), 540, 1000, T("viene el giro"))],
                   pepe=dict(x=540, y=1840, mood="shock", scale=1.0)))
    sfx += [("ding", T("viene el giro"))]
    # 17 · favorito de los cirujanos
    t17 = T("si te rompes")
    S.append(Scene(t16, t17, light, [
        Element(surgeon(), 330, 1880, t16 + 0.05, scale=1.2),
        Element(A1, 800, 1400, t16 + 0.3, scale=0.55, rot=-8),
        Element(fit_text("EL FAVORITO DE LOS CIRUJANOS", RED, 960, 90, 0), 540, 870, T("el favorito")),
    ]))
    sfx += [("pop", t16 + 0.05), ("pop", t16 + 0.3), ("ding", T("el favorito"))]
    # 18 · recambio
    t18 = T("o sea")
    S.append(Scene(t17, t18, teal, [
        Element(fit_text("SI TE ROMPES OTRO TENDÓN…", WHITE, 960, 90), 540, 870, t17 + 0.05),
        Element(spare_box(), 540, 1400, T("pueden sacar"), scale=1.1, wobble=2),
        Element(fit_text("…LO USAN DE RECAMBIO", YELLOW, 960, 100), 540, 1010, T("de recambio")),
    ]))
    sfx += [("pop", t17 + 0.05), ("pop", T("pueden sacar")), ("ding", T("de recambio"))]
    # 19 · repuesto de fábrica… o no
    t19 = T("envíaselo")
    S.append(Scene(t18, t19, dark, [
        Element(spare_box(), 540, 1350, t18, pop=False, scale=1.0),
        Element(fit_text("REPUESTO DE FÁBRICA…", YELLOW, 960, 110), 540, 870, T("pieza de")),
        Element(build_stamp("…O NO", size=150), 540, 1700, T("o no", t18)),
    ]))
    sfx += [("pop", T("pieza de")), ("thud", T("o no", t18))]
    S.append(end_card(t19, dur, purple, sfx, "¿TE HA SALIDO?"))
    return toks, dur, S, sfx, "light"




# ============================================================= VIDEO 11 · WEATHERS PARTE 3
def icefall():
    c = Canvas(1300, 700)
    rng = random.Random(11)
    for i in range(26):
        x = rng.uniform(0, 1300)
        y = rng.uniform(80, 640)
        w = rng.uniform(80, 200)
        h = rng.uniform(80, 220)
        col = (rng.randint(200, 240), rng.randint(225, 248), 255)
        c.layer([(x, y + h), (x + w * 0.2, y), (x + w * 0.7, y + h * 0.1), (x + w, y + h)], col)
    return c.sprite(0.5, 1.0)


def video11():
    toks, dur, T = load(11)
    sfx = SFX()
    HOOK[11] = dict(lines=[("PARA BAJARLO DEL EVEREST…", WHITE), ("UN HELICÓPTERO", YELLOW), ("A 6.000 METROS", YELLOW)],
                    t=T("parte tres") - 0.05, y=380)
    night = stars_on(bigbg((14, 20, 48), (50, 60, 100), 111), 120)
    day = bigbg((90, 150, 220), (190, 215, 240), 112)
    dusk = bigbg((40, 40, 80), (120, 80, 110), 113)
    dawn = bigbg((220, 150, 140), (250, 210, 180), 114)
    black = bigbg((10, 10, 14), (24, 24, 30), 115, tex=4)
    red = bigbg((140, 30, 36), (80, 16, 22), 116)
    teal = bigbg((30, 110, 120), (16, 70, 80), 117)
    m_back = mountain_layer(1300, 900, [(150, 380), (420, 120), (640, 300), (900, 60), (1150, 330)], (120, 130, 170), 1)
    m_front = mountain_layer(1300, 700, [(100, 420), (380, 260), (700, 380), (1000, 200), (1250, 400)], (210, 220, 240), 2)
    m_back_n = mountain_layer(1300, 900, [(150, 380), (420, 120), (640, 300), (900, 60), (1150, 330)], (60, 70, 110), 3)
    m_front_n = mountain_layer(1300, 700, [(100, 420), (380, 260), (700, 380), (1000, 200), (1250, 400)], (150, 160, 190), 4)
    red_c = climber((220, 60, 40))
    blue_c = climber((40, 90, 190))
    green_c = climber((40, 140, 90))
    sit = climber((220, 60, 40), sitting=True)
    HELI = helicopter(560)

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
                d.ellipse([x - r, y - r, x + r, y + r], fill=(255, 255, 255, 220))
        return fx

    def heli_el(t0, path, t1=1e9, scale=1.0):
        """helicóptero + rotor que sigue la misma trayectoria"""
        el = Element(HELI, 0, 0, t0, t1=t1, pop=False, path=path, scale=scale, fade=0.01)

        def xy(t, lt):
            if t < t0 or t > t1:
                return None
            x, y = path(t - t0)
            return (x - 30 * scale * 560 / 640, y - 95 * scale * 560 / 640)
        return el, rotor_fx(xy, 560, scale)

    S = []
    # 1 · gancho
    t1 = T("parte tres")
    h1, r1 = heli_el(0.0, lambda lt: (900 - lt * 70, 1250 + math.sin(lt * 3) * 18), scale=1.0)
    S.append(Scene(0, t1, dusk, mountains(True) + [
        Element(sit, 300, 1820, 0.0, pop=False, scale=1.5),
        h1,
    ], extra=combine(snowfx(0.8), r1)))
    sfx += [("whoosh", 0.1), ("whoosh", 2.5)]
    # 2 · parte 3
    t2 = T("bek uéders")
    S.append(Scene(t1, t2, black, [
        Element(label("PARTE 3", 220), 540, 960, t1 + 0.02),
        Element(label("EL FINAL", 130, WHITE), 540, 1160, T("el final")),
        Element(fit_text("(PARTES 1 Y 2 EN EL PERFIL)", WHITE, 800, 56, 4), 540, 1330, t1 + 0.4),
    ]))
    sfx += [("thud", t1 + 0.02), ("pop", T("el final"))]
    # 3 · dado por muerto 2 veces
    t3 = T("tiene las manos")
    S.append(Scene(t2, t3, red, [
        Element(sit, 540, 1850, t2, pop=False, scale=1.4),
        Element(fit_text("BECK WEATHERS", YELLOW, 800, 120), 540, 870, t2 + 0.05),
        Element(build_stamp("DADO POR MUERTO ×2", (255, 255, 255), 100, -8), 540, 1150, T("dado por")),
    ]))
    sfx += [("pop", t2 + 0.05), ("thud", T("dado por"))]
    # 4 · manos y cara
    t4 = T("sus compañeros")
    S.append(Scene(t3, t4, night, [
        Element(hand(frozen=True), 270, 1250, t3 + 0.05, scale=0.9, rot=-8, wobble=3),
        Element(hand(frozen=True), 810, 1250, t3 + 0.25, scale=0.9, rot=8, wobble=3),
        Element(fit_text("MANOS CONGELADAS", WHITE, 900, 110), 540, 870, T("manos congeladas")),
        Element(face_ice(), 540, 1650, T("la cara"), scale=0.8),
        Element(fit_text("CARA NEGRA POR EL HIELO", YELLOW, 900, 84), 540, 1010, T("cara negra")),
    ], extra=snowfx(1.2)))
    sfx += [("pop", t3 + 0.05), ("pop", t3 + 0.25), ("pop", T("la cara")), ("pop", T("cara negra"))]
    # 5 · lo ayudan a bajar
    t5 = T("pero más abajo")
    S.append(Scene(t4, t5, day, mountains(False) + [
        Element(blue_c, 0, 0, t4, pop=False, path=lambda lt: (620 - lt * 60, 1500 + lt * 60), scale=1.05, wobble=4),
        Element(red_c, 0, 0, t4, pop=False, path=lambda lt: (760 - lt * 60, 1560 + lt * 60), scale=1.05, wobble=5),
        Element(green_c, 0, 0, t4, pop=False, path=lambda lt: (900 - lt * 60, 1620 + lt * 60), scale=1.05, wobble=4),
        Element(fit_text("LO AYUDAN A BAJAR", WHITE, 900, 110), 540, 870, t4 + 0.05),
        Element(sign("6.000 m", 380, 150), 230, 1700, T("unos seis mil"), slide=(-300, 0)),
    ], extra=snowfx(0.4)))
    sfx += [("pop", t4 + 0.05), ("pop", T("unos seis mil"))]
    # 6 · cascada de hielo
    t6 = T("entonces aparece")
    S.append(Scene(t5, t6, teal, [
        Element(icefall(), 540, 1950, t5, pop=False, path=lambda lt: (540, 1950 + lt * 8)),
        Element(fit_text("LA CASCADA DE HIELO", WHITE, 900, 110), 540, 870, T("la cascada")),
        Element(red_c, 540, 1300, t5 + 0.3, scale=0.8, wobble=6),
        Element(build_stamp("CASI IMPOSIBLE", size=110), 540, 1500, T("casi imposible")),
    ], cam=(0, -40, 0, 30)))
    sfx += [("pop", T("la cascada")), ("thud", T("casi imposible"))]
    # 7 · el piloto
    t7 = T("el aire es")
    S.append(Scene(t6, t7, day, [
        Element(officer(1.25, (90, 110, 80)), 330, 1880, t6 + 0.05),
        Element(HELI, 780, 1500, t6 + 0.3, scale=0.7),
        Element(fit_text("PILOTO DEL EJÉRCITO DE NEPAL", WHITE, 960, 86), 540, 870, T("un piloto")),
        Element(fit_text("TTE. CORONEL MADAN K. C.", YELLOW, 960, 100), 540, 1010, T("teniente coronel")),
    ]))
    sfx += [("pop", t6 + 0.05), ("pop", t6 + 0.3), ("pop", T("un piloto")), ("pop", T("teniente coronel"))]
    # 8 · aire fino
    t8 = T("así que lo")
    h8, r8 = heli_el(t7, lambda lt: (540 + math.sin(lt * 2.3) * 40, 1350 + math.sin(lt * 5.1) * 45), scale=1.1)
    S.append(Scene(t7, t8, day, mountains(False) + [h8,
        Element(fit_text("EL AIRE ES TAN FINO…", WHITE, 900, 110), 540, 870, t7 + 0.05),
        Element(fit_text("…QUE APENAS SE SOSTIENE", YELLOW, 960, 96), 540, 1010, T("apenas puede")),
    ], extra=combine(r8, snowfx(0.3))))
    sfx += [("pop", t7 + 0.05), ("whoosh", T("apenas puede"))]
    # 9 · lo vacía y sube solo
    t9 = T("y aterriza")
    tv = T("lo vacía")
    h9, r9 = heli_el(t8, lambda lt: (540, 1300 - ease_out(clamp((lt - 1.8) / 1.5)) * 200), scale=1.0)
    boxes = []
    for k in range(4):
        cv = Canvas(120, 100)
        cv.rect(0, 0, 120, 100, (150, 110, 70))
        boxes.append(Element(cv.sprite(), 0, 0, tv + k * 0.25, pop=False,
                             path=lambda lt, k=k: (400 + k * 90, 1420 + lt * lt * 900), rot=k * 20, spin=90, t1=tv + k * 0.25 + 1.2))
        sfx.append(("whoosh", tv + k * 0.25))
    S.append(Scene(t8, t9, day, mountains(False) + boxes + [h9,
        Element(fit_text("LO VACÍA DE TODO", WHITE, 900, 110), 540, 870, tv),
        Element(fit_text("…Y SUBE SOLO", YELLOW, 900, 120), 540, 1010, T("y sube solo")),
    ], extra=r9))
    sfx += [("pop", tv), ("pop", T("y sube solo"))]
    # 10 · aterriza · solo cabe uno
    t10 = T("primero se lleva")
    h10, r10 = heli_el(t9, lambda lt: (540, 1500 + 280 * ease_out(clamp(lt / 1.2))), scale=1.0)
    S.append(Scene(t9, t10, dawn, mountains(False) + [h10,
        Element(sit, 230, 1880, t9, pop=False, scale=1.0),
        Element(climber((40, 140, 90), sitting=True), 880, 1880, t9, pop=False, scale=1.0),
        Element(label("¡ATERRIZA!", 150, YELLOW), 540, 880, T("aterriza") + 0.3),
        Element(fit_text("SOLO CABE UN HERIDO", WHITE, 900, 100), 540, 1050, T("solo cabe")),
    ], extra=combine(r10, snowfx(0.6))))
    sfx += [("thud", T("aterriza") + 0.3), ("pop", T("solo cabe"))]
    # 11 · primero Makalu Gau
    t11 = T("y luego")
    h11, r11 = heli_el(t10 + 0.8, lambda lt: (540 + lt * 260, 1780 - lt * 280), scale=1.0)
    S.append(Scene(t10, t11, dawn, mountains(False) + [
        Element(sit, 230, 1880, t10, pop=False, scale=1.0),
        Element(HELI, 540, 1780, t10, t1=t10 + 0.8, pop=False, fade=0.01),
        h11,
        Element(fit_text("1.º MAKALU GAU (TAIWÁN)", YELLOW, 960, 100), 540, 870, T("makalu")),
    ], extra=r11))
    sfx += [("whoosh", t10 + 0.8), ("pop", T("makalu"))]
    # 12 · vuelve a por él
    t12 = T("fue el rescate")
    h12, r12 = heli_el(t11, lambda lt: (1200 - 620 * ease_out(clamp(lt / 1.6)), 1100 + 500 * ease_out(clamp(lt / 1.6))), scale=1.0)
    S.append(Scene(t11, t12, day, mountains(False) + [
        Element(red_c, 260, 1880, t11, pop=False, scale=1.2, wobble=8),
        h12,
        Element(fit_text("…Y VUELVE A POR WEATHERS", YELLOW, 960, 100), 540, 870, T("vuelve a por")),
    ], extra=r12))
    sfx += [("whoosh", t11 + 0.1), ("pop", T("vuelve a por"))]
    # 13 · récord
    t13 = T("y qué le costó")
    h13, r13 = heli_el(t12, lambda lt: (540, 1350 - lt * 20), scale=1.2)
    S.append(Scene(t12, t13, teal, [h13,
        Element(label("RÉCORD", 170, YELLOW), 540, 880, T("más alto")),
        Element(fit_text("EL RESCATE EN HELICÓPTERO MÁS ALTO", WHITE, 960, 70), 540, 1750, t12 + 0.1),
        Element(fit_text("(HASTA ENTONCES)", WHITE, 600, 60), 540, 1840, T("hasta entonces")),
    ], extra=r13))
    sfx += [("pop", t12 + 0.1), ("ding", T("más alto"))]
    # 14 · qué le costó
    t14 = T("el brazo")
    S.append(Scene(t13, t14, black, [Element(fit_text("¿QUÉ LE COSTÓ SOBREVIVIR?", YELLOW, 980, 110), 540, 1000, t13 + 0.05)],
                   pepe=dict(x=800, y=1820, mood="think", scale=0.85)))
    sfx += [("pop", t13 + 0.05)]
    # 15 · lo que perdió
    t15 = T("los médicos")
    S.append(Scene(t14, t15, red, [
        Element(fit_text("EL BRAZO DERECHO", WHITE, 900, 110), 540, 950, t14 + 0.02),
        Element(fit_text("(BAJO EL CODO)", WHITE, 600, 64), 540, 1060, T("por debajo")),
        Element(fit_text("LOS DEDOS DE LA MANO IZQ.", WHITE, 960, 96), 540, 1250, T("los dedos")),
        Element(fit_text("Y LA NARIZ", YELLOW, 900, 140), 540, 1500, T("y la nariz")),
    ]))
    sfx += [("thud", t14 + 0.02), ("thud", T("los dedos")), ("thud", T("y la nariz"))]
    # 16 · nariz nueva en la frente
    t16 = T("envíaselo")
    tf = T("en la frente")
    S.append(Scene(t15, t16, dawn, [
        Element(face_new_nose(0), 540, 1400, t15, t1=tf, pop=False, scale=1.4, fade=0.01),
        Element(face_new_nose(1), 540, 1400, tf, pop=False, scale=1.4),
        Element(fit_text("UNA NARIZ NUEVA…", INK, 900, 110, 0), 540, 870, T("una nueva")),
        Element(fit_text("…QUE CRECIÓ EN SU FRENTE", RED, 960, 92, 0), 540, 1010, tf),
        Element(arrow(170, RED), 790, 1150, tf + 0.1, rot=200, bob=8),
    ]))
    sfx += [("pop", T("una nueva")), ("ding", tf), ("pop", tf + 0.1)]
    S.append(end_card(t16, dur, night, sfx, "¿HABRÍAS AGUANTADO?"))
    return toks, dur, S, sfx, "wind"


# ============================================================= VIDEO 12 · JOSÉPHINE BAKER
def video12():
    toks, dur, T = load(12)
    sfx = SFX()
    HOOK[12] = dict(lines=[("LA ESTRELLA DE PARÍS", WHITE), ("ESPIABA A LOS NAZIS", YELLOW), ("…EN SUS PARTITURAS", WHITE)],
                    t=T("espías que") - 0.05, y=380)
    stage = bigbg((90, 20, 40), (40, 10, 20), 121)
    dark = bigbg((40, 44, 52), (20, 22, 28), 122)
    sepia = bigbg((210, 190, 150), (170, 145, 105), 123)
    blue = bigbg((40, 60, 100), (20, 30, 60), 124)
    gold = bigbg((120, 90, 40), (70, 50, 20), 125)
    paper = bigbg((236, 226, 200), (214, 200, 170), 126)
    night = stars_on(bigbg((18, 26, 64), (40, 52, 110), 127), 120)
    red = bigbg((140, 30, 36), (80, 16, 22), 128)
    SG = singer(1.0)
    cur = curtains()
    ABT = spy_man()

    def spot_fx(x, y, w=360):
        def fx(frame, t, lt):
            lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
            d = ImageDraw.Draw(lay)
            d.polygon([(x - 60, 700), (x + 60, 700), (x + w, y), (x - w, y)], fill=(255, 245, 200, 60))
            d.ellipse([x - w, y - 50, x + w, y + 50], fill=(255, 245, 200, 70))
            frame.alpha_composite(lay)
        fx.under = True
        return fx

    S = []
    # 1 · gancho
    t1 = T("espías que")
    S.append(Scene(0, t1, stage, [
        Element(cur, 540, 1000, 0.0, pop=False),
        Element(SG, 380, 1900, 0.0, pop=False, scale=1.55, wobble=1.5),
        Element(sheet_music(1.0), 0, 0, 0.0, pop=False, path=lambda lt: (840, 1350 + math.sin(lt * 2) * 20), rot=8, scale=0.62),
    ], extra=spot_fx(380, 1880)))
    sfx += [("whoosh", 0.05), ("ding", T("partituras"))]
    # 2
    t2 = T("josefín")
    S.append(Scene(t1, t2, dark, [Element(fit_text("ESPÍAS QUE ENGAÑARON A HITLER", YELLOW, 980, 100), 540, 1000, t1 + 0.05)],
                   pepe=dict(x=780, y=1800, mood="think", scale=0.95)))
    sfx += [("pop", t1 + 0.05)]
    # 3 · una estrella
    t3 = T("había nacido")
    S.append(Scene(t2, t3, stage, [
        Element(cur, 540, 1000, t2, pop=False),
        Element(SG, 540, 1900, t2 + 0.05, scale=1.4),
        Element(fit_text("JOSÉPHINE BAKER", YELLOW, 960, 120), 540, 870, T("josefín")),
        Element(label("★ UNA ESTRELLA ★", 90, WHITE) if False else label("UNA ESTRELLA", 100, WHITE), 540, 1010, T("una estrella")),
    ], extra=spot_fx(540, 1880)))
    sfx += [("pop", T("josefín")), ("ding", T("una estrella"))]
    # 4 · pobre en EE. UU., adorada en Francia
    t4 = T("en mil novecientos")
    S.append(Scene(t3, t4, night, [
        Element(eiffel(900), 800, 1920, t3, pop=False),
        Element(SG, 330, 1900, t3, pop=False, scale=1.15),
        Element(fit_text("NACIÓ POBRE EN EE. UU.", WHITE, 960, 96), 540, 870, t3 + 0.05),
        Element(fit_text("Y FRANCIA LA ADORABA", YELLOW, 960, 104), 540, 1010, T("en francia")),
    ], cam=(0, 40, 0, -30)))
    sfx += [("pop", t3 + 0.05), ("pop", T("en francia"))]
    # 5 · 1939, Abtey
    t5 = T("como era famosa")
    S.append(Scene(t4, t5, sepia, [
        Element(calendar(1939), 220, 1250, T("mil novecientos"), scale=0.7, rot=-5),
        Element(ABT, 560, 1880, T("un jefe"), scale=1.2, slide=(400, 0)),
        Element(SG, 860, 1880, t4 + 0.1, scale=1.0),
        Element(fit_text("JEFE DEL ESPIONAJE FRANCÉS", INK, 960, 84, 0), 540, 870, T("un jefe")),
        Element(fit_text("JACQUES ABTEY", RED, 700, 96, 0), 540, 990, T("yak abté")),
        Element(label("¡SÍ!", 150, (40, 140, 70)), 870, 1140, T("dice que sí")),
    ]))
    sfx += [("pop", T("mil novecientos")), ("pop", T("un jefe")), ("pop", T("yak abté")), ("ding", T("dice que sí"))]
    # 6 · fiestas en embajadas
    t6 = T("cuando francia")
    S.append(Scene(t5, t6, gold, [
        Element(officer(1.1), 230, 1880, T("hablaba con"), slide=(-300, 0)),
        Element(officer(1.05, (120, 120, 90)), 850, 1880, T("hablaba con") + 0.3, slide=(300, 0)),
        Element(SG, 540, 1900, t5 + 0.05, scale=1.2),
        Element(fit_text("FIESTAS EN EMBAJADAS", YELLOW, 960, 110), 540, 870, T("fiestas en")),
        Element(fit_text("NADIE SOSPECHABA", WHITE, 900, 100), 540, 1010, T("nadie sospechaba")),
    ]))
    sfx += [("pop", T("fiestas en")), ("pop", T("hablaba con")), ("pop", T("hablaba con") + 0.3), ("pop", T("nadie sospechaba"))]
    # 7 · ruta a Portugal
    t7 = T("y abté viaja")
    tr = T("hacia portugal")

    def route(frame, t, lt):
        k = ease_in_out(clamp((t - tr) / 1.8))
        if k <= 0:
            return
        pts = [(560, 900), (480, 1180), (330, 1300), (190, 1430)]
        d = ImageDraw.Draw(frame)
        n = len(pts) - 1
        seg = k * n
        out = [pts[0]]
        for i in range(n):
            if seg >= i + 1:
                out.append(pts[i + 1])
            elif seg > i:
                f = seg - i
                out.append((pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f))
        d.line(out, fill=(220, 30, 40, 255), width=14, joint="curve")
    S.append(Scene(t6, t7, blue, [
        Element(map_iberia(), 540, 1250, t6 + 0.05, scale=0.95),
        Element(fit_text("RUMBO A PORTUGAL", YELLOW, 900, 110), 540, 760, tr) if False else Element(fit_text("SALE HACIA PORTUGAL", YELLOW, 960, 100), 540, 1840, tr),
    ], extra=route))
    sfx += [("paper", t6 + 0.05), ("whoosh", tr)]
    # 8 · Abtey de secretario
    t8 = T("en su equipaje")
    S.append(Scene(t7, t8, sepia, [
        Element(SG, 330, 1900, t7, pop=False, scale=1.15),
        Element(ABT, 0, 0, t7 + 0.1, pop=False, path=lambda lt: (1000 - min(lt, 1.0) * 220, 1880), scale=1.15),
        Element(fit_text("ABTEY SE HACE PASAR", INK, 960, 96, 0), 540, 870, T("haciéndose")),
        Element(fit_text("POR SU SECRETARIO", RED, 960, 104, 0), 540, 1000, T("su secretario")),
    ]))
    sfx += [("whoosh", t7 + 0.1), ("pop", T("haciéndose")), ("pop", T("su secretario"))]
    # 9 · equipaje y partituras
    t9 = T("pero entre las")
    S.append(Scene(t8, t9, paper, [
        Element(suitcase(), 540, 1550, t8 + 0.05, scale=1.1),
        Element(sheet_music(0), 540, 1180, T("partituras", t8), scale=0.75, rot=-6, slide=(0, 300)),
        Element(fit_text("EN SU EQUIPAJE: PARTITURAS", INK, 960, 86, 0), 540, 800, T("partituras", t8)),
    ]))
    sfx += [("pop", t8 + 0.05), ("paper", T("partituras", t8))]
    # 10 · tinta invisible
    t10 = T("y debajo del")
    tinv = T("tinta invisible")
    S.append(Scene(t9, t10, dark, [
        Element(sheet_music(0), 540, 1350, t9, pop=False, scale=1.05),
        Element(sheet_music(1.0), 540, 1350, tinv, pop=False, scale=1.05, fade=0.01),
        Element(fit_text("TINTA INVISIBLE", YELLOW, 900, 120), 540, 870, tinv),
        Element(fit_text("MOVIMIENTOS DE TROPAS ALEMANAS", WHITE, 960, 70), 540, 1880, T("movimientos")),
    ]))
    sfx += [("ding", tinv), ("type", T("movimientos"))]
    # 11 · fotos bajo el vestido
    t11 = T("quién iba")
    S.append(Scene(t10, t11, stage, [
        Element(SG, 540, 1900, t10, pop=False, scale=1.4),
        Element(polaroid("FOTO"), 420, 1500, T("fotos secretas"), scale=0.45, rot=-12),
        Element(polaroid("FOTO"), 660, 1540, T("fotos secretas") + 0.2, scale=0.45, rot=10),
        Element(fit_text("DEBAJO DEL VESTIDO…", WHITE, 900, 100), 540, 870, t10 + 0.05),
        Element(fit_text("FOTOS SECRETAS", YELLOW, 900, 120), 540, 1010, T("fotos secretas")),
    ]))
    sfx += [("pop", t10 + 0.05), ("pop", T("fotos secretas")), ("pop", T("fotos secretas") + 0.2)]
    # 12 · ¿quién la iba a registrar?
    t12 = T("nunca cobró")
    S.append(Scene(t11, t12, gold, [
        Element(officer(1.15), 260, 1880, t11 + 0.05),
        Element(SG, 760, 1900, t11 + 0.2, scale=1.25),
        Element(fit_text("¿QUIÉN IBA A REGISTRAR", WHITE, 960, 96), 540, 870, t11 + 0.05),
        Element(fit_text("A LA GRAN ESTRELLA?", YELLOW, 960, 104), 540, 1000, T("la estrella")),
    ]))
    sfx += [("pop", t11 + 0.05), ("pop", t11 + 0.2), ("pop", T("la estrella"))]
    # 13 · gratis
    t13 = T("después de la")
    S.append(Scene(t12, t13, dark, [
        Element(fit_text("NUNCA COBRÓ", WHITE, 900, 140), 540, 950, t12 + 0.05),
        Element(build_stamp("NI UN CÉNTIMO", (255, 205, 0), 120, -8), 540, 1250, T("ni un")),
    ], pepe=dict(x=870, y=1880, mood="shock", scale=0.75)))
    sfx += [("pop", t12 + 0.05), ("thud", T("ni un"))]
    # 14 · medallas
    t14 = T("y en dos mil")
    S.append(Scene(t13, t14, blue, [
        Element(croix(), 290, 1330, T("la cruz"), scale=1.3, wobble=3),
        Element(medal(), 790, 1330, T("la legión"), scale=1.3, wobble=3),
        Element(fit_text("CRUZ DE GUERRA", YELLOW, 430, 76), 290, 1760, T("la cruz")),
        Element(fit_text("LEGIÓN DE HONOR", YELLOW, 430, 76), 790, 1760, T("la legión")),
        Element(fit_text("DESPUÉS DE LA GUERRA", WHITE, 900, 100), 540, 870, t13 + 0.05),
    ]))
    sfx += [("pop", t13 + 0.05), ("ding", T("la cruz")), ("ding", T("la legión"))]
    # 15 · Panteón
    t15 = T("envíaselo")
    S.append(Scene(t14, t15, night, [
        Element(pantheon(960), 540, 1960, t14, pop=False, path=lambda lt: (540, 1960 + max(0, 1.2 - lt) * 60)),
        Element(fit_text("2021: PANTEÓN DE PARÍS", YELLOW, 960, 104), 540, 870, T("dos mil veintiuno")),
        Element(fit_text("LA 1.ª MUJER NEGRA CON ESE HONOR", WHITE, 980, 76), 540, 1010, T("la primera")),
    ], cam=(0, 40, 0, -40)))
    sfx += [("pop", T("dos mil veintiuno")), ("ding", T("la primera"))]
    S.append(end_card(t15, dur, stage, sfx, "¿LA CONOCÍAS?"))
    return toks, dur, S, sfx, "tense"


VIDEOS.update({9: video9, 10: video10, 11: video11, 12: video12})
