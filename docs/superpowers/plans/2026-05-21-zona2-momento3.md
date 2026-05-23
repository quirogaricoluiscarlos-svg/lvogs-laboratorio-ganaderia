# Zona 2 — Momento 3 (Conceptual) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir M3 "Conceptual" de Zona 2 — quiz de 5 preguntas (presupuesto + calendario sanitario) con XP variable, y 2 videos de apoyo opcionales.

**Architecture:** Hook `useCuestionarioZ2M3` — idéntico en patrón a `useCuestionarioM3` de Zona 1 (respuestas → completado → enviar → enviado). Componente `Momento3Conceptual` con layout 60/40 (quiz/videos) igual que Zona 1 M3 pero con colores azul de Zona 2.

**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS, react-router-dom v6.

---

## Mapa de archivos

| Acción | Archivo | Responsabilidad |
|--------|---------|-----------------|
| Crear | `frontend/src/pages/zona2/hooks/useCuestionarioZ2M3.ts` | Preguntas, respuestas, enviado, puntaje, XP |
| Crear | `frontend/src/pages/zona2/Momento3Conceptual.tsx` | Página M3 — quiz + videos opcionales |
| Modificar | `frontend/src/pages/zona2/Zona2Router.tsx` | Reemplazar `MomentoStub num={3}` |

---

## Task 1: Crear hook `useCuestionarioZ2M3`

**Files:**
- Create: `frontend/src/pages/zona2/hooks/useCuestionarioZ2M3.ts`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/pages/zona2/hooks/useCuestionarioZ2M3.ts`:

```typescript
import { useState, useCallback, useMemo } from 'react'

export interface Pregunta {
  id:       string
  texto:    string
  opciones: string[]
  correcta: string
}

const PREGUNTAS: Pregunta[] = [
  // ---- Presupuesto ----
  {
    id: 'q_p1',
    texto: '¿Cuál es el primer paso para construir un presupuesto ganadero?',
    opciones: [
      'Identificar todas las fuentes de ingreso esperadas (venta de leche, carne, animales).',
      'Calcular el margen bruto del período anterior.',
      'Listar los egresos fijos del mes.',
      'Contactar al banco para pedir un préstamo.',
    ],
    correcta: 'Identificar todas las fuentes de ingreso esperadas (venta de leche, carne, animales).',
  },
  {
    id: 'q_p2',
    texto: '¿Qué muestra el margen bruto en un presupuesto?',
    opciones: [
      'El total de los egresos del período.',
      'La diferencia entre ingresos totales y egresos totales del período.',
      'El porcentaje de ganancia sobre cada animal vendido.',
      'El saldo de la cuenta bancaria al cierre del mes.',
    ],
    correcta: 'La diferencia entre ingresos totales y egresos totales del período.',
  },
  {
    id: 'q_p3',
    texto: '¿Qué debe hacerse cuando el presupuesto muestra un déficit?',
    opciones: [
      'Cerrar la finca temporalmente.',
      'Ignorarlo si es pequeño.',
      'Revisar y recortar egresos no esenciales o ajustar los ingresos proyectados.',
      'Vender todos los animales de inmediato.',
    ],
    correcta: 'Revisar y recortar egresos no esenciales o ajustar los ingresos proyectados.',
  },
  // ---- Calendario sanitario ----
  {
    id: 'q_c1',
    texto: '¿Qué actividad sanitaria es obligatoria por normativa y debe incluirse siempre en el calendario?',
    opciones: [
      'La desparasitación mensual.',
      'La vacuna contra la fiebre aftosa.',
      'El suministro de vitaminas trimestrales.',
      'El baño garrapaticida semanal.',
    ],
    correcta: 'La vacuna contra la fiebre aftosa.',
  },
  {
    id: 'q_c2',
    texto: '¿Por qué es importante respetar los períodos de retiro en el calendario sanitario?',
    opciones: [
      'Para ahorrar dinero en medicamentos.',
      'Para evitar residuos de medicamentos en la carne que afecten la salud del consumidor.',
      'Porque los animales crecen más rápido sin medicamentos.',
      'Para cumplir con el horario de la finca.',
    ],
    correcta: 'Para evitar residuos de medicamentos en la carne que afecten la salud del consumidor.',
  },
]

