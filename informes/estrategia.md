# Estrategia viva de PASÓ DE VERDAD (desde el 12-12-2026)

Objetivo del usuario: que Instagram, YouTube y Facebook despeguen lo antes posible (meta: 5–10 días). Claude tiene permiso para cambiar temas, formatos, duración y número de videos en YouTube sin pedir aprobación.

## Diagnóstico del 12-12-2026 (Instagram, últimos 30 días)
- 65 Reels, 37 seguidores, mediana 425 vistas, media 730.
- Patrón de dos niveles: los Reels se quedan en ~120–190 vistas (no pasan la primera prueba) o en ~1.100–2.000 (pasan una ronda) y nunca salen de ahí.
- Causa principal: casi nadie los comparte. ~1 compartido al día con 2.000–4.500 vistas diarias (≈0,3 por 1.000). Los envíos por DM son la señal más fuerte para llegar a gente nueva.
- Causa secundaria: duración. Videos de 55–60 s con ~20 s de visionado medio (~35 % de retención). Los Reels de 15–30 s son los que más alcance consiguen.
- El 99 % de las vistas son de no seguidores: el algoritmo sí nos prueba, pero el contenido no genera envíos ni seguidores.
- Estilo explicador blanco y negro: ~128 vistas de media, 0 compartidos → RETIRADO.
- Lo que mejor funciona: historias reales con engaño o fuga que se ve (espías, fugas, supervivencia), estilo toon, a las 18:00 y 22:00.
- Vistas diarias cayendo: ~4.500 (28–30-11) → ~2.500 (10–11-12).

## Plan
- 3 shorts nuevos al día, los mismos en Instagram, YouTube Shorts y Facebook Reels: 13:00, 18:00 y 21:30 (hora de Canarias; 14:00, 19:00 y 22:30 en la península). El más prometedor a las 21:30.
- 1 video largo diario en YouTube (8–10 min): recopilación temática de shorts ya hechos, 16:9, programado a las 16:00 del día siguiente. No gasta voz.
- Shorts de 20–35 s, una idea, gancho en el segundo 0, final con giro que se enlaza con el principio, diseñados para que se los manden a alguien concreto.
- Formatos en prueba (uno de cada al día, días 1–4): historia_corta, que_pasaria_si, tu_cerebro. Desde el día 5, el ganador ocupa 2 de 3 huecos; el que pierda 2 días seguidos se sustituye.
- Métrica principal: compartidos por cada 1.000 vistas. Después retención y skip rate.
- YouTube extra: hasta 7 Shorts más al día con videos antiguos nunca subidos a YouTube, si los datos de YouTube lo justifican.
- Voz: Brian (gratis, sin límite). ElevenLabs solo de respaldo.

## Registro de cambios
- 12-12-2026: plan creado. Pasamos de 4 a 3 videos al día y se añaden YouTube y Facebook. Prueba del 12-12 publicada con éxito en YouTube (jLq1vDCSWQw) y Facebook.
- 12-12-2026: el usuario eligió la voz **Brian** (Microsoft Edge, en-US-BrianMultilingualNeural, gratis) en lugar de Marcos. Script: motor/voz/voz_brian.py (voz procesada a −14 LUFS + tiempos de cada palabra para los subtítulos). Marcos (ElevenLabs) queda solo como respaldo si el servicio de Edge falla.
- 13-12-2026: primera tanda con las reglas nuevas (PV83 historia_corta, PV84 que_pasaria_si, PV85 tu_cerebro; 31–32 s, bucle, CTA a una persona concreta), para el 14-12. Orden en la cola = orden de publicación: 13:00 PV84, 18:00 PV83, 21:30 PV85 (el más compartible).
- 13-12-2026: dato clave de 14 días: curiosidades de objeto/cuerpo = 2,57 compartidos por 1.000 vistas; historias de guerra = 0,39 (6,6× menos), aunque las historias tienen más vistas (733 frente a 500) y más guardados. Hipótesis: tu_cerebro y que_pasaria_si ganarán en compartidos; historia_corta en vistas. Se decide con los datos del 14 al 17-12.
- 13-12-2026: YouTube Shorts extra = 0 hoy. Los 2 Shorts del 12-12 tienen 1–2 vistas y el canal 0 suscriptores; la condición del usuario (YouTube funcionando mejor que Instagram) no se cumple. Revisar el 15-12 cuando haya datos de Analytics.
- 13-12-2026: primer video largo (recopilación «9 fugas y engaños imposibles contra los nazis», 16:9, ~9,5 min) programado para el 14-12 a las 16:00. Registro en largos.json.
- 13-12-2026: Facebook arranca: 659 impresiones el 12-12 (antes ~1). PV78 Vincken, el peor en Instagram (147), fue el mejor en Facebook (338): el público de Facebook responde mejor a las historias emotivas largas. Vigilar.

