# Zona 1 — Momento 4 (Procedimental) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir M4 "Procedimental" — simulador de inventario ganadero con tabla de 7 categorías, steppers de conteo, validación contra los 11 bovinos reales de El Porvenir, y XP variable según primer intento.

**Architecture:** Hook `useInventarioM4` maneja conteos, errores, tracking de primer intento y XP. `Momento4Procedimental` es UI pura. Mismo patrón hook+componente de M1–M3.

**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS, react-router-dom v6.

---

## Mapa de archivos

| Acción | Archivo | Responsabilidad |
|--------|---------|-----------------|
| Crear | `frontend/src/pages/zona1/hooks/useInventarioM4.ts` | Conteos, validación, XP, primerIntento |
| Crear | `frontend/src/pages/zona1/Momento4Procedimental.tsx` | Página M4 — banner, animación, tabla |
| Modificar | `frontend/src/pages/zona1/Zona1Router.tsx` | Reemplazar `MomentoStub num={4}` |

---

## Task 1: Crear hook `useInventarioM4`

**Files:**
- Create: `frontend/src/pages/zona1/hooks/useInventarioM4.ts`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/pages/zona1/hooks/useInventarioM4.ts`:

```typescript
import { useState, useCallback, useRef } from 'react'

export const CATEGORIAS = [
  { id: 'vaca_parida',     label: 'Vaca parida',        hint: 'Hembra adulta con ternero al pie, lactando' },
  { id: 'vaca_horra',      label: 'Vaca horra',         hint: 'Hembra adulta sin ternero, no lactando' },
  { id: 'novilla_vientre', label: 'Novilla de vientre', hint: 'Hembra joven, sin primer parto' },
  { id: 'toro',            label: 'Toro',               hint: 'Macho reproductor entero' },
  { id: 'novillo_ceba',    label: 'Novillo de ceba',    hint: 'Macho joven destinado a ceba' },
  { id: 'ternero',         label: 'Ternero',            hint: 'Cría macho menor de 1 año' },
  { id: 'ternera',         label: 'Ternera',            hint: 'Cría hembra menor de 1 año' },
] as const

const INVENTARIO_CORRECTO: Record<string, number> = {
  vaca_parida:     2,   // b1, b2 — inspeccionados en M2
  vaca_horra:      2,   // b9, b10
  novilla_vientre: 1,   // b4
  toro:            1,   // b8
  novillo_ceba:    3,   // b5, b6, b7
  ternero:         1,   // b3
  ternera:         1,   // b11
}                       // suma: 11

const IDS = CATEGORIAS.map(c => c.id)
const CONTEOS_INICIALES = Object.fromEntries(IDS.map(id => [id, 0]))
const ERRORES_INICIALES = Object.fromEntries(IDS.map(id => [id, false]))

