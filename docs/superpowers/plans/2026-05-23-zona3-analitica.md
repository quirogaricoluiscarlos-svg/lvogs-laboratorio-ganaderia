# Zona 3 — Analítica (RAP 3) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implementar Zona 3 completa (7 momentos + router) sobre analítica e indicadores ganaderos.

**Architecture:** Mismo patrón que Zona 1 y 2 — ZonaLayout + ProgresoContext + un hook por momento complejo. Color `lvogs-tierra`, insignia `ojo_analitico`. 14 archivos nuevos + modificar RutaAprendiz.

**Tech Stack:** React 18, TypeScript, Tailwind CSS, framer-motion, React Router v6. Sin dependencias nuevas.

---

## Task 1 — Hook `useIndicadoresM2`

**Files:**
- Create: `src/pages/zona3/hooks/useIndicadoresM2.ts`

- [ ] **Paso 1: Crear el hook**

```typescript
// src/pages/zona3/hooks/useIndicadoresM2.ts
import { useState, useCallback } from 'react'

export type Semaforo = 'verde' | 'amarillo' | 'rojo'

export const KPI_ITEMS = [
  { id: 'leche',      label: 'Producción de leche',         unidad: 'L/vaca/día', valor: 4.2,  meta: '≥ 6'   },
  { id: 'peso',       label: 'Ganancia diaria de peso',     unidad: 'kg/día',     valor: 0.35, meta: '≥ 0.5' },
  { id: 'natalidad',  label: 'Tasa de natalidad',           unidad: '%',          valor: 62,   meta: '≥ 75'  },
  { id: 'mortalidad', label: 'Tasa de mortalidad',          unidad: '%',          valor: 8,    meta: '≤ 3'   },
  { id: 'iep',        label: 'Intervalo entre partos',      unidad: 'días',       valor: 420,  meta: '≤ 365' },
  { id: 'cc',         label: 'Condición corporal promedio', unidad: '1–5',        valor: 2.4,  meta: '≥ 3'   },
] as const

const CORRECTAS: Record<string, Semaforo> = {
  leche: 'rojo', peso: 'amarillo', natalidad: 'rojo',
  mortalidad: 'rojo', iep: 'rojo', cc: 'amarillo',
}

export default function useIndicadoresM2(yaCompletado = false) {
  const [clasificaciones, setClasificaciones] = useState<Record<string, Semaforo | null>>(
    Object.fromEntries(KPI_ITEMS.map(k => [k.id, yaCompletado ? CORRECTAS[k.id] : null]))
  )
  const [feedback, setFeedback] = useState<Record<string, boolean | null>>(
    Object.fromEntries(KPI_ITEMS.map(k => [k.id, yaCompletado ? true : null]))
  )
  const [completado, setCompletado] = useState(yaCompletado)

  const todosClasificados = KPI_ITEMS.every(k => clasificaciones[k.id] !== null)

  const clasificar = useCallback((id: string, valor: Semaforo) => {
    if (completado) return
    setClasificaciones(prev => ({ ...prev, [id]: valor }))
    setFeedback(prev => ({ ...prev, [id]: null }))
  }, [completado])

  const verificar = useCallback(() => {
    const nuevoFeedback: Record<string, boolean> = {}
    let todosCorrectos = true
    KPI_ITEMS.forEach(k => {
      const correcto = clasificaciones[k.id] === CORRECTAS[k.id]
      nuevoFeedback[k.id] = correcto
      if (!correcto) todosCorrectos = false
    })
    setFeedback(nuevoFeedback)
    if (todosCorrectos) setCompletado(true)
  }, [clasificaciones])

  return { kpis: KPI_ITEMS, clasificaciones, feedback, completado, todosClasificados, clasificar, verificar }
}
```

- [ ] **Paso 2: Verificar TypeScript**

```bash
cd "F:/LABORATIRO VIRTUAL GANADERIA 2.0/frontend" && npx tsc --noEmit
```
Esperado: sin output.

---

## Task 2 — Hook `useCuestionarioZ3M3`

**Files:**
- Create: `src/pages/zona3/hooks/useCuestionarioZ3M3.ts`

- [ ] **Paso 1: Crear el hook**

```typescript
// src/pages/zona3/hooks/useCuestionarioZ3M3.ts
import { useState, useCallback } from 'react'

const PREGUNTAS = [
  {
    id: 'p1',
    texto: '¿Qué mide el Intervalo Entre Partos (IEP)?',
    opciones: [
      'El tiempo entre el parto y el primer celo',
      'El tiempo entre dos partos consecutivos de una misma vaca',
      'El número de partos por año en el hato',
      'La duración de la gestación bovina',
    ],
    correcta: 'El tiempo entre dos partos consecutivos de una misma vaca',
  },
  {
    id: 'p2',
    texto: 'Una tasa de natalidad del 62% en El Porvenir indica:',
    opciones: [
      'Que el 62% de las vacas están preñadas',
      'Que de cada 100 vacas, solo 62 parieron en el año',
      'Que el hato creció un 62% respecto al año anterior',
      'Que el 62% de los animales son hembras reproductoras',
    ],
    correcta: 'Que de cada 100 vacas, solo 62 parieron en el año',
  },
  {
    id: 'p3',
    texto: '¿Cuál de estos indicadores refleja mejor la eficiencia alimentaria del hato?',
    opciones: [
      'Tasa de mortalidad',
      'Intervalo entre partos',
      'Ganancia diaria de peso',
      'Tasa de natalidad',
    ],
    correcta: 'Ganancia diaria de peso',
  },
  {
    id: 'p4',
    texto: 'Una condición corporal de 2.4/5 en vacas de El Porvenir significa:',
    opciones: [
      'Estado nutricional óptimo para la producción',
      'Déficit nutricional que afecta reproducción y producción',
      'Exceso de grasa que reduce la fertilidad',
      'Condición aceptable para ganado de ceba',
    ],
    correcta: 'Déficit nutricional que afecta reproducción y producción',
  },
  {
    id: 'p5',
    texto: 'Para mejorar la producción de leche de 4.2 a 6 L/vaca/día, la primera acción técnica sería:',
    opciones: [
      'Aumentar el número de vacas en ordeño',
      'Mejorar la nutrición y condición corporal del hato',
      'Cambiar la raza del ganado',
      'Ampliar los potreros disponibles',
    ],
    correcta: 'Mejorar la nutrición y condición corporal del hato',
  },
] as const

const IDS = PREGUNTAS.map(p => p.id)
const RESPUESTAS_INICIALES = Object.fromEntries(IDS.map(id => [id, '']))

export default function useCuestionarioZ3M3(yaCompletado = false) {
  const [respuestas, setRespuestas] = useState<Record<string, string>>(
    yaCompletado
      ? Object.fromEntries(PREGUNTAS.map(p => [p.id, p.correcta]))
      : { ...RESPUESTAS_INICIALES }
  )
  const [enviado, setEnviado] = useState(yaCompletado)

  const completado = IDS.every(id => respuestas[id] !== '')

  const puntaje = enviado
    ? PREGUNTAS.filter(p => respuestas[p.id] === p.correcta).length
    : 0

  const xpGanado = puntaje * 3

  const responder = (preguntaId: string, opcion: string) => {
    if (enviado) return
    setRespuestas(prev => ({ ...prev, [preguntaId]: opcion }))
  }

  const enviar = () => {
    if (completado && !enviado) setEnviado(true)
  }

  return { preguntas: PREGUNTAS, respuestas, completado, enviado, puntaje, xpGanado, responder, enviar }
}
```

