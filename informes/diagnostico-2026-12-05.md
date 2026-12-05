# Diagnóstico propio – 05-12-2026 (Windsor, Reels del 21-11 al 04-12; lectura ~06:00 UTC, datos en caché sin refresco: el plan de prueba de Windsor no permite force_refresh)
Edades: 04-12 → 10:00 ≈ 20 h, 18:00 ≈ 12 h, 20:00 ≈ 10 h, 22:00 ≈ 8 h. Comparo con la lectura de ayer a la misma hora (misma edad). Aún no hay datos del estilo toon: PV49–PV52 se publican hoy 05-12.

## 04-12 (último día 100 % papel) frente al 03-12 a la misma edad
| Franja | 03-12 | 04-12 | Vistas | Skip | Visionado |
|---|---|---|---|---|---|
| 10:00 | PV41 Einstein (E) 341 | PV45 Lemmings (E) 309 | −9 % | 31,2 → **20,3 %** | 27,5 → 32,7 s |
| 18:00 | PV25 Chapman 332 | PV23 Doss 135 | **−59 %** | 25,1 → 37,4 % | 27,0 → 21,7 s |
| 20:00 | PV43 Weathers 3/3 151 | PV47 Shackleton 1/3 145 | −4 % | 40,1 → 36,5 % | 17,6 → **14,5 s** |
| 22:00 | PV44 Baker 118 | PV48 Nancy Wake 158 | +34 % | 34,6 → 30,9 % | 20,0 → 23,2 s |
| Día | 942 | **747** | **−21 %** | | |
Semana pasada (Reels del 27 al 30-11, ya maduros): **1.196 vistas de media**. Desde el 01-12: **383** (−68 %). 0 compartidos en los 4 Reels del 04-12.

## Los 2 mejores y por qué
1. **PV25 Chapman (18:00 del 03-12): 1.370 vistas, 24 % de skip, 32 s, 5 guardados.** Único Reel de la semana que «despega» (>1.000). Protagonista saltando en paracaídas sobre el enemigo en el fotograma 0 + titular completo.
2. **PV45 Lemmings (10:00 del 04-12): 20,3 % de skip (récord) y 32,7 s de visionado**, aunque con solo 309 vistas: el gancho de pregunta retiene, pero un bulo no se reparte.

## Los 2 peores y por qué
1. **PV23 Doss (18:00 del 04-12): 135 vistas, 37,4 % de skip.** Gancho sin peligro inmediato («fue a la guerra sin un arma») y 73 s. La mejor franja no lo salva.
2. **PV47 Shackleton 1/3 (20:00 del 04-12): 145 vistas, 14,5 s de visionado en un video de 76 s (19 %).** Video largo, arranque lento (contexto antes del peligro) y serie a las 20:00, que lleva 4 días sin pasar de 180 salvo la parte con giro.

## Qué mejora y qué empeora
- Mejor: el skip medio del 04-12 (31 %) es algo más bajo que el del 03-12 (34 %); Nancy Wake (peligro + recompensa) supera a Baker a la misma edad.
- Peor: las vistas (−21 %), el visionado de los videos de 72–76 s (14–23 s) y los compartidos (0). Lo que falla 2 días seguidos: **videos de 72–76 s** (Weathers 3/3, Doss, Shackleton 1: visionado ≤ 22 s) y **las 20:00 con series que arrancan con contexto**.

## 3 cambios que aplico HOY (tanda del 06-12)
1. **Videos más cortos y con más ritmo: 59–61 s** (antes 64–76 s). Además de la voz ×1,06, ahora **se recortan los silencios largos de la voz** (motor/v3_toon/tighten.py: pausas > 0,28 s → 0,28 s), unos 6–9 s menos por video sin acelerar más la voz.
2. **Gancho de ≤ 10 palabras con una cifra y el peligro máximo dibujado en el fotograma 0** (in media res): «Su corazón se paró más de 2 horas… y sobrevivió», «Saltó de un avión en llamas sin paracaídas… desde 5.500 m», «6 hombres, 1 bote, 1.300 km del peor mar del mundo». La voz del gancho termina antes de 3,5 s (antes ~5 s).
3. **Ninguna parte de serie empieza con contexto**: Shackleton 3/3 abre con la cifra y el peligro y se entiende sola; la serie se cierra hoy («¡Serie completa!») y no se abre otra a las 20:00 hasta ver cómo rinde el toon (decisión el 07-12 con datos de 24 h).
- Reparto: 10:00 caso increíble con peligro (Bågenholm, no bulo), 18:00 espía con riesgo personal (Betty Pack), 20:00 Shackleton 3/3, 22:00 guerra/supervivencia extrema (Alkemade). Sin bulos esta semana (ya van 4 desde el 01-12).
