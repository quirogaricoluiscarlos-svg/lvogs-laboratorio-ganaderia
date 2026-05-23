# Zona 2 — Momento 2 (Contextualización) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir M2 "Contextualización" de Zona 2 — animación de los 4 ejes de gestión ganadera + quiz de 4 preguntas (todas deben ser correctas para avanzar, XP variable).

**Architecture:** Hook `useCuestionarioZ2M2` gestiona preguntas, respuestas, feedback progresivo y XP. Componente es UI pura. Mismo patrón hook+componente de los momentos anteriores.

**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS, react-router-dom v6.

---

## Mapa de archivos

| Acción | Archivo | Responsabilidad |
|--------|---------|-----------------|
| Crear | `frontend/src/pages/zona2/hooks/useCuestionarioZ2M2.ts` | Preguntas, feedback progresivo, XP |
| Crear | `frontend/src/pages/zona2/Momento2Contextualizacion.tsx` | Página M2 — animación + quiz |
| Modificar | `frontend/src/pages/zona2/Zona2Router.tsx` | Reemplazar `MomentoStub num={2}` |

---

## Task 1: Crear hook `useCuestionarioZ2M2`

**Files:**
- Create: `frontend/src/pages/zona2/hooks/useCuestionarioZ2M2.ts`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/pages/zona2/hooks/useCuestionarioZ2M2.ts`:

```typescript
import { useState, useCallback } from 'react'

export interface PreguntaEje {
  id:       string
  eje:      string
  emoji:    string
  texto:    string
  opciones: string[]
  correcta: string
}

const PREGUNTAS: PreguntaEje[] = [
  {
    id: 'q_sanidad', eje: 'Sanidad', emoji: '🏥',
    texto: '¿Cuál es el objetivo principal del eje Sanidad en un plan ganadero?',
    opciones: [
      'Prevenir enfermedades y mantener el hato sano mediante vacunaciones y controles periódicos.',
      'Aumentar la producción de leche y carne en el menor tiempo posible.',
      'Gestionar la venta de animales en el mejor momento del mercado.',
      'Controlar el ciclo reproductivo del hato.',
    ],
    correcta: 'Prevenir enfermedades y mantener el hato sano mediante vacunaciones y controles periódicos.',
  },
  {
    id: 'q_alim', eje: 'Alimentación', emoji: '🌿',
    texto: '¿Qué planifica el eje Alimentación?',
    opciones: [
      'La frecuencia de vacunación anual del hato.',
      'El manejo de pasturas, suplementación y acceso al agua para garantizar la nutrición del hato.',
      'El registro de nacimientos y muertes del hato.',
      'Los canales de comercialización de la producción.',
    ],
    correcta: 'El manejo de pasturas, suplementación y acceso al agua para garantizar la nutrición del hato.',
  },
  {
    id: 'q_repro', eje: 'Reproducción', emoji: '🐄',
    texto: '¿Cuál es el indicador clave del eje Reproducción?',
    opciones: [
      'El precio de venta de los animales por kilogramo.',
      'La tasa de mortalidad del hato.',
      'El porcentaje de natalidad y el intervalo entre partos.',
      'La cantidad de suplemento alimenticio consumido.',
    ],
    correcta: 'El porcentaje de natalidad y el intervalo entre partos.',
  },
  {
    id: 'q_comerc', eje: 'Comercialización', emoji: '💰',
    texto: '¿Qué ayuda a decidir el eje Comercialización?',
    opciones: [
      'Cuándo y cómo vender la producción para maximizar el ingreso de la finca.',
      'Qué vacunas aplicar en cada etapa del año.',
      'Cuánto pasto sembrar por potrero.',
      'Cuál es la condición corporal ideal del hato.',
    ],
    correcta: 'Cuándo y cómo vender la producción para maximizar el ingreso de la finca.',
  },
]

type FeedbackItem = 'correcto' | 'incorrecto' | 'pendiente'

const IDS = PREGUNTAS.map(p => p.id)