- [ ] **Paso 2: Verificar TypeScript**

```bash
cd "F:/LABORATIRO VIRTUAL GANADERIA 2.0/frontend" && npx tsc --noEmit
```
Esperado: sin output.

---

## Task 3 — Hook `useCalculadoraZ3M4`

**Files:**
- Create: `src/pages/zona3/hooks/useCalculadoraZ3M4.ts`

- [ ] **Paso 1: Crear el hook**

```typescript
// src/pages/zona3/hooks/useCalculadoraZ3M4.ts
import { useState, useCallback } from 'react'

export const INPUTS_CALC = [
  { id: 'vacasOrdeno',   label: 'Vacas en ordeño',             unidad: 'cabezas', ejemplo: 8   },
  { id: 'litrosDia',     label: 'Litros de leche/día (total)', unidad: 'L',       ejemplo: 33  },
  { id: 'kgInicial',     label: 'Peso inicial novillos',       unidad: 'kg',      ejemplo: 180 },
  { id: 'kgFinal',       label: 'Peso final novillos',         unidad: 'kg',      ejemplo: 230 },
  { id: 'diasEngorde',   label: 'Días de engorde',             unidad: 'días',    ejemplo: 140 },
  { id: 'partos',        label: 'Partos en el año',            unidad: 'eventos', ejemplo: 7   },
  { id: 'vacasTotales',  label: 'Total vacas reproductoras',   unidad: 'cabezas', ejemplo: 11  },
  { id: 'muertes',       label: 'Animales muertos en el año',  unidad: 'cabezas', ejemplo: 1   },
  { id: 'totalAnimales', label: 'Total animales del hato',     unidad: 'cabezas', ejemplo: 11  },
] as const

export interface ResultadosKPI {
  lecheVaca:  number
  gdp:        number
  natalidad:  number
  mortalidad: number
}

export default function useCalculadoraZ3M4(yaCompletado = false) {
  const [valores, setValores] = useState<Record<string, number>>(
    Object.fromEntries(INPUTS_CALC.map(i => [i.id, yaCompletado ? i.ejemplo : 0]))
  )
  const [resultados, setResultados] = useState<ResultadosKPI | null>(
    yaCompletado
      ? { lecheVaca: 33/8, gdp: (230-180)/140, natalidad: (7/11)*100, mortalidad: (1/11)*100 }
      : null
  )
  const [calculado, setCalculado] = useState(yaCompletado)

  const completado    = calculado
  const puedeCalcular = !calculado && Object.values(valores).some(v => v > 0)

  const setValor = useCallback((id: string, v: number) => {
    if (calculado) return
    setValores(prev => ({ ...prev, [id]: Math.max(0, v) }))
  }, [calculado])

  const calcular = useCallback(() => {
    if (!puedeCalcular) return
    const v = valores
    setResultados({
      lecheVaca:  v.vacasOrdeno   > 0 ? v.litrosDia / v.vacasOrdeno             : 0,
      gdp:        v.diasEngorde   > 0 ? (v.kgFinal - v.kgInicial) / v.diasEngorde : 0,
      natalidad:  v.vacasTotales  > 0 ? (v.partos   / v.vacasTotales)  * 100       : 0,
      mortalidad: v.totalAnimales > 0 ? (v.muertes  / v.totalAnimales) * 100       : 0,
    })
    setCalculado(true)
  }, [puedeCalcular, valores])

  return { inputs: INPUTS_CALC, valores, resultados, calculado, completado, puedeCalcular, setValor, calcular }
}
```

- [ ] **Paso 2: Verificar TypeScript**

```bash
cd "F:/LABORATIRO VIRTUAL GANADERIA 2.0/frontend" && npx tsc --noEmit
```

---

## Task 4 — Hook `useDecisionesZ3M5`

**Files:**
- Create: `src/pages/zona3/hooks/useDecisionesZ3M5.ts`

- [ ] **Paso 1: Crear el hook**

```typescript
// src/pages/zona3/hooks/useDecisionesZ3M5.ts
import { useState, useCallback } from 'react'

const ESCENARIOS = [
  {
    id: 'e1',
    titulo: 'Mortalidad en descenso',
    contexto: 'Tras 3 meses de mejoras sanitarias, la tasa de mortalidad bajó del 8% al 4%. Aún está por encima de la meta (≤ 3%). ¿Cuál es la interpretación correcta?',
    opciones: [
      { id: 'a', texto: 'El plan falló — seguimos por encima de la meta' },
      { id: 'b', texto: 'Mejora significativa, pero hay que sostener y ajustar el plan sanitario' },
      { id: 'c', texto: 'El indicador ya es aceptable, podemos detener las acciones sanitarias' },
    ],
    correcta: 'b', xp: 15,
    chigiuCorrecto: 'interpretacion_correcta', chigiuError: 'interpretacion_error',
  },
  {
    id: 'e2',
    titulo: 'IEP fuera de rango',
    contexto: 'El Intervalo Entre Partos promedio del hato es de 420 días (meta: ≤ 365). Don Esteban pregunta qué revisar primero.',
    opciones: [
      { id: 'a', texto: 'Aumentar la cantidad de toros en el hato' },
      { id: 'b', texto: 'Cambiar la raza del ganado a una más prolífica' },
      { id: 'c', texto: 'Revisar la condición corporal al parto y el manejo reproductivo' },
    ],
    correcta: 'c', xp: 15,
    chigiuCorrecto: 'reproduccion_correcta', chigiuError: 'reproduccion_error',
  },
  {
    id: 'e3',
    titulo: 'Lectura del tablero completo',
    contexto: 'Al revisar todos los indicadores de El Porvenir, 4 de 6 están en rojo. ¿Cuál es la conclusión analítica correcta?',
    opciones: [
      { id: 'a', texto: 'El hato está en colapso — hay que vender todos los animales' },
      { id: 'b', texto: 'Los indicadores en amarillo ya no requieren atención' },
      { id: 'c', texto: 'La finca tiene problemas sistémicos que requieren un plan integral de mejora' },
    ],
    correcta: 'c', xp: 20,
    chigiuCorrecto: 'diagnostico_sistemico', chigiuError: 'diagnostico_error',
  },
] as const

type Feedback = 'correcto' | 'incorrecto' | null

export default function useDecisionesZ3M5(yaCompletado = false) {
  const [escenarioIdx, setEscenarioIdx] = useState(yaCompletado ? ESCENARIOS.length - 1 : 0)
  const [opcionElegida, setOpcionElegida] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<Feedback>(null)
  const [xpPorEscenario, setXpPorEscenario] = useState<number[]>([])
  const [completado, setCompletado] = useState(yaCompletado)

  const escenario      = ESCENARIOS[Math.min(escenarioIdx, ESCENARIOS.length - 1)]
  const totalEscenarios = ESCENARIOS.length
  const xpTotal        = xpPorEscenario.reduce((s, n) => s + n, 0)

  const elegir = useCallback((opcionId: string) => {
    if (feedback !== null || completado) return
    setOpcionElegida(opcionId)
    setFeedback(opcionId === escenario.correcta ? 'correcto' : 'incorrecto')
  }, [feedback, completado, escenario])

  const continuar = useCallback(() => {
    if (feedback !== 'correcto') return
    setXpPorEscenario(prev => [...prev, escenario.xp])
    if (escenarioIdx >= ESCENARIOS.length - 1) {
      setCompletado(true)
    } else {
      setEscenarioIdx(i => i + 1)
      setOpcionElegida(null)
      setFeedback(null)
    }
  }, [feedback, escenario, escenarioIdx])

  const reintentar = useCallback(() => {
    setOpcionElegida(null)
    setFeedback(null)
  }, [])

  return {
    escenario, escenarioIdx, totalEscenarios,
    opcionElegida, feedback, xpTotal,
    xpPorEscenario: ESCENARIOS.map((_,i) => xpPorEscenario[i] ?? ESCENARIOS[i].xp),
    completado, elegir, continuar, reintentar,
  }
}
```

