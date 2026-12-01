from props import *
import sys
def cover(n, bg, lines, colors, prop=None, prop_xy=(540,1250), prop_scale=1.0, chip=None, pepe_mood="point"):
    f = bg.crop((80, 80, 80 + W, 80 + H))
    if prop:
        paste(f, prop, *prop_xy, prop_scale)
    y = 560
    for ln, col in zip(lines, colors):
        sp = big_text(ln, 175 if len(ln) <= 11 else 140, col, 12)
        sc = min(1.0, 1000 / sp.img.width)
        paste(f, sp, 540, y, sc)
        y += int(sp.img.height * sc) - 10
    Pepe(1.0).draw(f, 860, 1840, 1.3, pepe_mood, 0.85)
    paste(f, build_logo(130), 95, 160)
    if chip:
        paste(f, build_chip(chip, size=56), 590, 160, rot=-2)
    f.convert("RGB").save(f"out/portada{n}.jpg", quality=92)

night = stars_on(bigbg((18, 26, 64), (40, 52, 110), 11))
cover(1, night, ["¿ATERRIZÓ", "37 AÑOS", "DESPUÉS?"], [WHITE, YELLOW, WHITE], plane(900), (480, 1290), 1.0, "¿PASÓ DE VERDAD?", "think")
teal = bigbg((30, 110, 120), (16, 70, 80), 22)
eye, _ = eye_section(300)
cover(2, teal, ["TIENES UN", "AGUJERO", "EN EL OJO"], [WHITE, YELLOW, WHITE], eye, (470, 1330), 0.75, "PRUÉBALO AHORA", "point")
night3 = stars_on(bigbg((14, 20, 48), (50, 60, 100), 31), 120)
f3 = night3
m = mountain_layer(1300, 900, [(150, 380), (420, 120), (640, 300), (900, 60), (1150, 330)], (60, 70, 110), 3)
paste(f3, m, 620, 2000)
paste(f3, climber((220, 60, 40), sitting=True), 420, 1780, 1.3)
cover(3, f3, ["LO DIERON", "POR MUERTO", "2 VECES"], [WHITE, RED, YELLOW], None, chip="SUPERVIVENCIA · PARTE 1/3", pepe_mood="shock")
dark = bigbg((40, 44, 52), (20, 22, 28), 41)
cover(4, dark, ["LA ESPÍA", "DE LA PIERNA", "DE MADERA"], [WHITE, YELLOW, WHITE], wanted_poster(), (400, 1440), 0.85, "ESPÍAS QUE ENGAÑARON A HITLER", "think")
