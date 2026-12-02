from props3 import *
import covers as _c  # noqa: genera también las antiguas (rápido)
from covers import cover

blue = bigbg((40, 70, 120), (20, 36, 70), 91)
f9 = blue.copy()
paste(f9, einstein(1.0), 330, 2020, 1.45)
paste(f9, exam_paper("SUSPENSO"), 640, 1420, 0.62, rot=8)
cover(9, f9, ["¿EINSTEIN", "SUSPENDIÓ", "MATES?"], [WHITE, YELLOW, WHITE], None, chip="¿PASÓ DE VERDAD?", pepe_mood="think")

teal = bigbg((30, 110, 120), (16, 70, 80), 101)
f10 = teal.copy()
paste(f10, forearm(1.0), 480, 1500, 0.95)
cover(10, f10, ["¿TIENES", "ESTE", "TENDÓN?"], [WHITE, YELLOW, WHITE], None, chip="PRUÉBALO AHORA", pepe_mood="point")

dusk = bigbg((40, 40, 80), (120, 80, 110), 113)
f11 = dusk.copy()
m = mountain_layer(1300, 900, [(150, 380), (420, 120), (640, 300), (900, 60), (1150, 330)], (60, 70, 110), 3)
paste(f11, m, 620, 2000)
paste(f11, helicopter(560), 560, 1330, 1.0)
paste(f11, climber((220, 60, 40), sitting=True), 330, 1900, 1.3)
cover(11, f11, ["EL RESCATE", "MÁS ALTO", "DEL EVEREST"], [WHITE, YELLOW, WHITE], None, chip="SUPERVIVENCIA · PARTE 3/3", pepe_mood="shock")

stage = bigbg((90, 20, 40), (40, 10, 20), 121)
f12 = stage.copy()
paste(f12, curtains(), 620, 1080)
paste(f12, singer(1.0), 400, 2000, 1.5)
paste(f12, sheet_music(1.0), 700, 1460, 0.5, rot=8)
cover(12, f12, ["LA ESTRELLA", "QUE ESPIABA", "A LOS NAZIS"], [WHITE, YELLOW, WHITE], None, chip="ESPÍAS QUE ENGAÑARON A HITLER", pepe_mood="think")
