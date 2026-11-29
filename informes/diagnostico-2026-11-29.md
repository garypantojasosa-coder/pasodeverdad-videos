# Diagnóstico 2026-11-29 (antes de producir)

Datos Windsor (caché, plan TRIAL, sin refresco forzado) leídos a las 05:45 (Canarias = UTC).
Reels de los últimos 14 días: 14. Se analizan 12 (se ignoran PV17, 11,8 h, y PV18, 7,8 h, por tener menos de 12 h).
Seguidores totales: **13**. Windsor no devuelve seguidores nuevos por día (tabla vacía).

| Métrica | Hoy (12 Reels) | Ayer (informe 28-11, 10 Reels) | Tendencia |
|---|---|---|---|
| Vistas medias | 1.011 | 993 | = (+2 %) |
| Skip medio (primeros 3 s) | 32,6 % (ponderado 30,3 %) | 32,5 % | = sin mejora |
| Compartidos / 200 vistas | 0,15 (9 en 12.128) | 0,13 (6 en ~9.900) | ligera mejora, muy lejos de 1 |
| Comentarios totales | 4 | 2 | mejora pequeña («Responde SÍ o NO») |
| Seguidores / vistas | 13 / ~14.400 (≈ 0,9 por 1.000) | — | muy bajo |
| Visionado medio | 27 s | 28,3 s | = |

## a) Gancho débil — SIGUE (skip 32,6 %, objetivo < 25 %)
- Solo PV11 Gage (22,8 %) baja del 25 %. Le siguen Garbo y Petrov (27,2 %).
- Lo que comparten los de menos skip en los 2 primeros segundos: **un único personaje grande y centrado desde el fotograma 1**,
  y la voz arranca con el sujeto + la acción de choque («A este hombre, una barra de hierro…», «Un español engañó a Hitler…»). Sin cartel.
- Los que llevan el cartel grande del gancho en el centro con banda oscura (PV16 33,6 %, PV17 31,2 %, PV18 35,0 % provisional)
  tienen más skip: el cartel tapa la imagen. PV16 fue además el peor del día (144 vistas, 13 s de visionado).
- **Regla nueva:** primer fotograma = la imagen más impactante (acción ya ocurriendo, personaje grande), frase de choque en voz desde 0,0 s
  y en pantalla un texto corto (2 líneas máx.) arriba, sin banda oscura sobre la escena (`HOOK["top"]=True`).

## b) Casi nadie comparte ni comenta — SIGUE (0,15 compartidos / 200 vistas)
- El CTA «Envíaselo a ese amigo que…» solo ha dado 3 compartidos (PV15). En el caption no basta.
- **Regla nueva:** el CTA de compartir va dentro del video, en voz y en pantalla, antes del cierre; y la pregunta final es de una palabra
  (SÍ/NO) dicha también en voz.

## c) Pocos seguidores — SIGUE (≈ 0,9 seguidores por cada 1.000 vistas)
- No hay motivo para volver. **Regla nueva:** formato serie con número de parte en pantalla y en el caption,
  y Pepe Verdad anunciando la siguiente parte («¡Mañana, la parte 5!»). Hoy arranca «ESPÍAS QUE ENGAÑARON A HITLER – PARTE 4»
  (partes 1–3 = Garbo, Mincemeat, Ejército fantasma, ya en el perfil).

## d) Se quedan a mitad — SIGUE
- Visionado medio ~25–34 s **sea cual sea la duración**: 55 s → 46–54 % de retención; 74 s (emús) → 28 %; PV16 → 23 %.
- Riesgo para los videos de 1:05–1:15 que prefiere el usuario: si el visionado absoluto no sube, la retención en % bajará.
  Hoy se hace 1 prueba de 50–55 s (marcada `prueba_duracion: true`) para comparar.
- **Regla:** mini-gancho cada 10–15 s y el dato más fuerte en el último tercio («Y aquí viene lo increíble…»).

## e) Temas (vistas medias, Reels ≥ 12 h)
| Tema | Reels | Vistas medias |
|---|---|---|
| Ciencia/cuerpo (Gage) | 1 | 1.784 |
| Récords (Rayos) | 1 | 1.510 |
| **Guerra/espías** | 5 | **1.267** (Mincemeat 2.002, Garbo 1.831, Onoda 1.801) |
| Supervivencia | 3 | 635 (Poon Lim 1.609; Vesna 153 a las 03 h; Sáhara 144) |
| Animales | 2 | 297 |
- Guerra/espías sigue siendo el tema más fiable; supervivencia funciona cuando el gancho es físico (Poon Lim) pero cae con el cartel tapando la imagen.
- Animales sigue a la cola: no producir animales.

## Qué se cambia hoy
1. Gancho sin cartel central: texto corto arriba, imagen de acción a pantalla completa desde el fotograma 1.
2. CTA de compartir + pregunta SÍ/NO dentro del video, en voz.
3. Series con número de parte y anuncio de la siguiente al final (Pepe).
4. 3 videos de 1:05–1:15 y 1 de prueba de ~52 s, los 4 de guerra/espías o supervivencia.
