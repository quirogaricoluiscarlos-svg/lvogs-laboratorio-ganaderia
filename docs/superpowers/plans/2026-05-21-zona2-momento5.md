# Zona 2 — Momento 5 (Decisiones) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir M5 "Decisiones" de Zona 2 — 3 escenarios secuenciales de planeación ganadera con retries y XP decreciente (máx 60 XP).

**Architecture:** Hook `useDecisionesZ2M5` — mismo patrón que `useDecisionesM5` de Zona 1 pero con 3 escenarios y tupla `[number,number,number]`. Componente con colores azul (Zona 2). Sin cambios en Chigui.tsx.

**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS, react-router-dom v6.

---

## Mapa de archivos

| Acción | Archivo | Responsabilidad |
|--------|---------|-----------------|
| Crear | `frontend/src/pages/zona2/hooks/useDecisionesZ2M5.ts` | 3 escenarios, intentos, XP decreciente |
| Crear | `frontend/src/pages/zona2/Momento5Decisiones.tsx` | Página M5 — barra progreso, card escenario, panel final |
| Modificar | `frontend/src/pages/zona2/Zona2Router.tsx` | Reemplazar `MomentoStub num={5}` |

---

## Task 1: Crear hook `useDecisionesZ2M5`

**Files:**
- Create: `frontend/src/pages/zona2/hooks/useDecisionesZ2M5.ts`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/pages/zona2/hooks/useDecisionesZ2M5.ts`:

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
    id: 'e1', titulo: 'Alimentación sostenible',
    contexto: 'El hato necesita más alimento pero el presupuesto es ajustado. ¿Cuál es la mejor estrategia a largo plazo?',
    opciones: [
      { id: 'e1_a', texto: 'Comprar concentrado comercial todos los meses.',                                                              esCorrecta: false },
      { id: 'e1_b', texto: 'Sembrar pasto de corte — requiere inversión inicial pero reduce costos desde el mes 2.',                      esCorrecta: true  },
      { id: 'e1_c', texto: 'Reducir el número de animales para bajar los costos de alimentación.',                                        esCorrecta: false },
    ],
    chigiuCorrecto: 'alza_sostenible',
    chigiuError:    'alza_sostenible',
  },
  {
    id: 'e2', titulo: 'Déficit presupuestal',
    contexto: 'El presupuesto del mes muestra un déficit de $500.000. Don Esteban necesita una decisión rápida.',
    opciones: [
      { id: 'e2_a', texto: 'Pedir un préstamo de corto plazo para cubrir el déficit.',                                                   esCorrecta: false },
      { id: 'e2_b', texto: 'Revisar los egresos y recortar lo no esencial (mantenimiento puede esperar).',                               esCorrecta: true  },
      { id: 'e2_c', texto: 'Vender un novillo de inmediato aunque no esté en peso óptimo.',                                              esCorrecta: false },
    ],
    chigiuCorrecto: 'alza_sostenible',
    chigiuError:    'alza_sostenible',
  },
  {
    id: 'e3', titulo: 'Timing de comercialización',
    contexto: 'Los novillos están listos pero el precio del mercado está bajo hoy. ¿Qué hacés?',
    opciones: [
      { id: 'e3_a', texto: 'Venderlos ahora para recuperar la inversión lo antes posible.',                                               esCorrecta: false },
      { id: 'e3_b', texto: 'Esperar 3-4 semanas monitoreando el mercado — el costo de mantenerlos es menor que la pérdida por precio bajo.', esCorrecta: true },
      { id: 'e3_c', texto: 'Sacrificarlos para venta directa sin intermediario.',                                                         esCorrecta: false },
    ],
    chigiuCorrecto: 'alza_sostenible',
    chigiuError:    'alza_sostenible',
  },
]

const calcularXP = (intento: number): number =>
  intento === 1 ? 20 : intento === 2 ? 10 : 5

export default function useDecisionesZ2M5(yaCompletado = false) {
  const [escenarioIdx,   setEscenarioIdx]   = useState(yaCompletado ? 2 : 0)
  const [intentos,       setIntentos]       = useState(1)
  const [opcionElegida,  setOpcionElegida]  = useState<string | null>(null)
  const [feedback,       setFeedback]       = useState<'correcto' | 'incorrecto' | null>(
    yaCompletado ? 'correcto' : null
  )
  const [xpPorEscenario, setXpPorEscenario] = useState<[number, number, number]>(
    yaCompletado ? [20, 20, 20] : [0, 0, 0]
  )
  const [completado,     setCompletado]     = useState(yaCompletado)

  const escenario       = ESCENARIOS[escenarioIdx]
  const xpTotal         = xpPorEscenario[0] + xpPorEscenario[1] + xpPorEscenario[2]
  const totalEscenarios = ESCENARIOS.length

  const elegir = useCallback((opcionId: string) => {
    if (feedback === 'correcto' || completado) return
    const opcion = ESCENARIOS[escenarioIdx].opciones.find(o => o.id === opcionId)
    if (!opcion) return
    setOpcionElegida(opcionId)
    if (opcion.esCorrecta) {
      const xp = calcularXP(intentos)
      setXpPorEscenario(prev => {
        const next: [number, number, number] = [...prev] as [number, number, number]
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
    if (escenarioIdx < 2) {
      setEscenarioIdx(prev => prev + 1)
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

## Task 2: Crear `Momento5Decisiones` (Zona 2)

**Files:**
- Create: `frontend/src/pages/zona2/Momento5Decisiones.tsx`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/pages/zona2/Momento5Decisiones.tsx`:

