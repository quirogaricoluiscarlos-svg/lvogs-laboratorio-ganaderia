# Zona 1 — Momento 5 (Decisiones) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir M5 "Decisiones" — 2 escenarios secuenciales donde el aprendiz debe elegir la opción técnicamente correcta (con retries y XP decreciente por intento).

**Architecture:** Hook `useDecisionesM5` maneja los 2 escenarios, intentos, feedback y XP. `Momento5Decisiones` es UI pura. Mismo patrón hook+componente de M1–M4.

**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS, react-router-dom v6.

---

## Mapa de archivos

| Acción | Archivo | Responsabilidad |
|--------|---------|-----------------|
| Crear | `frontend/src/pages/zona1/hooks/useDecisionesM5.ts` | Escenarios, intentos, feedback, XP decreciente |
| Crear | `frontend/src/pages/zona1/Momento5Decisiones.tsx` | Página M5 — banner, progreso, escenario card |
| Modificar | `frontend/src/pages/zona1/Zona1Router.tsx` | Reemplazar `MomentoStub num={5}` |

---

## Task 1: Crear hook `useDecisionesM5`

**Files:**
- Create: `frontend/src/pages/zona1/hooks/useDecisionesM5.ts`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/pages/zona1/hooks/useDecisionesM5.ts`:

```typescript
import { useState, useCallback } from 'react'

interface OpcionEscenario {
  id:         string
  texto:      string
  esCorrecta: boolean
}

interface Escenario {
  id:             string
  titulo:         string
  contexto:       string
  opciones:       OpcionEscenario[]
  chigiuCorrecto: string
  chigiuError:    string
}

const ESCENARIOS: Escenario[] = [
  {
    id:       'e1',
    titulo:   'Discrepancia en el conteo',
    contexto: 'El peón registró 10 animales ayer, pero vos contaste 11 hoy. Don Esteban necesita un número confiable para el reporte. ¿Qué hacés?',
    opciones: [
      { id: 'e1_a', texto: 'Repito el conteo completo con el peón para confirmar la cifra exacta.', esCorrecta: true  },
      { id: 'e1_b', texto: 'Promedio los dos registros y anoto el número que me parezca más razonable.', esCorrecta: false },
      { id: 'e1_c', texto: 'Asumo el dato del peón y registro 10 — él estuvo más cerca del animal.', esCorrecta: false },
    ],
    chigiuCorrecto: 'decision1_a',
    chigiuError:    'decision1_c',
  },
  {
    id:       'e2',
    titulo:   'Recursos limitados',
    contexto: 'El presupuesto de El Porvenir alcanza para solucionar un solo problema esta semana. ¿Cuál priorizás primero?',
    opciones: [
      { id: 'e2_a', texto: 'El acceso al agua y la alimentación del hato.',       esCorrecta: true  },
      { id: 'e2_b', texto: 'Las reparaciones de cercas y corrales deteriorados.', esCorrecta: false },
      { id: 'e2_c', texto: 'La compra de medicamentos preventivos para el hato.', esCorrecta: false },
    ],
    chigiuCorrecto: 'prioridad_agua',
    chigiuError:    'animales_faltantes',
  },
]

const calcularXP = (intento: number): number =>
  intento === 1 ? 20 : intento === 2 ? 10 : 5

