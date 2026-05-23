# Diseño — Zona 3: Analítica (RAP 3 — Evaluación)

**Fecha:** 2026-05-23  
**Color:** `lvogs-tierra` / `from-lvogs-tierra to-yellow-800`  
**Insignia:** `ojo_analitico`  
**Patrón:** Igual a Zona 1 y 2 — ZonaLayout + ProgresoContext + hooks por momento

---

## M1 — Activación

- Video introductorio sobre analítica ganadera
- Bienvenida personalizada según perfil Z1 (observador/comunicador de `decisionesNarrativas.m1`)
- Al reproducir el video: +10 XP, `completarMomento('zona3','m1')`
- `videoIniciado` habilita Siguiente
- Chigui contexto: `bienvenida_observador` / `bienvenida_comunicador` / `bienvenida`

---

## M2 — Contextualización: Tablero de Indicadores

**Actividad central:** El aprendiz clasifica 6 KPIs de El Porvenir en verde/amarillo/rojo.

### KPIs y respuestas correctas

| id | Indicador | Unidad | Valor | Meta | Respuesta correcta |
|----|-----------|--------|-------|------|--------------------|
| leche | Producción de leche | L/vaca/día | 4.2 | ≥ 6 | rojo |
| peso | Ganancia diaria de peso | kg/día | 0.35 | ≥ 0.5 | amarillo |
| natalidad | Tasa de natalidad | % | 62 | ≥ 75 | rojo |
| mortalidad | Tasa de mortalidad | % | 8 | ≤ 3 | rojo |
| iep | Intervalo entre partos | días | 420 | ≤ 365 | rojo |
| cc | Condición corporal promedio | 1–5 | 2.4 | ≥ 3 | amarillo |

### Hook: `useIndicadoresM2`
- `clasificaciones: Record<id, 'verde'|'amarillo'|'rojo'|null>`
- `feedback: Record<id, 'correcto'|'incorrecto'|null>`
- `completado: boolean` — todos correctos
- `verificar()` — compara con respuestas, marca incorrectos en rojo, reiniciables
- `clasificar(id, valor)` — asigna clasificación
- Al completar: +15 XP, `completarMomento('zona3','m2')`

### Flujo de pantalla
1. Banner tierra + descripción
2. Tabla de 6 KPIs con selector verde/amarillo/rojo por fila
3. Botón "Verificar clasificación →" (habilitado cuando todos clasificados)
4. Feedback inline por fila (✓ / ✗)
5. Al completar: card de confirmación

---

## M3 — Conceptual: Quiz de Analítica

5 preguntas de selección múltiple sobre indicadores ganaderos. Mismo patrón que Z1 M3.

### Preguntas

**P1:** ¿Qué mide el Intervalo Entre Partos (IEP)?
- El tiempo entre el parto y el primer celo
- **El tiempo entre dos partos consecutivos de una misma vaca** ✓
- El número de partos por año en el hato
- La duración de la gestación bovina

**P2:** Una tasa de natalidad del 62% en El Porvenir indica:
- Que el 62% de las vacas están preñadas
- **Que de cada 100 vacas, solo 62 parieron en el año** ✓
- Que el hato creció un 62% respecto al año anterior
- Que el 62% de los animales son hembras reproductoras

**P3:** ¿Cuál de estos indicadores refleja mejor la eficiencia alimentaria del hato?
- Tasa de mortalidad
- Intervalo entre partos
- **Ganancia diaria de peso** ✓
- Tasa de natalidad

**P4:** Una condición corporal de 2.4/5 en vacas de El Porvenir significa:
- Estado nutricional óptimo para la producción
- **Déficit nutricional que afecta reproducción y producción** ✓
- Exceso de grasa que reduce la fertilidad
- Condición aceptable para ganado de ceba

**P5:** Para mejorar la producción de leche de 4.2 a 6 L/vaca/día, la primera acción técnica sería:
- Aumentar el número de vacas en ordeño
- **Mejorar la nutrición y condición corporal del hato** ✓
- Cambiar la raza del ganado
- Ampliar los potreros disponibles

Hook: `useCuestionarioZ3M3` — mismo patrón que `useCuestionarioM3` de Z1.
XP: puntaje × 3 (máx 15 XP). Al enviar: `completarMomento('zona3','m3')`.

---

## M4 — Procedimental: Calculadora de KPIs

El aprendiz ingresa datos crudos → el sistema calcula los indicadores automáticamente.

### Datos de entrada
| id | Label | Tipo | Ejemplo |
|----|-------|------|---------|
| vacasOrdeno | Vacas en ordeño | number | 8 |
| litrosDia | Litros de leche/día (total hato) | number | 33 |
| kgInicial | Peso inicial novillos (kg) | number | 180 |
| kgFinal | Peso final novillos (kg) | number | 230 |
| diasEngorde | Días de engorde | number | 140 |
| partos | Partos en el año | number | 7 |
| vacasTotales | Total vacas reproductoras | number | 11 |
| muertes | Animales muertos en el año | number | 1 |
| totalAnimales | Total animales del hato | number | 11 |

### Indicadores calculados
- **Producción leche/vaca/día** = litrosDia / vacasOrdeno
- **Ganancia diaria de peso** = (kgFinal − kgInicial) / diasEngorde
- **Tasa de natalidad** = (partos / vacasTotales) × 100
- **Tasa de mortalidad** = (muertes / totalAnimales) × 100

### Hook: `useCalculadoraZ3M4`
- `valores: Record<id, number>`
- `resultados: { lecheVaca, gdp, natalidad, mortalidad } | null`
- `calculado: boolean`, `completado: boolean`
- `setValor(id, n)`, `calcular()`
- Al calcular con al menos un campo > 0: `completado = true`
- Al completar: +20 XP, `completarMomento('zona3','m4')`

