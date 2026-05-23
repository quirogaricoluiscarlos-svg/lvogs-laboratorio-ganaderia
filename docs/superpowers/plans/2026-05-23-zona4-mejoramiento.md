# Zona 4 — Mejoramiento (RAP 4) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implementar Zona 4 completa (7 momentos + router) sobre mejoramiento continuo y plan de acción correctiva (PACA) ganadero.

**Architecture:** Mismo patrón que Zonas 1-3 — ZonaLayout + ProgresoContext + un hook por momento complejo. Color `purple-600`, insignia `maestro_mejora`. 14 archivos nuevos + modificar RutaAprendiz.

**Tech Stack:** React 18, TypeScript, Tailwind CSS, React Router v6. Sin dependencias nuevas.

---

## Task 1 — Hook `useCausasZ4M2`

**Files:**
- Create: `src/pages/zona4/hooks/useCausasZ4M2.ts`

- [ ] **Paso 1: Crear el hook**

```typescript
// src/pages/zona4/hooks/useCausasZ4M2.ts
import { useState, useCallback } from 'react'

export type CategoriaRaiz = 'nutricional' | 'reproductivo' | 'sanitario' | 'de manejo'

export const PROBLEMAS_CAUSAS = [
  { id: 'leche',     problema: 'Baja producción de leche',          valor: '4.2 L/vaca/día', correcta: 'nutricional'   as CategoriaRaiz },
  { id: 'iep',       problema: 'Intervalo entre partos elevado',    valor: '420 días',       correcta: 'reproductivo'  as CategoriaRaiz },
  { id: 'mortalidad',problema: 'Alta tasa de mortalidad',           valor: '8%',             correcta: 'sanitario'     as CategoriaRaiz },
  { id: 'gdp',       problema: 'Baja ganancia diaria de peso',      valor: '0.35 kg/día',    correcta: 'nutricional'   as CategoriaRaiz },
  { id: 'cc',        problema: 'Condición corporal baja',           valor: '2.4/5',          correcta: 'nutricional'   as CategoriaRaiz },
] as const

const CATEGORIAS: CategoriaRaiz[] = ['nutricional', 'reproductivo', 'sanitario', 'de manejo']

export { CATEGORIAS }

export default function useCausasZ4M2(yaCompletado = false) {
  const [clasificaciones, setClasificaciones] = useState<Record<string, CategoriaRaiz | null>>(
    Object.fromEntries(PROBLEMAS_CAUSAS.map(p => [p.id, yaCompletado ? p.correcta : null]))
  )
  const [feedback, setFeedback] = useState<Record<string, boolean | null>>(
    Object.fromEntries(PROBLEMAS_CAUSAS.map(p => [p.id, yaCompletado ? true : null]))
  )
  const [completado, setCompletado] = useState(yaCompletado)

  const todosClasificados = PROBLEMAS_CAUSAS.every(p => clasificaciones[p.id] !== null)

  const clasificar = useCallback((id: string, categoria: CategoriaRaiz) => {
    if (completado) return
    setClasificaciones(prev => ({ ...prev, [id]: categoria }))
    setFeedback(prev => ({ ...prev, [id]: null }))
  }, [completado])

  const verificar = useCallback(() => {
    const nuevoFeedback: Record<string, boolean> = {}
    let todosCorrectos = true
    PROBLEMAS_CAUSAS.forEach(p => {
      const correcto = clasificaciones[p.id] === p.correcta
      nuevoFeedback[p.id] = correcto
      if (!correcto) todosCorrectos = false
    })
    setFeedback(nuevoFeedback)
    if (todosCorrectos) setCompletado(true)
  }, [clasificaciones])

  return { problemas: PROBLEMAS_CAUSAS, categorias: CATEGORIAS, clasificaciones, feedback, completado, todosClasificados, clasificar, verificar }
}
```

- [ ] **Paso 2: Verificar TypeScript**

```bash
cd "F:/LABORATIRO VIRTUAL GANADERIA 2.0/frontend" && npx tsc --noEmit
```
Esperado: sin output.

---

## Task 2 — Hook `useCuestionarioZ4M3`

**Files:**
- Create: `src/pages/zona4/hooks/useCuestionarioZ4M3.ts`

- [ ] **Paso 1: Crear el hook**

```typescript
// src/pages/zona4/hooks/useCuestionarioZ4M3.ts
import { useState } from 'react'

const PREGUNTAS = [
  {
    id: 'p1',
    texto: '¿Cuál es el orden correcto del ciclo PHVA?',
    opciones: [
      'Hacer → Planificar → Actuar → Verificar',
      'Planificar → Hacer → Verificar → Actuar',
      'Planificar → Actuar → Verificar → Hacer',
      'Verificar → Planificar → Hacer → Actuar',
    ],
    correcta: 'Planificar → Hacer → Verificar → Actuar',
  },
  {
    id: 'p2',
    texto: 'Una acción correctiva en El Porvenir es:',
    opciones: [
      'Prevenir un problema que aún no ocurrió',
      'Eliminar la causa de un problema ya detectado',
      'Registrar un problema para análisis posterior',
      'Monitorear un indicador en buen estado',
    ],
    correcta: 'Eliminar la causa de un problema ya detectado',
  },
  {
    id: 'p3',
    texto: 'Para mejorar la condición corporal de las vacas, lo primero es:',
    opciones: [
      'Cambiar de raza ganadera',
      'Aumentar el área de pastoreo',
      'Revisar y ajustar la dieta y suplementación',
      'Reducir la carga animal',
    ],
    correcta: 'Revisar y ajustar la dieta y suplementación',
  },
  {
    id: 'p4',
    texto: 'Un Plan de Acción Correctiva (PACA) debe incluir obligatoriamente:',
    opciones: [
      'Solo la acción y el responsable',
      'Problema, causa raíz, acción, responsable y plazo',
      'El presupuesto detallado de cada acción',
      'Un análisis comparativo con otras fincas',
    ],
    correcta: 'Problema, causa raíz, acción, responsable y plazo',
  },
  {
    id: 'p5',
    texto: '¿Cómo se sabe si una acción correctiva funcionó?',
    opciones: [
      'Cuando el propietario está satisfecho',
      'Cuando el costo baja',
      'Cuando el indicador supera la meta establecida',
      'Cuando pasa el tiempo definido en el plan',
    ],
    correcta: 'Cuando el indicador supera la meta establecida',
  },
] as const

const IDS = PREGUNTAS.map(p => p.id)

export default function useCuestionarioZ4M3(yaCompletado = false) {
  const [respuestas, setRespuestas] = useState<Record<string, string>>(
    yaCompletado
      ? Object.fromEntries(PREGUNTAS.map(p => [p.id, p.correcta]))
      : Object.fromEntries(IDS.map(id => [id, '']))
  )
  const [enviado, setEnviado] = useState(yaCompletado)

  const completado = IDS.every(id => respuestas[id] !== '')
  const puntaje    = enviado ? PREGUNTAS.filter(p => respuestas[p.id] === p.correcta).length : 0
  const xpGanado   = puntaje * 3

  const responder = (preguntaId: string, opcion: string) => {
    if (enviado) return
    setRespuestas(prev => ({ ...prev, [preguntaId]: opcion }))
  }

  const enviar = () => { if (completado && !enviado) setEnviado(true) }

  return { preguntas: PREGUNTAS, respuestas, completado, enviado, puntaje, xpGanado, responder, enviar }
}
```