export default function useDecisionesM5(yaCompletado = false) {
  const [escenarioIdx,    setEscenarioIdx]    = useState(yaCompletado ? 1 : 0)
  const [intentos,        setIntentos]        = useState(1)
  const [opcionElegida,   setOpcionElegida]   = useState<string | null>(null)
  const [feedback,        setFeedback]        = useState<'correcto' | 'incorrecto' | null>(
    yaCompletado ? 'correcto' : null
  )
  const [xpPorEscenario,  setXpPorEscenario]  = useState<[number, number]>(
    yaCompletado ? [20, 20] : [0, 0]
  )
  const [completado,      setCompletado]      = useState(yaCompletado)

  const escenario       = ESCENARIOS[escenarioIdx]
  const xpTotal         = xpPorEscenario[0] + xpPorEscenario[1]
  const totalEscenarios = ESCENARIOS.length

  const elegir = useCallback((opcionId: string) => {
    if (feedback === 'correcto' || completado) return
    const opcion = ESCENARIOS[escenarioIdx].opciones.find(o => o.id === opcionId)
    if (!opcion) return
    setOpcionElegida(opcionId)
    if (opcion.esCorrecta) {
      const xp = calcularXP(intentos)
      setXpPorEscenario(prev => {
        const next: [number, number] = [...prev] as [number, number]
        next[escenarioIdx] = xp
        return next
      })
      setFeedback('correcto')
    } else {
      setIntentos(prev => prev + 1)
      setFeedback('incorrecto')
    }
  }, [feedback, completado, escenarioIdx, intentos])

  const continuar = useCallback(() => {
    if (feedback !== 'correcto') return
    if (escenarioIdx === 0) {
      setEscenarioIdx(1)
      setIntentos(1)
      setFeedback(null)
      setOpcionElegida(null)
    } else {
      setCompletado(true)
    }
  }, [feedback, escenarioIdx])

  const reintentar = useCallback(() => {
    setFeedback(null)
    setOpcionElegida(null)
  }, [])

  return {
    escenario,
    escenarioIdx,
    totalEscenarios,
    opcionElegida,
    feedback,
    xpTotal,
    xpPorEscenario,
    completado,
    elegir,
    continuar,
    reintentar,
  }
}
```

- [ ] **Step 2: Verificar TypeScript**

```powershell
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npx tsc --noEmit
```

Esperado: sin errores.

---

## Task 2: Crear `Momento5Decisiones`

**Files:**
- Create: `frontend/src/pages/zona1/Momento5Decisiones.tsx`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/pages/zona1/Momento5Decisiones.tsx`:

```typescript
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useDecisionesM5 from './hooks/useDecisionesM5'

export default function Momento5Decisiones() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)

  const yaCompletado =
    progreso?.zonas?.zona1?.momentosCompletados?.includes('m5') ?? false

  const {
    escenario, escenarioIdx, totalEscenarios,
    opcionElegida, feedback, xpTotal, xpPorEscenario,
    completado, elegir, continuar, reintentar,
  } = useDecisionesM5(yaCompletado)

  useEffect(() => {
    if (completado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: xpTotal, motivo: `Decisiones técnicas: ${xpTotal} XP` })
      completarMomento('zona1', 'm5')
    }
  }, [completado, yaCompletado, xpTotal, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona1"
      momentoActual="m5"
      puedeAvanzar={completado}
      onAnterior={() => navigate('/aprendiz/zona1/m4')}
      onSiguiente={() => navigate('/aprendiz/zona1/m6')}
    >
      <div className="max-w-2xl mx-auto space-y-6">

        {/* Banner */}
        <div className="rounded-xl bg-gradient-to-br from-sena-verde to-green-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium
                           bg-white/20 text-white">
            RAP 1 — Diagnóstico
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            DECISIONES: CRITERIO TÉCNICO EN EL PORVENIR
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Cada decisión en el diagnóstico tiene consecuencias.
            Elegí con criterio técnico.
          </p>
        </div>

        {/* Progreso */}
        <div>
          <div className="flex justify-between text-sm mb-1.5 text-lvogs-gris">
            <span>Escenario {escenarioIdx + 1} de {totalEscenarios}</span>
            <span>{xpTotal} XP acumulados</span>
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full">
            <div
              className="h-1.5 bg-sena-verde rounded-full transition-all duration-500"
              style={{
                width: `${((escenarioIdx + (completado ? 1 : 0)) / totalEscenarios) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Card del escenario */}
        {!completado && (
          <div className="card p-6 space-y-5">

            {/* Contexto */}
            <div>
              <h2 className="font-semibold text-gray-800 text-lg mb-2">
                📋 {escenario.titulo}
              </h2>
              <p className="text-gray-600 leading-relaxed text-sm">
                {escenario.contexto}
              </p>
            </div>

            {/* Opciones */}
            <div>
              <p className="text-xs font-semibold text-lvogs-gris uppercase mb-3">
                ¿Qué hacés?
              </p>
              <div className="space-y-2">
                {escenario.opciones.map(op => {
                  const elegida       = opcionElegida === op.id
                  const deshabilitada = feedback !== null && !elegida
                  let estilo = 'border-gray-200 bg-white hover:border-sena-verde hover:bg-sena-verde-claro'
                  if (feedback === 'incorrecto' && elegida) {
                    estilo = 'border-lvogs-rojo bg-lvogs-rojo-claro cursor-default'
                  } else if (feedback === 'correcto' && elegida) {
                    estilo = 'border-sena-verde bg-sena-verde-claro cursor-default'
                  } else if (deshabilitada) {
                    estilo = 'border-gray-100 bg-gray-50 opacity-50 cursor-default'
                  }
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

            {/* Feedback incorrecto */}
            {feedback === 'incorrecto' && (
              <div className="space-y-3">
                <p className="text-sm text-lvogs-rojo">
                  Esa no es la mejor opción técnica. Revisá el criterio y volvé a intentarlo.
                </p>
                <button onClick={reintentar} className="btn-secondary w-full">
                  Intentar de nuevo
                </button>
              </div>
            )}

            {/* Feedback correcto */}
            {feedback === 'correcto' && (
              <div className="space-y-3">
                <p className="text-sm text-sena-verde font-medium">
                  ✓ +{xpPorEscenario[escenarioIdx]} XP — Buen criterio técnico
                </p>
                <button onClick={continuar} className="btn-primary w-full">
                  {escenarioIdx === 0 ? 'Siguiente escenario →' : 'Ver resultado final →'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Panel final */}
        {completado && (
          <div className="card p-6 text-center space-y-2">
            <p className="text-lg font-semibold text-gray-800">
              ✓ Decisiones completadas
            </p>
            <p className="text-sm text-lvogs-gris">
              Total: {xpTotal} XP — Presioná Siguiente para continuar.
            </p>
          </div>
        )}
      </div>

      {/* Chigui — solo desktop */}
      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona1"
          momentoId="m5"
          contexto={
            feedback === 'correcto'   ? escenario.chigiuCorrecto
          : feedback === 'incorrecto' ? escenario.chigiuError
          : 'decision1_a'
          }
          minimizable
        />
      </div>
    </ZonaLayout>
  )
}
```

- [ ] **Step 2: Verificar TypeScript**

```powershell
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npx tsc --noEmit
```

Esperado: sin errores.

---

## Task 3: Conectar `Zona1Router` y verificar en navegador

**Files:**
- Modify: `frontend/src/pages/zona1/Zona1Router.tsx`

- [ ] **Step 1: Agregar import y reemplazar el stub de m5**

Reemplazar el contenido completo de `frontend/src/pages/zona1/Zona1Router.tsx`:

```typescript
import { Routes, Route, Navigate } from 'react-router-dom'
import Momento1Activacion        from './Momento1Activacion'
import Momento2Contextualizacion from './Momento2Contextualizacion'
import Momento3Conceptual        from './Momento3Conceptual'
import Momento4Procedimental     from './Momento4Procedimental'
import Momento5Decisiones        from './Momento5Decisiones'

function MomentoStub({ num }: { num: number }) {
  return (
    <div className="min-h-screen bg-lvogs-bg flex items-center justify-center">
      <p className="text-lvogs-gris text-sm">Momento {num} — En construcción</p>
    </div>
  )
}

export default function Zona1Router() {
  return (
    <Routes>
      <Route index element={<Navigate to="m1" replace />} />
      <Route path="m1" element={<Momento1Activacion />} />
      <Route path="m2" element={<Momento2Contextualizacion />} />
      <Route path="m3" element={<Momento3Conceptual />} />
      <Route path="m4" element={<Momento4Procedimental />} />
      <Route path="m5" element={<Momento5Decisiones />} />
      <Route path="m6" element={<MomentoStub num={6} />} />
      <Route path="m7" element={<MomentoStub num={7} />} />
    </Routes>
  )
}
```

- [ ] **Step 2: Verificar TypeScript**

```powershell
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npx tsc --noEmit
```

Esperado: sin errores.

- [ ] **Step 3: Verificar en el navegador**

Con backend en `http://localhost:8001` y frontend en `http://localhost:5176`:

1. Login → completar M1–M4 → "Siguiente →" llega a `/aprendiz/zona1/m5`
2. Verificar: banner verde, barra "Escenario 1 de 2", card con título "Discrepancia en el conteo"
3. Elegir opción incorrecta (e1_b o e1_c) → opción se pone roja, mensaje de error, botón "Intentar de nuevo"
4. Click "Intentar de nuevo" → opciones se resetean (sin selección, sin color)
5. Elegir la correcta (e1_a) → opción en verde, mensaje "+20 XP — Buen criterio técnico" (o menos si reintento)
6. Click "Siguiente escenario →" → barra avanza a 50%, card muestra escenario 2 "Recursos limitados"
7. Elegir opción incorrecta → feedback rojo + reintentar
8. Elegir correcta (e2_a) → verde + XP
9. Click "Ver resultado final →" → panel "✓ Decisiones completadas — Total: X XP"
10. Botón "Siguiente →" activo → navega a `/aprendiz/zona1/m6` (stub)
11. Chigui muestra feedback apropiado en cada estado