- 14-12-2026: Windsor inestable (Facebook sin datos, YouTube Analytics hasta el 11-12, Instagram con métricas a 0 en varios posts). Instagram 13-12: 2.818 vistas (−19 %), 0 compartidos en los 3 Reels del plan antiguo. Alcatraz (fuga, 18:00) 1.294 vistas pero 30 % de retención en 56 s.
- 14-12-2026: tanda del 15-12 (PV86 que_pasaria_si 13:00, PV87 tu_cerebro 18:00, PV88 historia_corta 21:30), 27,6–30,4 s. Se ROTAN las franjas respecto al 14-12 para separar el efecto del formato del de la hora. CTA a grupos («a tu grupo de amigos») en tu_cerebro.
- 14-12-2026: YouTube Shorts extra = 0 otra vez: no hay datos de YouTube posteriores al 11-12 y el canal sigue sin vistas medibles; no se cumple la condición. Revisar el 15-12.
- 14-12-2026: segundo largo («9 historias de la Segunda Guerra Mundial que parecen mentira»: Hosenfeld, Churchill, Stigler, Itter, Wojtek, Vincken, Alkemade, U-1206, Laconia) programado para el 15-12 a las 16:00.
- 14-12-2026: idea para el 16-12 (competencia): probar un tu_cerebro de 15–20 s con poca voz; los videos de <15 s son los que más se comparten por vista en TikTok.
- 15-12-2026: **primer día del plan nuevo, malo en todo**: Instagram 1.101 vistas el 14-12 (−62 %), Facebook 4.401 impresiones (−59 %). Los 3 shorts de 31 s: 149–226 vistas en IG, 31–371 en FB y 0 compartidos (los de 56 s del 13-12: 556–1.321 en IG y 3.385–5.714 en FB). La retención en % no sube al acortar (29–42 %): la gente se va en los primeros segundos. Cambiaron a la vez duración, voz y gancho: no se puede separar aún.
- 15-12-2026: tanda del 16-12: PV89 que_pasaria_si (13:00, 27 s), PV90 historia_corta de fuga a 37 s (18:00, la franja de las fugas), PV91 tu_cerebro (21:30, 28 s). Fotograma 0 con acción y persona en los tres; bucle sin iris negro al final.
- 15-12-2026: YouTube Shorts extra = 0 (sin vistas medibles en YouTube). Tercer largo: «Sobrevivieron a lo imposible» (9 capítulos de supervivencia, incluye Shackleton 1–3), programado para el 16-12 a las 16:00.
- 15-12-2026: si el 15-12 (PV86–88) repite cifras bajas, proponer al usuario una prueba A/B de voz (un short con Marcos) y volver a ~45–55 s en Facebook.
- 15-12-2026 (13:00): el skip a 3 s de los shorts nuevos (40–47 %) frente a ~31 % del plan antiguo es la causa directa de la caída. Tanda del 17-12: voz desde el fotograma 0, persona + contradicción; si PV86–88 repiten skip > 40 %, un short con Marcos a 45–50 s.
- 16-12-2026: **tu_cerebro va ganando** (PV87 dos narices: 1.487 vistas, 5 compartidos = 3,4 por 1.000, 56 % de retención; los otros 5 shorts nuevos 0 compartidos). historia_corta pierde 2 días seguidos (PV83 149, PV88 132 con 52 % de skip). IG 15-12: 1.815 vistas (+63 %), 5 compartidos; FB 1.427 impresiones (−68 %).
- 16-12-2026: **CAMBIO DE FRANJA**: el short más prometedor va a las **18:00** (no a las 21:30): 10 de 12 Reels publicados a las ~18:00 desde el 03-12 pasaron de 1.200 vistas; a las 13:00/21:30 casi todo se queda en 130–250. Tanda del 17-12: PV93 que_pasaria_si (mito de la moneda, 13:00, 32 s), PV92 tu_cerebro (efecto Stroop, 18:00, 30 s), PV94 historia_corta (Demara, 21:30, 37,5 s).
- 16-12-2026: regla para el 18-12 (día 5): si PV90/PV94 no mejoran, historia_corta sale y tu_cerebro ocupa 2 de 3 huecos (18:00 + otro); el tercer hueco, un formato nuevo de reto/mito («¿PASÓ DE VERDAD?» de mitos que todos creen) o que_pasaria_si si PV89/PV93 comparten.
- 16-12-2026: YouTube Shorts extra = 0 (los Shorts siguen en 0 vistas). Cuarto largo: «Engaños tan geniales que parecen mentira» (9 capítulos: Alcatraz, tanques de goma, Mincemeat, Garbo, Lustig, doble de Montgomery, Virginia Hall, Joséphine Baker, Reg Spiers), programado para el 17-12 a las 16:00.
- 16-12-2026: Facebook: los Reels de 28–32 s se quedan en 230–570 impresiones (los de 50–56 s: 3.400–5.700). Si sigue igual el 17-12, probar una versión extendida de 45–55 s solo para Facebook.
- 17-12-2026 (día 5): **historia_corta y que_pasaria_si SALEN** (0 de 3 cada uno, 0 compartidos). Datos: desde que pasamos a 28–37 s la cuenta cayó ~60 % en Instagram y ~90 % en Facebook; 13 de 14 shorts nuevos en 100–250 vistas. Las historias de 50–56 s iban a 1.200–1.600 (IG) y 3.400–5.700 (FB). **Decisión (autorizada por el usuario a cambiar duración y formatos): se recupera la historia larga de 50–56 s** como formato «historia_larga»; tu_cerebro (único con compartidos) sigue a las 18:00; entra «objeto_cotidiano» (curiosidad de algo que tienes delante, 35–40 s, el mejor formato en Facebook).
- 17-12-2026: tanda del 18-12: PV95 objeto_cotidiano (bolsillo mini de los vaqueros, 13:00, 37,7 s), PV97 tu_cerebro (dedo anular, 18:00, 33,8 s), PV96 historia_larga (Ellen Craft, 21:30, 55,8 s).
- 17-12-2026: YouTube Shorts extra = 0 (Shorts con 0–9 vistas, 0 suscriptores; no se cumple la condición). Quinto largo: «14 curiosidades que tienes delante y nadie te explicó» (PV87, PV77, PV79, PV81, PV84, PV75, PV85, PV86, PV92, PV73, PV74, PV89, PV93, PV91), programado para el 18-12 a las 16:00. Primera recopilación de curiosidades (las 4 anteriores eran de guerra/fugas: 0–18 vistas).
- 17-12-2026: regla para el 19-12: si PV96 (56 s) dobla a las historias de 30 s a la misma edad, historia_larga se queda fija y se plantea pasar tu_cerebro/objeto a 40–45 s en Facebook.

- 17-12-2026 (13:00): IG 16-12 = 330 vistas (−82 %), FB 1.110 (−25 %, +3 seguidores). PV93 (último que_pasaria_si) publicado en las tres redes. Cambios: pregunta final de PV94 con dos opciones; primer comentario = «¿qué creías antes de verlo?» con dos opciones; **objeto_cotidiano a 45–50 s desde la tanda del 19-12**; tu_cerebro con la acción ya visible en el fotograma 0.
- 18-12-2026: IG 17-12 = 719 vistas (+118 % frente al 16-12, pero −75 % frente al 13-12), 0 compartidos; FB 1.125 impresiones (+1 %), 52 seguidores; YouTube sin datos (cuota de la API de Windsor agotada). PV93 (mito de la moneda) fue el mejor del día (473 IG, 34 % de skip); PV92 (Stroop) se repite (visionado 128 %) pero 48 % de skip; PV94 (historia de 37 s a las 21:30) 48 vistas.
- 18-12-2026: **historia_larga pasa a las 18:00** (franja donde 13 de 13 fugas de 50–56 s pasaron de 1.200) y **tu_cerebro a las 21:30** con la acción hecha en el fotograma 0. objeto_cotidiano con marco de mito («no es un fallo») y de temporada (viajes de Navidad). Tanda del 19-12: PV98 objeto_cotidiano (ventanilla del avión, 13:00, 42,4 s), PV100 historia_larga (fuga en globo de la RDA, 18:00, 55,7 s), PV99 tu_cerebro (salchicha flotante, 21:30, 35,5 s).
- 18-12-2026: YouTube Shorts extra = 0 (sin datos de YouTube hoy y, hasta ayer, Shorts con 0–9 vistas y 0 suscriptores: la condición no se cumple; además la cuota de la API compartida se agota y hay que reservarla para los 3 shorts y el largo). Sexto largo: «Sobrevivieron a lo imposible: 6 historias reales» (PV22, PV35, PV39, PV43, PV14, PV16, PV11, PV18), programado para el 19-12 a las 16:00.

