import sys
from props import *

TEMPO = {1: 1.08, 2: 1.05, 3: 1.08, 4: 1.08}
REPL = {
    1: [("mil novecientos cincuenta y cinco", "1955"), ("treinta y siete", "37"), ("treinta millones", "30 MILLONES"),
        ("novecientos catorce", "914"), ("mil novecientos noventa y dos", "1992"), ("sesenta", "60"),
        ("uíkli uorld niús", "WEEKLY WORLD NEWS"), ("mil novecientos ochenta y cinco", "1985"), ("mil novecientos sesenta y uno", "1961")],
    2: [("veinte", "20")],
    3: [("mil novecientos noventa y seis", "1996"), ("bek uéders", "BECK WEATHERS"), ("uéders", "WEATHERS"), ("ocho mil", "8.000")],
    4: [("hol", "HALL"), ("báltimor", "BALTIMORE"), ("cázbert", "CUTHBERT"), ("mil novecientos cuarenta y dos", "1942")],
}
CHIP = {1: "¿PASÓ DE VERDAD?", 2: "PRUÉBALO AHORA", 3: "SUPERVIVENCIA · PARTE 1/3", 4: "ESPÍAS QUE ENGAÑARON A HITLER"}


def load(n):
    words = json.load(open(f"audio/w{n}.json"))
    ws = [w for w in words if w.get("type", "word") == "word"]
    tempo = TEMPO[n]
    toks = build_tokens(words, REPL[n], tempo)
    dur = ws[-1]["end"] / tempo + 1.2

    def T(phrase, after=0.0):
        pw = [norm(x) for x in phrase.split()]
        for i in range(len(ws)):
            if ws[i]["start"] / tempo + 1e-6 < after:
                continue
            if [norm(x["text"]) for x in ws[i:i + len(pw)]] == pw:
                return ws[i]["start"] / tempo
        raise ValueError(f"no encontrado: {phrase}")

    return toks, dur, T


def yes_no():
    a = Canvas(300, 170)
    a.rect(0, 0, 300, 170, (60, 170, 90)).text((150, 85), "SÍ", 110, WHITE, stroke=5, stroke_fill=INK)
    b = Canvas(300, 170)
    b.rect(0, 0, 300, 170, RED).text((150, 85), "NO", 110, WHITE, stroke=5, stroke_fill=INK)
    return a.sprite(), b.sprite()


def end_card(t0, t1, bg, sfx, text="RESPONDE EN COMENTARIOS"):
    si, no = yes_no()
    els = [Element(si, 320, 1050, t0 + 0.3, t1, bob=6), Element(no, 760, 1050, t0 + 0.55, t1, bob=6),
           Element(big_text(text, 70, YELLOW, 6), 540, 860, t0 + 0.1, t1),
           Element(arrow(200), 540, 1280, t0 + 0.8, t1, rot=-90, bob=14)]
    sfx += [("pop", t0 + 0.3), ("pop", t0 + 0.55)]
    return Scene(t0, t1, bg, els, pepe=dict(x=840, y=1800, mood="talk", scale=0.85))


class SFX(list):
    pass