```typescript
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useDecisionesZ2M5 from './hooks/useDecisionesZ2M5'

export default function Momento5Decisiones() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)

  const yaCompletado =
    progreso?.zonas?.zona2?.momentosCompletados?.includes('m5') ?? false

  const {
    escenario, escenarioIdx, totalEscenarios,
    opcionElegida, feedback, xpTotal, xpPorEscenario,
    completado, elegir, continuar, reintentar,
  } = useDecisionesZ2M5(yaCompletado)

  useEffect(() => {
    if (completado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: xpTotal, motivo: `Decisiones de planeación: ${xpTotal} XP` })
      completarMomento('zona2', 'm5')
    }
  }, [completado, yaCompletado, xpTotal, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona2"
      momentoActual="m5"
      puedeAvanzar={completado}
      onAnterior={() => navigate('/aprendiz/zona2/m4')}
      onSiguiente={() => navigate('/aprendiz/zona2/m6')}
    >
      <div className="max-w-2xl mx-auto space-y-6">

        {/* Banner azul */}
        <div className="rounded-xl bg-gradient-to-br from-lvogs-azul to-blue-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium
                           bg-white/20 text-white">
            RAP 2 — Planeación
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            DECISIONES: CRITERIO TÉCNICO EN PLANEACIÓN
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Cada decisión de planeación tiene consecuencias económicas.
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
              className="h-1.5 bg-lvogs-azul rounded-full transition-all duration-500"
              style={{
                width: `${((escenarioIdx + (completado ? 1 : 0)) / totalEscenarios) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Card del escenario */}
        {!completado && (
          <div className="card p-6 space-y-5">
            <div>
              <h2 className="font-semibold text-gray-800 text-lg mb-2">
                📋 {escenario.titulo}
              </h2>
              <p className="text-gray-600 leading-relaxed text-sm">{escenario.contexto}</p>
            </div>

            <div>
              <p className="text-xs font-semibold text-lvogs-gris uppercase mb-3">¿Qué hacés?</p>
              <div className="space-y-2">
                {escenario.opciones.map(op => {
                  const elegida       = opcionElegida === op.id
                  const deshabilitada = feedback !== null && !elegida
                  let estilo = 'border-gray-200 bg-white hover:border-lvogs-azul hover:bg-lvogs-azul-claro'
                  if (feedback === 'incorrecto' && elegida) {
                    estilo = 'border-lvogs-rojo bg-lvogs-rojo-claro cursor-default'
                  } else if (feedback === 'correcto' && elegida) {
                    estilo = 'border-lvogs-azul bg-lvogs-azul-claro cursor-default'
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

            {feedback === 'incorrecto' && (
              <div className="space-y-3">
                <p className="text-sm text-lvogs-rojo">
                  Esa no es la mejor decisión de planeación. Revisá el criterio y volvé a intentarlo.
                </p>
                <button onClick={reintentar} className="btn-secondary w-full">
                  Intentar de nuevo
                </button>
              </div>
            )}

            {feedback === 'correcto' && (
              <div className="space-y-3">
                <p className="text-sm text-lvogs-azul font-medium">
                  ✓ +{xpPorEscenario[escenarioIdx]} XP — Buen criterio de planeación
                </p>
                <button onClick={continuar} className="btn-primary w-full">
                  {escenarioIdx === totalEscenarios - 1
                    ? 'Ver resultado final →'
                    : 'Siguiente escenario →'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Panel final */}
        {completado && (
          <div className="card p-6 text-center space-y-2">
            <p className="text-lg font-semibold text-gray-800">✓ Decisiones completadas</p>
            <p className="text-sm text-lvogs-gris">
              Total: {xpTotal} XP — Presioná Siguiente para continuar.
            </p>
          </div>
        )}
      </div>

      {/* Chigui — solo desktop */}
      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona2"
          momentoId="m5"
          contexto={escenario.chigiuCorrecto}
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

## Task 3: Conectar `Zona2Router` y verificar

**Files:**
- Modify: `frontend/src/pages/zona2/Zona2Router.tsx`

- [ ] **Step 1: Agregar import y reemplazar stub de m5**

Reemplazar el contenido completo de `frontend/src/pages/zona2/Zona2Router.tsx`:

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

export default function Zona2Router() {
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

Navegar a `http://localhost:5176/aprendiz/zona2/m5`:

1. Banner azul "DECISIONES: CRITERIO TÉCNICO EN PLANEACIÓN", barra "Escenario 1 de 3"
2. Card: "📋 Alimentación sostenible" + contexto + 3 opciones
3. Elegir opción incorrecta → rojo + "Intentar de nuevo"
4. Elegir la correcta (e1_b — pasto de corte) → azul + "+20 XP" + "Siguiente escenario →"
5. Click → escenario 2 "Déficit presupuestal", barra al 33%
6. Completar escenario 2 → escenario 3 "Timing de comercialización", barra al 66%
7. Completar escenario 3 → panel "✓ Decisiones completadas", toast XP total, "Siguiente →" activo
8. Click → navega a `/aprendiz/zona2/m6` (stub)