- [ ] **Paso 2: Verificar TypeScript**

```bash
cd "F:/LABORATIRO VIRTUAL GANADERIA 2.0/frontend" && npx tsc --noEmit
```

---

## Task 5 — Hook `useEvidenciaZ3M6`

**Files:**
- Create: `src/pages/zona3/hooks/useEvidenciaZ3M6.ts`

- [ ] **Paso 1: Crear el hook**

```typescript
// src/pages/zona3/hooks/useEvidenciaZ3M6.ts
import { useState } from 'react'

const MIN_LEN = 30

export default function useEvidenciaZ3M6(yaCompletado = false) {
  const pre = yaCompletado ? '(informe completado en sesión anterior)' : ''
  const [hallazgos,        setHallazgos]        = useState(pre)
  const [indicadorCritico, setIndicadorCritico] = useState(pre)
  const [tendencia,        setTendencia]        = useState(yaCompletado ? 'deteriorando' : '')
  const [recomendaciones,  setRecomendaciones]  = useState(pre)
  const [enviado,          setEnviado]          = useState(yaCompletado)

  const valido =
    hallazgos.length        >= MIN_LEN &&
    indicadorCritico.length >= MIN_LEN &&
    tendencia               !== ''     &&
    recomendaciones.length  >= MIN_LEN

  const enviar = () => { if (valido) setEnviado(true) }

  return {
    hallazgos, setHallazgos,
    indicadorCritico, setIndicadorCritico,
    tendencia, setTendencia,
    recomendaciones, setRecomendaciones,
    valido, enviado, enviar,
  }
}
```

- [ ] **Paso 2: Verificar TypeScript**

```bash
cd "F:/LABORATIRO VIRTUAL GANADERIA 2.0/frontend" && npx tsc --noEmit
```

---

## Task 6 — `Momento1Activacion.tsx`

**Files:**
- Create: `src/pages/zona3/Momento1Activacion.tsx`

- [ ] **Paso 1: Crear el componente**

```tsx
// src/pages/zona3/Momento1Activacion.tsx
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'

const BIENVENIDA: Record<string, string> = {
  observador:  'Tu perfil metódico es perfecto para el análisis. Vas a leer datos de El Porvenir y sacar conclusiones con criterio técnico.',
  comunicador: 'Tu capacidad de contextualizar información te dará ventaja. Los datos ganaderos cobran sentido cuando se interpretan en su entorno.',
}

export default function Momento1Activacion() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento, decisionesNarrativas } = useProgreso()
  const registrado = useRef(false)
  const yaCompletado = progreso?.zonas?.zona3?.momentosCompletados?.includes('m1') ?? false
  const [videoIniciado, setVideoIniciado] = useState(yaCompletado)

  const perfilM1       = decisionesNarrativas.m1
  const chigiuContexto = perfilM1 === 'observador'  ? 'bienvenida_observador'
                       : perfilM1 === 'comunicador' ? 'bienvenida_comunicador'
                       : 'bienvenida'

  const textoBienvenida = perfilM1
    ? (BIENVENIDA[perfilM1] ?? 'Bienvenido a la Zona de Analítica. Evaluá los indicadores de El Porvenir.')
    : 'Bienvenido a la Zona de Analítica. Evaluá los indicadores de El Porvenir.'

  useEffect(() => {
    if (videoIniciado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: 10, motivo: 'Analítica ganadera iniciada' })
      completarMomento('zona3', 'm1')
    }
  }, [videoIniciado, yaCompletado, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona3"
      momentoActual="m1"
      puedeAvanzar={videoIniciado}
      onSiguiente={() => navigate('/aprendiz/zona3/m2')}
    >
      <div className="space-y-6 max-w-3xl mx-auto">
        <div className="rounded-xl bg-gradient-to-br from-lvogs-tierra to-yellow-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 3 — Evaluación
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            ANALÍTICA: LEEMOS LOS DATOS DE EL PORVENIR
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Un buen gestor ganadero no adivina — mide. Los indicadores productivos
            revelan la verdad sobre el estado real de la finca.
          </p>
        </div>

        {perfilM1 && (
          <div className="card p-5 border-l-4 border-lvogs-tierra">
            <p className="text-xs font-semibold text-lvogs-tierra uppercase tracking-wide mb-1">
              Tu perfil: {perfilM1}
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">{textoBienvenida}</p>
          </div>
        )}

        <VideoPlayer
          zonaId="zona3"
          momento="m1"
          numero={1}
          titulo="Analítica ganadera: ¿para qué medir?"
          descripcion="Por qué los indicadores son la base de cualquier decisión técnica"
          onPlay={() => setVideoIniciado(true)}
        />

        {videoIniciado && (
          <div className="card p-4 text-center">
            <span className="text-sm text-lvogs-tierra font-medium">
              ✓ +10 XP — Presioná Siguiente para comenzar el análisis
            </span>
          </div>
        )}
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona3" momentoId="m1" contexto={chigiuContexto} minimizable />
      </div>
    </ZonaLayout>
  )
}
```

- [ ] **Paso 2: Verificar TypeScript**

```bash
cd "F:/LABORATIRO VIRTUAL GANADERIA 2.0/frontend" && npx tsc --noEmit
```

---

## Task 7 — `Momento2Contextualizacion.tsx`

**Files:**
- Create: `src/pages/zona3/Momento2Contextualizacion.tsx`

- [ ] **Paso 1: Crear el componente**