# ============================================================= VIDEO 1
def video1():
    toks, dur, T = load(1)
    sfx = SFX()
    night = stars_on(bigbg((18, 26, 64), (40, 52, 110), 11))
    day = bigbg((120, 180, 230), (200, 226, 245), 12)
    dark = bigbg((30, 34, 40), (60, 64, 72), 13)
    paper = bigbg((236, 226, 200), (214, 200, 170), 14)
    red = bigbg((150, 30, 36), (90, 16, 22), 15)
    pl = plane(720)
    cl1 = cloud(420, 170, seed=1)
    cl2 = cloud(320, 130, seed=2)
    rad, (rcx, rcy, rr) = radar(300)
    S = []
    t1 = T("un vídeo con")
    S.append(Scene(0, t1, night, [
        Element(pl, 0, 0, 0.0, path=lambda lt: (-300 + lt * 420, 1250 - lt * 40), pop=False, wobble=1.5),
        Element(big_text("1955", 190, WHITE), 300, 880, 0.15),
        Element(arrow(180), 540, 880, 1.0),
        Element(big_text("1992", 190, YELLOW), 790, 880, T("treinta y siete")),
    ], cam=(0, 0, 0, -50)))
    sfx += [("whoosh", 0.05), ("pop", 0.15), ("pop", T("treinta y siete"))]
    t2 = T("pero pasó de verdad")
    S.append(Scene(t1, t2, dark, [
        Element(phone_spr("VISTAS"), 540, 1180, t1 + 0.1, wobble=3),
        Element(big_text("+30 MILLONES", 150, YELLOW), 540, 860, T("treinta millones")),
    ]))
    sfx += [("pop", T("treinta millones"))]
    t3 = T("la historia dice")
    S.append(Scene(t2, t3, night, [
        Element(qmark(380), 300, 1150, t2 + 0.1, wobble=6),
        Element(big_text("VAMOS A COMPROBARLO", 92, WHITE, 7), 540, 850, T("vamos a comprobarlo")),
    ], pepe=dict(x=760, y=1780, mood="think", scale=1.0)))
    t4 = T("y desapareció del radar")
    S.append(Scene(t3, t4, day, [
        Element(cl1, 250, 820, t3, pop=False, path=lambda lt: (250 + lt * 20, 820)),
        Element(cl2, 860, 1000, t3, pop=False, path=lambda lt: (860 - lt * 14, 1000)),
        Element(pl, 0, 0, t3, pop=False, path=lambda lt: (-200 + lt * 160, 1180 - lt * 20), wobble=1.2),
        Element(sign("NUEVA YORK → MIAMI", 620, 130), 540, 1640, T("salió de nueva york"), slide=(0, 300)),
        Element(calendar(1955), 220, 900, T("hacia miami en"), scale=0.7),
        Element(big_text("60+ A BORDO", 110, YELLOW), 680, 900, T("con más de sesenta")),
    ], cam=(-30, 0, 30, 0)))
    sfx += [("pop", T("hacia miami en")), ("pop", T("con más de sesenta"))]
    blip_off = T("radar") + 0.2

    def radar_fx(frame, t, lt, mode="off", tstar=0.0):
        cx, cy = 540 - rad.ax * rad.img.width + rcx + 30, 1150 - rad.ay * rad.img.height + rcy + 30
        d = ImageDraw.Draw(frame)
        ang = (t * 2.2) % (2 * math.pi)
        for k in range(16):
            a = ang - k * 0.06
            d.line([(cx, cy), (cx + rr * 0.97 * math.cos(a), cy + rr * 0.97 * math.sin(a))], fill=(90, 255, 140, 255 - k * 15), width=4)
        bx, by = cx + rr * 0.45, cy - rr * 0.3
        show = (mode == "off" and t < tstar) or (mode == "on" and t >= tstar)
        if show:
            r = 16 + 4 * math.sin(t * 9)
            d.ellipse([bx - r, by - r, bx + r, by + r], fill=(255, 230, 80))
    t5 = T("y que en mil")
    S.append(Scene(t4, t5, dark, [Element(rad, 540, 1150, t4, pop=False),
                                  Element(big_text("¡DESAPARECE!", 130, RED), 540, 860, blip_off)],
                   extra=lambda f, t, lt: radar_fx(f, t, lt, "off", blip_off)))
    sfx += [("beep", t4 + 0.3), ("beep", t4 + 0.9), ("thud", blip_off)]
    reappear = T("un controlador") + 0.3
    t6 = T("el piloto se asustó")
    S.append(Scene(t5, t6, dark, [Element(rad, 540, 1150, t5, pop=False),
                                  Element(calendar(1992, (30, 70, 150)), 860, 1720, t5 + 0.2, scale=0.75),
                                  Element(big_text("¿UN AVIÓN DE 1955?", 100, YELLOW), 540, 860, T("un avión antiguo"))],
                   extra=lambda f, t, lt: radar_fx(f, t, lt, "on", reappear)))
    sfx += [("pop", t5 + 0.2), ("beep", reappear), ("beep", reappear + 0.6), ("pop", T("un avión antiguo"))]
    t7 = T("ahora la verdad")
    tto = T("volvió a despegar")
    S.append(Scene(t6, t7, night, [
        Element(pl, 0, 0, t6, pop=False, path=lambda lt: (300 + max(0, lt - (tto - t6)) * 520, 1300 - max(0, lt - (tto - t6)) * 380), rot=12, wobble=1),
        Element(big_text("¡PARA SIEMPRE!", 140, WHITE), 540, 860, T("para siempre")),
    ]))
    sfx += [("whoosh", tto), ("pop", T("para siempre"))]
    t8 = T("esta historia no sale")
    S.append(Scene(t7, t8, red, [Element(big_text("AHORA, LA VERDAD", 140, YELLOW), 540, 900, t7 + 0.05)],
                   pepe=dict(x=540, y=1800, mood="point", scale=1.05)))
    t9 = T("la publicó en")
    S.append(Scene(t8, t9, paper, [
        Element(newspaper(), 540, 1200, t8 + 0.1, slide=(0, 900), wobble=1.5, scale=0.95),
        Element(build_stamp("INVENTADO", size=150), 540, 1250, T("famoso por inventarse")),
    ]))
    sfx += [("paper", t8 + 0.1), ("thud", T("famoso por inventarse"))]
    t10 = T("y hay más")
    tre = T("volvió a publicar")
    S.append(Scene(t9, t10, paper, [
        Element(calendar(1985), 540, 1050, t9 + 0.1),
        Element(calendar(1993, (30, 70, 150)), 300, 1400, tre, rot=-8, scale=0.8),
        Element(calendar(1999, (40, 130, 70)), 780, 1430, tre + 0.4, rot=7, scale=0.8),
        Element(big_text("¡Y CAMBIABA LOS DETALLES!", 84, RED, 6), 540, 860, T("cambiando detalles")),
    ]))
    sfx += [("pop", t9 + 0.1), ("pop", tre), ("pop", tre + 0.4), ("pop", T("cambiando detalles"))]
    t11 = T("y el argumento")
    S.append(Scene(t10, t11, paper, [
        Element(polaroid("¿PAN AM?"), 540, 1180, t10 + 0.1, rot=-4, wobble=2),
        Element(build_stamp("NO ES PAN AM", size=110), 540, 1180, T("ni siquiera")),
        Element(big_text("FOTO DE ARCHIVO", 110, INK, 0), 540, 1560, T("es una foto")),
    ]))
    sfx += [("pop", t10 + 0.1), ("thud", T("ni siquiera")), ("pop", T("es una foto"))]
    t12 = T("veredicto")
    S.append(Scene(t11, t12, night, [
        Element(tv("1961"), 540, 1170, t11 + 0.1, wobble=2),
        Element(big_text("LA DIMENSIÓN DESCONOCIDA", 84, YELLOW, 6), 540, 860, T("de la serie")),
    ]))
    sfx += [("pop", t11 + 0.1), ("pop", T("de la serie"))]
    t13 = T("envíaselo")
    S.append(Scene(t12, t13, red, [
        Element(build_stamp("NO PASÓ DE VERDAD", (255, 255, 255), 120, -8), 540, 1050, T("no pasó"), scale=1.0),
    ], pepe=dict(x=800, y=1820, mood="shock", scale=0.9)))
    sfx += [("thud", T("no pasó")), ("ding", T("no pasó") + 0.15)]
    S.append(end_card(t13, dur, night, sfx, "¿TE LO HABÍAS CREÍDO?"))
    return toks, dur, S, sfx, "mystery"


