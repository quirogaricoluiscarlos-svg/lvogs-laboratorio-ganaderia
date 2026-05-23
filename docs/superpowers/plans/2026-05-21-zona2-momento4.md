# Zona 2 — Momento 4 (Procedimental) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir M4 "Procedimental" de Zona 2 — simulador de presupuesto con 3 categorías de ingresos y 4 de egresos, cálculo de margen bruto en tiempo real, y feedback de Chigui según resultado.

**Architecture:** Hook `usePresupuestoZ2M4` gestiona los 7 valores, calcula totales y margen bruto derivados. Componente `Momento4Procedimental` renderiza la tabla con inputs. Al presionar "Calcular" se muestra el resultado y se completa el momento. +20 XP fijo.

**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS, react-router-dom v6.

---

## Mapa de archivos

| Acción | Archivo | Responsabilidad |
|--------|---------|-----------------|
| Crear | `frontend/src/pages/zona2/hooks/usePresupuestoZ2M4.ts` | Valores, cálculos, completado |
| Crear | `frontend/src/pages/zona2/Momento4Procedimental.tsx` | Página M4 — tabla + resultado |
| Modificar | `frontend/src/pages/zona2/Zona2Router.tsx` | Reemplazar `MomentoStub num={4}` |

---

## Task 1: Crear hook `usePresupuestoZ2M4`

**Files:**
- Create: `frontend/src/pages/zona2/hooks/usePresupuestoZ2M4.ts`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/pages/zona2/hooks/usePresupuestoZ2M4.ts`:

```typescript
import { useState, useCallback } from 'react'

export const INGRESOS_CATS = [
  { id: 'leche',    label: 'Venta de leche' },
  { id: 'carne',    label: 'Venta de carne / novillos' },
  { id: 'animales', label: 'Venta de animales pie de cría' },
] as const

export const EGRESOS_CATS = [
  { id: 'alimentacion',    label: 'Alimentación (suplementos, sales)' },
  { id: 'sanidad',         label: 'Sanidad (vacunas, medicamentos)' },
  { id: 'manoObra',        label: 'Mano de obra' },
  { id: 'infraestructura', label: 'Mantenimiento de infraestructura' },
] as const

// Presupuesto de ejemplo para estado yaCompletado
const VALORES_EJEMPLO: Record<string, number> = {
  leche: 3000000, carne: 2000000, animales: 500000,
  alimentacion: 1500000, sanidad: 300000, manoObra: 800000, infraestructura: 200000,
}

const VALORES_INICIALES: Record<string, number> = Object.fromEntries(
  [...INGRESOS_CATS, ...EGRESOS_CATS].map(c => [c.id, 0])
)

