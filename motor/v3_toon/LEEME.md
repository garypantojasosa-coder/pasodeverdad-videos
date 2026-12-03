# Motor v3 «toon» (aprobado por el usuario el 03-12-2026)
Estilo caricatura plana dibujada en código (SVG), contorno grueso #1a1424, colores saturados, degradados de luz (luna, amanecer, lámpara), viñeta y grano. Sustituye al papel recortado (v2_papel).
- scene.html: render(t) dibuja cada fotograma (1080x1920). Escenas por tramos de tiempo, cámara con zoom/paneo, transición iris, personajes con expresiones animadas (shock 0..1), texto en tercio superior con palabra clave en amarillo #ffd23f, chip «PASÓ DE VERDAD», barra de progreso.
- shot.py: captura con Playwright (Chrome) a 30 fps → frames/ ; luego ffmpeg.
- audio.py: música y efectos sintetizados (mar, whoosh, pop, boing, golpe final).
- muestra_aprobada.mp4: la prueba de 15 s (Operación Mincemeat) que el usuario aprobó.
Para los videos diarios: mismo estilo, 55–75 s, con la voz de Marcos (ElevenLabs) y subtítulos sincronizados palabra a palabra; personajes nuevos para cada historia (no reutilizar siempre los mismos), 1 escena nueva cada 3–4 s. Volumen final normalizado a −14 LUFS (ffmpeg loudnorm I=-14:TP=-1.5:LRA=11), música −22 dB bajo la voz con ducking, efectos sin picos.
