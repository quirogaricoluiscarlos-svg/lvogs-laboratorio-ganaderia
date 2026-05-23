# Zona 2 — Infraestructura + M1 (Activación) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Crear la infraestructura de Zona 2 (router + M1 Activación) y conectarla al Dashboard, habilitando el flujo completo M1–M7 de Zona 2 con M2–M7 como stubs.

**Architecture:** Sin hook separado — M1 Zona 2 es una página simple con 1 boolean (`videoIniciado`) inline. `Zona2Router` sigue el mismo patrón que `Zona1Router`. `RutaAprendiz` reemplaza el div placeholder por `Zona2Router`.

**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS, react-router-dom v6.

---

## Mapa de archivos

| Acción | Archivo | Responsabilidad |
|--------|---------|-----------------|
| Crear | `frontend/src/pages/zona2/Zona2Router.tsx` | Routing `/aprendiz/zona2/*` |
| Crear | `frontend/src/pages/zona2/Momento1Activacion.tsx` | Página M1 Zona 2 |
| Modificar | `frontend/src/pages/aprendiz/RutaAprendiz.tsx` | Conectar Zona2Router |

---

## Task 1: Crear `Zona2Router`

**Files:**
- Create: `frontend/src/pages/zona2/Zona2Router.tsx`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/pages/zona2/Zona2Router.tsx`:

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

export default function Zona2Router() {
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

- [ ] **Step 2: Verificar TypeScript**

```powershell
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npx tsc --noEmit
```

Esperado: sin errores.

---

## Task 2: Crear `Momento1Activacion` (Zona 2)

**Files:**
- Create: `frontend/src/pages/zona2/Momento1Activacion.tsx`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/pages/zona2/Momento1Activacion.tsx`:

```typescript
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'

export default function Momento1Activacion() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento, decisionesNarrativas } = useProgreso()
  const registrado = useRef(false)

  const yaCompletado =
    progreso?.zonas?.zona2?.momentosCompletados?.includes('m1') ?? false

  const [videoIniciado, setVideoIniciado] = useState(yaCompletado)

  const perfilM1 = decisionesNarrativas.m1

  const chigiuContexto =
    perfilM1 === 'observador'  ? 'bienvenida_observador'
  : perfilM1 === 'comunicador' ? 'bienvenida_comunicador'
  : 'bienvenida'

  useEffect(() => {
    if (videoIniciado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: 10, motivo: 'Zona 2 — Planeación iniciada' })
      completarMomento('zona2', 'm1')
    }
  }, [videoIniciado, yaCompletado, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona2"
      momentoActual="m1"
      puedeAvanzar={videoIniciado}
      onSiguiente={() => navigate('/aprendiz/zona2/m2')}
    >
      <div className="space-y-6">

        {/* Banner azul */}
        <div className="rounded-xl bg-gradient-to-br from-lvogs-azul to-blue-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium
                           bg-white/20 text-white">
            RAP 2 — Planeación
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            MISIÓN: PLANIFICAR EL FUTURO DE EL PORVENIR
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Ya sabés qué hay en la finca. Ahora viene lo difícil:
            planificar cómo mejorarla con los recursos disponibles.
          </p>
        </div>

        {/* Video testimonio */}
        <VideoPlayer
          zonaId="zona2"
          momento="m1"
          numero={1}
          titulo="Testimonio: lo que cuesta no planificar"
          descripcion="Un ganadero comparte lo que aprendió al no tener un plan"
          onPlay={() => setVideoIniciado(true)}
        />

        {/* Texto motivacional */}
        <div className="card p-6 space-y-3">
          <h2 className="font-semibold text-gray-800">¿Por qué planificar?</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            El diagnóstico que hiciste en la Zona 1 reveló los problemas de El Porvenir.
            Sin un plan, esos problemas seguirán. Con un plan basado en datos,
            Don Esteban puede tomar decisiones mejores y más seguras.
          </p>
        </div>

      </div>

      {/* Chigui — solo desktop */}
      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona2"
          momentoId="m1"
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

## Task 3: Conectar `RutaAprendiz` y verificar

**Files:**
- Modify: `frontend/src/pages/aprendiz/RutaAprendiz.tsx`

- [ ] **Step 1: Agregar import de Zona2Router**

En `frontend/src/pages/aprendiz/RutaAprendiz.tsx`, agregar el import de Zona2Router junto al de Zona1Router:

```typescript
import Zona1Router from '@/pages/zona1/Zona1Router'
import Zona2Router from '@/pages/zona2/Zona2Router'
```

- [ ] **Step 2: Reemplazar el placeholder de zona2**

En el mismo archivo, cambiar:

```typescript
// ANTES:
<Route path="zona2/*" element={<div className="p-8 text-center text-lvogs-gris">Zona 2 — En construcción (Sprint 5)</div>} />

// DESPUÉS:
<Route path="zona2/*" element={<Zona2Router />} />
```

- [ ] **Step 3: Verificar TypeScript**

```powershell
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npx tsc --noEmit
```

Esperado: sin errores.

- [ ] **Step 4: Verificar en el navegador**

Con backend en `http://localhost:8001` y frontend en `http://localhost:5176`:

1. Login como aprendiz → Dashboard
2. La tarjeta de Zona 2 dice "🔒 Bloqueada" en el Dashboard actual (el unlock de zonas no está implementado aún — es normal)
3. Navegar directamente a `http://localhost:5176/aprendiz/zona2` → redirige a `/aprendiz/zona2/m1`
4. M1 Zona 2 muestra: banner azul "MISIÓN: PLANIFICAR EL FUTURO DE EL PORVENIR", VideoPlayer placeholder, card de texto motivacional
5. Chigui aparece en desktop con el mensaje personalizado (observador/comunicador si viene de Zona 1, o el genérico si es la primera vez)
6. Click en play del VideoPlayer → botón "Siguiente →" se habilita + toast +10 XP
7. Click "Siguiente →" → navega a `/aprendiz/zona2/m2` (stub "Momento 2 — En construcción")
8. Botón "← Anterior" en m2 → regresa a m1
