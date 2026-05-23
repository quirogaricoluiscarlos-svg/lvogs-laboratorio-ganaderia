# Zona 1 — Momento 7 (Retroalimentación) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir M7 "Retroalimentación" — pantalla de cierre de Zona 1 con resumen de logros, feedback personalizado, insignia `diagnosticador_agudo`, y checkbox que habilita "Finalizar zona".

**Architecture:** Componente único sin hook separado (YAGNI — solo 1 boolean de estado). Al montar, otorga insignia + XP + completarMomento. El checkbox controla el botón "Finalizar zona" que navega al Dashboard.

**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS, react-router-dom v6.

---

## Mapa de archivos

| Acción | Archivo | Responsabilidad |
|--------|---------|-----------------|
| Crear | `frontend/src/pages/zona1/Momento7Retroalimentacion.tsx` | Pantalla de cierre completa |
| Modificar | `frontend/src/pages/zona1/Zona1Router.tsx` | Reemplazar `MomentoStub num={7}` |

---

## Task 1: Crear `Momento7Retroalimentacion`

**Files:**
- Create: `frontend/src/pages/zona1/Momento7Retroalimentacion.tsx`

- [ ] **Step 1: Crear el archivo**

Crear `frontend/src/pages/zona1/Momento7Retroalimentacion.tsx`:

```typescript
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'

const FEEDBACK_PERFIL: Record<string, string> = {
  observador:  'Tu enfoque metódico fue clave. Antes de actuar, observaste con detalle — esa cualidad es esencial en el diagnóstico ganadero.',
  comunicador: 'Tu instinto de preguntar y dialogar enriqueció el diagnóstico. Las personas de la finca tienen información que los números no muestran.',
}

export default function Momento7Retroalimentacion() {
  const navigate   = useNavigate()
  const {
    progreso, xpTotal, agregarXP, completarMomento,
    desbloquearInsignia, decisionesNarrativas,
  } = useProgreso()
  const registrado = useRef(false)
  const [checked, setChecked] = useState(false)

  const yaCompletado =
    progreso?.zonas?.zona1?.momentosCompletados?.includes('m7') ?? false

  const perfilAprendiz = decisionesNarrativas.m1

  const textoPerfil = perfilAprendiz
    ? (FEEDBACK_PERFIL[perfilAprendiz] ?? 'Has completado el diagnóstico con rigor y compromiso técnico.')
    : 'Has completado el diagnóstico con rigor y compromiso técnico.'

  useEffect(() => {
    if (!yaCompletado && !registrado.current) {
      registrado.current = true
      desbloquearInsignia('diagnosticador_agudo')
      agregarXP({ cantidad: 15, motivo: 'Zona 1 completada' })
      completarMomento('zona1', 'm7')
    }
  }, [yaCompletado, desbloquearInsignia, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona1"
      momentoActual="m7"
      puedeAvanzar={checked}
      onAnterior={() => navigate('/aprendiz/zona1/m6')}
      onSiguiente={() => navigate('/aprendiz')}
    >
      <div className="max-w-2xl mx-auto space-y-6">

        {/* Banner */}
        <div className="rounded-xl bg-gradient-to-br from-sena-verde to-green-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium
                           bg-white/20 text-white">
            RAP 1 — Diagnóstico
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            RETROALIMENTACIÓN: ZONA 1 COMPLETADA
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Has completado el diagnóstico de la finca El Porvenir.
          </p>
        </div>

        {/* Card 1: Resumen de logros */}
        <div className="card p-6 space-y-3">
          <h2 className="font-semibold text-gray-800 text-lg">
            🏆 Zona 1 — Línea Base completada
          </h2>
          <p className="text-sm text-lvogs-gris">{xpTotal} XP acumulados en esta sesión</p>
          <div className="flex flex-wrap gap-2">
            {['M1', 'M2', 'M3', 'M4', 'M5', 'M6'].map(m => (
              <span key={m} className="badge badge-verde">✓ {m}</span>
            ))}
          </div>
        </div>

        {/* Card 2: Perfil de diagnóstico */}
        <div className="card p-6 space-y-3">
          <h2 className="font-semibold text-gray-800">🔍 Tu perfil de diagnóstico</h2>
          {perfilAprendiz && (
            <span className="badge badge-azul capitalize">{perfilAprendiz}</span>
          )}
          <p className="text-sm text-gray-700 leading-relaxed">{textoPerfil}</p>
        </div>

        {/* Card 3: Insignia */}
        <div className="card p-6 space-y-3 border-2 border-yellow-300 bg-yellow-50">
          <h2 className="font-semibold text-gray-800">🎖 Insignia desbloqueada</h2>
          <p className="font-semibold text-gray-800">Diagnosticador Agudo</p>
          <p className="text-sm text-gray-600">
            Has demostrado capacidad para identificar problemas en un sistema ganadero real.
          </p>
        </div>

        {/* Checkbox de confirmación */}
        <div className="card p-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={checked}
              onChange={e => setChecked(e.target.checked)}
              className="w-4 h-4 accent-sena-verde"
            />
            <span className="text-sm text-gray-700">
              He revisado mi diagnóstico y estoy listo para continuar
            </span>
          </label>
        </div>

      </div>

      {/* Chigui — solo desktop */}
      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona1"
          momentoId="m7"
          contexto="cierre"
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

## Task 2: Conectar `Zona1Router` y verificar en navegador

**Files:**
- Modify: `frontend/src/pages/zona1/Zona1Router.tsx`

- [ ] **Step 1: Agregar import y reemplazar el stub de m7**

Reemplazar el contenido completo de `frontend/src/pages/zona1/Zona1Router.tsx`:

```typescript
import { Routes, Route, Navigate } from 'react-router-dom'
import Momento1Activacion        from './Momento1Activacion'
import Momento2Contextualizacion from './Momento2Contextualizacion'
import Momento3Conceptual        from './Momento3Conceptual'
import Momento4Procedimental     from './Momento4Procedimental'
import Momento5Decisiones        from './Momento5Decisiones'
import Momento6Evidencia         from './Momento6Evidencia'
import Momento7Retroalimentacion from './Momento7Retroalimentacion'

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
      <Route path="m7" element={<Momento7Retroalimentacion />} />
    </Routes>
  )
}
```

**Nota:** `MomentoStub` se elimina porque ya no hay momentos en construcción en Zona 1.

- [ ] **Step 2: Verificar TypeScript**

```powershell
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npx tsc --noEmit
```

Esperado: sin errores.

- [ ] **Step 3: Verificar en el navegador**

Con backend en `http://localhost:8001` y frontend en `http://localhost:5176`:

1. Login → completar M1–M6 → "Siguiente →" llega a `/aprendiz/zona1/m7`
2. Al llegar: aparece toast de +15 XP, la insignia `diagnosticador_agudo` se desbloquea
3. Verificar layout: banner verde, card de logros con M1–M6 en verde, card de perfil con badge observador/comunicador, card de insignia amarilla
4. Chigui muestra el diálogo de cierre en desktop
5. Botón "🏆 Finalizar zona" deshabilitado hasta que se marque el checkbox
6. Marcar checkbox → botón se habilita → click → navega a `/aprendiz` (Dashboard)
7. Regresar a M7 → insignia y XP no se vuelven a otorgar (guard `registrado.current` + `yaCompletado`)