- [ ] **Paso 2: Verificar TypeScript**

```bash
cd "F:/LABORATIRO VIRTUAL GANADERIA 2.0/frontend" && npx tsc --noEmit
```

---

## Task 3 — Hook `useConstructorZ4M4`

**Files:**
- Create: `src/pages/zona4/hooks/useConstructorZ4M4.ts`

- [ ] **Paso 1: Crear el hook**

```typescript
// src/pages/zona4/hooks/useConstructorZ4M4.ts
import { useState, useCallback } from 'react'

type CampoId = 'accion' | 'plazo' | 'responsable'

interface CampoConfig {
  opciones:  readonly string[]
  correcta:  string
}

interface ProblemaConfig {
  id:     string
  titulo: string
  valor:  string
  campos: Record<CampoId, CampoConfig>
}

export const PROBLEMAS_PACA: readonly ProblemaConfig[] = [
  {
    id: 'leche', titulo: 'Baja producción de leche', valor: '4.2 L/vaca/día (meta: ≥ 6)',
    campos: {
      accion: {
        opciones: [
          'Suplementación energética y mineral para vacas en producción',
          'Aumentar el número de ordeños diarios',
          'Cambiar a raza de alta producción láctea',
        ],
        correcta: 'Suplementación energética y mineral para vacas en producción',
      },
      plazo: {
        opciones: ['1–3 meses', '3–6 meses', '6–12 meses'],
        correcta: '3–6 meses',
      },
      responsable: {
        opciones: ['Don Esteban', 'Técnico veterinario', 'Trabajador de campo'],
        correcta: 'Técnico veterinario',
      },
    },
  },
  {
    id: 'mortalidad', titulo: 'Alta tasa de mortalidad', valor: '8% (meta: ≤ 3%)',
    campos: {
      accion: {
        opciones: [
          'Plan sanitario: vacunación + desparasitación + bioseguridad',
          'Reducir la carga animal en los potreros',
          'Mejorar el agua de bebida',
        ],
        correcta: 'Plan sanitario: vacunación + desparasitación + bioseguridad',
      },
      plazo: {
        opciones: ['1–3 meses', '3–6 meses', '6–12 meses'],
        correcta: '1–3 meses',
      },
      responsable: {
        opciones: ['Don Esteban', 'Trabajador de campo', 'Médico veterinario'],
        correcta: 'Médico veterinario',
      },
    },
  },
  {
    id: 'iep', titulo: 'IEP elevado', valor: '420 días (meta: ≤ 365)',
    campos: {
      accion: {
        opciones: [
          'Añadir más toros al hato',
          'Cambiar de raza a una más prolífica',
          'Protocolo de sincronización reproductiva + manejo nutricional posparto',
        ],
        correcta: 'Protocolo de sincronización reproductiva + manejo nutricional posparto',
      },
      plazo: {
        opciones: ['1–3 meses', '3–6 meses', '6–12 meses'],
        correcta: '3–6 meses',
      },
      responsable: {
        opciones: ['Don Esteban', 'Trabajador de campo', 'Técnico veterinario'],
        correcta: 'Técnico veterinario',
      },
    },
  },
] as const

type Selecciones = Record<string, Record<CampoId, string | null>>
type FeedbackItem = Record<CampoId, boolean | null>
type Feedback = Record<string, FeedbackItem | null>

function initSelecciones(yaCompletado: boolean): Selecciones {
  return Object.fromEntries(
    PROBLEMAS_PACA.map(p => [
      p.id,
      yaCompletado
        ? { accion: p.campos.accion.correcta, plazo: p.campos.plazo.correcta, responsable: p.campos.responsable.correcta }
        : { accion: null, plazo: null, responsable: null },
    ])
  )
}

export default function useConstructorZ4M4(yaCompletado = false) {
  const [selecciones, setSelecciones] = useState<Selecciones>(() => initSelecciones(yaCompletado))
  const [feedback,    setFeedback]    = useState<Feedback>(
    Object.fromEntries(PROBLEMAS_PACA.map(p => [p.id, null]))
  )
  const [completado, setCompletado] = useState(yaCompletado)

  const todosSeleccionados = PROBLEMAS_PACA.every(p => {
    const s = selecciones[p.id]
    return s.accion !== null && s.plazo !== null && s.responsable !== null
  })

  const seleccionar = useCallback((problemaId: string, campo: CampoId, valor: string) => {
    if (completado) return
    setSelecciones(prev => ({ ...prev, [problemaId]: { ...prev[problemaId], [campo]: valor } }))
    setFeedback(prev => {
      const fb = prev[problemaId]
      return { ...prev, [problemaId]: fb ? { ...fb, [campo]: null } : null }
    })
  }, [completado])

  const verificar = useCallback(() => {
    const nuevoFeedback: Feedback = {}
    let todosCorrecto = true
    PROBLEMAS_PACA.forEach(p => {
      const s = selecciones[p.id]
      const fb: FeedbackItem = {
        accion:      s.accion      === p.campos.accion.correcta,
        plazo:       s.plazo       === p.campos.plazo.correcta,
        responsable: s.responsable === p.campos.responsable.correcta,
      }
      nuevoFeedback[p.id] = fb
      if (!fb.accion || !fb.plazo || !fb.responsable) todosCorrecto = false
    })
    setFeedback(nuevoFeedback)
    if (todosCorrecto) setCompletado(true)
  }, [selecciones])

  return { problemas: PROBLEMAS_PACA, selecciones, feedback, completado, todosSeleccionados, seleccionar, verificar }
}
```