const RESP_CORRECTAS = Object.fromEntries(PREGUNTAS.map(p => [p.id, p.correcta]))
const RESP_INICIALES  = Object.fromEntries(PREGUNTAS.map(p => [p.id, '']))

export default function useCuestionarioZ2M3(yaCompletado = false) {
  const [respuestas, setRespuestas] = useState<Record<string, string>>(
    yaCompletado ? { ...RESP_CORRECTAS } : { ...RESP_INICIALES }
  )
  const [enviado, setEnviado] = useState(yaCompletado)

  const completado = Object.values(respuestas).every(r => r !== '')

  const puntaje = useMemo(() => {
    if (!enviado) return 0
    return PREGUNTAS.filter(p => respuestas[p.id] === p.correcta).length
  }, [enviado, respuestas])

  const xpGanado = 10 + puntaje * 2

  const responder = useCallback((qId: string, opcion: string) => {
    if (enviado) return
    setRespuestas(prev => ({ ...prev, [qId]: opcion }))
  }, [enviado])

  const enviar = useCallback(() => {
    if (!completado || enviado) return
    setEnviado(true)
  }, [completado, enviado])

  return {
    preguntas:  PREGUNTAS,
    respuestas,
    completado,
    enviado,
    puntaje,
    xpGanado,
    responder,
    enviar,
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

## Task 2: Crear `Momento3Conceptual` (Zona 2)

**Files:**
- Create: `frontend/src/pages/zona2/Momento3Conceptual.tsx`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/pages/zona2/Momento3Conceptual.tsx`:

```typescript
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useCuestionarioZ2M3 from './hooks/useCuestionarioZ2M3'

export default function Momento3Conceptual() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)

  const yaCompletado =
    progreso?.zonas?.zona2?.momentosCompletados?.includes('m3') ?? false

  const {
    preguntas, respuestas, completado, enviado,
    puntaje, xpGanado, responder, enviar,
  } = useCuestionarioZ2M3(yaCompletado)

  const respondidas = Object.values(respuestas).filter(r => r !== '').length

  useEffect(() => {
    if (enviado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: xpGanado, motivo: `Presupuesto y calendario: ${puntaje}/5` })
      completarMomento('zona2', 'm3')
    }
  }, [enviado, yaCompletado, xpGanado, puntaje, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona2"
      momentoActual="m3"
      puedeAvanzar={enviado}
      onAnterior={() => navigate('/aprendiz/zona2/m2')}
      onSiguiente={() => navigate('/aprendiz/zona2/m4')}
    >
      <div className="space-y-4">

        {/* Banner azul */}
        <div className="rounded-xl bg-gradient-to-br from-lvogs-azul to-blue-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium
                           bg-white/20 text-white">
            RAP 2 — Planeación
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            CONCEPTOS: PRESUPUESTO Y CALENDARIO SANITARIO
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Antes de planificar, necesitás dominar
            las dos herramientas clave de El Porvenir.
          </p>
        </div>

        {/* Grid: quiz + videos */}
        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-6">

          {/* ===== QUIZ ===== */}
          <div className="card p-6 space-y-6">

            {/* Barra de progreso */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Pregunta {respondidas} de {preguntas.length}
                </span>
                {enviado && (
                  <span className={`text-sm font-semibold ${
                    puntaje >= 3 ? 'text-sena-verde' : 'text-lvogs-tierra'
                  }`}>
                    {puntaje}/{preguntas.length} correctas
                  </span>
                )}
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1.5">
                <div
                  className="bg-lvogs-azul h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${(respondidas / preguntas.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Preguntas */}
            {preguntas.map((pregunta, idx) => (
              <div key={pregunta.id} className={idx > 0 ? 'border-t border-gray-100 pt-6' : ''}>
                <p className="font-semibold text-gray-800 mb-1 leading-snug">
                  {idx + 1}. {pregunta.texto}
                </p>
                <div className="space-y-2 mt-3">
                  {pregunta.opciones.map(opcion => {
                    const elegida    = respuestas[pregunta.id] === opcion
                    const esCorrecta = opcion === pregunta.correcta

                    let estilo = 'border-gray-200 bg-white hover:border-lvogs-azul hover:bg-lvogs-azul-claro'
                    if (!enviado && elegida) {
                      estilo = 'border-lvogs-azul bg-lvogs-azul-claro'
                    } else if (enviado && esCorrecta) {
                      estilo = 'border-sena-verde bg-sena-verde-claro cursor-default'
                    } else if (enviado && elegida && !esCorrecta) {
                      estilo = 'border-lvogs-rojo bg-lvogs-rojo-claro cursor-default'
                    } else if (enviado) {
                      estilo = 'border-gray-100 bg-gray-50 opacity-60 cursor-default'
                    }

                    return (
                      <button
                        key={opcion}
                        onClick={() => responder(pregunta.id, opcion)}
                        disabled={enviado}
                        className={`w-full text-left text-sm border-2 rounded-xl px-4 py-2.5
                                    transition-all duration-150 flex items-center justify-between
                                    ${estilo}`}
                      >
                        <span>{opcion}</span>
                        {enviado && esCorrecta && (
                          <span className="text-sena-verde font-bold flex-shrink-0 ml-2">✓</span>
                        )}
                        {enviado && elegida && !esCorrecta && (
                          <span className="text-lvogs-rojo font-bold flex-shrink-0 ml-2">✗</span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}

            {/* Botón ver resultados */}
            {completado && !enviado && (
              <button onClick={enviar} className="btn-primary w-full">
                Ver resultados →
              </button>
            )}

            {/* Panel de resultado */}
            {enviado && (
              <div className={`rounded-xl border-2 p-4 ${
                puntaje >= 3
                  ? 'border-sena-verde bg-sena-verde-claro'
                  : 'border-yellow-300 bg-yellow-50'
              }`}>
                <p className="font-semibold text-gray-800 mb-1">
                  {puntaje} / {preguntas.length} correctas — +{xpGanado} XP
                </p>
                <p className="text-sm text-lvogs-gris">
                  {puntaje === preguntas.length
                    ? '¡Perfecto! Estás listo para armar el plan de El Porvenir.'
                    : puntaje >= 3
                      ? '¡Bien! Repasá los videos si querés reforzar.'
                      : 'Mirá los videos de apoyo antes de continuar.'
                  }
                </p>
              </div>
            )}
          </div>

          {/* ===== VIDEOS DE APOYO ===== */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-700 flex items-center gap-2">
              📹 Videos de apoyo
            </h3>
            <VideoPlayer
              zonaId="zona2"
              momento="m3"
              numero={1}
              titulo="Tutorial: presupuesto en 5 pasos"
              descripcion="Cómo calcular ingresos, egresos y margen bruto"
            />
            <VideoPlayer
              zonaId="zona2"
              momento="m3"
              numero={2}
              titulo="Calendario sanitario anual"
              descripcion="Cómo programar vacunas, desparasitaciones y vitaminas"
            />
          </div>

        </div>
      </div>

      {/* Chigui — solo desktop */}
      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona2"
          momentoId="m3"
          contexto="bienvenida"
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

- [ ] **Step 1: Agregar import y reemplazar stub de m3**

Reemplazar el contenido completo de `frontend/src/pages/zona2/Zona2Router.tsx`:

```typescript
import { Routes, Route, Navigate } from 'react-router-dom'
import Momento1Activacion        from './Momento1Activacion'
import Momento2Contextualizacion from './Momento2Contextualizacion'
import Momento3Conceptual        from './Momento3Conceptual'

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
      <Route path="m4" element={<MomentoStub num={4} />} />
      <Route path="m5" element={<MomentoStub num={5} />} />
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

Navegar a `http://localhost:5176/aprendiz/zona2/m3`:

1. Layout: banner azul "CONCEPTOS: PRESUPUESTO Y CALENDARIO SANITARIO", grid 60/40
2. Izquierda: quiz con barra de progreso azul, 5 preguntas con 4 opciones cada una
3. Derecha: 2 VideoPlayers placeholders (presupuesto + calendario)
4. Responder las 5 preguntas → "Ver resultados →" aparece
5. Click "Ver resultados →" → correctas en verde ✓, incorrectas en rojo ✗, panel resultado con XP
6. "Siguiente →" activo → navega a `/aprendiz/zona2/m4` (stub)