- 18-12-2026 (13:00): IG 17-12 cerrado = 972 vistas (+195 %), FB 1.159 (+4 %), YouTube 24 vistas el 15-12 (largos). **PV93 (mito de la moneda) 901 vistas en IG, 33 % de skip**: entra el formato «mito» en el hueco de las 13:00 desde la tanda del 20-12 (alternando con objeto_cotidiano). historia_larga a las 18:00 adelantada a HOY (PV96 a las 18:00, PV97 a las 21:30). El largo del 20-12 vuelve a historias de supervivencia/guerra. PV95 publicado en las tres redes.

- 19-12-2026: **tu_cerebro de manos gana claramente** (PV97 dedo anular, 21:30: IG 1.375 vistas + 1 compartido, FB 1.100 — el mejor Reel de FB desde el 13-12). Junto con PV87 (1.499), son los únicos shorts nuevos que pasan de 1.300: prueba con las manos, orden en la primera frase, se hace en el momento. IG 18-12: alcance 1.684 (+108 %); FB 1.901 impresiones (+64 %), 55 seguidores. historia_larga (PV96 207) y objeto_cotidiano (PV95 149) pierden 2 días seguidos → SALEN.
- 19-12-2026: tanda del 20-12: PV103 mito (Papá Noel no es rojo por Coca-Cola, 13:00, 33 s), PV101 tu_cerebro (manos cruzadas, 18:00, 33,4 s, necesita a otra persona), PV102 tu_cerebro (agujero en la mano con un tubo de papel, 21:30, 35,8 s).
- 19-12-2026: YouTube Shorts extra = 0 (Shorts en 0–9 vistas, Analytics solo hasta el 16-12; la condición no se cumple). Séptimo largo: «11 cosas que puedes comprobar ahora mismo» (PV97, PV99, PV34, PV38, PV46, PV42, PV32, PV28, PV98, PV95, PV31), programado para el 20-12 a las 16:00. Los largos «pruébalo/curiosidades» son los que más vistas sacan (26 en un día).

## Marcador de formatos (compartidos por 1.000 vistas / retención) — se rellena desde el 15-12
| Día | historia_corta | que_pasaria_si | tu_cerebro |
|---|---|---|---|
| 14-12 | PV83 (18:00): IG 149 · 0 comp. · 38 % · FB 31 | PV84 (13:00): IG 226 · 0 comp. · 42 % · FB 339 | PV85 (21:30): IG 173 · 0 comp. · 29 % · FB 371 |
| 15-12 | PV88 (21:30): IG 132 · 0 comp. · 28 % · skip 51,7 % · FB 229 | PV86 (13:00): IG 145 a 8,5 h · 0 comp. · 47 % · skip 38,2 % · FB 357 | **PV87 (18:00): IG 1.458 a 3,5 h · 5 comp. (3,4/1.000) · 57 % · skip 31,0 % · FB 267** |
| 16-12 | PV90 (18:00, 37 s): IG 108 · 0 comp. · FB 212 | PV89 (13:00): IG 124 · 0 comp. · FB 380 | PV91 (21:30): IG 22 a 8 h · FB 442 |
| 16-12 (24 h) | PV90: IG 108 · 22 % · skip 41 % · FB 212 | PV89: IG 124 · 42 % · skip 38,5 % · FB 389 | PV91: IG 30 · 27 % · skip 52 % · FB 464 |
| 17-12 | PV94 (21:30, 37,5 s): IG 48 · 0 comp. · skip 36 % · FB 240 | PV93 (13:00, 32 s): IG 473 · 0 comp. · skip 34 % · FB 478 | PV92 (18:00, 30 s): IG 143 · 0 comp. · skip 48 % · visionado 128 % · FB 355 |

## Formatos desde el 18-12 (día 5)
| Formato | Hueco | Duración | Estado |
|---|---|---|---|
| tu_cerebro | 21:30 (desde el 19-12; antes 18:00) | 25–35 s | Ganador (compartidos) |
| historia_larga | 18:00 (desde el 19-12; antes 21:30) | 50–56 s | Vuelve (vistas IG + FB) |
| objeto_cotidiano | 13:00 | 35–40 s | Nuevo (FB + compartidos de PV77) |
| historia_corta / que_pasaria_si | — | — | Retirados el 17-12 |

## Formatos desde el 20-12
| Formato | Hueco | Duración | Estado |
|---|---|---|---|
| tu_cerebro (con las manos, orden en el fotograma 0) | 18:00 y 21:30 | 30–36 s | Ganador (PV87 1.499, PV97 1.375 + 1.100 FB) |
| mito (lo que todo el mundo cree, de temporada si se puede) | 13:00 | 30–35 s | En prueba (PV93 915) |
| historia_larga / objeto_cotidiano | — | — | Retirados el 19-12 (pendientes de PV98 y PV100, que salen hoy) |
- 19-12-2026 (13:00): IG 18-12 = 2.103 vistas (+116 %), 1 compartido (0,5/1.000); FB 1.909 (+64 %), 56 seguidores; YouTube Analytics parado desde el 16-12. PV98 publicado en las tres redes. Cambios: tu_cerebro de manos fijo a las 18:00 y 21:30 (también la tanda del 21-12); CTA de reto a dos («pruébalo con quien tengas al lado») en todos los tu_cerebro desde la tanda del 21-12; YouTube sin Shorts extra y largo del 21-12 otra vez de «pruébalo».

- 20-12-2026: IG 19-12 = **2.918 vistas (+39 %, mejor día desde el 13-12)**, 1 compartido; FB 2.139 impresiones (+12 %), 58 seguidores; YouTube: el largo de supervivencia sacó 45 vistas en su primer día. **PV99 (manos, 21:30) 1.360** → tu_cerebro de manos FIJO en 18:00 y 21:30. **PV98 (objeto con marco de mito, 13:00) 1.127 en IG y 1.122 en FB** → mito de temporada fijo a las 13:00. PV100 (historia de 56 s, 18:00) 146: la historia larga queda retirada.
- 20-12-2026: tanda del 21-12: PV104 mito (uvas de Nochevieja, 13:00, 31 s), PV106 tu_cerebro (enrollar la lengua, 18:00, 28 s), PV105 tu_cerebro (ojo dominante con las manos, 21:30, 33 s). Nuevo: CTA de COMPARAR el resultado con otra persona. Descartado a mitad de producción un short del brazo que sube solo (ya existía como PV38).
- 20-12-2026: YouTube Shorts extra = 0 (Shorts en 0–14 vistas; la condición no se cumple). Octavo largo: «9 historias reales tan locas que parecen de película» (PV96, PV100, PV90, PV94, PV48, PV52, PV60, PV65, PV08), programado para el 21-12 a las 16:00. Los largos alternan «pruébalo/curiosidades» e «historias»: son los dos tipos con más vistas.