- [ ] **Paso 2: Verificar TypeScript**

```bash
cd "F:/LABORATIRO VIRTUAL GANADERIA 2.0/frontend" && npx tsc --noEmit
```

---

## Task 4 — Hook `useDecisionesZ4M5`

**Files:**
- Create: `src/pages/zona4/hooks/useDecisionesZ4M5.ts`

- [ ] **Paso 1: Crear el hook**

```typescript
// src/pages/zona4/hooks/useDecisionesZ4M5.ts
import { useState, useCallback } from 'react'

const ESCENARIOS = [
  {
    id: 'e1',
    titulo: 'Acción sin resultado inmediato',
    contexto: 'Llevas 2 meses con el plan sanitario y la mortalidad bajó del 8% al 6%. Aún está por encima de la meta (≤ 3%). ¿Qué hacés?',
    opciones: [
      { id: 'a', texto: 'Abandonás el plan — no está llegando a la meta' },
      { id: 'b', texto: 'Sostenés el plan y ajustás algún protocolo específico del seguimiento' },
      { id: 'c', texto: 'Acelerás todo el plan al mismo tiempo para lograr la meta más rápido' },
    ],
    correcta: 'b', xp: 15,
    chigiuCorrecto: 'negociacion', chigiuError: 'resistencia',
  },
  {
    id: 'e2',
    titulo: 'Don Esteban quiere detener el plan',
    contexto: 'Don Esteban dice que el plan es muy costoso y quiere pausarlo. La mortalidad bajó a 5% y el plan va por buen camino. ¿Cómo respondés?',
    opciones: [
      { id: 'a', texto: 'Aceptás pausar para no generar conflicto con el propietario' },
      { id: 'b', texto: 'Le explicás que hay que esperar más tiempo sin mostrar datos concretos' },
      { id: 'c', texto: 'Le mostrás que la mortalidad redujo pérdidas económicas y que el costo del plan es menor que no actuar' },
    ],
    correcta: 'c', xp: 15,
    chigiuCorrecto: 'negociacion', chigiuError: 'priorizar',
  },
  {
    id: 'e3',
    titulo: 'Problema imprevisto durante la implementación',
    contexto: 'Aparece un brote de garrapatas mientras implementás el plan nutricional. ¿Cómo priorizás?',
    opciones: [
      { id: 'a', texto: 'Detenés el plan nutricional para atender el brote primero' },
      { id: 'b', texto: 'Atendés el brote en paralelo sin detener el plan nutricional — son acciones independientes' },
      { id: 'c', texto: 'Esperás que el brote se resuelva solo — son problemas menores' },
    ],
    correcta: 'b', xp: 20,
    chigiuCorrecto: 'priorizar', chigiuError: 'resistencia',
  },
] as const

type Feedback = 'correcto' | 'incorrecto' | null

export default function useDecisionesZ4M5(yaCompletado = false) {
  const [escenarioIdx,  setEscenarioIdx]  = useState(yaCompletado ? ESCENARIOS.length - 1 : 0)
  const [opcionElegida, setOpcionElegida] = useState<string | null>(null)
  const [feedback,      setFeedback]      = useState<Feedback>(null)
  const [xpPorEscenario, setXpPorEscenario] = useState<number[]>([])
  const [completado,    setCompletado]    = useState(yaCompletado)

  const escenario       = ESCENARIOS[Math.min(escenarioIdx, ESCENARIOS.length - 1)]
  const totalEscenarios = ESCENARIOS.length
  const xpTotal         = xpPorEscenario.reduce((s, n) => s + n, 0)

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
    xpPorEscenario: ESCENARIOS.map((_, i) => xpPorEscenario[i] ?? ESCENARIOS[i].xp),
    completado, elegir, continuar, reintentar,
  }
}
```

- [ ] **Paso 2: Verificar TypeScript**

```bash
cd "F:/LABORATIRO VIRTUAL GANADERIA 2.0/frontend" && npx tsc --noEmit
```

---

## Task 5 — Hook `useEvidenciaZ4M6`

**Files:**
- Create: `src/pages/zona4/hooks/useEvidenciaZ4M6.ts`

- [ ] **Paso 1: Crear el hook**

```typescript
// src/pages/zona4/hooks/useEvidenciaZ4M6.ts
import { useState } from 'react'

const MIN_LEN = 30

export default function useEvidenciaZ4M6(yaCompletado = false) {
  const pre = yaCompletado ? '(plan completado en sesión anterior)' : ''
  const [problemaPriorizado, setProblemaPriorizado] = useState(pre)
  const [acciones,           setAcciones]           = useState(pre)
  const [indicadores,        setIndicadores]        = useState(pre)
  const [compromisos,        setCompromisos]        = useState(pre)
  const [enviado,            setEnviado]            = useState(yaCompletado)

  const valido =
    problemaPriorizado.length >= MIN_LEN &&
    acciones.length           >= MIN_LEN &&
    indicadores.length        >= MIN_LEN &&
    compromisos.length        >= MIN_LEN

  const enviar = () => { if (valido) setEnviado(true) }

  return {
    problemaPriorizado, setProblemaPriorizado,
    acciones,           setAcciones,
    indicadores,        setIndicadores,
    compromisos,        setCompromisos,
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
- Create: `src/pages/zona4/Momento1Activacion.tsx`

- [ ] **Paso 1: Crear el componente**

```tsx
// src/pages/zona4/Momento1Activacion.tsx
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'

const BIENVENIDA: Record<string, string> = {
  observador:  'Tu metodicidad será clave para identificar causas raíz con precisión. Cada dato de El Porvenir te llevará a una solución concreta.',
  comunicador: 'Tu capacidad de conectar problemas con causas te dará ventaja. Entender el por qué es el primer paso para el cambio real.',
}

