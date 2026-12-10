# Estilo EXPLICADOR (curiosidades cotidianas) — pedido por el usuario el 09-12-2026

Se usa en 2 de los 4 videos diarios (sección `G_curiosidad`, `estilo: explicador`). Los otros 2 siguen siendo historias reales en estilo toon (`motor/v3_toon`).

## Tema
- Curiosidades sobre cosas que la gente usa cada día (sobre todo tecnología: móvil, cargador, wifi, coche, cocina, ropa, envases…).
  Ejemplo aprobado: «el agujerito del móvil» (para qué sirve el agujero pequeño junto a la cámara/al conector).
- Gancho = algo que tienes delante todos los días y no sabes para qué sirve («Ese agujerito de tu móvil no es un fallo»).
- Datos verificados con 2+ fuentes (fabricantes, divulgación técnica seria). Nada de mitos sin confirmar.

## Look (motion graphics minimalista blanco y negro)
- Fondo blanco o negro liso, líneas finas, iconos/esquemas vectoriales sencillos del objeto (dibujados en código: SVG/HTML, como v3_toon).
- Etiquetas por bloque tipo «01 · EL DETALLE», «02 · PARA QUÉ SIRVE», «03 · EL GIRO» en tipografía pequeña, mayúsculas, espaciada.
- Frases grandes en pantalla (2–6 palabras), una idea por plano, con una palabra resaltada (subrayado o negrita; como mucho un color de acento).
- Movimiento limpio: zoom al detalle, flechas y líneas que se dibujan, recuadros que señalan, cortes cada ~3 s.
- Voz en off de Marcos (misma voz que el resto), 40–60 s. Sin mascota ni efectos toon.
- Portada en el mismo estilo: fondo liso, el objeto con el detalle señalado y la pregunta en 2–3 líneas.

## Cierre
- Giro final (dato que nadie espera) + «Mándaselo a alguien que tampoco lo sabía» + pregunta corta («¿Lo sabías? SÍ o NO»).

## Motor (hecho el 10-12-2026, primera tanda PV73 y PV74)
- `lib.js` + `player.html`: render(t) en SVG 1080x1920. Cada video: `DIR/vN.js` con `SCENES=[{at,label,big,hi,dark,draw(p,lt),z,cx,cy}]`, `HOOK={end}`, `CHIP`, `SHAKES`.
  Ayudas de dibujo: D (trazo que se dibuja), C, R, arrow, check, cross, doc, share, btn, rain, ring, tx, mono.
- Flujo: voz (ElevenLabs) → `creative_transcribe_audio` → `DIR/wN.json` → `python3 tighten.py DIR N` → `DIR/repl.json` → `python3 prep.py DIR N 1.06 1.6`
  → `python3 shot.py DIR N preview t1 t2…` (revisar con `sheet.py`) → render en paralelo `shot.py DIR N part k 4` → `python3 mix.py DIR N lab salida.mp4`
  → portada `python3 cover.py DIR N 0 'L1|L2|L3' PALABRA salida.jpg DY` (DY baja el dibujo para que no lo tape el título).
- OJO con TW(): busca por prefijo y sin signos, así que «¿Tú», «Y», «En» encuentran palabras anteriores; ancla las escenas en palabras únicas.