## Formatos desde el 21-12
| Formato | Hueco | Duración | Estado |
|---|---|---|---|
| tu_cerebro (manos/cuerpo, acción en el fotograma 0, final de comparar) | 18:00 y 21:30 | 27–35 s | Ganador (PV87, PV97, PV99 > 1.300) |
| mito de temporada / objeto con marco de mito | 13:00 | 30–42 s | 2.º (PV98 1.127, PV93 917) |
| historia_larga / historia_corta / que_pasaria_si / objeto sin mito | — | — | Retirados |
- 20-12-2026 (13:00): IG 19-12 cerrado = 2.959 vistas (+41 %), 49 cuentas que interactúan; FB 2.182 (+14 %), 58 seguidores; YouTube Analytics parado en el 17-12. PV103 (mito Papá Noel) publicado en las tres redes. Cambios: final de dos opciones en pantalla («SÍ / NO») + «mándaselo y comparad» desde la tanda del 22-12; mito de temporada fijo a las 13:00 hasta Reyes (roscón/campanadas para el 22-12), prioritario por Facebook; YouTube sin Shorts extra y largo del 22-12 de supervivencia.

- 21-12-2026: **mejor día del plan en las tres redes**: IG 20-12 = 3.562 vistas (+20 %), 72 cuentas que interactúan (+47 %), 4 compartidos (todos de PV102, 3,2/1.000); FB 3.728 impresiones (+70 %), 60 seguidores; YouTube 54 vistas el 18-12 (último dato). PV101 (manos cruzadas, 18:00) 1.606 IG + 1.408 FB con 28,8 % de skip: 5.º tu_cerebro de manos seguido por encima de 1.250. PV103 (mito Papá Noel) 262 en IG pero 1.247 en FB.
- 21-12-2026: **tanda del 22-12 = 3 tu_cerebro de manos** (prueba de un día del formato ganador también a las 13:00): PV109 boli de goma (13:00, 31,6 s), PV107 círculo y cuadrado a la vez (18:00, 30 s, reto de competir), PV108 qué pulgar queda arriba (21:30, 31,2 s, comparar). Cada uno con una revelación visual para enseñar (lo que tuvieron PV87 y PV102, los únicos con compartidos).
- 21-12-2026: YouTube Shorts extra = 0 (Shorts 0–9 vistas). Noveno largo: «¿PASÓ DE VERDAD? 9 historias que todos creen: ¿verdad o mentira?» (PV13, PV41, PV37, PV103, PV23, PV33, PV20, PV45, PV19), programado para el 22-12 a las 16:00. Ya no quedan shorts de supervivencia/guerra libres en 30 días: los largos tendrán que reutilizar tras 30 días o mezclar temas; a partir del 13-01 vuelven a quedar libres los de las primeras recopilaciones.

## Formatos desde el 22-12
| Formato | Hueco | Duración | Estado |
|---|---|---|---|
| tu_cerebro de manos (revelación visual + comparar/competir) | 13:00 (prueba), 18:00 y 21:30 | 30–33 s | Ganador claro (5 de 5 > 1.250 en IG) |
| mito de temporada | 13:00 del 21-12 (PV104) | 31 s | En duda en IG (PV103 262), bueno en FB (1.247) |
| historia_larga / historia_corta / que_pasaria_si / objeto sin mito | — | — | Retirados |
- 21-12-2026 (13:00): IG 20-12 cerrado = 3.571 vistas (+21 %), FB 4.014 (+83 %), 61 seguidores. PV104 (mito uvas) publicado en las tres redes. Cambios: el hueco de las 13:00 se decide comparando PV104 (mito, 21-12) con PV109 (manos, 22-12) a ~24 h; si PV109 dobla, mito solo como extra de Facebook desde el 24-12. Toda prueba de manos con revelación para enseñar. Shorts de YouTube con título de reto («¿Puedes…?») desde la tanda del 23-12.

- 22-12-2026: IG 21-12 = 3.120 vistas (−13 %, 2.º mejor día del plan), 1 compartido (PV104 uvas); FB 1.041 impresiones (−74 %, posible dato a medias), 62 seguidores; YouTube sin datos (cuota de Windsor agotada). **PV105 ojo dominante 1.586 y PV106 lengua 1.304: 7 de 7 pruebas con el cuerpo por encima de 1.250 en IG.** PV104 (mito, 13:00) 243 → se cumple la regla: el mito sale de las 13:00.
- 22-12-2026: **tanda del 23-12 = 3 tu_cerebro escritos para una persona concreta de las fiestas**: PV110 tres cuencos de agua «con los niños» (13:00, 33 s), PV111 dedo de corcho «con quien tengas al lado» (18:00, 31 s), PV112 la E en la frente «mándaselo a tu jefe» (21:30, 31 s).
- 22-12-2026: YouTube 19-12 = 91 vistas y 202 min (récord); los largos «pruébalo» lideran (101 y 75 vistas). YouTube Shorts extra = 0 (el mejor Short tiene 20 vistas; no se cumple la condición). Largo programado: Xrvt06_xMZk (23-12 16:00), miniatura subida; también se subió la miniatura pendiente del largo de hoy (eTMy-XVYx0M). Décimo largo: «10 trucos que tu cerebro no puede evitar» (PV101, PV105, PV106, PV102, PV109, PV107, PV108, PV110, PV111, PV112) con **intro de Brian en cada capítulo** («coge un boli», «busca a alguien») para llegar a 8–9 min con los shorts de 30 s y subir la retención; programado para el 23-12 a las 16:00. recopilacion.py admite ahora `intro` por capítulo y `cierre_guion`.

## Formatos desde el 23-12
| Formato | Hueco | Duración | Estado |
|---|---|---|---|
| tu_cerebro (prueba con el cuerpo, para hacer con una persona concreta) | 13:00, 18:00 y 21:30 | 30–34 s | Ganador (7 de 7 > 1.250 en IG) |
| mito de temporada | — (solo como extra de Facebook si hace falta) | 31–33 s | Fuera de IG (243–272) |
| historia_larga / historia_corta / que_pasaria_si / objeto sin mito | — | — | Retirados |

