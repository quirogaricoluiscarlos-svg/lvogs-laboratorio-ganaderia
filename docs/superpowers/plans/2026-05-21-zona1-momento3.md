# Zona 1 — Momento 3 (Conceptual) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir M3 "Conceptual" — cuestionario mixto de 5 preguntas (4 teóricas + 1 aplicada) con XP variable según puntaje, y 2 videos opcionales de apoyo.

**Architecture:** Hook `useCuestionarioM3` maneja preguntas, respuestas, puntaje y estado `enviado`. `Momento3Conceptual` es UI pura: quiz a la izquierda (60%), videos de apoyo a la derecha (40%). Mismo patrón hook+componente que M1 y M2.

**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS, react-router-dom v6.

---

## Mapa de archivos

| Acción | Archivo | Responsabilidad |
|--------|---------|-----------------|
| Crear | `frontend/src/pages/zona1/hooks/useCuestionarioM3.ts` | Preguntas, respuestas, puntaje, XP, completado/enviado |
| Crear | `frontend/src/pages/zona1/Momento3Conceptual.tsx` | Página completa M3 — quiz + videos |
| Modificar | `frontend/src/pages/zona1/Zona1Router.tsx` | Reemplazar `MomentoStub num={3}` |

---

## Task 1: Crear hook `useCuestionarioM3`

**Files:**
- Create: `frontend/src/pages/zona1/hooks/useCuestionarioM3.ts`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/pages/zona1/hooks/useCuestionarioM3.ts`:

```typescript
import { useState, useCallback, useMemo } from 'react'

export interface Pregunta {
  id:       string
  texto:    string
  opciones: string[]
  correcta: string
  nota?:    string
}

const PREGUNTAS: Pregunta[] = [
  {
    id: 'q1',
    texto: '¿Cómo se clasifica una hembra adulta que tiene ternero al pie y está lactando?',
    opciones: ['Vaca horra', 'Vaca parida', 'Novilla de vientre', 'Ternera'],
    correcta: 'Vaca parida',
  },
  {
    id: 'q2',
    texto: '¿Cuál es la categoría de una hembra adulta que NO está lactando ni gestando actualmente?',
    opciones: ['Vaca parida', 'Ternera', 'Vaca horra', 'Novilla de vientre'],
    correcta: 'Vaca horra',
  },
  {
    id: 'q3',
    texto: 'Una hembra joven que aún no ha tenido su primer parto y está destinada a reproducción se llama:',
    opciones: ['Ternera', 'Vaca horra', 'Toro', 'Novilla de vientre'],
    correcta: 'Novilla de vientre',
  },
  {
    id: 'q4',
    texto: '¿Qué diferencia principal tiene un Toro frente a un Novillo de ceba?',
    opciones: [
      'El toro es más pesado',
      'El toro es reproductor (entero); el novillo va a ceba',
      'El novillo tiene cuernos y el toro no',
      'No hay diferencia, son la misma categoría',
    ],
    correcta: 'El toro es reproductor (entero); el novillo va a ceba',
  },
  {
    id: 'q5',
    texto: 'Don Esteban describe a uno de sus animales: "Hembra adulta, sin ternero al pie, lleva 8 meses vacía." ¿Cuál es su categoría?',
    opciones: ['Ternera', 'Novilla de vientre', 'Vaca parida', 'Vaca horra'],
    correcta: 'Vaca horra',
    nota: 'Este animal lo viste en El Porvenir durante el recorrido.',
  },
]

const RESPUESTAS_CORRECTAS = Object.fromEntries(PREGUNTAS.map(p => [p.id, p.correcta]))
const RESPUESTAS_INICIALES  = Object.fromEntries(PREGUNTAS.map(p => [p.id, '']))