export default function useCuestionarioZ2M2(yaCompletado = false) {
  const [respuestas, setRespuestas] = useState<Record<string, string>>(
    yaCompletado
      ? Object.fromEntries(PREGUNTAS.map(p => [p.id, p.correcta]))
      : Object.fromEntries(IDS.map(id => [id, '']))
  )
  const [feedback, setFeedback] = useState<Record<string, FeedbackItem>>(
    yaCompletado
      ? Object.fromEntries(IDS.map(id => [id, 'correcto' as FeedbackItem]))
      : Object.fromEntries(IDS.map(id => [id, 'pendiente' as FeedbackItem]))
  )
  const [completado, setCompletado] = useState(yaCompletado)

  const puntaje  = Object.values(feedback).filter(f => f === 'correcto').length
  const xpGanado = 10 + puntaje * 2

  const canVerify = !completado &&
    PREGUNTAS.every(p => feedback[p.id] === 'correcto' || respuestas[p.id] !== '')

  const responder = useCallback((qId: string, opcion: string) => {
    setRespuestas(prev => ({ ...prev, [qId]: opcion }))
    setFeedback(prev => ({ ...prev, [qId]: 'pendiente' }))
  }, [])

  const verificar = useCallback(() => {
    setFeedback(prev => {
      const next = { ...prev }
      PREGUNTAS.forEach(p => {
        if (next[p.id] === 'correcto') return
        next[p.id] = respuestas[p.id] === p.correcta ? 'correcto' : 'incorrecto'
      })
      if (Object.values(next).every(f => f === 'correcto')) {
        setCompletado(true)
      }
      return next
    })
  }, [respuestas])

  return {
    preguntas:  PREGUNTAS,
    respuestas,
    feedback,
    completado,
    canVerify,
    puntaje,
    xpGanado,
    responder,
    verificar,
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

## Task 2: Crear `Momento2Contextualizacion` (Zona 2)

**Files:**
- Create: `frontend/src/pages/zona2/Momento2Contextualizacion.tsx`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/pages/zona2/Momento2Contextualizacion.tsx`:

```typescript
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useCuestionarioZ2M2 from './hooks/useCuestionarioZ2M2'

export default function Momento2Contextualizacion() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)

  const yaCompletado =
    progreso?.zonas?.zona2?.momentosCompletados?.includes('m2') ?? false

  const {
    preguntas, respuestas, feedback, completado,
    canVerify, puntaje, xpGanado, responder, verificar,
  } = useCuestionarioZ2M2(yaCompletado)

  useEffect(() => {
    if (completado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: xpGanado, motivo: `Ejes de planeación: ${puntaje}/4` })
      completarMomento('zona2', 'm2')
    }
  }, [completado, yaCompletado, xpGanado, puntaje, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona2"
      momentoActual="m2"
      puedeAvanzar={completado}
      onAnterior={() => navigate('/aprendiz/zona2/m1')}
      onSiguiente={() => navigate('/aprendiz/zona2/m3')}
    >
      <div className="space-y-6">

        {/* Bloque 1: Banner + Animación */}
        <div className="space-y-4">
          <div className="rounded-xl bg-gradient-to-br from-lvogs-azul to-blue-800 p-6 text-white">
            <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium
                             bg-white/20 text-white">
              RAP 2 — Planeación
            </span>
            <h1 className="text-2xl font-bold tracking-tight mb-2">
              CONTEXTO: LOS 4 EJES DE LA PLANEACIÓN GANADERA
            </h1>
            <p className="text-sm text-white/80 leading-relaxed">
              Toda planeación exitosa cubre 4 dimensiones clave.
              Comprendelas antes de armar el plan de El Porvenir.
            </p>
          </div>
          <VideoPlayer
            zonaId="zona2"
            momento="m2"
            numero={1}
            tipo="animacion"
            titulo="Los 4 ejes de gestión ganadera"
            descripcion="Sanidad · Alimentación · Reproducción · Comercialización"
          />
        </div>

        {/* Bloque 2: Quiz */}
        <div className="card p-6 space-y-6">

          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-800">¿Qué planifica cada eje?</h2>
            <span className="text-sm font-semibold text-lvogs-azul">
              {puntaje} / 4 correctas
            </span>
          </div>

          {preguntas.map((p, idx) => {
            const fb = feedback[p.id]
            return (
              <div key={p.id} className={idx > 0 ? 'border-t border-gray-100 pt-6' : ''}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">{p.emoji}</span>
                  <span className="badge badge-azul">{p.eje}</span>
                </div>
                <p className="font-semibold text-gray-800 mb-3 leading-snug">{p.texto}</p>
                <div className="space-y-2">
                  {p.opciones.map(op => {
                    const elegida = respuestas[p.id] === op
                    let estilo = 'border-gray-200 bg-white hover:border-lvogs-azul hover:bg-lvogs-azul-claro'
                    if (fb === 'correcto' && op === p.correcta) {
                      estilo = 'border-lvogs-azul bg-lvogs-azul-claro cursor-default'
                    } else if (fb === 'incorrecto' && elegida) {
                      estilo = 'border-lvogs-rojo bg-lvogs-rojo-claro cursor-default'
                    } else if (fb === 'pendiente' && elegida) {
                      estilo = 'border-lvogs-azul bg-lvogs-azul-claro'
                    } else if (fb === 'correcto') {
                      estilo = 'border-gray-100 bg-gray-50 opacity-50 cursor-default'
                    }
                    return (
                      <button
                        key={op}
                        onClick={() => responder(p.id, op)}
                        disabled={fb === 'correcto'}
                        className={`w-full text-left text-sm border-2 rounded-xl px-4 py-2.5
                                    transition-all duration-150 flex items-center justify-between
                                    ${estilo}`}
                      >
                        <span>{op}</span>
                        {fb === 'correcto' && op === p.correcta && (
                          <span className="text-lvogs-azul font-bold flex-shrink-0 ml-2">✓</span>
                        )}
                        {fb === 'incorrecto' && elegida && (
                          <span className="text-lvogs-rojo font-bold flex-shrink-0 ml-2">✗</span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}

          {canVerify && (
            <button onClick={verificar} className="btn-primary w-full">
              Verificar →
            </button>
          )}

          {completado && (
            <div className="rounded-xl border-2 border-lvogs-azul bg-lvogs-azul-claro p-4">
              <p className="font-semibold text-gray-800">
                +{xpGanado} XP — ¡Bien! Ya entendés los ejes de la planeación.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Chigui — solo desktop */}
      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona2"
          momentoId="m2"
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

- [ ] **Step 1: Agregar import y reemplazar stub de m2**

Reemplazar el contenido completo de `frontend/src/pages/zona2/Zona2Router.tsx`:

```typescript
import { Routes, Route, Navigate } from 'react-router-dom'
import Momento1Activacion        from './Momento1Activacion'
import Momento2Contextualizacion from './Momento2Contextualizacion'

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
      <Route path="m3" element={<MomentoStub num={3} />} />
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

Navegar a `http://localhost:5176/aprendiz/zona2/m2`:

1. Verificar layout: banner azul, VideoPlayer de animación, card de quiz con 4 preguntas (una por eje con emoji y badge)
2. "X / 4 correctas" muestra 0 al inicio
3. Botón "Verificar →" no visible hasta seleccionar las 4 respuestas
4. Seleccionar las 4 respuestas (aunque sean incorrectas) → "Verificar →" aparece
5. Click "Verificar" con errores → respuestas incorrectas en rojo ✗, correctas en azul ✓ (bloqueadas)
6. Cambiar respuestas incorrectas → "Verificar →" re-aparece para esas preguntas
7. Verificar con todas correctas → panel "+X XP — ¡Bien!..." + "Siguiente →" activo
8. Click "Siguiente →" → navega a `/aprendiz/zona2/m3` (stub)