- 23-12-2026: IG 22-12 = 2.748 vistas (−12 %), 1 compartido (PV107, reto de competir); FB 1.243 impresiones (+17 %), 63 seguidores; YouTube sin datos (cuota de Windsor agotada). **PV109 (manos, 13:00) 130 con el mismo skip/retención que PV107 (1.231, 18:00): la franja de las 13:00 no da segunda ronda en IG con ningún formato** → las 13:00 pasan a ser el hueco de Facebook (temas de temporada).
- 23-12-2026: tanda del 24-12 (Nochebuena): PV113 mito renos hembras (13:00, 32 s, para FB y la cena), PV114 dedo en la frente y la silla (18:00, 33 s, reto para la cena «a tu cuñado»), PV115 suelo y alfombra (21:30, 33 s, prueba descalzo con giro de mito).
- 23-12-2026: **VIDEO LARGO: de diario a cada 3 días.** Con 3 shorts nuevos al día (~90 s) es imposible llenar 8–10 min diarios sin repetir shorts en 30 días (hoy solo quedan PV82, PV104 y PV113–115 libres). El usuario autorizó cambiar el número de videos de YouTube. Próximo largo: montaje el 26-12 con PV113–PV121 + PV104 + PV82 e intros de Brian, publicado el 27-12 a las 16:00. Hoy no se sube largo. YouTube Shorts extra = 0.

## Formatos desde el 24-12
| Formato | Hueco | Duración | Estado |
|---|---|---|---|
| tu_cerebro (prueba con el cuerpo; reto con otra persona o giro de mito) | 18:00 y 21:30 | 30–34 s | Ganador en IG (10 de 10 > 1.200 en esas franjas) |
| mito de temporada (para FB y para contar en la cena) | 13:00 | 30–33 s | El hueco de las 13:00 es para Facebook |
| historia_larga / historia_corta / que_pasaria_si / objeto sin mito | — | — | Retirados |
| Video largo de YouTube | cada 3 días, 16:00 | 8–9 min | Recopilación de los ~9 shorts nuevos + intros |
- 23-12-2026 (13:00): IG 22-12 cerrado = 2.753 (−12 %), FB 1.255 (+19 %), YouTube 20-12 = 121 vistas (récord). PV110 publicado a las 13:00 en las tres redes. Cambios: reto «contra alguien» con ganador en todos los shorts desde la tanda del 25-12; las 13:00 se miden solo en FB (PV110 > 427 o el hueco pasa a ser solo temporada desde el 25-12); el largo del 27-12 se titula en formato «N pruebas para hacer en la cena de Navidad».

- 24-12-2026: IG 23-12 = 2.563 vistas (−7 %), 1 compartido (PV112); **FB 5.328 impresiones (+324 %, récord de la página), 66 seguidores**; YouTube sin datos (cuota de Windsor agotada). **PV112 (E en la frente, «mándaselo a tu jefe») 3.032 en FB y 1.229 en IG con 4 guardados: el resultado dice algo de ti y el CTA nombra a alguien con humor.** PV111 (dedo de corcho, 18:00) 136 en IG con el mejor skip de la cuenta (24,8 %): necesitaba a otra persona para probarlo → regla: la otra persona va en el CTA, nunca en la prueba.
- 24-12-2026: tanda del 25-12 (Navidad): PV116 ojos de los renos dorados→azules (13:00, 34,7 s, temporada para FB), PV117 pegado a la pared no puedes levantar el pie (18:00, 31,3 s, apuesta del turrón con el cuñado), PV118 Bouba/Kiki (21:30, 35,4 s, nuevo subformato «elige y compara con tu grupo», de los «retos que dividen» de la competencia).
- 24-12-2026: YouTube Shorts extra = 0 (sin datos; la condición no se cumple). Sin largo hoy (plan cada 3 días: montaje el 26-12, estreno el 27-12 a las 16:00).

## Formatos desde el 25-12
| Formato | Hueco | Duración | Estado |
|---|---|---|---|
| tu_cerebro «elige y compara» (resultado que dice algo de ti, CTA a un grupo o a alguien concreto con humor) | 21:30 | 31–36 s | En prueba (PV112 3.032 FB) |
| tu_cerebro reto con apuesta, hacible solo en 2 s | 18:00 | 30–32 s | Ganador en IG |
| mito/curiosidad de temporada | 13:00 | 32–35 s | Hueco de Facebook |
| historia_larga / historia_corta / que_pasaria_si / objeto sin mito | — | — | Retirados |
- 24-12-2026 (13:00): IG 23-12 = 2.581 (−6 %), 54 cuentas que interactúan; **FB 5.411 (+330 %, récord), 66 seguidores**; YouTube 21-12 = 106 (−12 %). PV113 (mito renos) publicado a las 13:00 en las tres redes. Cambios: las 13:00 pasan a reto familiar tu_cerebro desde la tanda del 26-12 si PV113 no supera a PV110 en FB (1.137); 2 de 3 shorts con el molde de PV112 (resultado que dice algo de ti + destinatario con humor); ninguna prueba que exija a otra persona en IG (solo en el CTA; las de pareja, para FB o el largo).

- 25-12-2026: IG 24-12 = 2.704 vistas (+5 %), 2 compartidos (0,74/1.000, máximo desde el 20-12), 66 interacciones; FB 2.080 impresiones (−62 % tras el récord de PV112), 67 seguidores; YouTube sin datos (cuota de Windsor agotada). **PV114 (reto para la cena + cuñado) 1.299 IG, 16 guardados (récord) y 2 compartidos.** PV113 (mito, 13:00) 161 con 47,5 % de skip: **el mito de temporada sale de las 13:00** (PV116, hoy, es el último).
- 25-12-2026: tanda del 26-12: PV119 post-imagen del árbol en negativo (13:00, 39 s, revelación en la propia pantalla, «con los niños»), PV120 tragar y respirar a la vez (18:00, 32 s, apuesta del polvorón con el cuñado), PV121 «FELIZ / NAVIDAD Y / Y PRÓSPERO…» (21:30, 32 s, broma de enviar: «pídele que lo lea en voz alta»).
- 25-12-2026: YouTube Shorts extra = 0 (sin datos y la condición nunca se ha cumplido). Sin largo hoy (cada 3 días: montaje el 26-12, estreno el 27-12 a las 16:00).

## Formatos desde el 26-12
| Formato | Hueco | Duración | Estado |
|---|---|---|---|
| tu_cerebro «mándaselo para pillarle» (el envío es el juego) | 21:30 | 30–33 s | En prueba (PV121) |
| tu_cerebro reto con apuesta en 2 s, momento + destinatario concretos | 18:00 | 30–33 s | Ganador (PV114: 16 guardados, 2 comp.) |
| tu_cerebro con revelación visual en la pantalla, para la familia | 13:00 | 30–40 s | En prueba (PV119) |
| mito de temporada / historia_larga / historia_corta / que_pasaria_si / objeto sin mito | — | — | Retirados |
- 25-12-2026 (13:00): IG 24-12 = 2.741 (+6 %), 2 compartidos; FB 2.222 (−59 %), 68 seguidores; YouTube 22-12 = 97 (−8 %). PV116 (último mito de temporada) publicado a las 13:00 en las tres redes. Cambios: CTA con momento + persona en todos los shorts (aplicado ya a PV117 y PV118); primer comentario de los retos pide guardarlo para ese momento; si PV116 no pasa de 500 impresiones en FB a ~24 h, el mito se retira también de Facebook.