export default function useCuestionarioM3(yaCompletado = false) {
  const [respuestas, setRespuestas] = useState<Record<string, string>>(
    yaCompletado ? { ...RESPUESTAS_CORRECTAS } : { ...RESPUESTAS_INICIALES }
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

## Task 2: Crear `Momento3Conceptual`

**Files:**
- Create: `frontend/src/pages/zona1/Momento3Conceptual.tsx`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/pages/zona1/Momento3Conceptual.tsx`:

```typescript
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useCuestionarioM3 from './hooks/useCuestionarioM3'

export default function Momento3Conceptual() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)

  const yaCompletado =
    progreso?.zonas?.zona1?.momentosCompletados?.includes('m3') ?? false

  const {
    preguntas, respuestas, completado, enviado,
    puntaje, xpGanado, responder, enviar,
  } = useCuestionarioM3(yaCompletado)

  const chigiuContexto = enviado
    ? (puntaje >= 3 ? 'cuestionario_correcto' : 'cuestionario_error')
    : 'inventario'

  const respondidas = Object.values(respuestas).filter(r => r !== '').length

  useEffect(() => {
    if (enviado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: xpGanado, motivo: `Conceptos ganaderos: ${puntaje}/5` })
      completarMomento('zona1', 'm3')
    }
  }, [enviado, yaCompletado, xpGanado, puntaje, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona1"
      momentoActual="m3"
      puedeAvanzar={enviado}
      onAnterior={() => navigate('/aprendiz/zona1/m2')}
      onSiguiente={() => navigate('/aprendiz/zona1/m4')}
    >
      <div className="space-y-4">

        {/* Banner */}
        <div className="rounded-xl bg-gradient-to-br from-sena-verde to-green-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium
                           bg-white/20 text-white">
            RAP 1 — Diagnóstico
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            CONCEPTOS: INVENTARIO GANADERO
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Antes de inventariar, necesitás saber qué estás contando.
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
                  className="bg-sena-verde h-1.5 rounded-full transition-all duration-300"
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
                {pregunta.nota && (
                  <p className="text-xs text-lvogs-gris italic mb-2">{pregunta.nota}</p>
                )}
                <div className="space-y-2 mt-3">
                  {pregunta.opciones.map(opcion => {
                    const elegida    = respuestas[pregunta.id] === opcion
                    const esCorrecta = opcion === pregunta.correcta

                    let estilo = 'border-gray-200 bg-white hover:border-sena-verde-medio hover:bg-sena-verde-claro'
                    if (!enviado && elegida) {
                      estilo = 'border-sena-verde bg-sena-verde-claro'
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
                    ? '¡Perfecto! Estás listo para el inventario real.'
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
              zonaId="zona1"
              momento="m3"
              numero={1}
              titulo="Tutorial: Inventario ganadero"
              descripcion="Cómo clasificar y registrar animales en campo"
            />
            <VideoPlayer
              zonaId="zona1"
              momento="m3"
              numero={2}
              titulo="Infraestructura: puntos críticos"
              descripcion="Qué observar en cercas, bebederos y corrales"
            />
          </div>

        </div>
      </div>

      {/* Chigui flotante — solo desktop */}
      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona1"
          momentoId="m3"
          contexto={chigiuContexto}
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

- [ ] **Step 1: Agregar import y reemplazar el stub de m3**

Reemplazar el contenido completo de `frontend/src/pages/zona1/Zona1Router.tsx`:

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

export default function Zona1Router() {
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

Con backend corriendo en `http://localhost:8001` y frontend en `http://localhost:5176`:

1. Login como aprendiz → completar M1 → M2 → "Siguiente →" llega a `/aprendiz/zona1/m3`
2. Verificar layout: banner verde arriba, quiz a la izquierda (60%), 2 VideoPlayers a la derecha (40%)
3. La barra de progreso dice "Pregunta 0 de 5"
4. Botón "Ver resultados →" NO aparece aún
5. Responder q1 → el botón elegido resalta en verde, barra sube a "1 de 5"
6. Responder las 5 preguntas → barra dice "5 de 5" → botón "Ver resultados →" aparece
7. Click "Ver resultados →" → cada pregunta muestra ✓ o ✗ → panel de resultado con puntaje + XP
8. Toast de XP (entre 10 y 20 XP según puntaje)
9. Botón "Siguiente →" en el footer se habilita → navega a `/aprendiz/zona1/m4` (stub)
10. Chigui muestra `cuestionario_correcto` (verde) si ≥3/5, o `cuestionario_error` (amarillo) si <3/5
11. Volver a M3 → quiz aparece en modo solo lectura (ya enviado)