# ============================================================= VIDEO 2
def video2():
    toks, dur, T = load(2)
    sfx = SFX()
    light = bigbg((244, 240, 230), (236, 230, 216), 21, tex=3)
    teal = bigbg((30, 110, 120), (16, 70, 80), 22)
    purple = bigbg((70, 40, 110), (40, 24, 70), 23)
    eye, (ecx, ecy, er) = eye_section(300)
    S = []

    def cross_dot(frame, t, lt, xs=200, xd=880, y=1060):
        d = ImageDraw.Draw(frame)
        d.rectangle([xs - 60, y - 11, xs + 60, y + 11], fill=(20, 20, 20))
        d.rectangle([xs - 11, y - 60, xs + 11, y + 60], fill=(20, 20, 20))
        d.ellipse([xd - 40, y - 40, xd + 40, y + 40], fill=(225, 30, 40))
    t1 = T("lo probamos")
    S.append(Scene(0, t1, teal, [
        Element(eye, 610, 1150, 0.1, scale=0.85, wobble=1.5),
        Element(big_text("20 SEGUNDOS", 130, YELLOW), 540, 860, T("veinte")),
    ], pepe=dict(x=880, y=1820, mood="point", scale=0.75, t0=0.4)))
    sfx += [("pop", 0.1), ("pop", T("veinte"))]
    t2 = T("tápate el ojo")
    S.append(Scene(t1, t2, purple, [Element(big_text("¡LO PROBAMOS!", 170, YELLOW), 540, 1050, t1 + 0.02)]))
    sfx += [("pop", t1 + 0.02)]
    t_end_test = T("eso es tu") - 0.05
    tc3, tc2, tc1 = T("tres"), T("dos"), T("uno")
    tdis = T("ha desaparecido")
    lab = big_text("TAPA TU OJO IZQUIERDO", 70, INK, 0)
    lab2 = big_text("MIRA LA CRUZ  ·  ACÉRCATE", 70, INK, 0)
    n3, n2, n1 = big_text("3", 170, INK, 0), big_text("2", 170, INK, 0), big_text("1", 170, INK, 0)
    S.append(Scene(t2, t_end_test, light, [
        Element(lab, 540, 1420, t2 + 0.1, t1=T("ahora acerca") - 0.1, pop=False, fade=0.2),
        Element(lab2, 540, 1420, T("ahora acerca"), pop=False),
        Element(n3, 540, 1300, tc3, t1=tc2 - 0.05, pop=False, fade=0.05),
        Element(n2, 540, 1300, tc2, t1=tc1 - 0.05, pop=False, fade=0.05),
        Element(n1, 540, 1300, tc1, t1=tdis - 0.05, pop=False, fade=0.05),
    ], extra=cross_dot, cam=(0, 0, 0, 0)))
    sfx += [("tick", tc3), ("tick", tc2), ("tick", tc1), ("ding", tdis)]
    t4 = T("y ahí no hay")
    S.append(Scene(t_end_test, t4, teal, [
        Element(eye, 610, 1150, t_end_test + 0.05, scale=0.85),
        Element(big_text("PUNTO CIEGO", 120, YELLOW), 700, 1520, T("punto ciego")),
        Element(arrow(160, YELLOW), 760, 1350, T("punto ciego") + 0.2, rot=90),
        Element(big_text("NERVIO ÓPTICO", 70, WHITE, 5), 780, 860, T("sale el nervio")),
    ]))
    sfx += [("pop", T("punto ciego")), ("pop", T("sale el nervio"))]
    t5 = T("o sea")
    S.append(Scene(t4, t5, purple, [
        Element(big_text("0", 420, YELLOW), 540, 1060, t4 + 0.1),
        Element(big_text("CÉLULAS QUE VEN LA LUZ", 84, WHITE, 6), 540, 1400, t4 + 0.4),
    ]))
    sfx += [("pop", t4 + 0.1)]
    t6 = T("y por qué nunca")
    S.append(Scene(t5, t6, teal, [
        Element(eye, 330, 1150, t5 + 0.05, scale=0.42),
        Element(eye, 790, 1150, t5 + 0.25, scale=0.42),
        Element(big_text("UN HUECO EN CADA OJO", 96, YELLOW, 6), 540, 870, t5 + 0.3),
        Element(big_text("SIEMPRE", 140, WHITE), 540, 1500, T("siempre")),
    ]))
    sfx += [("pop", t5 + 0.05), ("pop", t5 + 0.25), ("pop", T("siempre"))]
    t7 = T("se inventa un")
    pz = puzzle_piece()
    S.append(Scene(t6, t7, purple, [
        Element(brain(520), 540, 1180, t6 + 0.1, bob=8),
        Element(pz, 0, 0, T("rellena"), pop=False, path=lambda lt: (1000 - 380 * ease_out(lt / 0.8), 1500 - 380 * ease_out(lt / 0.8)), scale=0.6),
        Element(big_text("TU CEREBRO LO RELLENA", 92, YELLOW, 6), 540, 860, T("rellena")),
    ]))
    sfx += [("pop", t6 + 0.1), ("whoosh", T("rellena"))]
    t8 = T("si no te")
    S.append(Scene(t7, t8, teal, [Element(big_text("Y NO TE AVISA", 150, YELLOW), 540, 900, T("y no te avisa"))],
                   pepe=dict(x=540, y=1800, mood="shock", scale=1.0)))
    sfx += [("pop", T("y no te avisa"))]
    t9 = T("envíaselo")
    S.append(Scene(t8, t9, light, [
        Element(big_text("← ACERCA · ALEJA →", 80, INK, 0), 540, 1380, t8 + 0.2),
    ], extra=cross_dot, cam=(0, 0, 0, 0)))
    sfx += [("pop", t8 + 0.2)]
    S.append(end_card(t9, dur, purple, sfx, "¿TE HA DESAPARECIDO?"))
    return toks, dur, S, sfx, "light"


