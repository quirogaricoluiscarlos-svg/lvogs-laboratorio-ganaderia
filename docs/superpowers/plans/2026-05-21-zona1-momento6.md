# Zona 1 — Momento 6 (Evidencia) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir M6 "Evidencia" — formulario de diagnóstico con inventario pre-llenado de M4 y 4 campos de texto obligatorios, que al enviarse genera un card de resumen y suma +20 XP.

**Architecture:** Hook `useEvidenciaM6` gestiona los 4 campos con setters guards-on-enviado. `Momento6Evidencia` lee el inventario de M4 desde `decisionesNarrativas` e importa `CATEGORIAS` de `useInventarioM4` para renderizar las filas. Mismo patrón hook+componente de M1–M5.

**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS, react-router-dom v6.

---

## Mapa de archivos

| Acción | Archivo | Responsabilidad |
|--------|---------|-----------------|
| Crear | `frontend/src/pages/zona1/hooks/useEvidenciaM6.ts` | 4 campos de texto, valido, enviado |
| Crear | `frontend/src/pages/zona1/Momento6Evidencia.tsx` | Inventario read-only + formulario + resumen |
| Modificar | `frontend/src/pages/zona1/Zona1Router.tsx` | Reemplazar `MomentoStub num={6}` |

---

## Task 1: Crear hook `useEvidenciaM6`

**Files:**
- Create: `frontend/src/pages/zona1/hooks/useEvidenciaM6.ts`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/pages/zona1/hooks/useEvidenciaM6.ts`:

```typescript
import { useState, useCallback } from 'react'