```tsx
// src/pages/zona3/Momento2Contextualizacion.tsx
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useIndicadoresM2, { type Semaforo } from './hooks/useIndicadoresM2'

const SEMAFORO_STYLES: Record<Semaforo, string> = {
  verde:    'bg-green-100 border-sena-verde text-sena-verde',
  amarillo: 'bg-yellow-100 border-yellow-500 text-yellow-700',
  rojo:     'bg-red-100 border-lvogs-rojo text-lvogs-rojo',
}

const SEMAFORO_LABELS: Record<Semaforo, string> = {
  verde: '🟢 Verde', amarillo: '🟡 Amarillo', rojo: '🔴 Rojo',
}

export default function Momento2Contextualizacion() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)
  const yaCompletado = progreso?.zonas?.zona3?.momentosCompletados?.includes('m2') ?? false

  const { kpis, clasificaciones, feedback, completado, todosClasificados, clasificar, verificar } =
    useIndicadoresM2(yaCompletado)

  useEffect(() => {
    if (completado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: 15, motivo: 'Tablero de indicadores clasificado' })
      completarMomento('zona3', 'm2')
    }
  }, [completado, yaCompletado, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona3"
      momentoActual="m2"
      puedeAvanzar={completado}
      onAnterior={() => navigate('/aprendiz/zona3/m1')}
      onSiguiente={() => navigate('/aprendiz/zona3/m3')}
    >
      <div className="space-y-6">
        <div className="rounded-xl bg-gradient-to-br from-lvogs-tierra to-yellow-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 3 — Evaluación
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            CONTEXTO: TABLERO DE INDICADORES
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Estos son los indicadores reales de El Porvenir. Clasificá cada uno
            según su estado: verde (bien), amarillo (alerta) o rojo (crítico).
          </p>
        </div>

        <div className="card p-6 space-y-4">
          <h2 className="font-semibold text-gray-800">
            Clasificá cada indicador según la meta
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs font-semibold text-lvogs-gris uppercase tracking-wide border-b border-gray-100">
                  <th className="pb-2 pr-4">Indicador</th>
                  <th className="pb-2 pr-4">Valor actual</th>
                  <th className="pb-2 pr-4">Meta</th>
                  <th className="pb-2">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {kpis.map(kpi => {
                  const clasif   = clasificaciones[kpi.id]
                  const fb       = feedback[kpi.id]
                  return (
                    <tr key={kpi.id} className={`${fb === false ? 'bg-red-50' : fb === true ? 'bg-green-50' : ''}`}>
                      <td className="py-3 pr-4 font-medium text-gray-800">{kpi.label}</td>
                      <td className="py-3 pr-4 text-gray-700">
                        {kpi.valor} <span className="text-lvogs-gris text-xs">{kpi.unidad}</span>
                      </td>
                      <td className="py-3 pr-4 text-lvogs-gris">{kpi.meta} {kpi.unidad}</td>
                      <td className="py-3">
                        {completado ? (
                          <span className={`inline-flex items-center px-2 py-1 rounded-lg border text-xs font-semibold
                            ${clasif ? SEMAFORO_STYLES[clasif] : ''}`}>
                            {clasif ? SEMAFORO_LABELS[clasif] : '—'}
                          </span>
                        ) : (
                          <div className="flex gap-1.5 flex-wrap">
                            {(['verde', 'amarillo', 'rojo'] as Semaforo[]).map(s => (
                              <button
                                key={s}
                                onClick={() => clasificar(kpi.id, s)}
                                className={`px-2 py-1 rounded-lg border text-xs font-semibold transition-all duration-150
                                  ${clasif === s
                                    ? SEMAFORO_STYLES[s]
                                    : 'border-gray-200 bg-white text-gray-500 hover:border-gray-400'
                                  }`}
                              >
                                {SEMAFORO_LABELS[s]}
                              </button>
                            ))}
                          </div>
                        )}
                        {fb === false && (
                          <p className="text-xs text-lvogs-rojo mt-1">Revisá — clasificación incorrecta</p>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {!completado && (
            <button
              onClick={verificar}
              disabled={!todosClasificados}
              className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Verificar clasificación →
            </button>
          )}

          {completado && (
            <div className="rounded-xl border-2 border-lvogs-tierra bg-amber-50 p-4">
              <p className="font-semibold text-gray-800">
                ✓ Clasificación correcta — +15 XP
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Identificaste correctamente los indicadores críticos de El Porvenir.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona3" momentoId="m2" contexto="tablero" minimizable />
      </div>
    </ZonaLayout>
  )
}
```

- [ ] **Paso 2: Verificar TypeScript**

```bash
cd "F:/LABORATIRO VIRTUAL GANADERIA 2.0/frontend" && npx tsc --noEmit
```

---

## Task 8 — `Momento3Conceptual.tsx`

**Files:**
- Create: `src/pages/zona3/Momento3Conceptual.tsx`

- [ ] **Paso 1: Crear el componente**

