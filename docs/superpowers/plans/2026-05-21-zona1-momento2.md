# Zona 1 — Momento 2 (Contextualización) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir la página Momento 2 de Zona 1 (Contextualización ODS) con animación introductoria y actividad de matching drag-and-drop que conecta los ODS 2, 12 y 15 con situaciones concretas de la finca El Porvenir.

**Architecture:** Hook `useMatchingODS` maneja todo el estado del matching (pares, feedback, completado). `Momento2Contextualizacion` es UI pura que usa el hook y `ZonaLayout`. Sigue exactamente el mismo patrón que M1 (`useChatEsteban` / `Momento1Activacion`).

**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS v3, react-router-dom v6, HTML5 Drag-and-Drop API nativa (sin librerías externas).

---

## Mapa de archivos

| Acción | Archivo | Responsabilidad |
|--------|---------|-----------------|
| Crear | `frontend/src/pages/zona1/hooks/useMatchingODS.ts` | Lógica de pares, validación y feedback del matching |
| Crear | `frontend/src/pages/zona1/Momento2Contextualizacion.tsx` | Página completa M2 — banner, animación, matching |
| Modificar | `frontend/src/pages/zona1/Zona1Router.tsx` | Reemplazar `MomentoStub num={2}` por `<Momento2Contextualizacion />` |

---

## Task 1: Crear hook `useMatchingODS`

**Files:**
- Create: `frontend/src/pages/zona1/hooks/useMatchingODS.ts`

- [ ] **Step 1: Crear el archivo con el hook completo**

Crear `frontend/src/pages/zona1/hooks/useMatchingODS.ts`:

```typescript
import { useState, useCallback } from 'react'

// ---- Datos del matching ----
export const ODS_ITEMS = [
  { id: 'ods2',  emoji: '🌾', codigo: 'ODS 2',  nombre: 'Hambre Cero' },
  { id: 'ods12', emoji: '♻️', codigo: 'ODS 12', nombre: 'Producción y Consumo Responsables' },
  { id: 'ods15', emoji: '🌿', codigo: 'ODS 15', nombre: 'Vida de Ecosistemas Terrestres' },
] as const

export const SITUACIONES = [
  {
    id: 'sit_ecosistemas',
    texto: 'Los potreros degradados y sin sombra de El Porvenir deterioran el suelo y la biodiversidad.',
  },
  {
    id: 'sit_alimentaria',
    texto: 'La baja producción de leche y carne de El Porvenir reduce el acceso a proteína animal en la región.',
  },
  {
    id: 'sit_insumos',
    texto: 'El uso ineficiente de insumos y la sobrexplotación de potreros generan pérdidas económicas y daño ambiental.',
  },
] as const

const PARES_CORRECTOS: Record<string, string> = {
  ods2:  'sit_alimentaria',
  ods12: 'sit_insumos',
  ods15: 'sit_ecosistemas',
}

type FeedbackItem = 'pendiente' | 'correcto' | 'incorrecto'

const IDS_ODS = ODS_ITEMS.map(o => o.id)

const PARES_INICIALES: Record<string, string | null> =
  Object.fromEntries(IDS_ODS.map(id => [id, null]))

const FEEDBACK_INICIAL: Record<string, FeedbackItem> =
  Object.fromEntries(IDS_ODS.map(id => [id, 'pendiente' as FeedbackItem]))

export default function useMatchingODS(yaCompletado = false) {
  const [pares, setPares] = useState<Record<string, string | null>>(
    yaCompletado ? { ...PARES_CORRECTOS } : { ...PARES_INICIALES }
  )
  const [feedback, setFeedback] = useState<Record<string, FeedbackItem>>(
    yaCompletado
      ? Object.fromEntries(IDS_ODS.map(id => [id, 'correcto' as FeedbackItem]))
      : { ...FEEDBACK_INICIAL }
  )
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const [completado, setCompletado] = useState(yaCompletado)

  const todosPareados = Object.values(pares).every(v => v !== null)

  const handleDragStart = useCallback((odsId: string) => {
    setDraggingId(odsId)
  }, [])

  const handleDrop = useCallback((situacionId: string) => {
    if (!draggingId) return
    const dragged = draggingId
    setDraggingId(null)

    setPares(prev => {
      const next = { ...prev }
      // Si la situación ya tenía otro ODS asignado, liberarlo
      const odsAnterior = Object.keys(next).find(k => next[k] === situacionId)
      if (odsAnterior) next[odsAnterior] = null
      next[dragged] = situacionId
      return next
    })
    setFeedback(prev => ({ ...prev, [dragged]: 'pendiente' }))
  }, [draggingId])

  const verificar = useCallback(() => {
    const nuevoFeedback: Record<string, FeedbackItem> = {}
    const nuevosPares: Record<string, string | null> = { ...pares }

    IDS_ODS.forEach(odsId => {
      if (pares[odsId] === PARES_CORRECTOS[odsId]) {
        nuevoFeedback[odsId] = 'correcto'
      } else {
        nuevoFeedback[odsId] = 'incorrecto'
        nuevosPares[odsId] = null
      }
    })

    setFeedback(nuevoFeedback)
    setPares(nuevosPares)

    if (Object.values(nuevoFeedback).every(f => f === 'correcto')) {
      setCompletado(true)
    }
  }, [pares])

  return {
    odsItems:        ODS_ITEMS,
    situaciones:     SITUACIONES,
    pares,
    feedback,
    draggingId,
    completado,
    todosPareados,
    handleDragStart,
    handleDrop,
    verificar,
  }
}
```

