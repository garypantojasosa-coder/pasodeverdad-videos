# Producción diaria — PASÓ DE VERDAD

> **CAMBIO DEL 09-12-2026 (decidido por el usuario; manda sobre lo de abajo):** cada día se producen **2 curiosidades cotidianas
> en estilo EXPLICADOR blanco y negro** (`motor/v4_explicador/LEEME.md`, sección `G_curiosidad`, `estilo: explicador`) y **2 historias
> reales en estilo toon** (`motor/v3_toon`). Reparto: 10:00 curiosidad · 18:00 historia · 20:00 curiosidad · 22:00 historia
> (las historias van a las dos franjas más fuertes). Comparar las dos secciones a la misma edad.

Objetivo: **4 videos nuevos al día** (se publican 4: 10, 14, 18 y 22 h), listos en la cola de Instagram (`cola.json`) antes de las 10:00 (hora de Canarias),
y enviados al usuario con portada, título y descripción para que los suba a TikTok y otras redes.
Calidad por encima de todo: cada video debe poder hacerse viral.

## 1. Elegir la historia
- Historia **real y verificable**, que parezca mentira, con un dato final aún más fuerte.
- Que no esté en `historias_usadas.md` ni en el video largo (`motor/story_largo.py`). Revisa también `informes/aprendizajes.md` (qué temas y ganchos funcionan mejor)
  y prioriza esos temas. Hasta ahora: supervivencia imposible, guerra/espías y récords rinden más que los de animales.
- Si una fecha de aniversario cae en los próximos días, aprovéchala (campo `no_antes_de` en cola.json).
- Verifica cada dato con **al menos 2 fuentes fiables** (WebSearch/WebFetch). Si un dato no se puede confirmar, quítalo.
  Nada de inventar cifras, fechas ni citas.

## 2. Guion (50–55 s)
- 140–150 palabras (más de 160 se pasa de 58 s). 9–11 frases cortas = 9–11 «beats».
- Frase 1 = GANCHO: el dato más increíble en ≤ 12 palabras («A este hombre… y siguió hablando»).
- Un mini-gancho cada 10–15 s («Y aquí viene lo increíble…»). El dato más fuerte, al final.
- **Todos los números escritos con letras** (mil novecientos cuarenta y cuatro, veintisiete…), para que la voz los lea bien.
- Tono cercano, español neutro de España. Sin violencia gráfica ni símbolos de odio (nada de esvásticas, sangre, etc.).
- Añade el guion a `motor/scripts.json` con id `NN_apellido` (NN = siguiente número libre, mira `videos/`).

## 3. Voz (ElevenLabs, voz de Marcos)
- Antes de cada voz, `account_get_usage`: si quedan menos de 2.000 caracteres, no generes más y avisa al usuario.
- `creative_generate_speech`: model_id `eleven_v4`, voice_id `eEyWolF7iBpMA65GbtAm` («Marcos The Agent»),
  `generations_count: 1`, prompt = el guion completo en una sola línea. NUNCA repitas la llamada para reintentar (cobra otra vez).
- `creative_get_generations` (flow_id + generation_id) → `full_res_url` → `curl -sS -o motor/voice/ID.mp3 "<url>"`.
- `cd motor && python3 prep.py ID` → recorta, ajusta a ≤ 54 s, transcribe y alinea palabras (`timings/ID.json`).
  Requiere `pip install --break-system-packages faster-whisper` si falta (si falla, prep.py usa un reparto aproximado).

## 3b. Lo que aprendimos de las cuentas grandes del nicho (aplicar SIEMPRE)
- **Texto gancho en pantalla los primeros 1,5 s**: el titular del video en grande (como la portada) encima de la
  primera escena, para que quien hace scroll entienda la historia sin sonido. Luego desaparece y siguen los subtítulos.