```tsx
// src/pages/zona3/Momento3Conceptual.tsx
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useCuestionarioZ3M3 from './hooks/useCuestionarioZ3M3'

export default function Momento3Conceptual() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)
  const yaCompletado = progreso?.zonas?.zona3?.momentosCompletados?.includes('m3') ?? false

  const { preguntas, respuestas, completado, enviado, puntaje, xpGanado, responder, enviar } =
    useCuestionarioZ3M3(yaCompletado)

  const respondidas = Object.values(respuestas).filter(r => r !== '').length

  useEffect(() => {
    if (enviado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: xpGanado, motivo: `Conceptos analíticos: ${puntaje}/5` })
      completarMomento('zona3', 'm3')
    }
  }, [enviado, yaCompletado, xpGanado, puntaje, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona3"
      momentoActual="m3"
      puedeAvanzar={enviado}
      onAnterior={() => navigate('/aprendiz/zona3/m2')}
      onSiguiente={() => navigate('/aprendiz/zona3/m4')}
    >
      <div className="space-y-4">
        <div className="rounded-xl bg-gradient-to-br from-lvogs-tierra to-yellow-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 3 — Evaluación
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            CONCEPTOS: INDICADORES GANADEROS
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Antes de calcular, necesitás entender qué significa cada indicador.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-6">
          <div className="card p-6 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Pregunta {respondidas} de {preguntas.length}
                </span>
                {enviado && (
                  <span className={`text-sm font-semibold ${puntaje >= 3 ? 'text-lvogs-tierra' : 'text-lvogs-rojo'}`}>
                    {puntaje}/{preguntas.length} correctas
                  </span>
                )}
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1.5">
                <div
                  className="bg-lvogs-tierra h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${(respondidas / preguntas.length) * 100}%` }}
                />
              </div>
            </div>

            {preguntas.map((pregunta, idx) => (
              <div key={pregunta.id} className={idx > 0 ? 'border-t border-gray-100 pt-6' : ''}>
                <p className="font-semibold text-gray-800 mb-3 leading-snug">
                  {idx + 1}. {pregunta.texto}
                </p>
                <div className="space-y-2">
                  {pregunta.opciones.map(opcion => {
                    const elegida    = respuestas[pregunta.id] === opcion
                    const esCorrecta = opcion === pregunta.correcta
                    let estilo = 'border-gray-200 bg-white hover:border-lvogs-tierra hover:bg-amber-50'
                    if (!enviado && elegida) estilo = 'border-lvogs-tierra bg-amber-50'
                    else if (enviado && esCorrecta) estilo = 'border-lvogs-tierra bg-amber-50 cursor-default'
                    else if (enviado && elegida && !esCorrecta) estilo = 'border-lvogs-rojo bg-red-50 cursor-default'
                    else if (enviado) estilo = 'border-gray-100 bg-gray-50 opacity-60 cursor-default'
                    return (
                      <button
                        key={opcion}
                        onClick={() => responder(pregunta.id, opcion)}
                        disabled={enviado}
                        className={`w-full text-left text-sm border-2 rounded-xl px-4 py-2.5
                                    transition-all duration-150 flex items-center justify-between ${estilo}`}
                      >
                        <span>{opcion}</span>
                        {enviado && esCorrecta && <span className="text-lvogs-tierra font-bold ml-2">✓</span>}
                        {enviado && elegida && !esCorrecta && <span className="text-lvogs-rojo font-bold ml-2">✗</span>}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}

            {completado && !enviado && (
              <button onClick={enviar} className="btn-primary w-full" style={{ background: 'var(--lvogs-tierra)' }}>
                Ver resultados →
              </button>
            )}

            {enviado && (
              <div className={`rounded-xl border-2 p-4 ${puntaje >= 3 ? 'border-lvogs-tierra bg-amber-50' : 'border-yellow-300 bg-yellow-50'}`}>
                <p className="font-semibold text-gray-800 mb-1">
                  {puntaje} / {preguntas.length} correctas — +{xpGanado} XP
                </p>
                <p className="text-sm text-lvogs-gris">
                  {puntaje === preguntas.length ? '¡Perfecto! Dominas los conceptos analíticos.'
                    : puntaje >= 3 ? '¡Bien! Repasá el video si querés reforzar.'
                    : 'Mirá los videos de apoyo antes de continuar.'}
                </p>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-gray-700 flex items-center gap-2">📹 Videos de apoyo</h3>
            <VideoPlayer zonaId="zona3" momento="m3" numero={1}
              titulo="Indicadores ganaderos: qué son y cómo se calculan"
              descripcion="Guía práctica para interpretar KPIs en campo" />
            <VideoPlayer zonaId="zona3" momento="m3" numero={2}
              titulo="IEP, natalidad y mortalidad explicados"
              descripcion="Los tres indicadores reproductivos clave del hato" />
          </div>
        </div>
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona3" momentoId="m3"
          contexto={enviado ? (puntaje >= 3 ? 'cuestionario_correcto' : 'cuestionario_error') : 'inventario'}
          minimizable />
      </div>
    </ZonaLayout>
  )
}
```

- [ ] **Paso 2: Verificar TypeScript**

```bash
cd "F:/LABORATIRO VIRTUAL GANADERIA 2.0/frontend" && npx tsc --noEmit
```

---

## Task 9 — `Momento4Procedimental.tsx`

**Files:**
- Create: `src/pages/zona3/Momento4Procedimental.tsx`

- [ ] **Paso 1: Crear el componente**

```tsx
// src/pages/zona3/Momento4Procedimental.tsx
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useCalculadoraZ3M4 from './hooks/useCalculadoraZ3M4'

const METAS = [
  { id: 'lecheVaca',  label: 'Producción leche/vaca/día', unidad: 'L/vaca/día', meta: 6,   op: '>=' },
  { id: 'gdp',        label: 'Ganancia diaria de peso',   unidad: 'kg/día',     meta: 0.5, op: '>=' },
  { id: 'natalidad',  label: 'Tasa de natalidad',         unidad: '%',          meta: 75,  op: '>=' },
  { id: 'mortalidad', label: 'Tasa de mortalidad',        unidad: '%',          meta: 3,   op: '<=' },
]

function semaforo(id: string, val: number) {
  if (id === 'mortalidad') return val <= 3 ? 'verde' : val <= 6 ? 'amarillo' : 'rojo'
  const metas: Record<string, [number, number]> = {
    lecheVaca: [6, 4.5], gdp: [0.5, 0.35], natalidad: [75, 60],
  }
  const [ok, warn] = metas[id] ?? [1, 0.5]
  return val >= ok ? 'verde' : val >= warn ? 'amarillo' : 'rojo'
}

const SEMAFORO_COLOR = { verde: 'text-sena-verde', amarillo: 'text-yellow-600', rojo: 'text-lvogs-rojo' }

export default function Momento4Procedimental() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)
  const yaCompletado = progreso?.zonas?.zona3?.momentosCompletados?.includes('m4') ?? false

  const { inputs, valores, resultados, calculado, completado, puedeCalcular, setValor, calcular } =
    useCalculadoraZ3M4(yaCompletado)

  useEffect(() => {
    if (completado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: 20, motivo: 'KPIs de El Porvenir calculados' })
      completarMomento('zona3', 'm4')
    }
  }, [completado, yaCompletado, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona3"
      momentoActual="m4"
      puedeAvanzar={completado}
      onAnterior={() => navigate('/aprendiz/zona3/m3')}
      onSiguiente={() => navigate('/aprendiz/zona3/m5')}
    >
      <div className="space-y-6">
        <div className="space-y-4">
          <div className="rounded-xl bg-gradient-to-br from-lvogs-tierra to-yellow-800 p-6 text-white">
            <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
              RAP 3 — Evaluación
            </span>
            <h1 className="text-2xl font-bold tracking-tight mb-2">
              PROCEDIMENTAL: CALCULADORA DE KPIs
            </h1>
            <p className="text-sm text-white/80 leading-relaxed">
              Ingresá los datos crudos de El Porvenir para calcular automáticamente
              los indicadores productivos y compararlos con las metas.
            </p>
          </div>
          <VideoPlayer zonaId="zona3" momento="m4" numero={1} tipo="animacion"
            titulo="Demo: cómo usar la calculadora de KPIs"
            descripcion="Cómo ingresar datos y leer los resultados" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card p-6 space-y-4">
            <h2 className="font-semibold text-gray-800">📋 Datos de entrada</h2>
            {inputs.map(inp => (
              <div key={inp.id} className="flex items-center gap-3">
                <label className="flex-1 text-sm text-gray-700">
                  {inp.label}
                  <span className="text-xs text-lvogs-gris ml-1">({inp.unidad})</span>
                </label>
                <input
                  type="number"
                  min="0"
                  value={valores[inp.id] || ''}
                  onChange={e => setValor(inp.id, Number(e.target.value))}
                  disabled={calculado}
                  placeholder={String(inp.ejemplo)}
                  className="w-28 text-right input py-1.5 text-sm disabled:opacity-60 disabled:cursor-default"
                />
              </div>
            ))}
            {!calculado && (
              <button
                onClick={calcular}
                disabled={!puedeCalcular}
                className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed mt-2"
                style={{ background: puedeCalcular ? 'var(--lvogs-tierra)' : undefined }}
              >
                Calcular indicadores →
              </button>
            )}
          </div>

          <div className="card p-6 space-y-4">
            <h2 className="font-semibold text-gray-800">📊 Resultados</h2>
            {!resultados ? (
              <p className="text-sm text-lvogs-gris text-center py-8">
                Ingresá los datos y presioná "Calcular" para ver los resultados.
              </p>
            ) : (
              <div className="space-y-3">
                {METAS.map(m => {
                  const val = resultados[m.id as keyof typeof resultados]
                  const sem = semaforo(m.id, val)
                  return (
                    <div key={m.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                      <div>
                        <p className="text-sm font-medium text-gray-800">{m.label}</p>
                        <p className="text-xs text-lvogs-gris">Meta: {m.op} {m.meta} {m.unidad}</p>
                      </div>
                      <div className="text-right">
                        <p className={`text-lg font-bold ${SEMAFORO_COLOR[sem]}`}>
                          {val.toFixed(2)}
                        </p>
                        <p className="text-xs text-lvogs-gris">{m.unidad}</p>
                      </div>
                    </div>
                  )
                })}
                {completado && (
                  <div className="rounded-xl border-2 border-lvogs-tierra bg-amber-50 p-3 text-center">
                    <p className="text-sm font-semibold text-gray-800">✓ +20 XP — KPIs calculados</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona3" momentoId="m4" contexto="simulador_inicio" minimizable />
      </div>
    </ZonaLayout>
  )
}
```

- [ ] **Paso 2: Verificar TypeScript**

```bash
cd "F:/LABORATIRO VIRTUAL GANADERIA 2.0/frontend" && npx tsc --noEmit
```

---

## Task 10 — `Momento5Decisiones.tsx`

**Files:**
- Create: `src/pages/zona3/Momento5Decisiones.tsx`

- [ ] **Paso 1: Crear el componente**

```tsx
// src/pages/zona3/Momento5Decisiones.tsx
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useDecisionesZ3M5 from './hooks/useDecisionesZ3M5'

export default function Momento5Decisiones() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)
  const yaCompletado = progreso?.zonas?.zona3?.momentosCompletados?.includes('m5') ?? false

  const {
    escenario, escenarioIdx, totalEscenarios,
    opcionElegida, feedback, xpTotal, xpPorEscenario,
    completado, elegir, continuar, reintentar,
  } = useDecisionesZ3M5(yaCompletado)

  useEffect(() => {
    if (completado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: xpTotal, motivo: `Interpretación analítica: ${xpTotal} XP` })
      completarMomento('zona3', 'm5')
    }
  }, [completado, yaCompletado, xpTotal, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona3"
      momentoActual="m5"
      puedeAvanzar={completado}
      onAnterior={() => navigate('/aprendiz/zona3/m4')}
      onSiguiente={() => navigate('/aprendiz/zona3/m6')}
    >
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="rounded-xl bg-gradient-to-br from-lvogs-tierra to-yellow-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 3 — Evaluación
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            DECISIONES: INTERPRETACIÓN ANALÍTICA
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Leer datos es solo el primer paso. Interpretarlos con criterio técnico
            es lo que distingue a un gestor ganadero.
          </p>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1.5 text-lvogs-gris">
            <span>Escenario {escenarioIdx + 1} de {totalEscenarios}</span>
            <span>{xpTotal} XP acumulados</span>
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full">
            <div
              className="h-1.5 bg-lvogs-tierra rounded-full transition-all duration-500"
              style={{ width: `${((escenarioIdx + (completado ? 1 : 0)) / totalEscenarios) * 100}%` }}
            />
          </div>
        </div>

        {!completado && (
          <div className="card p-6 space-y-5">
            <div>
              <h2 className="font-semibold text-gray-800 text-lg mb-2">
                📋 {escenario.titulo}
              </h2>
              <p className="text-gray-600 leading-relaxed text-sm">{escenario.contexto}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-lvogs-gris uppercase mb-3">¿Cuál es tu interpretación?</p>
              <div className="space-y-2">
                {escenario.opciones.map(op => {
                  const elegida       = opcionElegida === op.id
                  const deshabilitada = feedback !== null && !elegida
                  let estilo = 'border-gray-200 bg-white hover:border-lvogs-tierra hover:bg-amber-50'
                  if (feedback === 'incorrecto' && elegida) estilo = 'border-lvogs-rojo bg-red-50 cursor-default'
                  else if (feedback === 'correcto' && elegida) estilo = 'border-lvogs-tierra bg-amber-50 cursor-default'
                  else if (deshabilitada) estilo = 'border-gray-100 bg-gray-50 opacity-50 cursor-default'
                  return (
                    <button
                      key={op.id}
                      onClick={() => elegir(op.id)}
                      disabled={feedback !== null}
                      className={`w-full text-left text-sm border-2 rounded-xl px-4 py-3
                                  transition-all duration-150 leading-snug ${estilo}`}
                    >
                      {op.texto}
                    </button>
                  )
                })}
              </div>
            </div>

            {feedback === 'incorrecto' && (
              <div className="space-y-3">
                <p className="text-sm text-lvogs-rojo">
                  Esa interpretación no es la más precisa técnicamente. Revisá el contexto e intentá de nuevo.
                </p>
                <button onClick={reintentar} className="btn-secondary w-full">Intentar de nuevo</button>
              </div>
            )}

            {feedback === 'correcto' && (
              <div className="space-y-3">
                <p className="text-sm text-lvogs-tierra font-medium">
                  ✓ +{xpPorEscenario[escenarioIdx]} XP — Interpretación correcta
                </p>
                <button
                  onClick={continuar}
                  className="btn-primary w-full"
                  style={{ background: 'var(--lvogs-tierra)' }}
                >
                  {escenarioIdx < totalEscenarios - 1 ? 'Siguiente escenario →' : 'Ver resultado final →'}
                </button>
              </div>
            )}
          </div>
        )}

        {completado && (
          <div className="card p-6 text-center space-y-2">
            <p className="text-lg font-semibold text-gray-800">✓ Interpretación analítica completada</p>
            <p className="text-sm text-lvogs-gris">Total: {xpTotal} XP — Presioná Siguiente para continuar.</p>
          </div>
        )}
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona3"
          momentoId="m5"
          contexto={feedback === 'correcto' ? escenario.chigiuCorrecto : feedback === 'incorrecto' ? escenario.chigiuError : 'decision1_a'}
          minimizable
        />
      </div>
    </ZonaLayout>
  )
}
```

- [ ] **Paso 2: Verificar TypeScript**

```bash
cd "F:/LABORATIRO VIRTUAL GANADERIA 2.0/frontend" && npx tsc --noEmit
```

---

## Task 11 — `Momento6Evidencia.tsx`

**Files:**
- Create: `src/pages/zona3/Momento6Evidencia.tsx`

- [ ] **Paso 1: Crear el componente**

```tsx
// src/pages/zona3/Momento6Evidencia.tsx
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useEvidenciaZ3M6 from './hooks/useEvidenciaZ3M6'

export default function Momento6Evidencia() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento, guardarDecisionNarrativa } = useProgreso()
  const registrado = useRef(false)
  const yaCompletado = progreso?.zonas?.zona3?.momentosCompletados?.includes('m6') ?? false

  const {
    hallazgos, setHallazgos,
    indicadorCritico, setIndicadorCritico,
    tendencia, setTendencia,
    recomendaciones, setRecomendaciones,
    valido, enviado, enviar,
  } = useEvidenciaZ3M6(yaCompletado)

  useEffect(() => {
    if (enviado && !registrado.current && !yaCompletado) {
      registrado.current = true
      guardarDecisionNarrativa('m6', JSON.stringify({ hallazgos, indicadorCritico, tendencia, recomendaciones }))
      agregarXP({ cantidad: 20, motivo: 'Informe analítico de El Porvenir entregado' })
      completarMomento('zona3', 'm6')
    }
  }, [enviado, yaCompletado, hallazgos, indicadorCritico, tendencia, recomendaciones,
      guardarDecisionNarrativa, agregarXP, completarMomento])

  const textCampos = [
    { key: 'hallazgos',        label: 'Hallazgos principales',         rows: 3, placeholder: 'Describí los principales problemas que encontraste en los KPIs de El Porvenir...', value: hallazgos,        setter: setHallazgos },
    { key: 'indicadorCritico', label: 'Indicador más crítico y por qué', rows: 3, placeholder: 'Identificá el indicador que más urgentemente necesita atención y explicá por qué...', value: indicadorCritico, setter: setIndicadorCritico },
    { key: 'recomendaciones',  label: 'Recomendaciones',                rows: 4, placeholder: 'Proponé acciones concretas para mejorar los indicadores críticos de El Porvenir...', value: recomendaciones,  setter: setRecomendaciones },
  ]

  return (
    <ZonaLayout
      zonaId="zona3"
      momentoActual="m6"
      puedeAvanzar={enviado}
      onAnterior={() => navigate('/aprendiz/zona3/m5')}
      onSiguiente={() => navigate('/aprendiz/zona3/m7')}
    >
      <div className="space-y-6">
        <div className="rounded-xl bg-gradient-to-br from-lvogs-tierra to-yellow-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 3 — Evaluación
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            EVIDENCIA: INFORME ANALÍTICO
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Redactá tu informe de análisis de El Porvenir.
            Este documento quedará registrado en tu Plan Integral.
          </p>
        </div>

        <div className="card p-6 space-y-5">
          <h2 className="font-semibold text-gray-800">📊 Informe de análisis</h2>

          {textCampos.map(campo => (
            <div key={campo.key}>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                {campo.label} <span className="text-lvogs-rojo">*</span>
              </label>
              <textarea
                rows={campo.rows}
                placeholder={campo.placeholder}
                value={campo.value}
                onChange={e => campo.setter(e.target.value)}
                disabled={enviado}
                className="input resize-none disabled:opacity-60 disabled:cursor-default"
              />
              {!enviado && campo.value.length > 0 && campo.value.length < 30 && (
                <p className="text-xs text-lvogs-tierra mt-1">
                  Mínimo 30 caracteres ({campo.value.length}/30)
                </p>
              )}
            </div>
          ))}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Tendencia general <span className="text-lvogs-rojo">*</span>
            </label>
            <div className="flex gap-3 flex-wrap">
              {['mejorando', 'estable', 'deteriorando'].map(t => (
                <button
                  key={t}
                  onClick={() => !enviado && setTendencia(t)}
                  disabled={enviado}
                  className={`px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all duration-150 capitalize
                    ${tendencia === t
                      ? 'border-lvogs-tierra bg-amber-50 text-lvogs-tierra'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-lvogs-tierra'
                    } disabled:cursor-default`}
                >
                  {t === 'mejorando' ? '📈' : t === 'estable' ? '📊' : '📉'} {t}
                </button>
              ))}
            </div>
          </div>

          {!enviado && (
            <button
              onClick={enviar}
              disabled={!valido}
              className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ background: valido ? 'var(--lvogs-tierra)' : undefined }}
            >
              Entregar informe →
            </button>
          )}
        </div>

        {enviado && (
          <div className="rounded-xl border-2 border-lvogs-tierra bg-amber-50 p-6 space-y-2">
            <p className="font-semibold text-gray-800">✓ Informe analítico entregado — +20 XP</p>
            <p className="text-sm text-gray-600 leading-relaxed">
              Tu análisis quedó guardado en el Plan Integral.
              Presioná Siguiente para ver tu retroalimentación.
            </p>
          </div>
        )}
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona3" momentoId="m6" contexto="evidencia_lista" minimizable />
      </div>
    </ZonaLayout>
  )
}
```

- [ ] **Paso 2: Verificar TypeScript**

```bash
cd "F:/LABORATIRO VIRTUAL GANADERIA 2.0/frontend" && npx tsc --noEmit
```

---

## Task 12 — `Momento7Retroalimentacion.tsx`

**Files:**
- Create: `src/pages/zona3/Momento7Retroalimentacion.tsx`

- [ ] **Paso 1: Crear el componente**

```tsx
// src/pages/zona3/Momento7Retroalimentacion.tsx
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'

const FEEDBACK_PERFIL: Record<string, string> = {
  observador:  'Tu ojo analítico es tu mayor activo. Leer datos con precisión te permitió tomar decisiones fundamentadas en evidencia real.',
  comunicador: 'Tu capacidad de contextualizar los datos marcó la diferencia. Los números cobran sentido cuando se explican con claridad y propósito.',
}

export default function Momento7Retroalimentacion() {
  const navigate   = useNavigate()
  const { progreso, xpTotal, agregarXP, completarMomento, desbloquearInsignia, decisionesNarrativas } = useProgreso()
  const registrado = useRef(false)
  const [checked, setChecked] = useState(false)
  const yaCompletado = progreso?.zonas?.zona3?.momentosCompletados?.includes('m7') ?? false

  const perfilAprendiz = decisionesNarrativas.m1
  const textoPerfil = perfilAprendiz
    ? (FEEDBACK_PERFIL[perfilAprendiz] ?? 'Has completado el análisis de El Porvenir con rigor técnico.')
    : 'Has completado el análisis de El Porvenir con rigor técnico.'

  useEffect(() => {
    if (!yaCompletado && !registrado.current) {
      registrado.current = true
      desbloquearInsignia('ojo_analitico')
      agregarXP({ cantidad: 15, motivo: 'Zona 3 completada' })
      completarMomento('zona3', 'm7')
    }
  }, [yaCompletado, desbloquearInsignia, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona3"
      momentoActual="m7"
      puedeAvanzar={checked}
      onAnterior={() => navigate('/aprendiz/zona3/m6')}
      onSiguiente={() => navigate('/aprendiz')}
    >
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="rounded-xl bg-gradient-to-br from-lvogs-tierra to-yellow-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 3 — Evaluación
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            RETROALIMENTACIÓN: ZONA 3 COMPLETADA
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Has completado el análisis de indicadores de El Porvenir.
          </p>
        </div>

        <div className="card p-6 space-y-3">
          <h2 className="font-semibold text-gray-800 text-lg">🏆 Zona 3 — Analítica completada</h2>
          <p className="text-sm text-lvogs-gris">{xpTotal} XP acumulados en esta sesión</p>
          <div className="flex flex-wrap gap-2">
            {['M1', 'M2', 'M3', 'M4', 'M5', 'M6'].map(m => (
              <span key={m} className="badge bg-amber-100 text-lvogs-tierra">✓ {m}</span>
            ))}
          </div>
        </div>

        <div className="card p-6 space-y-3">
          <h2 className="font-semibold text-gray-800">🔍 Tu perfil analítico</h2>
          {perfilAprendiz && (
            <span className="badge bg-amber-100 text-lvogs-tierra capitalize">{perfilAprendiz}</span>
          )}
          <p className="text-sm text-gray-700 leading-relaxed">{textoPerfil}</p>
        </div>

        <div className="card p-6 space-y-3 border-2 border-yellow-300 bg-yellow-50">
          <h2 className="font-semibold text-gray-800">🎖 Insignia desbloqueada</h2>
          <p className="font-semibold text-gray-800">Ojo Analítico</p>
          <p className="text-sm text-gray-600">
            Has demostrado capacidad para leer, calcular e interpretar indicadores
            ganaderos reales con criterio técnico.
          </p>
        </div>

        <div className="card p-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={checked}
              onChange={e => setChecked(e.target.checked)}
              className="w-4 h-4 accent-lvogs-tierra"
            />
            <span className="text-sm text-gray-700">
              He revisado mi informe y estoy listo para continuar
            </span>
          </label>
        </div>
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona3" momentoId="m7" contexto="cierre" minimizable />
      </div>
    </ZonaLayout>
  )
}
```

- [ ] **Paso 2: Verificar TypeScript**

```bash
cd "F:/LABORATIRO VIRTUAL GANADERIA 2.0/frontend" && npx tsc --noEmit
```

---

## Task 13 — `Zona3Router.tsx`

**Files:**
- Create: `src/pages/zona3/Zona3Router.tsx`

- [ ] **Paso 1: Crear el router**

```tsx
// src/pages/zona3/Zona3Router.tsx
import { Routes, Route, Navigate } from 'react-router-dom'
import Momento1Activacion        from './Momento1Activacion'
import Momento2Contextualizacion from './Momento2Contextualizacion'
import Momento3Conceptual        from './Momento3Conceptual'
import Momento4Procedimental     from './Momento4Procedimental'
import Momento5Decisiones        from './Momento5Decisiones'
import Momento6Evidencia         from './Momento6Evidencia'
import Momento7Retroalimentacion from './Momento7Retroalimentacion'

export default function Zona3Router() {
  return (
    <Routes>
      <Route index element={<Navigate to="m1" replace />} />
      <Route path="m1" element={<Momento1Activacion />} />
      <Route path="m2" element={<Momento2Contextualizacion />} />
      <Route path="m3" element={<Momento3Conceptual />} />
      <Route path="m4" element={<Momento4Procedimental />} />
      <Route path="m5" element={<Momento5Decisiones />} />
      <Route path="m6" element={<Momento6Evidencia />} />
      <Route path="m7" element={<Momento7Retroalimentacion />} />
    </Routes>
  )
}
```

- [ ] **Paso 2: Verificar TypeScript**

```bash
cd "F:/LABORATIRO VIRTUAL GANADERIA 2.0/frontend" && npx tsc --noEmit
```

---

## Task 14 — Actualizar `RutaAprendiz.tsx`

**Files:**
- Modify: `src/pages/aprendiz/RutaAprendiz.tsx`

- [ ] **Paso 1: Reemplazar el archivo**

Sustituir el import de zona3 (placeholder) y habilitar zona3 en el dashboard:

```tsx
// src/pages/aprendiz/RutaAprendiz.tsx
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { useProgreso } from '@/context/ProgresoContext'
import Zona1Router from '@/pages/zona1/Zona1Router'
import Zona2Router from '@/pages/zona2/Zona2Router'
import Zona3Router from '@/pages/zona3/Zona3Router'

function Dashboard() {
  const { usuario } = useAuth()
  const { xpTotal, nivel, insignias } = useProgreso()
  const navigate = useNavigate()

  const zonas = [
    { id: 'zona1', num: 1, nombre: 'Línea Base',   emoji: '🔍', rap: 'RAP 1 — Diagnóstico',   disponible: true  },
    { id: 'zona2', num: 2, nombre: 'Planeación',   emoji: '📋', rap: 'RAP 2 — Planeación',    disponible: true  },
    { id: 'zona3', num: 3, nombre: 'Analítica',    emoji: '📊', rap: 'RAP 3 — Evaluación',    disponible: true  },
    { id: 'zona4', num: 4, nombre: 'Mejoramiento', emoji: '🔧', rap: 'RAP 4 — Correctivos',   disponible: false },
  ]

  return (
    <div className="min-h-screen bg-lvogs-bg">
      <header className="bg-sena-verde text-white px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🐄</span>
            <div>
              <h1 className="font-semibold text-sm">LVOGS</h1>
              <p className="text-xs opacity-75">Laboratorio Virtual Ganadero</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="xp-counter">⭐ {xpTotal} XP</div>
            <div className="text-right">
              <p className="text-sm font-medium">{usuario?.nombres} {usuario?.apellidos}</p>
              <p className="text-xs opacity-75 capitalize">{nivel}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800">Bienvenido, {usuario?.nombres} 👋</h2>
          <p className="text-sm text-lvogs-gris mt-1">
            Finca "El Porvenir" te espera. Selecciona una zona para comenzar tu misión.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {zonas.map(z => (
            <div
              key={z.id}
              className={`card p-5 transition-all duration-200 ${
                z.disponible ? 'card-hover border-sena-verde-medio' : 'opacity-50 cursor-not-allowed'
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl">{z.emoji}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="badge badge-verde">Zona {z.num}</span>
                    {!z.disponible && <span className="badge bg-gray-100 text-gray-500">🔒 Bloqueada</span>}
                  </div>
                  <h3 className="font-semibold text-gray-800 text-sm">{z.nombre}</h3>
                  <p className="text-xs text-lvogs-gris mt-0.5">{z.rap}</p>
                </div>
              </div>
              {z.disponible && (
                <button
                  onClick={() => navigate(`/aprendiz/${z.id}`)}
                  className="btn-primary w-full mt-4 text-xs py-2"
                >
                  Iniciar zona →
                </button>
              )}
            </div>
          ))}
        </div>

        {insignias.length > 0 && (
          <div className="card p-5">
            <h3 className="font-semibold text-sm text-gray-800 mb-3">
              Tus insignias ({insignias.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {insignias.map(i => (
                <span key={i} className="badge badge-verde capitalize">
                  🏅 {i.replace(/_/g, ' ')}
                </span>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default function RutaAprendiz() {
  return (
    <Routes>
      <Route index element={<Dashboard />} />
      <Route path="zona1/*" element={<Zona1Router />} />
      <Route path="zona2/*" element={<Zona2Router />} />
      <Route path="zona3/*" element={<Zona3Router />} />
      <Route path="zona4/*" element={<div className="p-8 text-center text-lvogs-gris">Zona 4 — En construcción (Sprint 8)</div>} />
      <Route path="*" element={<Navigate to="/aprendiz" replace />} />
    </Routes>
  )
}
```

- [ ] **Paso 2: Verificar TypeScript final completo**

```bash
cd "F:/LABORATIRO VIRTUAL GANADERIA 2.0/frontend" && npx tsc --noEmit
```
Esperado: sin output.

---

## Task 15 — Verificación visual

- [ ] **Paso 1: Verificar M1 y M2**

Navegar a `http://localhost:5176/aprendiz/zona3/m1` y `m2`.
- M1: banner tierra, card de perfil (si viene de Z1), VideoPlayer, "+10 XP" al reproducir
- M2: tabla de 6 KPIs con selectores verde/amarillo/rojo, botón "Verificar"

- [ ] **Paso 2: Verificar M3 y M4**

Navegar a `m3` y `m4`.
- M3: quiz 5 preguntas, colores tierra, videos de apoyo
- M4: dos columnas — inputs numéricos a la izquierda, resultados con semáforo a la derecha

- [ ] **Paso 3: Verificar M5, M6 y M7**

Navegar a `m5`, `m6` y `m7`.
- M5: 3 escenarios secuenciales con feedback inmediato
- M6: formulario con 3 textareas + selector de tendencia, botón tierra
- M7: toast "+15 XP", badges M1–M6, insignia "Ojo Analítico" con borde amarillo

- [ ] **Paso 4: Verificar dashboard**

Navegar a `http://localhost:5176/aprendiz`.
- Zona 3 debe aparecer disponible (sin candado) con botón "Iniciar zona →"