- 26-12-2026: IG 25-12 = 2.604 vistas (−5 %), **0 compartidos**; FB 1.061 impresiones (−52 %), 68 seguidores; YouTube sin datos (cuota de Windsor agotada). PV118 (Bouba/Kiki) 1.289 con récord de likes (28) pero 0 envíos; PV117 (pared) 1.141 con skip 40 % y 8 s de visionado; PV116 (último mito) 113. **Techo claro**: los shorts de 18:00/21:30 se quedan en 1.140–1.620; compartidos a 0,3 por 1.000 (igual que el 12-12).
- 26-12-2026: tanda del 27-12: PV123 talones en la pared + billete (13:00, 31,8 s, apuesta «a tu primo»), PV124 punto verde que no existe / lilac chaser (18:00, 34,8 s, ilusión dentro de la pantalla, sin moverse), PV122 ilusión de Moisés (21:30, 30,9 s, pregunta trampa para hacer a otro). Las pruebas que exigen levantarse o material pasan a las 13:00.
- 26-12-2026: YouTube Shorts extra = 0. Largo (cada 3 días) montado hoy: «10 retos para hacer en familia estas fiestas» (PV114, PV118, PV115, PV117, PV119, PV120, PV121, PV113, PV104, PV116), programado para el 27-12 a las 16:00. Próximo largo: montaje el 29-12 con PV119–PV127.

## Formatos desde el 27-12
| Formato | Hueco | Duración | Estado |
|---|---|---|---|
| tu_cerebro «para pillar a alguien» (pregunta/broma que hay que hacer a otro) | 21:30 | 30–32 s | En prueba (PV121, PV122) |
| tu_cerebro ilusión dentro de la pantalla, sin moverse ni material | 18:00 | 30–35 s | En prueba (PV119, PV124) |
| tu_cerebro reto con apuesta que exige levantarse/material | 13:00 | 30–32 s | Hueco flojo (PV117, PV123) |
| mito de temporada / historia_larga / historia_corta / que_pasaria_si / objeto sin mito | — | — | Retirados |
- 27-12-2026: IG 26-12 = 2.685 vistas (+3 %), 1 compartido (PV121); FB 1.127 impresiones (+5 %), 69 seguidores; YouTube sin datos (cuota de Windsor agotada, octavo día). PV121 (broma «léelo en voz alta», 21:30) 1.267 con el único compartido pero 44 % de skip; PV120 (apuesta del polvorón, 18:00) 1.225 con el mejor skip (31 %) y 0 envíos → **la apuesta «con tu cuñado» se retira** (3 seguidas sin compartidos); PV119 (ilusión con espera, 13:00) 146 con 58 % de skip.
- 27-12-2026: regla del 26-12 aplicada (PV121 < 3 compartidos): **formato nuevo a las 13:00, «test_que_ves»** (qué ves primero + resultado para comparar en grupo, sin pseudociencia). Tanda del 28-12 (**Día de los Santos Inocentes**): PV127 pato o conejo (13:00, 33 s, «al grupo de la familia»), PV125 bate y pelota (18:00, 35 s, «pregúntaselo al listo de la familia… en 2 segundos»), PV126 «te leo la mente» con el 9 y Dinamarca (21:30, 37 s, «házselo hoy a alguien»). Regla nueva: el problema o la instrucción entera en pantalla desde el fotograma 0.
- 27-12-2026: YouTube Shorts extra = 0 (sin datos; la condición nunca se ha cumplido). Sin largo hoy: se estrena a las 16:00 «10 retos para hacer en familia estas fiestas»; el siguiente se monta el 29-12 con PV119–PV127 (+ PV122–PV124) para el 30-12 a las 16:00.

## Formatos desde el 28-12
| Formato | Hueco | Duración | Estado |
|---|---|---|---|
| tu_cerebro «pregunta/truco para hacer a otro» (inocentada; el envío es el juego) | 18:00 y 21:30 | 31–37 s | En prueba fuerte (PV121 1 comp.; PV122, PV125, PV126) |
| test_que_ves (figura ambigua / resultado para comparar en grupo) | 13:00 | 30–35 s | Nuevo (PV127) |
| tu_cerebro ilusión en pantalla sin moverse | — (vuelve si PV124 comparte) | 30–35 s | Pendiente de PV124 |
| reto con apuesta «con tu cuñado» / mito de temporada / historias | — | — | Retirados |
- 28-12-2026: IG 27-12 = 1.754 vistas (−35 %, dato aún parcial), 0 compartidos; **FB 11.708 impresiones (+858 %, récord) y 82 seguidores (+12, récord)** por la segunda ola de PV121/PV120/PV123; YouTube sin datos (cuota de Windsor agotada, noveno día). **PV123 (reto con el cuerpo, 13:00) 1.476 IG con 29 % de skip y 50 % de retención, el mejor de la cuenta; PV124 (ilusión en pantalla) 139 y PV122 (pregunta trampa) 129** → las ilusiones de mirar y las preguntas de leer salen de IG.
- 28-12-2026: **tanda del 29-12 = 3 retos con el propio cuerpo, hacibles en el sitio** (el ganador ocupa 3 de 3): PV130 puntillas contra el canto de la puerta (13:00, 32 s, «al más alto de la casa»), PV129 tararear con la nariz tapada (18:00, 30 s, «al que se pasa el día tarareando»), PV128 pie en círculos + dibujar un 6 (21:30, 32 s, «al que dice que lo controla todo»). Titular con la orden entera y el cuerpo haciéndola en el fotograma 0.
- 28-12-2026: YouTube Shorts extra = 0 (sin datos; la condición nunca se ha cumplido). Sin largo hoy (cada 3 días): se monta el 29-12 con PV119–PV130 para el 30-12 a las 16:00.