export default function Momento1Activacion() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento, decisionesNarrativas } = useProgreso()
  const registrado = useRef(false)
  const yaCompletado = progreso?.zonas?.zona4?.momentosCompletados?.includes('m1') ?? false
  const [videoIniciado, setVideoIniciado] = useState(yaCompletado)

  const perfilM1       = decisionesNarrativas.m1
  const chigiuContexto = perfilM1 === 'observador'  ? 'bienvenida_observador'
                       : perfilM1 === 'comunicador' ? 'bienvenida_comunicador'
                       : 'bienvenida'

  const textoBienvenida = perfilM1
    ? (BIENVENIDA[perfilM1] ?? 'Bienvenido a la Zona de Mejoramiento. Vas a construir el plan de acción de El Porvenir.')
    : 'Bienvenido a la Zona de Mejoramiento. Vas a construir el plan de acción de El Porvenir.'

  useEffect(() => {
    if (videoIniciado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: 10, motivo: 'Mejoramiento continuo ganadero iniciado' })
      completarMomento('zona4', 'm1')
    }
  }, [videoIniciado, yaCompletado, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona4"
      momentoActual="m1"
      puedeAvanzar={videoIniciado}
      onSiguiente={() => navigate('/aprendiz/zona4/m2')}
    >
      <div className="space-y-6 max-w-3xl mx-auto">
        <div className="rounded-xl bg-gradient-to-br from-purple-700 to-purple-900 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 4 — Correctivos
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            MEJORAMIENTO: CONSTRUIMOS EL PLAN DE EL PORVENIR
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Diagnosticaste, planeaste y analizaste. Ahora es momento de actuar.
            El ciclo PHVA cierra con la acción correctiva.
          </p>
        </div>

        {perfilM1 && (
          <div className="card p-5 border-l-4 border-purple-600">
            <p className="text-xs font-semibold text-purple-600 uppercase tracking-wide mb-1">
              Tu perfil: {perfilM1}
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">{textoBienvenida}</p>
          </div>
        )}

        <VideoPlayer
          zonaId="zona4"
          momento="m1"
          numero={1}
          titulo="Mejoramiento continuo en ganadería: el ciclo PHVA"
          descripcion="Cómo transformar el diagnóstico en acciones correctivas concretas"
          onPlay={() => setVideoIniciado(true)}
        />

        {videoIniciado && (
          <div className="card p-4 text-center">
            <span className="text-sm text-purple-600 font-medium">
              ✓ +10 XP — Presioná Siguiente para comenzar el diagnóstico de causas
            </span>
          </div>
        )}
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona4" momentoId="m1" contexto={chigiuContexto} minimizable />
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
- Create: `src/pages/zona4/Momento2Contextualizacion.tsx`

- [ ] **Paso 1: Crear el componente**

```tsx
// src/pages/zona4/Momento2Contextualizacion.tsx
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useCausasZ4M2, { type CategoriaRaiz } from './hooks/useCausasZ4M2'

const CATEGORIA_STYLES: Record<CategoriaRaiz, string> = {
  nutricional:   'bg-amber-100 border-amber-500 text-amber-700',
  reproductivo:  'bg-pink-100 border-pink-500 text-pink-700',
  sanitario:     'bg-blue-100 border-blue-500 text-blue-700',
  'de manejo':   'bg-gray-100 border-gray-500 text-gray-700',
}

const CATEGORIA_EMOJI: Record<CategoriaRaiz, string> = {
  nutricional:  '🌾',
  reproductivo: '🐄',
  sanitario:    '💉',
  'de manejo':  '🔧',
}

export default function Momento2Contextualizacion() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)
  const yaCompletado = progreso?.zonas?.zona4?.momentosCompletados?.includes('m2') ?? false

  const { problemas, categorias, clasificaciones, feedback, completado, todosClasificados, clasificar, verificar } =
    useCausasZ4M2(yaCompletado)

  useEffect(() => {
    if (completado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: 15, motivo: 'Causas raíz de El Porvenir identificadas' })
      completarMomento('zona4', 'm2')
    }
  }, [completado, yaCompletado, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona4"
      momentoActual="m2"
      puedeAvanzar={completado}
      onAnterior={() => navigate('/aprendiz/zona4/m1')}
      onSiguiente={() => navigate('/aprendiz/zona4/m3')}
    >
      <div className="space-y-6">
        <div className="rounded-xl bg-gradient-to-br from-purple-700 to-purple-900 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 4 — Correctivos
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            CONTEXTO: DIAGNÓSTICO DE CAUSAS RAÍZ
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Antes de corregir, hay que entender el origen. Clasificá cada problema
            de El Porvenir según su categoría de causa raíz.
          </p>
        </div>

        <div className="card p-4 bg-purple-50 border border-purple-200">
          <p className="text-xs font-semibold text-purple-700 uppercase tracking-wide mb-2">Categorías de causa raíz</p>
          <div className="flex flex-wrap gap-2">
            {categorias.map(c => (
              <span key={c} className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-xs font-semibold ${CATEGORIA_STYLES[c]}`}>
                {CATEGORIA_EMOJI[c]} {c}
              </span>
            ))}
          </div>
        </div>

        <div className="card p-6 space-y-4">
          <h2 className="font-semibold text-gray-800">Clasificá el problema según su causa principal</h2>

          <div className="space-y-4">
            {problemas.map(p => {
              const clasif = clasificaciones[p.id]
              const fb     = feedback[p.id]
              return (
                <div
                  key={p.id}
                  className={`p-4 rounded-xl border-2 transition-colors ${
                    fb === false ? 'border-lvogs-rojo bg-red-50'
                    : fb === true  ? 'border-purple-400 bg-purple-50'
                    : 'border-gray-200 bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <p className="font-medium text-gray-800 text-sm">{p.problema}</p>
                      <p className="text-xs text-lvogs-gris">{p.valor}</p>
                    </div>
                    {fb === true  && <span className="text-purple-600 font-bold text-lg">✓</span>}
                    {fb === false && <span className="text-lvogs-rojo font-bold text-lg">✗</span>}
                  </div>

                  {completado ? (
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-xs font-semibold ${clasif ? CATEGORIA_STYLES[clasif as CategoriaRaiz] : ''}`}>
                      {clasif ? `${CATEGORIA_EMOJI[clasif as CategoriaRaiz]} ${clasif}` : '—'}
                    </span>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {categorias.map(cat => (
                        <button
                          key={cat}
                          onClick={() => clasificar(p.id, cat)}
                          className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all duration-150
                            ${clasif === cat
                              ? CATEGORIA_STYLES[cat]
                              : 'border-gray-200 bg-white text-gray-500 hover:border-gray-400'
                            }`}
                        >
                          {CATEGORIA_EMOJI[cat]} {cat}
                        </button>
                      ))}
                    </div>
                  )}

                  {fb === false && (
                    <p className="text-xs text-lvogs-rojo mt-2">Revisá — la causa raíz no es la correcta</p>
                  )}
                </div>
              )
            })}
          </div>

          {!completado && (
            <button
              onClick={verificar}
              disabled={!todosClasificados}
              className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ background: todosClasificados ? 'rgb(126 34 206)' : undefined }}
            >
              Verificar clasificación →
            </button>
          )}

          {completado && (
            <div className="rounded-xl border-2 border-purple-500 bg-purple-50 p-4">
              <p className="font-semibold text-gray-800">✓ Causas raíz identificadas — +15 XP</p>
              <p className="text-sm text-gray-600 mt-1">
                Identificaste correctamente el origen de cada problema de El Porvenir.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona4" momentoId="m1" contexto="bienvenida" minimizable />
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
- Create: `src/pages/zona4/Momento3Conceptual.tsx`

- [ ] **Paso 1: Crear el componente**

```tsx
// src/pages/zona4/Momento3Conceptual.tsx
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useCuestionarioZ4M3 from './hooks/useCuestionarioZ4M3'

export default function Momento3Conceptual() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)
  const yaCompletado = progreso?.zonas?.zona4?.momentosCompletados?.includes('m3') ?? false

  const { preguntas, respuestas, completado, enviado, puntaje, xpGanado, responder, enviar } =
    useCuestionarioZ4M3(yaCompletado)

  const respondidas = Object.values(respuestas).filter(r => r !== '').length

  useEffect(() => {
    if (enviado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: xpGanado, motivo: `Conceptos PHVA: ${puntaje}/5` })
      completarMomento('zona4', 'm3')
    }
  }, [enviado, yaCompletado, xpGanado, puntaje, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona4"
      momentoActual="m3"
      puedeAvanzar={enviado}
      onAnterior={() => navigate('/aprendiz/zona4/m2')}
      onSiguiente={() => navigate('/aprendiz/zona4/m4')}
    >
      <div className="space-y-4">
        <div className="rounded-xl bg-gradient-to-br from-purple-700 to-purple-900 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 4 — Correctivos
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            CONCEPTOS: PHVA Y MEJORAMIENTO CONTINUO
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Antes de construir el plan, repasá los conceptos clave del mejoramiento ganadero.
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
                  <span className={`text-sm font-semibold ${puntaje >= 3 ? 'text-purple-600' : 'text-lvogs-rojo'}`}>
                    {puntaje}/{preguntas.length} correctas
                  </span>
                )}
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1.5">
                <div
                  className="bg-purple-600 h-1.5 rounded-full transition-all duration-300"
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
                    let estilo = 'border-gray-200 bg-white hover:border-purple-500 hover:bg-purple-50'
                    if (!enviado && elegida) estilo = 'border-purple-500 bg-purple-50'
                    else if (enviado && esCorrecta) estilo = 'border-purple-500 bg-purple-50 cursor-default'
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
                        {enviado && esCorrecta && <span className="text-purple-600 font-bold ml-2">✓</span>}
                        {enviado && elegida && !esCorrecta && <span className="text-lvogs-rojo font-bold ml-2">✗</span>}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}

            {completado && !enviado && (
              <button
                onClick={enviar}
                className="btn-primary w-full"
                style={{ background: 'rgb(126 34 206)' }}
              >
                Ver resultados →
              </button>
            )}

            {enviado && (
              <div className={`rounded-xl border-2 p-4 ${puntaje >= 3 ? 'border-purple-500 bg-purple-50' : 'border-yellow-300 bg-yellow-50'}`}>
                <p className="font-semibold text-gray-800 mb-1">
                  {puntaje} / {preguntas.length} correctas — +{xpGanado} XP
                </p>
                <p className="text-sm text-lvogs-gris">
                  {puntaje === preguntas.length ? '¡Perfecto! Dominas los conceptos de mejoramiento.'
                    : puntaje >= 3 ? '¡Bien! Repasá el video si querés reforzar.'
                    : 'Mirá el video de apoyo antes de continuar.'}
                </p>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-gray-700">📹 Videos de apoyo</h3>
            <VideoPlayer zonaId="zona4" momento="m3" numero={1}
              titulo="El ciclo PHVA aplicado en ganadería"
              descripcion="Cómo Planificar, Hacer, Verificar y Actuar en campo" />
            <VideoPlayer zonaId="zona4" momento="m3" numero={2}
              titulo="Acciones correctivas vs preventivas"
              descripcion="Cuándo corregir y cuándo prevenir en el hato" />
          </div>
        </div>
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona4" momentoId="m1" contexto="bienvenida" minimizable />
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
- Create: `src/pages/zona4/Momento4Procedimental.tsx`

- [ ] **Paso 1: Crear el componente**

```tsx
// src/pages/zona4/Momento4Procedimental.tsx
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useConstructorZ4M4 from './hooks/useConstructorZ4M4'

const CAMPO_LABELS = {
  accion:      '⚙️ Acción correctiva',
  plazo:       '📅 Plazo',
  responsable: '👤 Responsable',
}

type CampoId = 'accion' | 'plazo' | 'responsable'
const CAMPOS: CampoId[] = ['accion', 'plazo', 'responsable']

export default function Momento4Procedimental() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)
  const yaCompletado = progreso?.zonas?.zona4?.momentosCompletados?.includes('m4') ?? false

  const { problemas, selecciones, feedback, completado, todosSeleccionados, seleccionar, verificar } =
    useConstructorZ4M4(yaCompletado)

  useEffect(() => {
    if (completado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: 20, motivo: 'PACA de El Porvenir construido' })
      completarMomento('zona4', 'm4')
    }
  }, [completado, yaCompletado, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona4"
      momentoActual="m4"
      puedeAvanzar={completado}
      onAnterior={() => navigate('/aprendiz/zona4/m3')}
      onSiguiente={() => navigate('/aprendiz/zona4/m5')}
    >
      <div className="space-y-6">
        <div className="rounded-xl bg-gradient-to-br from-purple-700 to-purple-900 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 4 — Correctivos
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            PROCEDIMENTAL: CONSTRUCTOR DE PACA
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Construí el Plan de Acción Correctiva (PACA) para los 3 problemas críticos
            de El Porvenir. Seleccioná la acción, el plazo y el responsable correcto para cada uno.
          </p>
        </div>

        <div className="space-y-4">
          {problemas.map((problema, idx) => {
            const sel = selecciones[problema.id]
            const fb  = feedback[problema.id]
            const todosCorrecto = fb && fb.accion && fb.plazo && fb.responsable
            return (
              <div
                key={problema.id}
                className={`card p-6 space-y-4 border-2 transition-colors ${
                  todosCorrecto ? 'border-purple-400 bg-purple-50'
                  : fb          ? 'border-orange-300 bg-orange-50'
                  : 'border-gray-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-purple-600 text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-gray-800">{problema.titulo}</p>
                    <p className="text-xs text-lvogs-gris">{problema.valor}</p>
                  </div>
                  {todosCorrecto && <span className="ml-auto text-purple-600 font-bold text-lg">✓</span>}
                </div>

                {CAMPOS.map(campo => {
                  const opciones = problema.campos[campo].opciones
                  const selVal   = sel[campo]
                  const fbVal    = fb?.[campo]
                  return (
                    <div key={campo}>
                      <p className="text-xs font-semibold text-gray-600 mb-2">
                        {CAMPO_LABELS[campo]}
                        {fbVal === false && <span className="text-lvogs-rojo ml-2">✗ Revisá</span>}
                        {fbVal === true  && <span className="text-purple-600 ml-2">✓</span>}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {opciones.map(op => {
                          const elegida = selVal === op
                          let estilo = 'border-gray-200 bg-white text-gray-600 hover:border-purple-400'
                          if (completado && elegida) estilo = 'border-purple-500 bg-purple-100 text-purple-800'
                          else if (!completado && elegida && fbVal === false) estilo = 'border-lvogs-rojo bg-red-50 text-lvogs-rojo'
                          else if (!completado && elegida && fbVal === true)  estilo = 'border-purple-500 bg-purple-100 text-purple-800'
                          else if (!completado && elegida) estilo = 'border-purple-500 bg-purple-50 text-purple-700'
                          return (
                            <button
                              key={op}
                              onClick={() => seleccionar(problema.id, campo, op)}
                              disabled={completado}
                              className={`text-xs border-2 rounded-xl px-3 py-2 transition-all duration-150 text-left leading-snug
                                          max-w-xs disabled:cursor-default ${estilo}`}
                            >
                              {op}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            )
          })}
        </div>

        {!completado && (
          <button
            onClick={verificar}
            disabled={!todosSeleccionados}
            className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background: todosSeleccionados ? 'rgb(126 34 206)' : undefined }}
          >
            Verificar PACA →
          </button>
        )}

        {completado && (
          <div className="rounded-xl border-2 border-purple-500 bg-purple-50 p-4 text-center">
            <p className="font-semibold text-gray-800">✓ PACA construido correctamente — +20 XP</p>
            <p className="text-sm text-gray-600 mt-1">
              Tu Plan de Acción Correctiva está listo. Presioná Siguiente para practicar la implementación.
            </p>
          </div>
        )}
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona4" momentoId="m4" contexto="priorizar" minimizable />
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
- Create: `src/pages/zona4/Momento5Decisiones.tsx`

- [ ] **Paso 1: Crear el componente**

```tsx
// src/pages/zona4/Momento5Decisiones.tsx
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useDecisionesZ4M5 from './hooks/useDecisionesZ4M5'

export default function Momento5Decisiones() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)
  const yaCompletado = progreso?.zonas?.zona4?.momentosCompletados?.includes('m5') ?? false

  const {
    escenario, escenarioIdx, totalEscenarios,
    opcionElegida, feedback, xpTotal, xpPorEscenario,
    completado, elegir, continuar, reintentar,
  } = useDecisionesZ4M5(yaCompletado)

  useEffect(() => {
    if (completado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: xpTotal, motivo: `Implementación del PACA: ${xpTotal} XP` })
      completarMomento('zona4', 'm5')
    }
  }, [completado, yaCompletado, xpTotal, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona4"
      momentoActual="m5"
      puedeAvanzar={completado}
      onAnterior={() => navigate('/aprendiz/zona4/m4')}
      onSiguiente={() => navigate('/aprendiz/zona4/m6')}
    >
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="rounded-xl bg-gradient-to-br from-purple-700 to-purple-900 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 4 — Correctivos
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            DECISIONES: IMPLEMENTACIÓN DEL PLAN
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Implementar un plan correctivo requiere criterio cuando surgen obstáculos.
            ¿Cómo respondés ante situaciones reales?
          </p>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1.5 text-lvogs-gris">
            <span>Escenario {escenarioIdx + 1} de {totalEscenarios}</span>
            <span>{xpTotal} XP acumulados</span>
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full">
            <div
              className="h-1.5 bg-purple-600 rounded-full transition-all duration-500"
              style={{ width: `${((escenarioIdx + (completado ? 1 : 0)) / totalEscenarios) * 100}%` }}
            />
          </div>
        </div>

        {!completado && (
          <div className="card p-6 space-y-5">
            <div>
              <h2 className="font-semibold text-gray-800 text-lg mb-2">📋 {escenario.titulo}</h2>
              <p className="text-gray-600 leading-relaxed text-sm">{escenario.contexto}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-lvogs-gris uppercase mb-3">¿Qué hacés?</p>
              <div className="space-y-2">
                {escenario.opciones.map(op => {
                  const elegida       = opcionElegida === op.id
                  const deshabilitada = feedback !== null && !elegida
                  let estilo = 'border-gray-200 bg-white hover:border-purple-500 hover:bg-purple-50'
                  if (feedback === 'incorrecto' && elegida) estilo = 'border-lvogs-rojo bg-red-50 cursor-default'
                  else if (feedback === 'correcto' && elegida) estilo = 'border-purple-500 bg-purple-50 cursor-default'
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
                  Esa decisión no es la más efectiva técnicamente. Revisá el contexto e intentá de nuevo.
                </p>
                <button onClick={reintentar} className="btn-secondary w-full">Intentar de nuevo</button>
              </div>
            )}

            {feedback === 'correcto' && (
              <div className="space-y-3">
                <p className="text-sm text-purple-600 font-medium">
                  ✓ +{xpPorEscenario[escenarioIdx]} XP — Decisión correcta
                </p>
                <button
                  onClick={continuar}
                  className="btn-primary w-full"
                  style={{ background: 'rgb(126 34 206)' }}
                >
                  {escenarioIdx < totalEscenarios - 1 ? 'Siguiente escenario →' : 'Ver resultado final →'}
                </button>
              </div>
            )}
          </div>
        )}

        {completado && (
          <div className="card p-6 text-center space-y-2">
            <p className="text-lg font-semibold text-gray-800">✓ Implementación del PACA completada</p>
            <p className="text-sm text-lvogs-gris">Total: {xpTotal} XP — Presioná Siguiente para continuar.</p>
          </div>
        )}
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona4"
          momentoId="m5"
          contexto={feedback === 'correcto' ? escenario.chigiuCorrecto : feedback === 'incorrecto' ? escenario.chigiuError : 'negociacion'}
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
- Create: `src/pages/zona4/Momento6Evidencia.tsx`

- [ ] **Paso 1: Crear el componente**

```tsx
// src/pages/zona4/Momento6Evidencia.tsx
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useEvidenciaZ4M6 from './hooks/useEvidenciaZ4M6'

export default function Momento6Evidencia() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento, guardarDecisionNarrativa } = useProgreso()
  const registrado = useRef(false)
  const yaCompletado = progreso?.zonas?.zona4?.momentosCompletados?.includes('m6') ?? false

  const {
    problemaPriorizado, setProblemaPriorizado,
    acciones,           setAcciones,
    indicadores,        setIndicadores,
    compromisos,        setCompromisos,
    valido, enviado, enviar,
  } = useEvidenciaZ4M6(yaCompletado)

  useEffect(() => {
    if (enviado && !registrado.current && !yaCompletado) {
      registrado.current = true
      guardarDecisionNarrativa('m6', JSON.stringify({ problemaPriorizado, acciones, indicadores, compromisos }))
      agregarXP({ cantidad: 20, motivo: 'Plan de Mejoramiento Final de El Porvenir entregado' })
      completarMomento('zona4', 'm6')
    }
  }, [enviado, yaCompletado, problemaPriorizado, acciones, indicadores, compromisos,
      guardarDecisionNarrativa, agregarXP, completarMomento])

  const CAMPOS = [
    { key: 'problemaPriorizado', label: 'Problema priorizado',         rows: 3, placeholder: 'Describí cuál es el problema más crítico de El Porvenir y por qué lo priorizaste...', value: problemaPriorizado, setter: setProblemaPriorizado },
    { key: 'acciones',           label: 'Acciones correctivas',        rows: 4, placeholder: 'Describí las acciones concretas que vas a implementar para resolver el problema...', value: acciones,           setter: setAcciones },
    { key: 'indicadores',        label: 'Indicadores de seguimiento',  rows: 3, placeholder: 'Definí cómo vas a medir el progreso y cuándo considerás que la acción fue exitosa...', value: indicadores,        setter: setIndicadores },
    { key: 'compromisos',        label: 'Compromisos del equipo',      rows: 3, placeholder: 'Describí quién hace qué y en qué plazo. Incluí responsables concretos...', value: compromisos,        setter: setCompromisos },
  ]

  return (
    <ZonaLayout
      zonaId="zona4"
      momentoActual="m6"
      puedeAvanzar={enviado}
      onAnterior={() => navigate('/aprendiz/zona4/m5')}
      onSiguiente={() => navigate('/aprendiz/zona4/m7')}
    >
      <div className="space-y-6">
        <div className="rounded-xl bg-gradient-to-br from-purple-700 to-purple-900 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 4 — Correctivos
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            EVIDENCIA: PLAN DE MEJORAMIENTO FINAL
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Redactá tu Plan de Mejoramiento Final para El Porvenir.
            Este documento cierra tu Plan Integral de la finca.
          </p>
        </div>

        <div className="card p-6 space-y-5">
          <h2 className="font-semibold text-gray-800">📋 Plan de Mejoramiento</h2>

          {CAMPOS.map(campo => (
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
                <p className="text-xs text-purple-600 mt-1">
                  Mínimo 30 caracteres ({campo.value.length}/30)
                </p>
              )}
            </div>
          ))}

          {!enviado && (
            <button
              onClick={enviar}
              disabled={!valido}
              className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ background: valido ? 'rgb(126 34 206)' : undefined }}
            >
              Entregar Plan de Mejoramiento →
            </button>
          )}
        </div>

        {enviado && (
          <div className="rounded-xl border-2 border-purple-500 bg-purple-50 p-6 space-y-2">
            <p className="font-semibold text-gray-800">✓ Plan de Mejoramiento entregado — +20 XP</p>
            <p className="text-sm text-gray-600 leading-relaxed">
              Tu plan quedó guardado en el Plan Integral de El Porvenir.
              Presioná Siguiente para recibir tu retroalimentación final.
            </p>
          </div>
        )}
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona4" momentoId="m1" contexto="bienvenida" minimizable />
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
- Create: `src/pages/zona4/Momento7Retroalimentacion.tsx`

- [ ] **Paso 1: Crear el componente**

```tsx
// src/pages/zona4/Momento7Retroalimentacion.tsx
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'

const FEEDBACK_PERFIL: Record<string, string> = {
  observador:  'Tu rigor sistemático convirtió datos en decisiones. Has completado el ciclo de mejora de El Porvenir con evidencia sólida.',
  comunicador: 'Tu visión de contexto te permitió comunicar el plan y sostenerlo. El Porvenir tiene ahora un gestor integral.',
}

export default function Momento7Retroalimentacion() {
  const navigate   = useNavigate()
  const { progreso, xpTotal, agregarXP, completarMomento, desbloquearInsignia, decisionesNarrativas } = useProgreso()
  const registrado = useRef(false)
  const [checked, setChecked] = useState(false)
  const yaCompletado = progreso?.zonas?.zona4?.momentosCompletados?.includes('m7') ?? false

  const perfilAprendiz = decisionesNarrativas.m1
  const textoPerfil = perfilAprendiz
    ? (FEEDBACK_PERFIL[perfilAprendiz] ?? 'Has completado el ciclo de mejora continua de El Porvenir.')
    : 'Has completado el ciclo de mejora continua de El Porvenir.'

  useEffect(() => {
    if (!yaCompletado && !registrado.current) {
      registrado.current = true
      desbloquearInsignia('maestro_mejora')
      agregarXP({ cantidad: 15, motivo: 'Zona 4 completada — Plan Integral finalizado' })
      completarMomento('zona4', 'm7')
    }
  }, [yaCompletado, desbloquearInsignia, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona4"
      momentoActual="m7"
      puedeAvanzar={checked}
      onAnterior={() => navigate('/aprendiz/zona4/m6')}
      onSiguiente={() => navigate('/aprendiz')}
    >
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="rounded-xl bg-gradient-to-br from-purple-700 to-purple-900 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 4 — Correctivos
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            RETROALIMENTACIÓN: ZONA 4 COMPLETADA
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Has completado el ciclo de mejora continua de El Porvenir.
          </p>
        </div>

        <div className="card p-6 space-y-3">
          <h2 className="font-semibold text-gray-800 text-lg">🏆 Zona 4 — Mejoramiento completado</h2>
          <p className="text-sm text-lvogs-gris">{xpTotal} XP acumulados en esta sesión</p>
          <div className="flex flex-wrap gap-2">
            {['M1', 'M2', 'M3', 'M4', 'M5', 'M6'].map(m => (
              <span key={m} className="badge bg-purple-100 text-purple-700">✓ {m}</span>
            ))}
          </div>
        </div>

        {/* Card especial: Plan Integral completo */}
        <div className="card p-6 space-y-3 bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-gray-200">
          <h2 className="font-semibold text-gray-800">🗺️ Plan Integral completado</h2>
          <p className="text-sm text-gray-600 mb-3">
            Has completado el ciclo PHVA completo de El Porvenir:
          </p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { emoji: '🔍', zona: 'Zona 1', nombre: 'Línea Base',   color: 'bg-green-100 text-sena-verde border-sena-verde' },
              { emoji: '📋', zona: 'Zona 2', nombre: 'Planeación',   color: 'bg-blue-100 text-lvogs-azul border-lvogs-azul' },
              { emoji: '📊', zona: 'Zona 3', nombre: 'Analítica',    color: 'bg-amber-100 text-lvogs-tierra border-lvogs-tierra' },
              { emoji: '🔧', zona: 'Zona 4', nombre: 'Mejoramiento', color: 'bg-purple-100 text-purple-700 border-purple-400' },
            ].map(z => (
              <div key={z.zona} className={`flex items-center gap-2 p-3 rounded-xl border-2 ${z.color}`}>
                <span className="text-xl">{z.emoji}</span>
                <div>
                  <p className="text-xs font-semibold">{z.zona}</p>
                  <p className="text-xs">{z.nombre}</p>
                </div>
                <span className="ml-auto font-bold">✓</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6 space-y-3">
          <h2 className="font-semibold text-gray-800">🔧 Tu perfil de mejoramiento</h2>
          {perfilAprendiz && (
            <span className="badge bg-purple-100 text-purple-700 capitalize">{perfilAprendiz}</span>
          )}
          <p className="text-sm text-gray-700 leading-relaxed">{textoPerfil}</p>
        </div>

        <div className="card p-6 space-y-3 border-2 border-yellow-300 bg-yellow-50">
          <h2 className="font-semibold text-gray-800">🎖 Insignia desbloqueada</h2>
          <p className="font-semibold text-gray-800">Maestro de Mejora</p>
          <p className="text-sm text-gray-600">
            Has demostrado capacidad para identificar causas raíz, construir un plan correctivo
            y sostenerlo ante obstáculos reales. El Porvenir tiene un gestor integral.
          </p>
        </div>

        <div className="card p-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={checked}
              onChange={e => setChecked(e.target.checked)}
              className="w-4 h-4 accent-purple-600"
            />
            <span className="text-sm text-gray-700">
              He revisado mi plan y estoy listo para finalizar el laboratorio
            </span>
          </label>
        </div>
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona4" momentoId="m7" contexto="cierre" minimizable />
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

## Task 13 — `Zona4Router.tsx`

**Files:**
- Create: `src/pages/zona4/Zona4Router.tsx`

- [ ] **Paso 1: Crear el router**

```tsx
// src/pages/zona4/Zona4Router.tsx
import { Routes, Route, Navigate } from 'react-router-dom'
import Momento1Activacion        from './Momento1Activacion'
import Momento2Contextualizacion from './Momento2Contextualizacion'
import Momento3Conceptual        from './Momento3Conceptual'
import Momento4Procedimental     from './Momento4Procedimental'
import Momento5Decisiones        from './Momento5Decisiones'
import Momento6Evidencia         from './Momento6Evidencia'
import Momento7Retroalimentacion from './Momento7Retroalimentacion'

export default function Zona4Router() {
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

- [ ] **Paso 1: Agregar import y habilitar zona4**

En `src/pages/aprendiz/RutaAprendiz.tsx`:

1. Agregar import después de Zona3Router:
```tsx
import Zona4Router from '@/pages/zona4/Zona4Router'
```

2. Cambiar `disponible: false` de zona4 a `disponible: true`:
```tsx
{ id: 'zona4', num: 4, nombre: 'Mejoramiento', emoji: '🔧', rap: 'RAP 4 — Correctivos', disponible: true },
```

3. Reemplazar el placeholder de zona4 en las rutas:
```tsx
<Route path="zona4/*" element={<Zona4Router />} />
```

- [ ] **Paso 2: Verificar TypeScript final**

```bash
cd "F:/LABORATIRO VIRTUAL GANADERIA 2.0/frontend" && npx tsc --noEmit
```
Esperado: sin output.

---

## Task 15 — Verificación visual

- [ ] **Paso 1: Verificar dashboard y M1**

Navegar a `http://localhost:5177/aprendiz` — Zona 4 debe aparecer disponible.
Navegar a `/aprendiz/zona4/m1` — banner purple, VideoPlayer, Chigui.

- [ ] **Paso 2: Verificar M2 y M4**

- M2: 5 problemas con 4 botones de categoría cada uno, botón "Verificar"
- M4: 3 cards de problema con selectores de acción/plazo/responsable, botón "Verificar PACA"

- [ ] **Paso 3: Verificar M5, M6 y M7**

- M5: 3 escenarios con feedback correcto/incorrecto
- M6: 4 textareas con contador de caracteres
- M7: card "Plan Integral completado" con los 4 zonas en grid, insignia "Maestro de Mejora"
