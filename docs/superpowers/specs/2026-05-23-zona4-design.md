# Diseño — Zona 4: Mejoramiento (RAP 4 — Correctivos)

**Fecha:** 2026-05-23  
**Color:** `purple-600` / `from-purple-700 to-purple-900`  
**Insignia:** `maestro_mejora`  
**Patrón:** Igual a Zona 1, 2 y 3 — ZonaLayout + ProgresoContext + hooks por momento

---

## M1 — Activación

- Video introductorio sobre análisis de causas raíz y mejoramiento continuo ganadero
- Bienvenida personalizada según perfil Z1 (observador/comunicador de `decisionesNarrativas.m1`)
- Al reproducir el video: +10 XP, `completarMomento('zona4','m1')`
- `videoIniciado` habilita Siguiente
- Chigui contexto: `bienvenida_observador` / `bienvenida_comunicador` / `bienvenida`

Textos de bienvenida:
- observador: "Tu metodicidad será clave para identificar causas raíz con precisión. Cada dato de El Porvenir te llevará a una solución concreta."
- comunicador: "Tu capacidad de conectar problemas con causas te dará ventaja. Entender el por qué es el primer paso para el cambio real."

---

## M2 — Contextualización: Diagnóstico de Causas Raíz

**Actividad central:** El aprendiz clasifica 5 problemas de El Porvenir según su categoría de causa raíz.

### Problemas y respuestas correctas

| id | Problema | Valor | Causa correcta |
|----|----------|-------|---------------|
| leche | Baja producción de leche | 4.2 L/vaca/día | `nutricional` |
| iep | Intervalo entre partos elevado | 420 días | `reproductivo` |
| mortalidad | Alta tasa de mortalidad | 8% | `sanitario` |
| gdp | Baja ganancia diaria de peso | 0.35 kg/día | `nutricional` |
| cc | Condición corporal baja | 2.4/5 | `nutricional` |

Categorías disponibles por fila: `nutricional | reproductivo | sanitario | de manejo`

### Hook: `useCausasZ4M2`
- `clasificaciones: Record<id, string | null>`
- `feedback: Record<id, boolean | null>`
- `completado: boolean` — todos correctos
- `clasificar(id, categoria)` — asigna categoría
- `verificar()` — compara con correctas, reiniciables los incorrectos
- `todosClasificados: boolean` — habilita "Verificar"
- Al completar: +15 XP, `completarMomento('zona4','m2')`

### Flujo de pantalla
1. Banner purple + descripción
2. Tabla de 5 problemas con selector de categoría por fila (4 botones)
3. Botón "Verificar clasificación →" (habilitado cuando todos clasificados)
4. Feedback inline por fila (✓ / ✗ + mensaje)
5. Al completar: card de confirmación +15 XP

---

## M3 — Conceptual: Quiz PHVA y Mejoramiento

5 preguntas de selección múltiple. Mismo patrón Z1/Z2/Z3 M3.

### Preguntas

**P1:** ¿Cuál es el orden correcto del ciclo PHVA?
- Hacer → Planificar → Actuar → Verificar
- **Planificar → Hacer → Verificar → Actuar** ✓
- Planificar → Actuar → Verificar → Hacer
- Verificar → Planificar → Hacer → Actuar

**P2:** Una acción correctiva en El Porvenir es:
- Prevenir un problema que aún no ocurrió
- **Eliminar la causa de un problema ya detectado** ✓
- Registrar un problema para análisis posterior
- Monitorear un indicador en buen estado

**P3:** Para mejorar la condición corporal de las vacas, lo primero es:
- Cambiar de raza ganadera
- Aumentar el área de pastoreo
- **Revisar y ajustar la dieta y suplementación** ✓
- Reducir la carga animal

**P4:** Un Plan de Acción Correctiva (PACA) debe incluir obligatoriamente:
- Solo la acción y el responsable
- **Problema, causa raíz, acción, responsable y plazo** ✓
- El presupuesto detallado de cada acción
- Un análisis comparativo con otras fincas

**P5:** ¿Cómo se sabe si una acción correctiva funcionó?
- Cuando el propietario está satisfecho
- Cuando el costo baja
- **Cuando el indicador supera la meta establecida** ✓
- Cuando pasa el tiempo definido en el plan