# ============================================================= VIDEO 3
def video3():
    toks, dur, T = load(3)
    sfx = SFX()
    night = stars_on(bigbg((14, 20, 48), (50, 60, 100), 31), 120)
    day = bigbg((90, 150, 220), (190, 215, 240), 32)
    dusk = bigbg((40, 40, 80), (120, 80, 110), 33)
    dawn = bigbg((220, 150, 140), (250, 210, 180), 34)
    black = bigbg((10, 10, 14), (24, 24, 30), 35, tex=4)
    texas = bigbg((200, 120, 60), (240, 190, 120), 36)
    m_back = mountain_layer(1300, 900, [(150, 380), (420, 120), (640, 300), (900, 60), (1150, 330)], (120, 130, 170), 1)
    m_front = mountain_layer(1300, 700, [(100, 420), (380, 260), (700, 380), (1000, 200), (1250, 400)], (210, 220, 240), 2)
    m_back_n = mountain_layer(1300, 900, [(150, 380), (420, 120), (640, 300), (900, 60), (1150, 330)], (60, 70, 110), 3)
    m_front_n = mountain_layer(1300, 700, [(100, 420), (380, 260), (700, 380), (1000, 200), (1250, 400)], (150, 160, 190), 4)
    red_c = climber((220, 60, 40))
    blue_c = climber((40, 90, 190))
    sit = climber((220, 60, 40), sitting=True)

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
    S = []
    t1 = T("parte uno")
    S.append(Scene(0, t1, night, mountains(True) + [
        Element(sit, 540, 1600, 0.1, scale=1.1),
        Element(big_text("MUERTO ×2", 190, RED), 540, 880, 0.2),
        Element(big_text("…Y VOLVIÓ ANDANDO", 100, YELLOW, 7), 540, 1060, T("y volvió")),
    ], extra=snowfx(0.8)))
    sfx += [("pop", 0.2), ("pop", T("y volvió"))]
    t2 = T("mayo de")
    S.append(Scene(t1, t2, black, [Element(big_text("PARTE 1", 220, YELLOW), 540, 1000, t1 + 0.02)]))
    sfx += [("thud", t1 + 0.02)]
    t3 = T("pero a más")
    S.append(Scene(t2, t3, day, mountains(False) + [
        Element(calendar(1996), 260, 900, t2 + 0.1, scale=0.8),
        Element(sign("EVEREST", 400, 140), 820, 1400, T("intenta subir"), slide=(300, 0)),
        Element(red_c, 0, 0, t2, pop=False, path=lambda lt: (380 + lt * 25, 1700 - lt * 12)),
        Element(big_text("MÉDICO DE TEXAS", 90, WHITE, 6), 540, 1080, T("un médico")),
    ]))
    sfx += [("pop", t2 + 0.1), ("pop", T("intenta subir")), ("pop", T("un médico"))]
    t4 = T("su guía")
    tblind = T("se queda casi")
    casi = big_text("CASI CIEGO", 170, RED)

    def blur_fx(frame, t, lt):
        if t >= tblind:
            k = clamp((t - tblind) / 0.8)
            blurred = frame.filter(ImageFilter.GaussianBlur(14 * k))
            frame.paste(blurred)
            frame.alpha_composite(Image.new("RGBA", (W, H), (255, 255, 255, int(80 * k))))
            if t >= tblind + 0.2:
                lt2 = t - tblind - 0.2
                paste(frame, casi, 540, 900, 0.2 + 0.8 * ease_out_back(lt2 / 0.35, 2.0), 0, clamp(lt2 / 0.12))
    S.append(Scene(t3, t4, day, mountains(False) + [
        Element(sign("8.000 m", 380, 150), 760, 1450, t3 + 0.1),
        Element(red_c, 380, 1720, t3, pop=False),
    ], extra=blur_fx))
    S.append(Scene(tblind, t4, day, mountains(False) + [Element(red_c, 380, 1720, tblind, pop=False)],
                   extra=blur_fx))
    sfx += [("pop", t3 + 0.1), ("whoosh", tblind), ("pop", tblind + 0.2)]
    t5 = T("pasan las horas")
    tgo = T("y él obedece")
    S.append(Scene(t4, t5, day, mountains(False) + [
        Element(sit, 360, 1700, t4, pop=False),
        Element(blue_c, 0, 0, t4, pop=False, path=lambda lt: (620 + max(0, lt - 1.4) * 200, 1700 - max(0, lt - 1.4) * 40)),
        Element(big_text("«ESPÉRAME AQUÍ»", 130, YELLOW), 540, 880, T("espérame")),
    ]))
    sfx += [("pop", T("espérame"))]
    t6 = T("termina tirado")
    S.append(Scene(t5, t6, dusk, mountains(True) + [
        Element(cloud(600, 240, (90, 90, 110), 3), 0, 0, t5, pop=False, path=lambda lt: (300 + lt * 60, 850)),
        Element(cloud(500, 200, (70, 70, 90), 4), 0, 0, t5, pop=False, path=lambda lt: (900 - lt * 50, 980)),
        Element(sit, 420, 1720, t5, pop=False),
        Element(big_text("TORMENTA: 8 MUERTOS", 104, WHITE, 7), 540, 1180, T("acabará con")),
    ], extra=snowfx(1.6, 2.2)))
    sfx += [("pop", T("acabará con"))]
    t7 = T("por la mañana")
    S.append(Scene(t6, t7, night, mountains(True) + [
        Element(sit, 540, 1760, t6, pop=False, rot=75),
        Element(hand(frozen=True), 540, 1150, T("y con la"), wobble=3, scale=0.9),
        Element(big_text("SIN GUANTE", 140, YELLOW), 540, 880, T("sin guante")),
    ], extra=snowfx(1.3, 2.0)))
    sfx += [("pop", T("y con la")), ("pop", T("sin guante"))]
    t8 = T("y toman")
    S.append(Scene(t7, t8, dawn, mountains(False) + [
        Element(blue_c, 200, 1700, t7 + 0.1, slide=(-300, 0)),
        Element(climber((40, 140, 90)), 860, 1700, t7 + 0.3, slide=(300, 0)),
        Element(face_ice(), 540, 1150, T("tiene la cara"), scale=0.95),
        Element(big_text("APENAS RESPIRA", 110, WHITE, 7), 540, 870, T("apenas respira")),
    ]))
    sfx += [("pop", T("tiene la cara")), ("pop", T("apenas respira"))]
    t9 = T("al otro lado")
    S.append(Scene(t8, t9, dawn, mountains(False) + [
        Element(sit, 540, 1760, t8, pop=False, rot=75),
        Element(blue_c, 0, 0, t8, pop=False, path=lambda lt: (300 - lt * 120, 1700)),
        Element(big_text("LO DEJAN ALLÍ", 160, RED), 540, 1050, T("lo dejan allí")),
    ]))
    sfx += [("thud", T("lo dejan allí"))]
    t10 = T("pero horas después")
    S.append(Scene(t9, t10, texas, [
        Element(phone_spr("TEXAS"), 540, 1180, t9 + 0.1, wobble=6),
        Element(big_text("«TU MARIDO HA MUERTO»", 96, WHITE, 7), 540, 870, T("tu marido")),
    ]))
    sfx += [("ring", t9 + 0.2), ("ring", t9 + 1.4), ("pop", T("tu marido"))]
    t11 = T("lo que pasó")
    topen = T("abre los ojos")

    def eyes_fx(frame, t, lt):
        d = ImageDraw.Draw(frame)
        k = ease_out((t - topen) / 0.6) if t >= topen else 0.0
        for cx in (330, 750):
            cy = 1150
            d.ellipse([cx - 150, cy - 90 * max(0.04, k), cx + 150, cy + 90 * max(0.04, k)], fill=(240, 240, 240))
            if k > 0.3:
                d.ellipse([cx - 55, cy - 55 * k, cx + 55, cy + 55 * k], fill=(70, 110, 160))
                d.ellipse([cx - 25, cy - 25 * k, cx + 25, cy + 25 * k], fill=(10, 10, 10))
    S.append(Scene(t10, t11, black, [Element(big_text("¡ABRE LOS OJOS!", 140, YELLOW), 540, 880, topen + 0.1)], extra=eyes_fx))
    sfx += [("ding", topen + 0.1)]
    t12 = T("tú lo habrías")
    S.append(Scene(t11, t12, night, mountains(True) + [
        Element(big_text("CONTINUARÁ…", 170, YELLOW), 540, 900, t11 + 0.05),
        Element(big_text("PARTE 2 MAÑANA", 110, WHITE, 7), 540, 1100, T("en la parte")),
    ], pepe=dict(x=800, y=1820, mood="point", scale=0.85), extra=snowfx(0.5)))
    sfx += [("pop", t11 + 0.05), ("pop", T("en la parte"))]
    S.append(end_card(t12, dur, night, sfx, "¿LO HABRÍAS DEJADO ALLÍ?"))
    return toks, dur, S, sfx, "wind"