## Formatos desde el 29-12
| Formato | Hueco | Duración | Estado |
|---|---|---|---|
| reto con el propio cuerpo, hacible ya (sentado o en casa), CTA «al que se cree…» | 13:00, 18:00 y 21:30 | 30–33 s | Ganador (PV123 1.476, 9 de los 10 mejores de 14 días) |
| pregunta/truco para leer (inocentada) | — (pendiente de PV125/PV126; si < 400, solo FB) | 31–37 s | En duda (PV122 129) |
| test_que_ves | — (pendiente de PV127) | 33 s | En prueba |
| ilusión en pantalla / reto con apuesta «con tu cuñado» / mito de temporada / historias | — | — | Retirados |
- 29-12-2026: IG 28-12 = 1.624 vistas (−8 %), **6 compartidos (todos de PV127, 4,5 por 1.000: récord de la cuenta)**; FB 1.030 impresiones (−91 % tras el récord de la segunda ola), 82 seguidores; YouTube sin datos (cuota de Windsor agotada, décimo día). PV125 (bate y pelota) 143 y PV126 (te leo la mente) 132 → **las preguntas trampa y los trucos para leer salen de IG** (regla < 400 cumplida).
- 29-12-2026: **test_que_ves gana 2 de 3 huecos** (único formato con envíos): tanda del 30-12 = PV131 bailarina que gira (21:30, 29 s, «al grupo»), PV133 di «mamá» sin cerrar los labios (18:00, 33 s, reto con el cuerpo, «al que nunca cierra la boca»), PV132 copa o dos caras (13:00, 30 s, Nochevieja, «a quien vaya a brindar contigo»).
- 29-12-2026: YouTube Shorts extra = 0 (sin datos; la condición nunca se ha cumplido). Largo (cada 3 días, YouTube XwNBNQAnNOc, miniatura subida; subido tras el reinicio del cupo de Windsor a las 08:00 UTC): «12 JUEGOS para NOCHEVIEJA que engañan a tu cerebro» (PV127, PV123, PV131, PV132, PV128, PV129, PV130, PV133, PV125, PV126, PV124, PV122), para el 30-12 a las 16:00. Próximo largo: montaje el 01-01 con PV128–PV139 que no hayan entrado (o reutilizando los de las primeras recopilaciones, libres desde el 13-01).

## Formatos desde el 30-12
| Formato | Hueco | Duración | Estado |
|---|---|---|---|
| test_que_ves (imagen ambigua con dos respuestas válidas + dato real; CTA para comparar en grupo) | 13:00 y 21:30 | 29–33 s | Ganador en compartidos (PV127 4,5/1.000) |
| reto con el propio cuerpo, hacible ya, CTA «al que…» con humor | 18:00 | 30–33 s | Ganador en vistas y retención (PV123 50 %) |
| pregunta trampa / truco para leer / ilusión de mirar fijo / mito / historias | — | — | Retirados de IG |
- 29-12-2026 (13:00): IG 28-12 cerrado = 1.633 vistas (−7 %), 6 compartidos (3,7/1.000); FB 1.053 (−91 %), 82 seguidores; YouTube Analytics hasta el 26-12 (33 vistas). PV130 (reto con el cuerpo) publicado en las tres redes. Cambios: CTA «mándaselo y comparad» también en los retos con el cuerpo (PV129, PV128 reescritos); test_que_ves 2 de 3 huecos el 30-12 y la tanda del 31-12 = 2 tests + 1 reto; Facebook decide a 48 h (si PV127 < 1.500 en FB, en FB manda el reto con el cuerpo).

- 30-12-2026: IG 29-12 = 1.842 vistas (+13 %), 0 compartidos; FB 1.300 impresiones (+23 %), 82 seguidores; YouTube sin datos (cuota de Windsor agotada, undécimo día). **PV129 (tararear, sentado, orden entera en el titular) 1.492 con 49 % de retención; PV128 (sentado, pero titular de promesa «Tu pie te va a desobedecer») 143 con 41 % de skip** → regla: la orden completa en el fotograma 0, nunca una promesa. PV130 (hay que levantarse) 126. PV127 cierra en 526 FB a 48 h: en FB manda el reto con el cuerpo.
- 30-12-2026: tanda del 31-12 (Nochevieja) = 2 test_que_ves + 1 reto sentado: PV134 «¿una B o un 13?» (21:30, 33,5 s, «al grupo»), PV136 palmaditas en la cabeza + frotar la barriga y cambiar (18:00, 33 s, «al que dice que puede hacer dos cosas a la vez»), PV135 cubo de Necker «¿desde arriba o desde abajo?» (13:00, 33,5 s, «al grupo»).
- 30-12-2026: YouTube Shorts extra = 0 (sin datos; la condición nunca se ha cumplido). Sin largo hoy (cada 3 días): hoy 16:00 se estrena XwNBNQAnNOc; el siguiente se monta el 01-01 con PV131–PV139 (+ los de las primeras recopilaciones, libres desde el 13-01).

## Formatos desde el 31-12
| Formato | Hueco | Duración | Estado |
|---|---|---|---|
| test_que_ves (figura con dos respuestas válidas + dato real; CTA «que cada uno diga…») | 13:00 y 21:30 | 29–34 s | Ganador en compartidos (PV127 4,5/1.000); PV131/PV132 por medir |
| reto con el propio cuerpo, sentado, ORDEN COMPLETA en el titular y el cuerpo haciéndola en el fotograma 0 | 18:00 | 30–33 s | Ganador en vistas y retención (PV129 49 %, PV123 50 %) |
| retos que obligan a levantarse / titulares de promesa / preguntas trampa / ilusión de mirar fijo / mito / historias | — | — | Retirados de IG |

- 31-12-2026: **IG 30-12 = 3.799 vistas (+105 %, mejor día desde el 20-12), alcance 3.351; por primera vez los 3 shorts pasan la primera ronda** (PV132 1.181, PV133 1.243, PV131 1.337), pero solo 1 compartido (0,27/1.000). FB 825 impresiones (−38 %), 82 seguidores; YouTube sin datos (cuota de Windsor agotada, duodécimo día). PV133 pasó de 205 (3,5 h) a 1.243: no dar un short por perdido antes de 12 h. Regla aplicada: PV131/PV132 < 1 compartido por 1.000 → **test_que_ves vuelve a 1 hueco**.
- 31-12-2026: tanda del 01-01 (Año Nuevo, en casa con la familia), todos con un resultado que depende de la persona: PV137 «mueve las orejas sin tocarlas» (13:00, 31,3 s, «siempre hay uno en la familia»), PV138 «¿chica joven o anciana?» (18:00, 31,7 s, test con dato de edad), PV139 «intenta no bostezar» (21:30, 29,5 s, **formato nuevo «intenta no…»**, «mándaselo y mira si bosteza»).
- 31-12-2026: YouTube Shorts extra = 0 (sin datos; la condición nunca se ha cumplido). Sin largo hoy (cada 3 días): se monta el 01-01 con PV131–PV139 para el 02-01 a las 16:00.