Hook: `useCuestionarioZ4M3` — mismo patrón que Z1/Z2/Z3 M3.
XP: puntaje × 3 (máx 15 XP). Al enviar: `completarMomento('zona4','m3')`.

---

## M4 — Procedimental: Constructor de PACA

El aprendiz completa un Plan de Acción Correctiva (PACA) para 3 problemas críticos de El Porvenir. Para cada problema selecciona acción correctiva, plazo y responsable.

### Problemas y opciones

**Problema 1: Baja producción de leche (4.2 L/vaca/día)**

Acción correctiva (3 opciones):
- **Suplementación energética y mineral para vacas en producción** ✓
- Aumentar el número de ordeños diarios
- Cambiar a raza de alta producción láctea

Plazo (3 opciones):
- 1–3 meses
- **3–6 meses** ✓
- 6–12 meses

Responsable (3 opciones):
- Don Esteban
- **Técnico veterinario** ✓
- Trabajador de campo

**Problema 2: Alta tasa de mortalidad (8%)**

Acción correctiva (3 opciones):
- **Plan sanitario: vacunación + desparasitación + bioseguridad** ✓
- Reducir la carga animal en los potreros
- Mejorar el agua de bebida

Plazo (3 opciones):
- **1–3 meses** ✓
- 3–6 meses
- 6–12 meses

Responsable (3 opciones):
- Don Esteban
- Trabajador de campo
- **Médico veterinario** ✓

**Problema 3: IEP elevado (420 días)**

Acción correctiva (3 opciones):
- Añadir más toros al hato
- Cambiar de raza a una más prolífica
- **Protocolo de sincronización reproductiva + manejo nutricional posparto** ✓

Plazo (3 opciones):
- 1–3 meses
- **3–6 meses** ✓
- 6–12 meses

Responsable (3 opciones):
- Don Esteban
- Trabajador de campo
- **Técnico veterinario** ✓

### Hook: `useConstructorZ4M4`
- `problemas`: array de 3 problemas con sus opciones
- `selecciones: Record<problemaId, { accion, plazo, responsable } | null>`
- `feedback: Record<problemaId, { accion: boolean, plazo: boolean, responsable: boolean } | null>`
- `completado: boolean` — todos correctos
- `todosSeleccionados: boolean` — todos los campos de los 3 problemas elegidos
- `seleccionar(problemaId, campo, valor)` — actualiza selección
- `verificar()` — compara con correctas
- Al completar: +20 XP, `completarMomento('zona4','m4')`

### Pantalla
1. Banner purple
2. 3 cards de problema — cada una con 3 grupos de botones (acción/plazo/responsable)
3. Botón "Verificar PACA →" (habilitado cuando todos los campos de los 3 problemas están seleccionados)
4. Feedback por campo: ✓ verde / ✗ rojo
5. Al completar: card confirmación +20 XP

---

## M5 — Decisiones: Implementación del Plan

3 escenarios con 3 opciones cada uno. Mismo patrón Z1/Z2/Z3/Z4 M5.

### Escenario 1
**Título:** Acción sin resultado inmediato  
**Contexto:** Llevas 2 meses con el plan sanitario y la mortalidad bajó del 8% al 6%. Aún está por encima de la meta (≤ 3%). ¿Qué hacés?  
**Opciones:**
- A: "Abandonás el plan — no está llegando a la meta" ✗
- **B: "Sostenés el plan y ajustás algún protocolo específico del seguimiento"** ✓ (+15 XP)
- C: "Acelerás todo el plan al mismo tiempo para lograr la meta más rápido" ✗

Chigui correcto: `negociacion` | error: `resistencia`

### Escenario 2
**Título:** Don Esteban quiere detener el plan  
**Contexto:** Don Esteban dice que el plan es muy costoso y quiere pausarlo. La mortalidad bajó a 5% y el plan va por buen camino. ¿Cómo respondés?  
**Opciones:**
- A: "Aceptás pausar para no generar conflicto con el propietario" ✗
- B: "Le explicás que hay que esperar más tiempo sin mostrar datos concretos" ✗
- **C: "Le mostrás que la mortalidad redujo pérdidas económicas y que el costo del plan es menor que no actuar"** ✓ (+15 XP)

Chigui correcto: `negociacion` | error: `priorizar`