# ============================================================= VIDEO 4
def video4():
    toks, dur, T = load(4)
    sfx = SFX()
    dark = bigbg((40, 44, 52), (20, 22, 28), 41)
    sepia = bigbg((210, 190, 150), (170, 145, 105), 42)
    blue = bigbg((40, 60, 100), (20, 30, 60), 43)
    night = stars_on(bigbg((16, 22, 50), (40, 50, 90), 44), 140)
    red = bigbg((140, 30, 36), (80, 16, 22), 45)
    spy = spy_woman(1.0)
    old = spy_woman(1.0, disguise=True)
    poster = wanted_poster()
    S = []
    t1 = T("y le faltaba")
    S.append(Scene(0, t1, dark, [
        Element(poster, 540, 1330, 0.05, rot=-3, wobble=1.5, scale=0.9),
        Element(big_text("LA ESPÍA MÁS PELIGROSA", 92, YELLOW, 7), 540, 860, T("la espía")),
    ]))
    sfx += [("thud", 0.05), ("pop", T("la espía"))]
    t2 = T("virginia")
    S.append(Scene(t1, t2, red, [
        Element(spy, 540, 1700, t1 + 0.05),
        Element(big_text("¡Y LE FALTABA UNA PIERNA!", 84, WHITE, 6), 540, 860, t1 + 0.1),
    ]))
    sfx += [("pop", t1 + 0.05)]
    t3 = T("años antes")
    S.append(Scene(t2, t3, sepia, [
        Element(spy, 380, 1700, t2 + 0.05),
        Element(sign("BALTIMORE · EE. UU.", 520, 130), 790, 1500, T("era de")),
        Element(big_text("VIRGINIA HALL", 140, INK, 0), 540, 880, t2 + 0.15),
    ]))
    sfx += [("pop", t2 + 0.05), ("pop", T("era de"))]
    t4 = T("le pusieron")
    S.append(Scene(t3, t4, sepia, [
        Element(sign("TURQUÍA", 380, 140), 300, 1500, t3 + 0.1),
        Element(big_text("ACCIDENTE DE CAZA", 110, RED, 6), 540, 880, T("un accidente")),
        Element(big_text("PIERNA IZQUIERDA", 90, INK, 0), 600, 1100, T("la pierna izquierda")),
    ], pepe=dict(x=820, y=1820, mood="shock", scale=0.8)))
    sfx += [("pop", t3 + 0.1), ("pop", T("un accidente")), ("pop", T("la pierna izquierda"))]
    t5 = T("la diplomacia")
    S.append(Scene(t4, t5, blue, [
        Element(wooden_leg(), 540, 1200, t4 + 0.1, wobble=4, scale=0.95),
        Element(big_text("SE LLAMABA CUTHBERT", 100, YELLOW, 7), 540, 860, T("cázbert")),
    ]))
    sfx += [("pop", t4 + 0.1), ("pop", T("cázbert"))]
    t6 = T("en la francia")
    doc = Canvas(520, 640)
    doc.rect(0, 0, 520, 640, WHITE).text((260, 80), "SERVICIO", 70, INK).text((260, 150), "DIPLOMÁTICO", 70, INK)
    for yy in range(230, 600, 40):
        doc.rect(50, yy, 470, yy + 14, (190, 186, 176), shadow=False, jit=0)
    S.append(Scene(t5, t6, sepia, [
        Element(doc.sprite(), 540, 1200, t5 + 0.1, rot=3),
        Element(build_stamp("RECHAZADA", size=130), 540, 1200, T("la rechazó")),
        Element(big_text("…ASÍ QUE SE HIZO ESPÍA", 92, YELLOW, 7), 540, 860, T("así que")),
    ]))
    sfx += [("paper", t5 + 0.1), ("thud", T("la rechazó")), ("pop", T("así que"))]
    t7 = T("y la gestapo repartió")
    S.append(Scene(t6, t7, blue, [
        Element(map_france(), 540, 1180, t6 + 0.1),
        Element(big_text("LA RESISTENCIA", 120, YELLOW), 540, 870, T("redes de")),
    ], pepe=dict(x=840, y=1820, mood="think", scale=0.8)))
    sfx += [("pop", t6 + 0.1), ("pop", T("redes de"))]
    t8 = T("en noviembre")
    S.append(Scene(t7, t8, dark, [
        Element(poster, 300, 1150, t7 + 0.1, rot=-8, scale=0.6),
        Element(poster, 790, 1100, t7 + 0.5, rot=6, scale=0.6),
        Element(poster, 540, 1450, t7 + 0.9, rot=-2, scale=0.7),
        Element(big_text("«HAY QUE DESTRUIRLA»", 110, RED, 7), 540, 860, T("hay que")),
    ]))
    sfx += [("thud", t7 + 0.1), ("thud", t7 + 0.5), ("thud", t7 + 0.9), ("pop", T("hay que"))]
    t9 = T("desde allí")
    mp = mountain_layer(1300, 900, [(100, 420), (330, 160), (560, 360), (800, 100), (1100, 300), (1250, 420)], (90, 100, 140), 5)
    S.append(Scene(t8, t9, night, [
        Element(mp, 540, 1900, t8, pop=False),
        Element(footprints(), 540, 1500, T("huyó a pie"), pop=False, slide=(-200, 0)),
        Element(spy, 0, 0, t8, pop=False, path=lambda lt: (220 + lt * 110, 1720 - lt * 30), scale=0.6, wobble=3),
        Element(big_text("PIRINEOS · 1942", 120, WHITE, 7), 540, 880, t8 + 0.2),
        Element(big_text("80 KM A PIE", 110, YELLOW, 7), 540, 1060, T("arrastrando")),
    ]))
    sfx += [("pop", t8 + 0.2), ("pop", T("arrastrando"))]
    t10 = T("y sabes qué")
    tg1 = telegram(["CUTHBERT ME ESTÁ", "DANDO PROBLEMAS"])
    tg2 = telegram(["SI CUTHBERT DA", "PROBLEMAS, ELIMÍNELO"])
    S.append(Scene(t9, t10, sepia, [
        Element(tg1, 540, 1000, t9 + 0.2, rot=-3, t1=T("y le contestaron") - 0.1),
        Element(tg2, 540, 1250, T("y le contestaron"), rot=3),
        Element(big_text("¡CUTHBERT ERA SU PIERNA!", 92, RED, 7), 540, 860, T("no sabían")),
    ], pepe=dict(x=900, y=1860, mood="shock", scale=0.65, t0=T("no sabían"))))
    sfx += [("type", t9 + 0.2), ("type", T("y le contestaron")), ("pop", T("no sabían"))]
    t11 = T("fue la única")
    S.append(Scene(t10, t11, sepia, [
        Element(old, 540, 1700, T("volvió a francia")),
        Element(big_text("DISFRAZADA DE ANCIANA", 96, INK, 0), 540, 870, T("disfrazada")),
    ]))
    sfx += [("pop", T("volvió a francia")), ("pop", T("disfrazada"))]
    t12 = T("envíaselo")
    S.append(Scene(t11, t12, blue, [
        Element(medal(), 540, 1200, t11 + 0.1, wobble=3),
        Element(big_text("ÚNICA MUJER CIVIL", 120, YELLOW, 7), 540, 860, T("la única")),
    ]))
    sfx += [("ding", t11 + 0.1), ("pop", T("la única"))]
    S.append(end_card(t12, dur, dark, sfx, "¿LA CONOCÍAS?"))
    return toks, dur, S, sfx, "tense"


VIDEOS = {1: video1, 2: video2, 3: video3, 4: video4}