export default function usePresupuestoZ2M4(yaCompletado = false) {
  const [valores, setValores] = useState<Record<string, number>>(
    yaCompletado ? { ...VALORES_EJEMPLO } : { ...VALORES_INICIALES }
  )
  const [calculado, setCalculado] = useState(yaCompletado)

  const totalIngresos = INGRESOS_CATS.reduce((s, c) => s + (valores[c.id] ?? 0), 0)
  const totalEgresos  = EGRESOS_CATS.reduce((s, c) => s + (valores[c.id] ?? 0), 0)
  const margenBruto   = totalIngresos - totalEgresos
  const esDeficit     = margenBruto < 0
  const completado    = calculado
  const puedeCalcular = !calculado && Object.values(valores).some(v => v > 0)

  const setValor = useCallback((id: string, v: number) => {
    if (calculado) return
    setValores(prev => ({ ...prev, [id]: Math.max(0, v) }))
  }, [calculado])

  const calcular = useCallback(() => {
    if (!puedeCalcular) return
    setCalculado(true)
  }, [puedeCalcular])

  return {
    ingresos:     INGRESOS_CATS,
    egresos:      EGRESOS_CATS,
    valores,
    totalIngresos,
    totalEgresos,
    margenBruto,
    esDeficit,
    calculado,
    completado,
    puedeCalcular,
    setValor,
    calcular,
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

## Task 2: Crear `Momento4Procedimental` (Zona 2)

**Files:**
- Create: `frontend/src/pages/zona2/Momento4Procedimental.tsx`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/pages/zona2/Momento4Procedimental.tsx`:

```typescript
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import usePresupuestoZ2M4 from './hooks/usePresupuestoZ2M4'

export default function Momento4Procedimental() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)

  const yaCompletado =
    progreso?.zonas?.zona2?.momentosCompletados?.includes('m4') ?? false

  const {
    ingresos, egresos, valores,
    totalIngresos, totalEgresos, margenBruto,
    esDeficit, calculado, completado, puedeCalcular,
    setValor, calcular,
  } = usePresupuestoZ2M4(yaCompletado)

  useEffect(() => {
    if (completado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: 20, motivo: 'Presupuesto de El Porvenir calculado' })
      completarMomento('zona2', 'm4')
    }
  }, [completado, yaCompletado, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona2"
      momentoActual="m4"
      puedeAvanzar={completado}
      onAnterior={() => navigate('/aprendiz/zona2/m3')}
      onSiguiente={() => navigate('/aprendiz/zona2/m5')}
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
              PROCEDIMENTAL: SIMULADOR DE PRESUPUESTO
            </h1>
            <p className="text-sm text-white/80 leading-relaxed">
              Ingresá los ingresos y egresos mensuales estimados
              de El Porvenir para ver si el plan es viable.
            </p>
          </div>
          <VideoPlayer
            zonaId="zona2"
            momento="m4"
            numero={1}
            tipo="animacion"
            titulo="Demo: cómo usar el simulador de presupuesto"
            descripcion="Cómo ingresar datos y ver el resultado"
          />
        </div>

        {/* Bloque 2: Tabla de presupuesto */}
        <div className="card p-6 space-y-6">

          {/* Sección INGRESOS */}
          <div>
            <h2 className="font-semibold text-gray-800 mb-3">
              📈 Ingresos mensuales estimados
            </h2>
            <div className="space-y-1">
              {ingresos.map(cat => (
                <div key={cat.id}
                  className="flex items-center gap-4 py-2 border-b border-gray-50">
                  <span className="flex-1 text-sm text-gray-700">{cat.label}</span>
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-lvogs-gris">$</span>
                    <input
                      type="number"
                      min="0"
                      value={valores[cat.id] || ''}
                      onChange={e => setValor(cat.id, Number(e.target.value))}
                      disabled={calculado}
                      placeholder="0"
                      className="w-36 text-right input py-1.5 text-sm
                                 disabled:opacity-60 disabled:cursor-default"
                    />
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-4 py-2 font-semibold">
                <span className="flex-1 text-sm text-gray-800">Total ingresos</span>
                <span className="text-sm text-sena-verde">
                  $ {totalIngresos.toLocaleString('es-CO')}
                </span>
              </div>
            </div>
          </div>

          {/* Sección EGRESOS */}
          <div>
            <h2 className="font-semibold text-gray-800 mb-3">
              📉 Egresos mensuales estimados
            </h2>
            <div className="space-y-1">
              {egresos.map(cat => (
                <div key={cat.id}
                  className="flex items-center gap-4 py-2 border-b border-gray-50">
                  <span className="flex-1 text-sm text-gray-700">{cat.label}</span>
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-lvogs-gris">$</span>
                    <input
                      type="number"
                      min="0"
                      value={valores[cat.id] || ''}
                      onChange={e => setValor(cat.id, Number(e.target.value))}
                      disabled={calculado}
                      placeholder="0"
                      className="w-36 text-right input py-1.5 text-sm
                                 disabled:opacity-60 disabled:cursor-default"
                    />
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-4 py-2 font-semibold">
                <span className="flex-1 text-sm text-gray-800">Total egresos</span>
                <span className="text-sm text-lvogs-rojo">
                  $ {totalEgresos.toLocaleString('es-CO')}
                </span>
              </div>
            </div>
          </div>

          {/* Resultado post-cálculo */}
          {calculado && (
            <div className={`rounded-xl border-2 p-4 ${
              esDeficit
                ? 'border-lvogs-rojo bg-lvogs-rojo-claro'
                : 'border-sena-verde bg-sena-verde-claro'
            }`}>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-800">Margen bruto mensual</span>
                <span className={`font-bold text-lg ${
                  esDeficit ? 'text-lvogs-rojo' : 'text-sena-verde'
                }`}>
                  $ {margenBruto.toLocaleString('es-CO')}
                </span>
              </div>
              <p className="text-sm mt-1 text-gray-600">
                {esDeficit
                  ? '⚠️ Déficit — los egresos superan los ingresos. Revisá con Chigui.'
                  : '✓ Superávit — el plan es financieramente viable.'
                }
              </p>
            </div>
          )}

          {/* Botón calcular */}
          {!calculado && (
            <button
              onClick={calcular}
              disabled={!puedeCalcular}
              className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Calcular presupuesto →
            </button>
          )}

          {/* Completado */}
          {completado && (
            <div className="text-center py-1">
              <span className="text-xs text-lvogs-gris">
                ✓ +20 XP — Presupuesto guardado. Presioná Siguiente para continuar.
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Chigui — solo desktop */}
      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona2"
          momentoId="m4"
          contexto={calculado && esDeficit ? 'presupuesto_deficit' : 'proveedor'}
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

- [ ] **Step 1: Agregar import y reemplazar stub de m4**

Reemplazar el contenido completo de `frontend/src/pages/zona2/Zona2Router.tsx`:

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

export default function Zona2Router() {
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

Navegar a `http://localhost:5176/aprendiz/zona2/m4`:

1. Layout: banner azul, VideoPlayer placeholder animación, tabla con 3 filas ingresos + 4 filas egresos
2. Todos los inputs en 0, botón "Calcular →" deshabilitado (gris)
3. Ingresar al menos un valor > 0 → botón se habilita
4. Ingresar valores: leche=4000000, carne=3000000 → total ingresos=7000000
5. Ingresar egresos: alimentacion=2000000, sanidad=500000, manoObra=1000000, infraestructura=300000 → total=3800000
6. Click "Calcular presupuesto →" → resultado verde "Superávit $3200000", inputs disabled, Chigui muestra 'proveedor'
7. Probar con déficit: usar valores donde egresos > ingresos → resultado rojo "Déficit", Chigui muestra 'presupuesto_deficit'
8. Toast +20 XP, "Siguiente →" activo → navega a `/aprendiz/zona2/m5` (stub)