export default function useInventarioM4(yaCompletado = false) {
  const [conteos, setConteos]       = useState<Record<string, number>>(
    yaCompletado ? { ...INVENTARIO_CORRECTO } : { ...CONTEOS_INICIALES }
  )
  const [errores, setErrores]       = useState<Record<string, boolean>>({ ...ERRORES_INICIALES })
  const [errorTotal, setErrorTotal] = useState(false)
  const [completado, setCompletado] = useState(yaCompletado)
  const [xpGanado, setXpGanado]     = useState(yaCompletado ? 15 : 0)
  const primerIntento               = useRef(true)

  const totalIngresado = Object.values(conteos).reduce((s, n) => s + n, 0)

  const incrementar = useCallback((catId: string) => {
    if (completado) return
    setConteos(prev => ({ ...prev, [catId]: prev[catId] + 1 }))
  }, [completado])

  const decrementar = useCallback((catId: string) => {
    if (completado) return
    setConteos(prev => ({ ...prev, [catId]: Math.max(0, prev[catId] - 1) }))
  }, [completado])

  const verificar = useCallback(() => {
    if (completado) return

    const total = Object.values(conteos).reduce((s, n) => s + n, 0)
    const nuevoErrorTotal = total !== 11
    const nuevosErrores: Record<string, boolean> = {}
    let todoOk = !nuevoErrorTotal

    IDS.forEach(id => {
      const err = conteos[id] !== INVENTARIO_CORRECTO[id]
      nuevosErrores[id] = err
      if (err) todoOk = false
    })

    setErrorTotal(nuevoErrorTotal)
    setErrores(nuevosErrores)

    if (todoOk) {
      const xp = primerIntento.current ? 25 : 15
      setXpGanado(xp)
      setCompletado(true)
    }
    primerIntento.current = false
  }, [conteos, completado])

  return {
    categorias:     CATEGORIAS,
    conteos,
    errores,
    errorTotal,
    totalIngresado,
    completado,
    xpGanado,
    incrementar,
    decrementar,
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

## Task 2: Crear `Momento4Procedimental`

**Files:**
- Create: `frontend/src/pages/zona1/Momento4Procedimental.tsx`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/pages/zona1/Momento4Procedimental.tsx`:

```typescript
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useInventarioM4 from './hooks/useInventarioM4'

export default function Momento4Procedimental() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento, guardarDecisionNarrativa } = useProgreso()
  const registrado = useRef(false)

  const yaCompletado =
    progreso?.zonas?.zona1?.momentosCompletados?.includes('m4') ?? false

  const {
    categorias, conteos, errores, errorTotal, totalIngresado,
    completado, xpGanado, incrementar, decrementar, verificar,
  } = useInventarioM4(yaCompletado)

  const hayErrores   = Object.values(errores).some(Boolean)
  const yaVerificado = hayErrores || completado

  const chigiuContexto = completado
    ? 'juego_bien'
    : hayErrores ? 'animales_faltantes'
    : 'simulador_inicio'

  useEffect(() => {
    if (completado && !registrado.current && !yaCompletado) {
      registrado.current = true
      guardarDecisionNarrativa('m4', JSON.stringify(conteos))
      agregarXP({ cantidad: xpGanado, motivo: 'Inventario de El Porvenir completado' })
      completarMomento('zona1', 'm4')
    }
  }, [completado, yaCompletado, conteos, xpGanado,
      guardarDecisionNarrativa, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona1"
      momentoActual="m4"
      puedeAvanzar={completado}
      onAnterior={() => navigate('/aprendiz/zona1/m3')}
      onSiguiente={() => navigate('/aprendiz/zona1/m5')}
    >
      <div className="space-y-6">

        {/* Bloque 1: Banner + Animación */}
        <div className="space-y-4">
          <div className="rounded-xl bg-gradient-to-br from-sena-verde to-green-800 p-6 text-white">
            <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium
                             bg-white/20 text-white">
              RAP 1 — Diagnóstico
            </span>
            <h1 className="text-2xl font-bold tracking-tight mb-2">
              PROCEDIMENTAL: INVENTARIO DE EL PORVENIR
            </h1>
            <p className="text-sm text-white/80 leading-relaxed">
              Contá los animales de la finca por categoría.
              Usá lo que aprendiste en los momentos anteriores.
            </p>
          </div>
          <VideoPlayer
            zonaId="zona1"
            momento="m4"
            numero={1}
            tipo="animacion"
            titulo="Demo: cómo completar el inventario"
            descripcion="Screencapture del proceso de inventario"
          />
        </div>

        {/* Bloque 2: Tabla de inventario */}
        <div className="card p-6 space-y-4">

          {/* Header con total */}
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-800">Inventario de El Porvenir</h2>
            <span className={`text-sm font-semibold ${
              totalIngresado > 11 ? 'text-lvogs-rojo' : 'text-lvogs-gris'
            }`}>
              Total: {totalIngresado} / 11
            </span>
          </div>

          {/* Filas de categorías */}
          {categorias.map(cat => {
            const tieneError = errores[cat.id]
            const esCorrecta = yaVerificado && !tieneError
            return (
              <div
                key={cat.id}
                className={`flex items-center gap-4 p-3 rounded-xl border-2 transition-colors ${
                  tieneError  ? 'border-lvogs-rojo bg-lvogs-rojo-claro'
                : esCorrecta ? 'border-sena-verde bg-sena-verde-claro'
                : 'border-gray-100 bg-white'
                }`}
              >
                {/* Label + hint */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800">{cat.label}</p>
                  <p className="text-xs text-lvogs-gris">{cat.hint}</p>
                </div>

                {/* Stepper */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => decrementar(cat.id)}
                    disabled={completado || conteos[cat.id] === 0}
                    className="w-8 h-8 rounded-lg border-2 border-gray-200 flex items-center
                               justify-center text-gray-500 hover:border-sena-verde
                               disabled:opacity-40 disabled:cursor-default transition-colors"
                  >
                    −
                  </button>
                  <span className="w-8 text-center font-semibold text-gray-800">
                    {conteos[cat.id]}
                  </span>
                  <button
                    onClick={() => incrementar(cat.id)}
                    disabled={completado}
                    className="w-8 h-8 rounded-lg border-2 border-gray-200 flex items-center
                               justify-center text-gray-500 hover:border-sena-verde
                               disabled:opacity-40 disabled:cursor-default transition-colors"
                  >
                    +
                  </button>
                </div>

                {/* Indicador */}
                {tieneError && (
                  <span className="text-xs text-lvogs-rojo font-bold flex-shrink-0">✗</span>
                )}
                {esCorrecta && (
                  <span className="text-xs text-sena-verde font-bold flex-shrink-0">✓</span>
                )}
              </div>
            )
          })}

          {/* Error de total */}
          {errorTotal && (
            <div className="bg-yellow-50 border border-yellow-300 rounded-xl px-4 py-2.5
                            text-sm text-yellow-800">
              El inventario debe sumar 11 animales (hay {totalIngresado} actualmente).
            </div>
          )}

          {/* Botón verificar */}
          {!completado && (
            <button
              onClick={verificar}
              disabled={totalIngresado === 0}
              className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Verificar inventario →
            </button>
          )}

          {/* Panel resultado */}
          {completado && (
            <div className="rounded-xl border-2 border-sena-verde bg-sena-verde-claro p-4">
              <p className="font-semibold text-gray-800 mb-0.5">
                ✓ Inventario correcto — +{xpGanado} XP
              </p>
              {xpGanado === 25 && (
                <p className="text-sm text-sena-verde">¡Primer intento perfecto!</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Chigui — solo desktop */}
      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona1"
          momentoId="m4"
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

- [ ] **Step 1: Agregar import y reemplazar el stub de m4**

Reemplazar el contenido completo de `frontend/src/pages/zona1/Zona1Router.tsx`:

```typescript
import { Routes, Route, Navigate } from 'react-router-dom'
import Momento1Activacion        from './Momento1Activacion'
import Momento2Contextualizacion from './Momento2Contextualizacion'
import Momento3Conceptual        from './Momento3Conceptual'
import Momento4Procedimental     from './Momento4Procedimental'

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

Con backend en `http://localhost:8001` y frontend en `http://localhost:5176`:

1. Login → completar M1 → M2 → M3 → "Siguiente →" llega a `/aprendiz/zona1/m4`
2. Verificar: banner verde, VideoPlayer placeholder animación, tabla con 7 categorías en 0
3. Total muestra "Total: 0 / 11"
4. Click "Verificar inventario →" → deshabilitado mientras total = 0
5. Incrementar algunas categorías → total sube, botón se habilita
6. Click "Verificar" con valores incorrectos → filas erróneas en rojo ✗, banner amarillo si total ≠ 11
7. Corregir: Vaca parida=2, Vaca horra=2, Novilla=1, Toro=1, Novillo=3, Ternero=1, Ternera=1 (total=11)
8. Click "Verificar" → todas en verde ✓, panel "✓ Inventario correcto — +15 XP" (o +25 si primer intento)
9. Toast XP aparece, "Siguiente →" activo → navega a `/aprendiz/zona1/m5` (stub)
10. Chigui: `simulador_inicio` al cargar → `animales_faltantes` si hay errores → `juego_bien` al completar