## Formatos desde el 01-01
| Formato | Hueco | Duración | Estado |
|---|---|---|---|
| intenta_no («intenta no bostezar»: el reto empieza al mirar) | 21:30 | 29–32 s | Nuevo (PV139) |
| test_que_ves con dato que depende de la persona (edad, fecha…) | 18:00 | 30–33 s | 1 hueco (PV127 sí comparte; PV131/PV132 no) |
| reto/habilidad del cuerpo, sentado, orden completa en el titular, «¿quién de tu familia puede?» | 13:00 | 30–33 s | Ganador en vistas (PV129, PV133, PV123) |
| preguntas trampa / ilusiones de mirar fijo / mito / historias | — | — | Retirados de IG |
- 31-12-2026 (13:00): IG 30-12 cerrado = 3.846 vistas (+107 %), 1 compartido (0,26/1.000); FB 826 (−38 %), 84 seguidores hoy; YouTube 28-12 = 29 vistas. PV135 (cubo de Necker) publicado en las tres redes. Cambios: CTA «según la persona» en PV134; «(pruébalo)» en los títulos de YouTube de los retos con las manos (PV136); un reto con broma «a otro» para FB en la tanda del 02-01.

- 01-01-2027: IG 31-12 = 728 vistas (−81 %, Nochevieja y dato aún incompleto), 0 compartidos; **FB 2.066 impresiones (+150 %) y 88 seguidores (+6)** por la segunda ola de PV131 (bailarina, 1.012); YouTube sin datos (cuota de Windsor agotada, decimotercer día). PV136 (mismo molde que PV129) 158 y PV135 (Necker, mirar fijo) 160 con 48 % de skip; PV134 (B o 13) 407 a ~8 h con la mejor retención del día (44 %). **El 31-12 no se usa para decidir formatos** (solo confirma que las ilusiones de mirar fijo no funcionan en IG).
- 01-01-2027: tanda del 02-01 (sábado, sin referencias a Año Nuevo): PV140 «No pienses en un oso blanco» (13:00, 33 s, segunda prueba de intenta_no con broma para enviar), PV141 «Toca tu nariz con la lengua» (18:00, 27 s, reto sentado 1 de cada 10, prueba de duración corta), PV142 «¿Qué número ves?» (21:30, 32 s, test con dato sobre la persona: lámina de puntos propia y simulación de daltonismo).
- 01-01-2027: YouTube Shorts extra = 0 (sin datos; la condición nunca se ha cumplido). Largo (cada 3 días): «9 PRUEBAS que tu CEREBRO no puede pasar (¿cuántas superas?)» con PV134–PV142 e intros de Brian por capítulo, para el 02-01 a las 16:00 (YouTube 20QSCcOxh1U, miniatura subida; subido a las 08:05 UTC tras el reinicio del cupo). Próximo largo: montaje el 04-01 con PV143–PV151 (y, desde el 13-01, los shorts de las primeras recopilaciones vuelven a estar libres).

## Formatos desde el 02-01
| Formato | Hueco | Duración | Estado |
|---|---|---|---|
| test_que_ves con dato sobre la persona (edad, vista, fecha…) | 21:30 | 30–33 s | Prueba fuerte (PV142); PV127 6 envíos |
| reto del cuerpo sentado, sin material, «1 de cada 10», CTA «siempre hay uno» | 18:00 | 27–33 s | Ganador en vistas (PV129, PV123); prueba de 27 s |
| intenta_no (el reto empieza al mirar; broma para reenviar) | 13:00 | 29–33 s | En prueba (PV139 el 01-01, PV140 el 02-01) |
| ilusiones de mirar fijo / preguntas trampa / mito / historias | — | — | Retirados de IG |
- 01-01-2027 (13:00): IG 31-12 cerrado = 905 vistas (−76 %, Nochevieja), 0 compartidos; FB 2.085 impresiones (+152 %), 88 seguidores (+6); YouTube 29-12 = 33 vistas (+14 %). PV137 publicado en las tres redes. Cambios: «(pruébalo)» en el título de YouTube de todos los retos con el cuerpo (campo `titulo_youtube` en cola.json; ya en PV141); cierre de PV138 pidiendo la edad en comentarios; el largo del 04-01 con molde «COMPROBAR / (pruébalo)» y retos hacibles, no tests ni historias.

## Formatos desde el 03-01
| Formato | Hueco | Duración | Estado |
|---|---|---|---|
| intenta_no (el reto empieza al mirar; el envío es la broma) | 18:00 y 21:30 | 28–33 s | **Ganador en compartidos (PV139 4,9/1.000, récord)**; PV140 por medir |
| reto del cuerpo con destinatario claro («a tus padres», «siempre hay uno en la familia») | 13:00 | 27–31 s | Ganador en vistas (PV137 1.262 + 2 envíos a las 13:00) |
| test_que_ves con dato sobre la persona | — (vuelve si PV142 ≥ 3/1.000) | 30–33 s | En espera; fuerte en FB (PV138 1.054) |
| ilusiones de mirar fijo / preguntas trampa / mito / historias | — | — | Retirados de IG |
- 02-01-2027: **IG 01-01 = 4.752 vistas (+423 %, récord del plan), 10 compartidos (récord), 88 interacciones**; FB 2.208 impresiones (+6 %), 90 seguidores (+2); YouTube sin datos (cuota de Windsor agotada, decimocuarto día). PV139 (intenta no bostezar) 1.633 y 8 envíos; PV137 (orejas) 1.262 y 2; PV138 (joven/anciana) 1.388 y 0 (mejor de FB, 1.054).
- 02-01-2027: tanda del 03-01 (domingo): PV143 «¿Aguantas 10 segundos a la pata coja?» (13:00, 29,9 s, cronómetro real, dato del Br J Sports Med 2022, «mándaselo a tus padres»), PV144 «Intenta no sonreír» (18:00, 28,6 s, «al más serio de la familia»), PV145 «Ahora estás viendo tu nariz» (21:30, 28,5 s, broma «mira tu nariz»).
- 02-01-2027: YouTube Shorts extra = 0 (sin datos; la condición no se puede comprobar). Sin largo hoy (cada 3 días): hoy 16:00 se estrena 20QSCcOxh1U; el siguiente se monta el 04-01 con PV140–PV148 para el 05-01, con molde «intenta no… / pruébalo».
- 02-01-2027 (13:00): IG 01-01 cerrado = 4.757 vistas (+423 %), 10 compartidos (2,4/1.000); FB 2.255 impresiones (+8 %), 90 seguidores (+2); YouTube 30-12 = 23 vistas. PV140 (oso blanco) publicado en las tres redes. Cambios: primer comentario de PV140 con pregunta para reenviar; cierre de PV142 «pregúntaselo a tu padre o a tu hermano»; intenta_no del 04-01 con el efecto ya ocurriendo en el fotograma 0 y titular de 3–4 palabras (PV139: 46 % de skip).
