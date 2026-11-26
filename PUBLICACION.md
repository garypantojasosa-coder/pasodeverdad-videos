# Publicación automática en Instagram — PASÓ DE VERDAD

Cuenta: @paso__de_verdad (Windsor connector `instagram`, account `17841455329633624`).
Horario: 2 Reels al día, ~16:30 y ~22:30 hora de Canarias.

## Cola (`cola.json`)
Cada video: `id`, `titulo`, `video` (ruta en este repo), `portada` (ruta), `caption`, `estado`
(`pendiente` | `publicado` | `error`), `media_id`, `publicado_utc`.
URL pública de un archivo: `https://raw.githubusercontent.com/garypantojasosa-coder/pasodeverdad-videos/main/<ruta>`

## Reglas de publicación (cada ejecución)
1. Publicar como máximo **1** video por ejecución: el primero con `estado: pendiente`, en orden, saltando los que
   tengan `no_antes_de` posterior a la fecha de hoy (hora de Canarias). Ese día, publícalo antes que los demás.
2. Antes de publicar, comprobar con get_data (media_caption, timestamp, últimos 7 días) que ese
   título no esté ya publicado. Si ya está, marcarlo `publicado` y NO volver a subirlo.
3. No publicar si en las últimas 4 horas ya salió otro Reel de la cuenta.
4. Publicar con `create_video_post` (video_url = raw URL, cover_url = raw URL de la portada,
   caption del video). Si falla, NO reintentar más de una vez; marcar `error` y avisar.
5. Tras publicar: guardar `media_id`, `publicado_utc`, `estado: publicado`; commit y push.
6. Si no quedan pendientes: no publicar nada, solo analizar y avisar de que la cola está vacía.

## Reglas del caption
- Primera línea: el gancho (sin «Título:»). Nada de etiquetas «Descripción:» o «Hashtags:».
- 2–3 frases de historia, terminar con una pregunta para que comenten.
- 5–8 hashtags, todos con #, siempre #pasodeverdad #historiasreales.
- Emojis solo si encajan con la historia (nunca un animal equivocado).

## Análisis diario (en cada ejecución, el de las 16:30 con informe completo)
Leer con get_data, últimos 14 días: media_caption, timestamp, media_views, media_reach,
media_reel_avg_watch_time (ms), media_reel_skip_rate, media_like_count, media_comments_count,
media_saved, media_shares; y diarios: reach, views, accounts_engaged, follower_count.
Calcular por Reel: % de retención (avg_watch / duración), likes por 100 vistas, skip rate.
Comparar con la media de la cuenta, por tema, hora y día. Escribir `informes/AAAA-MM-DD.md`
con: qué funcionó, qué no, y 3 cambios concretos para los próximos videos (gancho, duración,
tema, caption, hora). Mantener `informes/aprendizajes.md` con las conclusiones acumuladas
(actualizar, no repetir). Aplicar esos aprendizajes al caption del siguiente video si aún
está pendiente (se puede reescribir el caption en cola.json antes de publicar).
Responder comentarios nuevos solo si son preguntas sobre la historia, en tono amable y breve.

## Nunca
- Publicar más de 1 video por ejecución ni más de 2 al día.
- Borrar publicaciones, ni tocar otras cuentas (YouTube FrestyleTattoo, etc.).
- Cambiar este horario sin que el usuario lo pida.