export default function useEvidenciaM6(yaCompletado = false) {
  const INIT = yaCompletado ? 'Diagnóstico completado.' : ''

  const [infraestructura,   _setInfraestructura]   = useState(INIT)
  const [recursosNaturales, _setRecursosNaturales] = useState(INIT)
  const [talentHumano,      _setTalentHumano]      = useState(INIT)
  const [conclusiones,      _setConclusiones]      = useState(INIT)
  const [enviado,           setEnviado]            = useState(yaCompletado)

  const valido =
    infraestructura.trim()   !== '' &&
    recursosNaturales.trim() !== '' &&
    talentHumano.trim()      !== '' &&
    conclusiones.trim()      !== ''

  const setInfraestructura = useCallback((val: string) => {
    if (enviado) return
    _setInfraestructura(val)
  }, [enviado])

  const setRecursosNaturales = useCallback((val: string) => {
    if (enviado) return
    _setRecursosNaturales(val)
  }, [enviado])

  const setTalentHumano = useCallback((val: string) => {
    if (enviado) return
    _setTalentHumano(val)
  }, [enviado])

  const setConclusiones = useCallback((val: string) => {
    if (enviado) return
    _setConclusiones(val)
  }, [enviado])

  const enviar = useCallback(() => {
    if (!valido || enviado) return
    setEnviado(true)
  }, [valido, enviado])

  return {
    infraestructura,
    recursosNaturales,
    talentHumano,
    conclusiones,
    valido,
    enviado,
    setInfraestructura,
    setRecursosNaturales,
    setTalentHumano,
    setConclusiones,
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

## Task 2: Crear `Momento6Evidencia`

**Files:**
- Create: `frontend/src/pages/zona1/Momento6Evidencia.tsx`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/pages/zona1/Momento6Evidencia.tsx`:

```typescript
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useEvidenciaM6 from './hooks/useEvidenciaM6'
import { CATEGORIAS } from './hooks/useInventarioM4'

export default function Momento6Evidencia() {
  const navigate   = useNavigate()
  const {
    progreso, agregarXP, completarMomento,
    guardarDecisionNarrativa, decisionesNarrativas,
  } = useProgreso()
  const registrado = useRef(false)

  const yaCompletado =
    progreso?.zonas?.zona1?.momentosCompletados?.includes('m6') ?? false

  // Inventario de M4 — puede ser null si el estudiante no completó M4
  const inventarioM4 = (() => {
    try {
      return JSON.parse(decisionesNarrativas.m4 ?? '{}') as Record<string, number>
    } catch {
      return null
    }
  })()

  const {
    infraestructura, recursosNaturales, talentHumano, conclusiones,
    valido, enviado,
    setInfraestructura, setRecursosNaturales, setTalentHumano, setConclusiones,
    enviar,
  } = useEvidenciaM6(yaCompletado)

  const totalInventario = inventarioM4
    ? Object.values(inventarioM4).reduce((s, n) => s + n, 0)
    : 0

  useEffect(() => {
    if (enviado && !registrado.current && !yaCompletado) {
      registrado.current = true
      guardarDecisionNarrativa('m6', JSON.stringify({
        infraestructura,
        recursosNaturales,
        talentHumano,
        conclusiones,
      }))
      agregarXP({ cantidad: 20, motivo: 'Diagnóstico de El Porvenir entregado' })
      completarMomento('zona1', 'm6')
    }
  }, [enviado, yaCompletado, infraestructura, recursosNaturales,
      talentHumano, conclusiones, guardarDecisionNarrativa, agregarXP, completarMomento])

  const CAMPOS: {
    key:         string
    label:       string
    rows:        number
    placeholder: string
    value:       string
    setter:      (val: string) => void
  }[] = [
    {
      key: 'infraestructura', label: 'Infraestructura observada', rows: 3,
      placeholder: 'Describí el estado de cercas, corrales, bebederos y bodegas...',
      value: infraestructura, setter: setInfraestructura,
    },
    {
      key: 'recursosNaturales', label: 'Recursos naturales', rows: 3,
      placeholder: 'Describí el estado del pasto, acceso al agua y condición del suelo...',
      value: recursosNaturales, setter: setRecursosNaturales,
    },
    {
      key: 'talentHumano', label: 'Talento humano', rows: 2,
      placeholder: 'Describí el personal disponible y sus responsabilidades en la finca...',
      value: talentHumano, setter: setTalentHumano,
    },
    {
      key: 'conclusiones', label: 'Conclusiones del diagnóstico', rows: 4,
      placeholder: 'Resumí los hallazgos principales y las prioridades de mejora...',
      value: conclusiones, setter: setConclusiones,
    },
  ]

  return (
    <ZonaLayout
      zonaId="zona1"
      momentoActual="m6"
      puedeAvanzar={enviado}
      onAnterior={() => navigate('/aprendiz/zona1/m5')}
      onSiguiente={() => navigate('/aprendiz/zona1/m7')}
    >
      <div className="space-y-6">

        {/* Banner */}
        <div className="rounded-xl bg-gradient-to-br from-sena-verde to-green-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium
                           bg-white/20 text-white">
            RAP 1 — Diagnóstico
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            EVIDENCIA: DIAGNÓSTICO DE EL PORVENIR
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Completá el formulario con tus observaciones.
            Este documento quedará en tu Plan Integral.
          </p>
        </div>

        {/* Bloque 1: Inventario read-only */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-800">📋 Inventario de animales</h2>
            <span className="badge badge-verde">M4 Completado</span>
          </div>
          {inventarioM4 ? (
            <div className="space-y-0">
              {CATEGORIAS.map(cat => (
                <div key={cat.id}
                  className="flex justify-between text-sm py-1.5 border-b border-gray-50">
                  <span className="text-gray-700">{cat.label}</span>
                  <span className="font-semibold text-gray-800">
                    {inventarioM4[cat.id] ?? 0}
                  </span>
                </div>
              ))}
              <div className="flex justify-between text-sm py-1.5 font-semibold text-gray-800">
                <span>Total</span>
                <span>{totalInventario}</span>
              </div>
            </div>
          ) : (
            <p className="text-sm text-lvogs-gris">
              Datos de inventario no disponibles.
            </p>
          )}
        </div>

        {/* Bloque 2: Formulario de observaciones */}
        <div className="card p-6 space-y-5">
          <h2 className="font-semibold text-gray-800">📝 Observaciones del diagnóstico</h2>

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
            </div>
          ))}

          {!enviado && (
            <button
              onClick={enviar}
              disabled={!valido}
              className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Enviar diagnóstico →
            </button>
          )}
        </div>

        {/* Bloque 3: Card de resumen post-envío */}
        {enviado && (
          <div className="rounded-xl border-2 border-sena-verde bg-sena-verde-claro p-6 space-y-3">
            <p className="font-semibold text-gray-800">
              ✓ Diagnóstico enviado al Plan Integral — +20 XP
            </p>
            <div className="text-sm text-gray-700 space-y-1">
              <p>
                <span className="font-medium">Inventario:</span>{' '}
                {inventarioM4
                  ? `${totalInventario} animales en 7 categorías`
                  : 'Ver datos en M4'}
              </p>
              <p>
                <span className="font-medium">Infraestructura:</span>{' '}
                {infraestructura.slice(0, 80)}{infraestructura.length > 80 ? '…' : ''}
              </p>
              <p>
                <span className="font-medium">Conclusiones:</span>{' '}
                {conclusiones.slice(0, 80)}{conclusiones.length > 80 ? '…' : ''}
              </p>
            </div>
            <p className="text-sm text-lvogs-gris">
              Presioná Siguiente para ir a la Retroalimentación.
            </p>
          </div>
        )}
      </div>

      {/* Chigui — solo desktop */}
      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona1"
          momentoId="m6"
          contexto="evidencia_lista"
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

- [ ] **Step 1: Agregar import y reemplazar el stub de m6**

Reemplazar el contenido completo de `frontend/src/pages/zona1/Zona1Router.tsx`:

```typescript
import { Routes, Route, Navigate } from 'react-router-dom'
import Momento1Activacion        from './Momento1Activacion'
import Momento2Contextualizacion from './Momento2Contextualizacion'
import Momento3Conceptual        from './Momento3Conceptual'
import Momento4Procedimental     from './Momento4Procedimental'
import Momento5Decisiones        from './Momento5Decisiones'
import Momento6Evidencia         from './Momento6Evidencia'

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
      <Route path="m6" element={<Momento6Evidencia />} />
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

1. Login → completar M1–M5 → "Siguiente →" llega a `/aprendiz/zona1/m6`
2. Verificar: banner verde, tabla de inventario con 7 categorías y conteos de M4 (o "no disponibles" si M4 no fue completado), formulario con 4 textareas
3. "Enviar diagnóstico →" deshabilitado mientras algún campo esté vacío
4. Completar los 4 campos → botón se habilita → click Enviar
5. Aparece el card verde "✓ Diagnóstico enviado — +20 XP" con resumen truncado
6. Toast de +20 XP
7. Botón "Siguiente →" activo → navega a `/aprendiz/zona1/m7` (stub)
8. Chigui muestra el diálogo "evidencia_lista" en desktop
9. Volver a M6 → formulario en modo read-only (disabled), card de resumen visible