- **Series reconocibles** en el título y en pantalla: «SOBREVIVIÓ A LO IMPOSIBLE», «ESPÍAS DE VERDAD»,
  «ANIMALES QUE HICIERON HISTORIA»… con su número (#1, #2…). Las series hacen que la gente siga la cuenta.
- **Cierre con motivo para seguir**: última frase tipo «Y mañana, una historia todavía más increíble».
- **Mascota PEPE VERDAD** (detective de papel, gabardina amarilla; `from props import PEPE, pepe_lupa, pepe_sello`):
  sale SIEMPRE en el último plano, entrando por un lado, con el sello (`hand_f=pepe_sello`) y estampando
  `show_stamp(..., "VERIFICADO")`, y un bocadillo «¡Sígueme para más!». Puede salir también en el gancho con la lupa.
  Siempre el mismo aspecto: así la gente reconoce el canal.
- **Ya implementado en `motor/extra.py`** (desde PV16): en el story pon `HOOK = dict(lines=[...], hl=[...], series="SERIE #N")`
  y `HOOK_T = 1.6` (render.py dibuja el gancho encima y oculta los subtítulos esos 1,6 s), y usa como último plano
  `pepe_finale(img, c, lt, card_title="...")` con `sfx=FINSFX` y `TAIL = 1.4`. Series abiertas: SOBREVIVIÓ A LO IMPOSIBLE #1 (PV16),
  ESPÍAS DE VERDAD #1 (PV17), RÉCORDS IMPOSIBLES #1 (PV18), MISTERIOS DE VERDAD #1 (PV19): el siguiente de cada serie es #2.
- Etiquetas: con la cámara centrada en y=1000 (`c.cam = [z, 540, 1000]`) pon las etiquetas en y≥860 para no pisar los subtítulos
  de 2 líneas. Anton no tiene « »: usa comillas rectas. En la portada (`COVER`) no dibujes etiquetas en el plano elegido.
- **Datos que la gente quiera compartir**: récords, «el único», «el primero», cifras imposibles.

## 3c. Fórmula del video de 11 millones (analizado el 28/11) — aplicar en cada guion
1. **Gancho = contradicción** que se ve en el primer segundo («Tu microondas no se inventó en una cocina… sino al lado de un radar»).
2. **Temas que todo el mundo vive** (objetos, inventos, cosas cotidianas con historia real detrás) mezclados con las historias increíbles.
3. **Romper un mito** («No es X. Es Y.») y explicar paso a paso con ejemplos cotidianos.
4. **Cada frase con su dibujo**, nunca algo en pantalla que no se esté diciendo.
5. **Final que le da la vuelta a todo** (el dato más fuerte o una reflexión que deje con la boca abierta).
6. **Llamada a COMPARTIR con un amigo concreto** como última frase («Envíaselo a ese amigo que…»), con animación de la pantalla de enviar,
   y después el cierre de Pepe Verdad. Compartir es lo que más empuja el alcance.
7. **Palabras clave resaltadas** en los subtítulos: `KEYWORDS = [...]` en el story (recuadro amarillo).
Ejemplo completo: `motor/story_spencer.py`.

## 3d. Cambios del 29-11 (diagnóstico diario, aplicar siempre)
- **Duración**: el usuario prefiere 1:05–1:15. Calibración de la voz de Marcos: ~2,7 palabras/s → **185–190 palabras ≈ 70 s de voz**
  (+ ~3,3 s de cierre = 1:13). Pon `"target": 70.0` en scripts.json (prep.py ya lo lee). Para la prueba corta de 50–55 s:
  ~125–130 palabras, `"target": 46.0, "min_tempo": 0.94` y `TAIL ≈ 4.5`. Marca la prueba en cola.json con `prueba_duracion: true`.
- **Gancho**: `HOOK = dict(..., top=True)` → texto arriba, visible desde el fotograma 1, sin banda oscura que tape la escena.
  El primer fotograma es la imagen más impactante con el protagonista grande (fuerza `blink=False` en t=0) y la frase de choque desde 0,0 s.
- **Compartir y comentar dentro del video**: penúltima frase «Envíaselo a ese amigo que…» + pregunta de una palabra («Responde sí o no»),
  en voz y en pantalla (teléfono «ENVIAR» + carteles SÍ / NO). Ojo con `c.wf("no")`: si «no» sale antes en la frase, usa `nth=1`.
- **Series**: número de parte en el cartel del gancho y en el caption; Pepe puede anunciar la siguiente con `pepe_finale(..., bubble="¡Mañana, la parte 5!")`.
  Si se promete «mañana», la siguiente parte tiene que producirse y publicarse al día siguiente (ver campo `anuncia` en cola.json).
- **Series abiertas**: ESPÍAS VS HITLER (PV12 Garbo, PV15 Mincemeat, PV17 Ejército fantasma = partes 1–3; PV21 Popov = parte 4;
  **parte 5 prometida: Eddie Chapman «Zigzag», el ladrón que engañó a Hitler**), SOBREVIVIÓ A LO IMPOSIBLE (#2 Okene, #3 Joughin → siguiente #4),
  HÉROES DE VERDAD (#1 Doss → siguiente #2).
- **Etiquetas** a y≥860 (los subtítulos de 2 líneas llegan a ~650 y el zoom de cámara sube lo de arriba).

## 3e. Secciones (desde el 30-11, decidido por el usuario)
- Cada tanda de 4 = una de cada: A «PASÓ DE VERDAD» (historia real), B «ACTUALIDAD» (noticia de hoy, verificada en ≥2 fuentes recientes,
  neutralidad total en política, fuente en pantalla), C «CÓMO FUNCIONA #N» (objeto cotidiano), D «POR QUÉ PASA #N» (curiosidad diaria; salud solo general).
- Rótulo de sección en `HOOK["series"]`, en la portada (6.º argumento de cover.py: `... PVNN_portada "CÓMO FUNCIONA #1"`) y en el caption («📂 SECCIÓN · …»).
- cola.json: campo `seccion` (A_pasodeverdad, B_actualidad, C_comofunciona, D_porquepasa). La de ACTUALIDAD va la primera de los pendientes con `caduca` (+48 h);
  si al empezar hay una de actualidad pendiente caducada, márcala `descartado`.
- Helpers reutilizables: `from story_popov import phone_share, finger_at` (CTA de compartir), gráficos de barras/hemiciclo en `story_elecciones.py`.
- Series a 30-11 (mañana): ESPÍAS VS HITLER parte 6 = PV30 Virginia Hall (siguiente: parte 7), CÓMO FUNCIONA #2 = PV31 nevera (siguiente #3), POR QUÉ PASA #2 = PV32 dedos (siguiente #3).
- Ojo: rellenos con alfa muy baja sobre fondos `grad()` salen opacos; evita halos/franjas semitransparentes grandes.

## 3f. IR AL GRANO + CAMBIOS DE PLANO (pedido por el usuario el 30-11, aplicar SIEMPRE)
- «La gente va a lo que va»: UNA sola idea por video, sin tecnicismos (nada de «prostaglandinas», «bobinas», artículos de ley en la voz),
  frases cortas como se lo contarías a un amigo, y directo al dato que sorprende. Si hace falta precisión (fuente, artículo), va en pantalla en pequeño, no en la voz.
  Ejemplo: «La pastilla no sabe dónde te duele: va por todo el cuerpo y solo la notas donde suena la alarma del dolor».
- Más puntos de vista de cámara: en cada plano 2–3 encuadres con `cam_keys(c, lt, [(t, zoom, x, y, "cut"|"move"), ...])` (extra.py):
  primerísimo plano → plano general, vista cenital (desde arriba), barridos de un elemento a otro, seguir un objeto que se mueve.
  Con zoom 1.0 usa el foco (540, 960). Con zoom > 1, las etiquetas pueden acabar encima de los subtítulos (y≈540–620 en pantalla):
  calcula y_pantalla = (y - foco_y)*zoom + 960 y mantenlas por debajo de ~700.
- Borrador sin voz (para enseñar antes de gastar créditos): `python3 draft_timings.py ID [palabras/s]` crea tiempos estimados y una voz en silencio;
  render y audio.py igual que siempre. Cuando se apruebe, genera la voz y repite prep.py + render (prep.py sobrescribe los tiempos).

## 4. Animación (estilo papel recortado)
- Escribe `motor/story_apellido.py` siguiendo los ejemplos `story_gage.py`, `story_garbo.py`, `story_hodges.py`:
  un plano por beat (`SHOTS`), personajes articulados (`chars.py`: `DEF_LOOK`, `mk`, `idle`, `walk`, `talk`, `draw_fig`),
  objetos (`props.py`), fondos/efectos/etiquetas (`engine.py`). Sincroniza todo con las palabras (`c.wf("palabra")`).
- Reglas visuales: algo se mueve SIEMPRE (cámara, personaje, partículas); cada dato clave tiene su etiqueta de papel;
  el gancho tiene impacto visual en los primeros 2 s; contenido importante entre y=700 y y=1800 (los subtítulos van en y≈540).
  Los personajes son siempre caricaturas de papel genéricas.
- Los sonidos `riser`, `rain`, `wind`, `tick`, `typing`, `morse` y `sand` necesitan duración: `"riser:1.5"`.
- Nunca pases `sc=0` a `draw_fig` (falla el render): dibuja solo si la escala es > 0.
- Previsualiza: `python3 render.py ID preview t1 t2 ...` → mira `/tmp/prev_ID.jpg` con Read y corrige lo que se vea mal
  (solapes, textos cortados, cosas fuera de cuadro). No renderices completo hasta que la previsualización esté bien.
- Render: `python3 render.py ID part 0 2 & python3 render.py ID part 1 2` (2 procesos) y espera a que terminen.
- Audio + montaje: `python3 audio.py ID PVNN_Titulo_Sin_Tildes` → `motor/final/…mp4` (-14 LUFS).
- Portada: `python3 cover.py ID <segundo> "LÍNEA 1|LÍNEA 2|LÍNEA 3" "PALABRA,CLAVE" PVNN_portada` → `motor/covers/`.
- Revisa 6–8 fotogramas del video final y la portada antes de seguir.

## 5. Entrega
- Copia el mp4 a `videos/` y la portada a `portadas/`. Añade la historia a `historias_usadas.md`.
- Añade el video al final de `cola.json` con `estado: pendiente` y su `caption` según las reglas de PUBLICACION.md
  (gancho + 2–3 frases + pregunta + 6–8 hashtags con #).
- Commit (mensaje terminado en «Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>») y push a main.
  No subas `motor/work/`, `motor/voice/` ni `motor/final/` (están en .gitignore).
- **Siempre darle al usuario la opción de descargar cada video** (lo sube él a TikTok y otras redes):
  una llamada a SendUserFile por cada mp4 (solo ese archivo, display "attach", para que salga la barra de compartir/guardar) y otra aparte para su portada.
  Después, con SendUserMessage: título y descripción en bloques de código para copiar y pegar, y los enlaces
  de descarga directa `https://raw.githubusercontent.com/garypantojasosa-coder/pasodeverdad-videos/main/videos/<archivo>.mp4`
  y `.../portadas/<archivo>.jpg` (se abren en el navegador del móvil y se guardan con «Descargar»).

## 3g. Titular-gancho en el motor v2 (desde el 03-12, tras el diagnóstico del 02-12)
- El 01-12 (estreno del motor v2) las vistas cayeron ~80 % y el skip subió a 32–39 %: el fotograma 0 solo enseñaba 1–2 palabras del subtítulo.
- En cada video define `HOOK[n] = dict(lines=[(texto, color), ...], t=T("frase siguiente") - 0.05)` dentro de `videoN()` (ver `motor/v2_papel/videos3.py`):
  titular completo de 2–3 líneas arriba (y≈380–700) desde el fotograma 0 hasta que acaba la primera frase; render.py oculta los subtítulos mientras tanto.
- La primera escena: protagonista grande + el objeto que cuenta la historia (examen suspenso, helicóptero, partitura…), sin etiquetas en y<720.
- Base actual: `videos3.py` (v9–v12) + `props3.py` + `covers3.py`. `render.py` importa `videos3`.

## 3h. Tanda del 04-12 (motor v2, `videos4.py`)
- `render.py` importa ahora `videos4` (que incluye v1–v16). Objetos nuevos en `props4.py` (lemming, acantilado, cámara de cine, rejilla centelleante nítida `scint_grid`, barco Endurance, témpanos, exploradores polares, Nancy Wake, paracaídas, bici, radio…); portadas en `covers4.py`.
- Las palabras con tiempos de `creative_transcribe_audio` vienen como `{"words": [...]}`: guarda solo la lista en `audio/wN.json`.
- Series: SUPERVIVENCIA = Shackleton (parte 1 = PV47; faltan parte 2: botes hasta la isla Elefante, y parte 3: el James Caird, Georgia del Sur y el rescate de los 22 el 30-08-1916). ESPÍAS QUE ENGAÑARON A HITLER: siguiente libre (ya usados Garbo, Mincemeat, Ejército fantasma, Popov, Chapman, Virginia Hall, Clifton James, Joséphine Baker, Nancy Wake).

## 3i. Motor v3 «toon» (desde la tanda del 05-12) — `motor/v3_toon/`
- `lib.js`: librería común (personajes `person()/head()` con expresiones —shock, sudor, temblor, cara hinchada, media cara caída—, Pepe Verdad `pepe()`, fondos, carteles `sticker()` que van fuera de la cámara, subtítulos palabra a palabra arriba con palabras clave en amarillo, titular-gancho fijo desde el fotograma 0, transiciones iris/flash/barrido/zoom, cierre con Pepe, portada `renderCover`).
- Cada tanda en una carpeta (`t0512/`): `guiones.json`, `wN.json` (palabras de creative_transcribe_audio), `repl.json` (cifras y nombres reales en pantalla), `vN.js` (escenas: `SCENES=[{at:TW('palabra',n), cam:[[lt,zoom,x,y]...], tr, draw(lt)}]`, `HOOK`, `KEY`, `CHIP`, `FINALE`, `SHAKES`).
- Ojo con `TW('palabra', n)`: compara por prefijo y sin mayúsculas/tildes («Una» también encuentra «una redada»; «Se» encuentra «servicio»). Revisa el orden con la lista de palabras.
- Flujo: `python3 prep.py t0512 N 1.06 2.6` → `python3 shot.py t0512 N preview t1 t2…` + `sheet.py` para revisar → `shot.py t0512 N part 0 2` y `part 1 2` (2 procesos, ~4 fps) → `python3 mix.py t0512 N <lab|war|ice|spy> out/PVNN.mp4` (música sintetizada −22 dB bajo la voz con ducking, efectos a −8 dB del pico de la voz, loudnorm a −14 LUFS en dos pasadas, x264 crf 23 con máx. 4 Mb/s ≈ 6–15 MB) → `cover.py`.

## 3j. Tanda del 07-12 (`motor/v3_toon/t0712/`)
- lib.js: nuevos `choice(x,y,'A','B',p)` (pregunta final de dilema A/B), `sword()`, `longbow(pull)`, `bagpipes()`, `notes()`, `barbed()`, `searchlight()`, `counterBox()`.
- CTA nuevo: «Mándaselo a alguien que no se lo vaya a creer» justo tras el giro (no al final) + pregunta de dilema A/B como última frase.
- Stickers en escenas con personajes en barca/de pie: ponerlos abajo (y≈1480–1650) para no tapar caras; nunca por debajo de ~1680 (choca con el chip).
- Ojo con `TW`: «Nada» encuentra antes «nada.» de «Sin nada»; «entra» encuentra «entrar»; «Tú» encuentra «túnel» → usar `nth` o la palabra siguiente.

## 3k. Tanda del 08-12 (`motor/v3_toon/t0812/`)
- REGLA nueva: la frase 1 es siempre una CONTRADICCIÓN cuyo final no se adivina («…y era un oso», «…vestidos de SS», «…para no morir», «…y lo escoltó hasta casa»). Nunca «…y sobrevivió» ni una cifra.
- Estructura: gancho → historia → giro → CTA «Mándaselo a alguien que no se lo vaya a creer» → SEGUNDO giro → dilema A/B.
- Voz: tighten.py + tempo 1,03 (con 1,06 quedaba en ~55 s; con 1,03 sale a 56–57,5 s).
- repl.json: no fusionar frases largas en un solo token («20 de junio de 1942» no cabe en una línea de subtítulos); sustituir palabra a palabra.
- `TW()` compara con el texto que dijo la voz (raw): usar la grafía fonética («Pilétski», «Vóitek») y añadirla también a KEY para que salga en amarillo.
- Objetos nuevos en los vN.js: `bear()` (oso con gorra/uniforme, v61), `car()` coche de época de perfil con cabezas y conductor asomado, `barrier()` (v62), `reindeer()`, `sled()`, `knife()` (v63), `b17()` con estrella de EE. UU., `bf109()`, `cockpit()` (v64).

## 3l. Tanda del 12-12 (`motor/v4_explicador/t1212/`, `motor/v3_toon/t1212/`)
- Explicador: PV75 (agujerito del móvil) y PV77 (puntitos del parabrisas). Objetos nuevos en los vN.js: `phoneBack/phoneFront/micDot/arcsIn/wave(voice|noise|mix)/eraser/truck` (v75), `shield` (parabrisas con banda y puntos), `section` (corte cristal-pegamento-chapa), `strip`, `graph(step|ramp)`, `crack`, `visors` (v77).
- Zoom al detalle en el gancho: `clipTop:600–620` y el detalle centrado en y≈1050 (si no, el dibujo pisa el titular).
- Toon: `UST()` (sello en coordenadas de pantalla vía `UIBUF`) en v76/v78; `colditz()`, `gate()`, `stage()`, `trainNight()`, `swissFlag()`, `cellDoor()`, `docs()` (v76); `forest()`, `cabin()`, `interior()`, `xtree()`, `soupPot()`, `woodpile()`, `mapSheet()` (v78).
- En repl.json no pongas la puntuación en el destino (prep.py ya la copia: «cuatro.»→«4.»), y no juntes nombre y apellido en un solo token si es largo (el zoom de la palabra actual lo hace pisar la siguiente).

## 3m. Tanda del 13-12 (`motor/v4_explicador/t1312/`, `motor/v3_toon/t1312/`)
- Explicador «en capas» (tras 2 fallos del formato pregunta→respuesta): gancho con contradicción en letras grandes en el fotograma 0, primera respuesta en el gancho, dato fuerte guardado para el 60–70 % con aviso en voz («Pero aquí viene lo mejor») y una persona/consecuencia visible en el centro. PV79 monedas, PV81 microondas.
- Antes de renderizar, previsualiza TODAS las escenas en una hoja (`sheet.py`): si un `TW()` encuentra una palabra anterior (prefijo), esa escena tapa a todas las siguientes.
- Explicador a tempo 1,06 + tighten; toon a 1,03 + tighten (56 s). Con 2 CPU, el render de un video tarda ~4–6 min con 2 procesos.
