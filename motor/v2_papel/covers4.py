from props4 import *
from covers import cover

arctic = bigbg((90, 140, 190), (200, 220, 240), 132)
f = arctic.copy()
paste(f, cliff(620, 1200), 40, 1150)
paste(f, lemming(1.3, scared=True), 420, 1190)
paste(f, lemming(1.1), 640, 1560, rot=-30)
paste(f, trophy("ÓSCAR"), 330, 1980, 0.6)
cover(13, f, ["¿SE TIRAN", "AL MAR", "SOLOS?"], [WHITE, YELLOW, WHITE], None, chip="¿PASÓ DE VERDAD?", pepe_mood="think")

black = bigbg((24, 24, 28), (12, 12, 16), 141, tex=3)
f = black.copy()
paste(f, scint_grid(1000, 1000, 125, 17, 34), 600, 1540, 0.8)
cover(14, f, ["¿VES PUNTOS", "NEGROS?", "NO EXISTEN"], [WHITE, YELLOW, WHITE], None, chip="PRUÉBALO AHORA", pepe_mood="point")

storm = bigbg((60, 70, 90), (110, 120, 140), 153)
f = storm.copy()
d = ImageDraw.Draw(f)
d.rectangle([0, 1680, f.width, f.height], fill=ICE + (255,))
paste(f, endurance(900, crushed=1.0), 600, 1740)
paste(f, ice_floe(600, 200, 7), 160, 1720)
paste(f, ice_floe(600, 200, 8), 1080, 1740)
cover(15, f, ["ATRAPADOS", "EN EL HIELO", "PARTE 1"], [WHITE, YELLOW, WHITE], None, chip="SUPERVIVENCIA · PARTE 1/3", pepe_mood="shock")

dark = bigbg((40, 44, 52), (20, 22, 28), 161)
f = dark.copy()
paste(f, nancy(1.0), 380, 2040, 1.55)
paste(f, wanted_reward(), 800, 1350, 0.5, rot=6)
cover(16, f, ["5 MILLONES", "POR ELLA…", "Y SE ESCAPÓ"], [YELLOW, WHITE, WHITE], None, chip="ESPÍAS QUE ENGAÑARON A HITLER", pepe_mood="think")