### Pantalla
1. Banner tierra
2. Dos columnas: inputs a la izquierda, resultados a la derecha (aparecen al calcular)
3. Resultados muestran valor calculado + meta + semáforo (verde/amarillo/rojo)
4. Botón "Calcular indicadores →"

---

## M5 — Decisiones: Interpretación Analítica

3 escenarios con 3 opciones cada uno. Misma mecánica que Z1 M5 / Z2 M5.

### Escenario 1
**Título:** Mortalidad en descenso  
**Contexto:** Tras 3 meses de mejoras en sanidad, la tasa de mortalidad bajó del 8% al 4%. Aún está por encima de la meta (≤ 3%). ¿Cuál es la interpretación correcta?  
**Opciones:**
- A: "El plan falló — seguimos por encima de la meta" ✗
- **B: "Mejora significativa, pero hay que sostener y ajustar el plan sanitario"** ✓ (+15 XP)
- C: "El indicador ya es aceptable, podemos detener las acciones sanitarias" ✗

Chigui correcto: `interpretacion_correcta` | error: `interpretacion_error`

### Escenario 2
**Título:** IEP fuera de rango  
**Contexto:** El Intervalo Entre Partos promedio del hato es de 420 días (meta: ≤ 365). Don Esteban pregunta qué revisar primero.  
**Opciones:**
- A: "Aumentar la cantidad de toros en el hato" ✗
- B: "Cambiar la raza del ganado a una más prolífica" ✗
- **C: "Revisar la condición corporal al parto y el manejo reproductivo"** ✓ (+15 XP)

Chigui correcto: `reproduccion_correcta` | error: `reproduccion_error`

### Escenario 3
**Título:** Lectura del tablero completo  
**Contexto:** Al revisar todos los indicadores de El Porvenir, 4 de 6 están en rojo. ¿Cuál es la conclusión analítica correcta?  
**Opciones:**
- A: "El hato está en colapso — hay que vender todos los animales" ✗
- B: "Los indicadores en amarillo ya no requieren atención" ✗
- **C: "La finca tiene problemas sistémicos que requieren un plan integral de mejora"** ✓ (+20 XP)

Chigui correcto: `diagnostico_sistemico` | error: `diagnostico_error`

Hook: `useDecisionesZ3M5` — mismo patrón que Z1/Z2 M5. Total máx: 50 XP.

---

## M6 — Evidencia: Informe Analítico

4 campos obligatorios (mín. 30 chars):
- **Hallazgos principales** — qué encontró en el análisis de los KPIs
- **Indicador más crítico y por qué** — cuál requiere acción inmediata
- **Tendencia general** — selector: `mejorando | estable | deteriorando`
- **Recomendaciones** — qué acciones propone basado en el análisis

Hook: `useEvidenciaZ3M6` — `hallazgos, indicadorCritico, tendencia, recomendaciones, enviado, valido, enviar`

Al enviar: +20 XP, `guardarDecisionNarrativa('m6', JSON.stringify({...}))`, `completarMomento('zona3','m6')`.

---

## M7 — Retroalimentación

- Banner tierra "RETROALIMENTACIÓN: ZONA 3 COMPLETADA"
- Card logros: badges M1–M6 + XP sesión
- Card perfil analítico: texto según `decisionesNarrativas.m1`
  - observador: "Tu ojo analítico es tu mayor activo. Leer datos con precisión te permitió tomar decisiones fundamentadas."
  - comunicador: "Tu capacidad de contextualizar los datos marcó la diferencia. Los números cobran sentido cuando se explican con claridad."
- Card insignia: **"Ojo Analítico"** — borde amarillo
- Checkbox → Siguiente → `/aprendiz`
- Al montar: `desbloquearInsignia('ojo_analitico')` + +15 XP + `completarMomento('zona3','m7')`

---

## Archivos

| Acción | Ruta |
|--------|------|
| Crear | `src/pages/zona3/Zona3Router.tsx` |
| Crear | `src/pages/zona3/Momento1Activacion.tsx` |
| Crear | `src/pages/zona3/Momento2Contextualizacion.tsx` |
| Crear | `src/pages/zona3/Momento3Conceptual.tsx` |
| Crear | `src/pages/zona3/Momento4Procedimental.tsx` |
| Crear | `src/pages/zona3/Momento5Decisiones.tsx` |
| Crear | `src/pages/zona3/Momento6Evidencia.tsx` |
| Crear | `src/pages/zona3/Momento7Retroalimentacion.tsx` |
| Crear | `src/pages/zona3/hooks/useIndicadoresM2.ts` |
| Crear | `src/pages/zona3/hooks/useCuestionarioZ3M3.ts` |
| Crear | `src/pages/zona3/hooks/useCalculadoraZ3M4.ts` |
| Crear | `src/pages/zona3/hooks/useDecisionesZ3M5.ts` |
| Crear | `src/pages/zona3/hooks/useEvidenciaZ3M6.ts` |
| Modificar | `src/pages/aprendiz/RutaAprendiz.tsx` — importar Zona3Router y habilitar zona3 |

---

## Self-review

- Sin TBDs. Todas las preguntas, datos, textos y cálculos están definidos explícitamente.
- Consistente con patrón Z1/Z2: mismo uso de ZonaLayout, ProgresoContext, hooks por momento.
- Scope acotado: 14 archivos, sin nuevas dependencias externas.
- Color `lvogs-tierra` — verificado en `ZonaLayout` config.
- XP total Zona 3: 10+15+15+20+50+20+15 = 145 XP (dentro del rango de la zona).