- [ ] **Step 2: Verificar TypeScript**

```powershell
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npx tsc --noEmit
```

Esperado: sin errores relacionados con `useMatchingODS.ts`.

---

## Task 2: Crear `Momento2Contextualizacion`

**Files:**
- Create: `frontend/src/pages/zona1/Momento2Contextualizacion.tsx`

- [ ] **Step 1: Crear el archivo con el componente completo**

Crear `frontend/src/pages/zona1/Momento2Contextualizacion.tsx`:

```typescript
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useMatchingODS from './hooks/useMatchingODS'

export default function Momento2Contextualizacion() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)

  const yaCompletado =
    progreso?.zonas?.zona1?.momentosCompletados?.includes('m2') ?? false

  const {
    odsItems, situaciones, pares, feedback, draggingId,
    completado, todosPareados, handleDragStart, handleDrop, verificar,
  } = useMatchingODS(yaCompletado)

  useEffect(() => {
    if (completado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: 15, motivo: 'Contexto ODS comprendido' })
      completarMomento('zona1', 'm2')
    }
  }, [completado, yaCompletado, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona1"
      momentoActual="m2"
      puedeAvanzar={completado}
      onAnterior={() => navigate('/aprendiz/zona1/m1')}
      onSiguiente={() => navigate('/aprendiz/zona1/m3')}
    >
      <div className="space-y-6">

        {/* ===== BLOQUE 1: BANNER + ANIMACIÓN ===== */}
        <div className="space-y-4">
          <div className="rounded-xl bg-gradient-to-br from-sena-verde to-green-800 p-6 text-white">
            <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium
                             bg-white/20 text-white">
              RAP 1 — Diagnóstico
            </span>
            <h1 className="text-2xl font-bold tracking-tight mb-2">
              CONTEXTO: ¿POR QUÉ IMPORTA EL PORVENIR?
            </h1>
            <p className="text-sm text-white/80 leading-relaxed">
              La ganadería sostenible no es solo producción — es seguridad alimentaria,
              uso responsable de recursos y cuidado del ecosistema. Tres ODS guían este diagnóstico.
            </p>
          </div>

          <VideoPlayer
            zonaId="zona1"
            momento="m2"
            numero={1}
            tipo="animacion"
            titulo="Los ODS y la ganadería sostenible"
            descripcion="Animación sobre ODS 2, 12 y 15 aplicados a la ganadería"
          />
        </div>

        {/* ===== BLOQUE 2: MATCHING ===== */}
        <div className="card p-6 space-y-4">
          <div>
            <h2 className="font-semibold text-gray-800 mb-1">
              Conecta cada ODS con su situación en El Porvenir
            </h2>
            <p className="text-sm text-lvogs-gris">
              Arrastrá cada ODS hacia la situación que mejor lo representa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* ---- Columna izquierda: ODS draggables ---- */}
            <div className="space-y-3">
              <p className="text-xs font-semibold text-lvogs-gris uppercase tracking-wide">
                ODS
              </p>
              {odsItems.map(ods => (
                pares[ods.id] === null
                  ? (
                    <div
                      key={ods.id}
                      draggable
                      onDragStart={() => handleDragStart(ods.id)}
                      className={`flex items-center gap-3 bg-sena-verde-claro
                                  border-2 border-sena-verde-medio rounded-xl px-4 py-3
                                  cursor-grab select-none transition-all duration-150
                                  hover:border-sena-verde hover:shadow-sm
                                  ${draggingId === ods.id ? 'opacity-50 scale-95' : ''}`}
                    >
                      <span className="text-2xl flex-shrink-0">{ods.emoji}</span>
                      <div>
                        <p className="text-xs font-bold text-sena-verde">{ods.codigo}</p>
                        <p className="text-xs text-lvogs-gris leading-tight">{ods.nombre}</p>
                      </div>
                    </div>
                  )
                  : (
                    <div
                      key={ods.id}
                      className="border-2 border-dashed border-gray-200 rounded-xl h-16
                                 flex items-center justify-center text-xs text-gray-400"
                    >
                      asignado →
                    </div>
                  )
              ))}
            </div>

            {/* ---- Columna derecha: drop zones ---- */}
            <div className="space-y-3">
              <p className="text-xs font-semibold text-lvogs-gris uppercase tracking-wide">
                Situaciones
              </p>
              {situaciones.map(sit => {
                const odsEnEstaZona = odsItems.find(o => pares[o.id] === sit.id)
                const esCorrecta    = odsEnEstaZona
                  ? feedback[odsEnEstaZona.id] === 'correcto'
                  : false

                return (
                  <div
                    key={sit.id}
                    onDragOver={e => e.preventDefault()}
                    onDrop={() => { if (!esCorrecta) handleDrop(sit.id) }}
                    className={`rounded-xl border-2 p-3 min-h-16 transition-colors duration-150
                      ${!odsEnEstaZona
                        ? 'border-dashed border-gray-300 bg-gray-50 hover:border-sena-verde-medio hover:bg-sena-verde-claro'
                        : esCorrecta
                          ? 'border-sena-verde bg-sena-verde-claro cursor-default'
                          : 'border-sena-verde-medio bg-sena-verde-claro'
                      }`}
                  >
                    {odsEnEstaZona && (
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <span className="text-sm">{odsEnEstaZona.emoji}</span>
                        <span className="text-xs font-semibold text-sena-verde">
                          {odsEnEstaZona.codigo}{esCorrecta ? ' ✓' : ''}
                        </span>
                      </div>
                    )}
                    <p className="text-sm text-gray-700 leading-relaxed">{sit.texto}</p>
                  </div>
                )
              })}

              {/* Nota: en la línea className de la drop zone:
                  - vacía: 'border-dashed border-gray-300 bg-gray-50 hover:border-sena-verde-medio'
                  - con par pendiente: 'border-sena-verde-medio bg-sena-verde-claro'
                  - correcta: 'border-sena-verde bg-sena-verde-claro cursor-default'
                  Se evitan modificadores /N en colores custom para compatibilidad garantizada. */}
            </div>
          </div>

          {/* Botón verificar — solo cuando todos están pareados y aún no completado */}
          {todosPareados && !completado && (
            <button
              onClick={verificar}
              className="btn-primary w-full"
            >
              Verificar conexiones →
            </button>
          )}

          {/* Mensaje de completado */}
          {completado && (
            <div className="text-center py-2">
              <span className="text-sm text-sena-verde font-medium">
                ✓ ¡Correcto! Ya entendés cómo conectan los ODS con la realidad de El Porvenir.
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Chigui flotante — solo desktop */}
      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona1"
          momentoId="m2"
          contexto="ods"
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

Esperado: sin errores. Si hay error de tipo en `bg-sena-verde-claro/30` (improbable en Tailwind v3), reemplazar por `bg-sena-verde-claro`.

---

## Task 3: Conectar `Zona1Router` y verificar en el navegador

**Files:**
- Modify: `frontend/src/pages/zona1/Zona1Router.tsx`

- [ ] **Step 1: Importar y conectar `Momento2Contextualizacion`**

En `frontend/src/pages/zona1/Zona1Router.tsx`, el archivo actual es:

```typescript
import { Routes, Route, Navigate } from 'react-router-dom'
import Momento1Activacion from './Momento1Activacion'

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
      <Route path="m2" element={<MomentoStub num={2} />} />
      <Route path="m3" element={<MomentoStub num={3} />} />
      <Route path="m4" element={<MomentoStub num={4} />} />
      <Route path="m5" element={<MomentoStub num={5} />} />
      <Route path="m6" element={<MomentoStub num={6} />} />
      <Route path="m7" element={<MomentoStub num={7} />} />
    </Routes>
  )
}
```

Reemplazar por:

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

export default function Zona1Router() {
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

- [ ] **Step 3: Levantar el servidor de desarrollo**

```powershell
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npm run dev
```

Abrir `http://localhost:5176` y verificar el siguiente flujo:

1. Login como aprendiz → Dashboard
2. Click "Iniciar zona →" en Zona 1 → `/aprendiz/zona1/m1`
3. Completar M1 (chat Don Esteban hasta el final) → click "Siguiente →"
4. Llega a `/aprendiz/zona1/m2`

En M2 verificar:
- Header de LVOGS con barra de progreso mostrando M2 activo
- Banner verde con título "CONTEXTO: ¿POR QUÉ IMPORTA EL PORVENIR?"
- VideoPlayer con placeholder de animación (archivo no existe aún)
- Sección "Conecta cada ODS con su situación" visible sin bloqueo
- 3 tarjetas ODS verdes en columna izquierda, 3 drop zones en columna derecha
- Botón "Verificar" no visible todavía (faltan pares)
- Chigui en esquina inferior derecha (desktop) con texto sobre ODS

Verificar el flujo del matching:
5. Arrastrar ODS 2 a cualquier situación → slot izquierdo queda como "asignado →", la drop zone muestra el ODS
6. Arrastrar ODS 2 a otra situación → la primera queda libre, la nueva muestra el ODS
7. Completar los 3 pares (sin importar si son correctos) → botón "Verificar conexiones →" aparece
8. Click "Verificar" con pares incorrectos → los incorrectos se liberan, el correcto queda verde con "✓"
9. Corregir y verificar nuevamente → al acertar todos, aparece el mensaje "✓ ¡Correcto! Ya entendés…"
10. Toast "+15 XP — Contexto ODS comprendido" aparece brevemente
11. Botón "Siguiente →" del footer se habilita y navega a `/aprendiz/zona1/m3` (stub)

- [ ] **Step 4: Commit final**

```powershell
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0"
git add frontend/src/pages/zona1/hooks/useMatchingODS.ts
git add frontend/src/pages/zona1/Momento2Contextualizacion.tsx
git add frontend/src/pages/zona1/Zona1Router.tsx
git commit -m "feat: add Zona1 M2 Contextualizacion with ODS drag-and-drop matching"
```