### Escenario 3
**Título:** Problema imprevisto durante la implementación  
**Contexto:** Aparece un brote de garrapatas mientras implementás el plan nutricional. ¿Cómo priorizás?  
**Opciones:**
- A: "Detenés el plan nutricional para atender el brote primero" ✗
- **B: "Atendés el brote en paralelo sin detener el plan nutricional — son acciones independientes"** ✓ (+20 XP)
- C: "Esperás que el brote se resuelva solo — son problemas menores" ✗

Chigui correcto: `priorizar` | error: `resistencia`

Hook: `useDecisionesZ4M5` — mismo patrón que Z1/Z2/Z3 M5. Total máx: 50 XP.

---

## M6 — Evidencia: Plan de Mejoramiento Final

4 campos obligatorios (mín. 30 chars):
- **Problema priorizado** — cuál escogiste como más crítico y por qué
- **Acciones correctivas** — qué acciones concretas vas a implementar
- **Indicadores de seguimiento** — cómo vas a medir el progreso
- **Compromisos del equipo** — quién hace qué y en qué plazo

Hook: `useEvidenciaZ4M6` — `problemaPriorizado, acciones, indicadores, compromisos, valido, enviado, enviar`

Al enviar: +20 XP, `guardarDecisionNarrativa('m6', JSON.stringify({...}))`, `completarMomento('zona4','m6')`.

---

## M7 — Retroalimentación

- Banner purple "RETROALIMENTACIÓN: ZONA 4 COMPLETADA"
- Card logros: badges M1–M6 + XP sesión
- **Card especial "Plan Integral completado"**: recorrido completo Z1→Z4
  - "🔍 Línea Base → 📋 Planeación → 📊 Analítica → 🔧 Mejoramiento"
  - "Has completado el ciclo PHVA completo de El Porvenir."
- Card perfil según `decisionesNarrativas.m1`:
  - observador: "Tu rigor sistemático convirtió datos en decisiones. Has completado el ciclo de mejora de El Porvenir con evidencia sólida."
  - comunicador: "Tu visión de contexto te permitió comunicar el plan y sostenerlo. El Porvenir tiene un gestor integral."
- Card insignia: **"Maestro de Mejora"** — borde amarillo
- Checkbox → Finalizar → `/aprendiz`
- Al montar: `desbloquearInsignia('maestro_mejora')` + +15 XP + `completarMomento('zona4','m7')`

---

## Archivos

| Acción | Ruta |
|--------|------|
| Crear | `src/pages/zona4/hooks/useCausasZ4M2.ts` |
| Crear | `src/pages/zona4/hooks/useCuestionarioZ4M3.ts` |
| Crear | `src/pages/zona4/hooks/useConstructorZ4M4.ts` |
| Crear | `src/pages/zona4/hooks/useDecisionesZ4M5.ts` |
| Crear | `src/pages/zona4/hooks/useEvidenciaZ4M6.ts` |
| Crear | `src/pages/zona4/Momento1Activacion.tsx` |
| Crear | `src/pages/zona4/Momento2Contextualizacion.tsx` |
| Crear | `src/pages/zona4/Momento3Conceptual.tsx` |
| Crear | `src/pages/zona4/Momento4Procedimental.tsx` |
| Crear | `src/pages/zona4/Momento5Decisiones.tsx` |
| Crear | `src/pages/zona4/Momento6Evidencia.tsx` |
| Crear | `src/pages/zona4/Momento7Retroalimentacion.tsx` |
| Crear | `src/pages/zona4/Zona4Router.tsx` |
| Modificar | `src/pages/aprendiz/RutaAprendiz.tsx` — importar Zona4Router y habilitar zona4 |

---

## Self-review

- Sin TBDs. Todas las preguntas, opciones, causas y datos están definidos explícitamente.
- Consistente con patrón Z1/Z2/Z3: mismo uso de ZonaLayout, ProgresoContext, hooks por momento.
- Scope acotado: 14 archivos nuevos, sin dependencias externas nuevas.
- Color `purple-600` — verificado en `ZonaLayout` ZONAS_CONFIG.
- Chigui zona4 ya configurado para m1/m4/m5/m7 — los contextos usados en M4/M5 (`priorizar`, `resistencia`, `negociacion`) están presentes.
- XP total Zona 4: 10+15+15+20+50+20+15 = 145 XP (consistente con Z1/Z2/Z3).
- M4 es el más complejo (constructor de PACA con 3×3 selectores) — lógica completa definida.
