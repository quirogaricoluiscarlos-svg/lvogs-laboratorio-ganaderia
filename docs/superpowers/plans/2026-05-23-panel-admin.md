# Panel Admin LVOGS — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reemplazar el placeholder `PanelAdmin.tsx` con un panel técnico completo de 4 tabs (Estadísticas, Fichas, Usuarios, Sistema) en modo demo — datos hardcoded, sin backend.

**Architecture:** Panel de una sola página con navegación por tabs, mismo patrón que `PanelInstructor.tsx`. Estado centralizado en `usePanelAdmin.ts`; datos hardcoded en `adminDemo.ts`; cuatro componentes de tab independientes. La ruta `/admin` ya existe en `App.tsx` — no se agregan rutas ni librerías.

**Tech Stack:** React 18, TypeScript 5, Tailwind CSS 3, Vite. Sin librerías adicionales.

---

## File Map

| Archivo | Acción | Responsabilidad |
|---|---|---|
| `src/pages/admin/data/adminDemo.ts` | CREAR | Fichas, usuarios, métricas y config inicial hardcoded |
| `src/pages/admin/hooks/usePanelAdmin.ts` | CREAR | Estado compartido: tab activo, CRUD fichas/usuarios, filtro rol, config plataforma |
| `src/pages/admin/components/TabEstadisticas.tsx` | CREAR | 4 KPI cards + gráfico barras horizontal (divs) + top 3 aprendices |
| `src/pages/admin/components/TabFichas.tsx` | CREAR | Tabla fichas + formulario inline crear/editar + toggle activa |
| `src/pages/admin/components/TabUsuarios.tsx` | CREAR | Filter pills + tabla usuarios + formulario inline crear/editar |
| `src/pages/admin/components/TabSistema.tsx` | CREAR | Estado API (CSS pulse) + versión + métricas + toggles config |
| `src/pages/admin/PanelAdmin.tsx` | MODIFICAR | Header verde SENA + nav 4 tabs + banner mantenimiento + render condicional |

**Clases CSS existentes relevantes:** `.btn-primary`, `.btn-secondary`, `.card`, `.badge`, `.badge-verde`, `.input` (no `input-base`).
**Colores Tailwind disponibles:** `sena-verde`, `sena-verde-medio`, `lvogs-azul`, `lvogs-tierra`, `lvogs-rojo`, `lvogs-gris`.

---

### Task 1: Datos demo (`adminDemo.ts`)

**Files:**
- Create: `src/pages/admin/data/adminDemo.ts`

- [ ] **Step 1: Crear el archivo con interfaces y datos**

```typescript
// src/pages/admin/data/adminDemo.ts

export interface FichaAdmin {
  id: string
  codigo: string
  nombre: string
  instructorId: string
  aprendices: number
  fechaInicio: string
  fechaFin: string
  activa: boolean
}

export interface UsuarioAdmin {
  id: string
  nombres: string
  apellidos: string
  email: string
  documento: string
  rol: 'aprendiz' | 'instructor' | 'admin'
  fichaId: string
  activo: boolean
}

export interface ConfigPlataforma {
  zona1: boolean
  zona2: boolean
  zona3: boolean
  zona4: boolean
  modoMantenimiento: boolean
  mensajeGlobal: string
}

export interface MetricasAdmin {
  sesionesActivas: number
  xpPromedio: number
  totalAprendices: number
  fichasActivas: number
  totalInstructores: number
  aprendicesPorZona: { zona: string; cantidad: number; porcentaje: number }[]
  tiempoPorZona: { zona: string; minutos: number }[]
  top3: { nombre: string; xp: number; nivel: string; zonas: number }[]
}

export const FICHAS_DEMO: FichaAdmin[] = [
  {
    id: 'f-1',
    codigo: 'DEMO-2025',
    nombre: 'Técnico en Producción Ganadera',
    instructorId: 'u-7',
    aprendices: 6,
    fechaInicio: '2025-01-15',
    fechaFin: '2025-12-15',
    activa: true,
  },
  {
    id: 'f-2',
    codigo: 'AGRO-2024',
    nombre: 'Técnico en Producción Ganadera',
    instructorId: 'u-8',
    aprendices: 12,
    fechaInicio: '2024-02-01',
    fechaFin: '2024-12-01',
    activa: false,
  },
]

export const USUARIOS_DEMO: UsuarioAdmin[] = [
  { id: 'u-1', nombres: 'Ana',    apellidos: 'García',   email: 'ana.garcia@sena.edu.co',     documento: '1001234567', rol: 'aprendiz',   fichaId: 'f-1', activo: true },
  { id: 'u-2', nombres: 'Luis',   apellidos: 'Torres',   email: 'luis.torres@sena.edu.co',    documento: '1007654321', rol: 'aprendiz',   fichaId: 'f-1', activo: true },
  { id: 'u-3', nombres: 'Sofía',  apellidos: 'Martínez', email: 'sofia.martinez@sena.edu.co', documento: '1009876543', rol: 'aprendiz',   fichaId: 'f-1', activo: true },
  { id: 'u-4', nombres: 'Carlos', apellidos: 'Ruiz',     email: 'carlos.ruiz@sena.edu.co',    documento: '1003456789', rol: 'aprendiz',   fichaId: 'f-1', activo: true },
  { id: 'u-5', nombres: 'María',  apellidos: 'López',    email: 'maria.lopez@sena.edu.co',    documento: '1005432109', rol: 'aprendiz',   fichaId: 'f-1', activo: true },
  { id: 'u-6', nombres: 'Juan',   apellidos: 'Pérez',    email: 'juan.perez@sena.edu.co',     documento: '1008765432', rol: 'aprendiz',   fichaId: 'f-1', activo: true },
  { id: 'u-7', nombres: 'Carlos', apellidos: 'Mendoza',  email: 'carlos.mendoza@sena.edu.co', documento: '7001234567', rol: 'instructor', fichaId: 'f-1', activo: true },
  { id: 'u-8', nombres: 'Pedro',  apellidos: 'Ramos',    email: 'pedro.ramos@sena.edu.co',    documento: '7009876543', rol: 'instructor', fichaId: 'f-2', activo: true },
  { id: 'u-9', nombres: 'Laura',  apellidos: 'Torres',   email: 'admin@demo.co',              documento: '9001234567', rol: 'admin',      fichaId: '',    activo: true },
]

export const METRICAS_DEMO: MetricasAdmin = {
  sesionesActivas: 14,
  xpPromedio: 233,
  totalAprendices: 18,
  fichasActivas: 1,
  totalInstructores: 2,
  aprendicesPorZona: [
    { zona: 'Z1 Diagnóstico',  cantidad: 18, porcentaje: 100 },
    { zona: 'Z2 Planeación',   cantidad: 14, porcentaje: 78  },
    { zona: 'Z3 Analítica',    cantidad: 10, porcentaje: 56  },
    { zona: 'Z4 Mejoramiento', cantidad: 6,  porcentaje: 33  },
  ],
  tiempoPorZona: [
    { zona: 'Z1', minutos: 18 },
    { zona: 'Z2', minutos: 22 },
    { zona: 'Z3', minutos: 25 },
    { zona: 'Z4', minutos: 28 },
  ],
  top3: [
    { nombre: 'Ana García',     xp: 320, nivel: 'profesional', zonas: 4 },
    { nombre: 'Luis Torres',    xp: 310, nivel: 'profesional', zonas: 4 },
    { nombre: 'Sofía Martínez', xp: 280, nivel: 'técnico',     zonas: 3 },
  ],
}

export const CONFIG_INICIAL: ConfigPlataforma = {
  zona1: true,
  zona2: true,
  zona3: true,
  zona4: true,
  modoMantenimiento: false,
  mensajeGlobal: '',
}
```

- [ ] **Step 2: Verificar TypeScript**

```bash
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend" && npx tsc --noEmit 2>&1 | head -20
```

Esperado: sin errores (o solo errores pre-existentes no relacionados con el archivo nuevo).

- [ ] **Step 3: Commit**

```bash
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" add frontend/src/pages/admin/data/adminDemo.ts
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" commit -m "feat(admin): datos demo — fichas, usuarios, métricas, config"
```

---

### Task 2: Hook de estado (`usePanelAdmin.ts`)

**Files:**
- Create: `src/pages/admin/hooks/usePanelAdmin.ts`

- [ ] **Step 1: Crear el hook**

```typescript
// src/pages/admin/hooks/usePanelAdmin.ts
import { useState } from 'react'
import {
  FICHAS_DEMO,
  USUARIOS_DEMO,
  CONFIG_INICIAL,
  type FichaAdmin,
  type UsuarioAdmin,
  type ConfigPlataforma,
} from '../data/adminDemo'

export type Tab = 'estadisticas' | 'fichas' | 'usuarios' | 'sistema'
export type FiltroRol = 'todos' | 'aprendiz' | 'instructor' | 'admin'

export function usePanelAdmin() {
  const [tab, setTab] = useState<Tab>('estadisticas')
  const [fichas, setFichas] = useState<FichaAdmin[]>(FICHAS_DEMO)
  const [usuarios, setUsuarios] = useState<UsuarioAdmin[]>(USUARIOS_DEMO)
  const [filtroRol, setFiltroRol] = useState<FiltroRol>('todos')
  const [config, setConfig] = useState<ConfigPlataforma>(CONFIG_INICIAL)
  const [fichaEditando, setFichaEditando] = useState<string | null>(null)
  const [usuarioEditando, setUsuarioEditando] = useState<string | null>(null)

  function crearFicha(datos: Omit<FichaAdmin, 'id'>) {
    setFichas(prev => [{ ...datos, id: `f-${Date.now()}` }, ...prev])
  }

  function editarFicha(id: string, datos: Partial<Omit<FichaAdmin, 'id'>>) {
    setFichas(prev => prev.map(f => f.id === id ? { ...f, ...datos } : f))
  }

  function toggleFicha(id: string) {
    setFichas(prev => prev.map(f => f.id === id ? { ...f, activa: !f.activa } : f))
  }

  function crearUsuario(datos: Omit<UsuarioAdmin, 'id'>) {
    setUsuarios(prev => [{ ...datos, id: `u-${Date.now()}` }, ...prev])
  }

  function editarUsuario(id: string, datos: Partial<Omit<UsuarioAdmin, 'id'>>) {
    setUsuarios(prev => prev.map(u => u.id === id ? { ...u, ...datos } : u))
  }

  function toggleUsuario(id: string) {
    setUsuarios(prev => prev.map(u => u.id === id ? { ...u, activo: !u.activo } : u))
  }

  return {
    tab, setTab,
    fichas, crearFicha, editarFicha, toggleFicha,
    usuarios, crearUsuario, editarUsuario, toggleUsuario,
    filtroRol, setFiltroRol,
    config, setConfig,
    fichaEditando, setFichaEditando,
    usuarioEditando, setUsuarioEditando,
  }
}
```

- [ ] **Step 2: Verificar TypeScript**

```bash
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend" && npx tsc --noEmit 2>&1 | head -20
```

Esperado: sin errores.

- [ ] **Step 3: Commit**

```bash
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" add frontend/src/pages/admin/hooks/usePanelAdmin.ts
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" commit -m "feat(admin): hook usePanelAdmin — CRUD fichas/usuarios en memoria"
```

---

### Task 3: Tab Estadísticas (`TabEstadisticas.tsx`)

**Files:**
- Create: `src/pages/admin/components/TabEstadisticas.tsx`

- [ ] **Step 1: Crear el componente**

```tsx
// src/pages/admin/components/TabEstadisticas.tsx
import { METRICAS_DEMO } from '../data/adminDemo'

const BAR_COLORS = [
  'bg-sena-verde',
  'bg-lvogs-azul',
  'bg-amber-500',
  'bg-purple-600',
]

export default function TabEstadisticas() {
  const m = METRICAS_DEMO

  return (
    <div className="space-y-6">

      {/* KPI cards 2×2 */}
      <div className="grid grid-cols-2 gap-4">
        <div className="card p-6">
          <p className="text-xs text-lvogs-gris mb-1">Total aprendices</p>
          <p className="text-3xl font-bold text-sena-verde">{m.totalAprendices}</p>
        </div>
        <div className="card p-6">
          <p className="text-xs text-lvogs-gris mb-1">Fichas activas</p>
          <p className="text-3xl font-bold text-lvogs-azul">{m.fichasActivas}</p>
        </div>
        <div className="card p-6">
          <p className="text-xs text-lvogs-gris mb-1">Instructores</p>
          <p className="text-3xl font-bold text-amber-600">{m.totalInstructores}</p>
        </div>
        <div className="card p-6">
          <p className="text-xs text-lvogs-gris mb-1">XP promedio plataforma</p>
          <p className="text-3xl font-bold text-purple-600">{m.xpPromedio}</p>
        </div>
      </div>

      {/* Gráfico barras horizontal (divs, sin librería) */}
      <div className="card p-6">
        <h3 className="font-semibold text-sm text-gray-800 mb-4">Aprendices por zona completada</h3>
        <div className="space-y-3">
          {m.aprendicesPorZona.map((z, i) => (
            <div key={z.zona}>
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>{z.zona}</span>
                <span className="font-medium">{z.cantidad} ({z.porcentaje}%)</span>
              </div>
              <div className="h-6 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${BAR_COLORS[i]}`}
                  style={{ width: `${z.porcentaje}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top 3 aprendices */}
      <div className="card p-6">
        <h3 className="font-semibold text-sm text-gray-800 mb-4">Top 3 aprendices</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-lvogs-gris border-b border-gray-100">
              <th className="pb-2 font-medium">#</th>
              <th className="pb-2 font-medium">Nombre</th>
              <th className="pb-2 font-medium">XP</th>
              <th className="pb-2 font-medium">Nivel</th>
              <th className="pb-2 font-medium">Zonas</th>
            </tr>
          </thead>
          <tbody>
            {m.top3.map((a, i) => (
              <tr key={a.nombre} className="border-b border-gray-50 last:border-0">
                <td className="py-2.5 text-lvogs-gris font-medium">{i + 1}</td>
                <td className="py-2.5 font-medium text-gray-800">{a.nombre}</td>
                <td className="py-2.5 text-sena-verde font-semibold">{a.xp} XP</td>
                <td className="py-2.5 capitalize text-gray-600">{a.nivel}</td>
                <td className="py-2.5 text-gray-600">{a.zonas}/4</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  )
}
```

- [ ] **Step 2: Verificar TypeScript**

```bash
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend" && npx tsc --noEmit 2>&1 | head -20
```

- [ ] **Step 3: Commit**

```bash
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" add frontend/src/pages/admin/components/TabEstadisticas.tsx
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" commit -m "feat(admin): TabEstadisticas — KPIs, gráfico barras, top 3"
```

---

### Task 4: Tab Fichas (`TabFichas.tsx`)

**Files:**
- Create: `src/pages/admin/components/TabFichas.tsx`

- [ ] **Step 1: Crear el componente**

```tsx
// src/pages/admin/components/TabFichas.tsx
import React, { useState } from 'react'
import type { FichaAdmin, UsuarioAdmin } from '../data/adminDemo'

interface Props {
  fichas: FichaAdmin[]
  usuarios: UsuarioAdmin[]
  onCrear: (datos: Omit<FichaAdmin, 'id'>) => void
  onEditar: (id: string, datos: Partial<Omit<FichaAdmin, 'id'>>) => void
  onToggle: (id: string) => void
}

interface FormFicha {
  codigo: string
  nombre: string
  instructorId: string
  fechaInicio: string
  fechaFin: string
}

const FORM_VACIO: FormFicha = { codigo: '', nombre: '', instructorId: '', fechaInicio: '', fechaFin: '' }

function FormFichaInline({
  form,
  instructores,
  onChange,
  onGuardar,
  onCancelar,
}: {
  form: FormFicha
  instructores: UsuarioAdmin[]
  onChange: (campo: keyof FormFicha, valor: string) => void
  onGuardar: () => void
  onCancelar: () => void
}) {
  return (
    <div className="bg-gray-50 rounded-xl p-4 border-2 border-sena-verde-medio space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Código *</label>
          <input
            className="input"
            value={form.codigo}
            onChange={e => onChange('codigo', e.target.value)}
            placeholder="DEMO-2025"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Nombre del programa *</label>
          <input
            className="input"
            value={form.nombre}
            onChange={e => onChange('nombre', e.target.value)}
            placeholder="Técnico en Producción Ganadera"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Instructor asignado</label>
          <select
            className="input"
            value={form.instructorId}
            onChange={e => onChange('instructorId', e.target.value)}
          >
            <option value="">— Sin asignar —</option>
            {instructores.map(i => (
              <option key={i.id} value={i.id}>{i.nombres} {i.apellidos}</option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Fecha inicio</label>
            <input
              type="date"
              className="input"
              value={form.fechaInicio}
              onChange={e => onChange('fechaInicio', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Fecha fin</label>
            <input
              type="date"
              className="input"
              value={form.fechaFin}
              onChange={e => onChange('fechaFin', e.target.value)}
            />
          </div>
        </div>
      </div>
      <div className="flex gap-2 justify-end">
        <button onClick={onCancelar} className="btn-secondary text-xs py-1.5 px-4">Cancelar</button>
        <button
          onClick={onGuardar}
          disabled={!form.codigo.trim() || !form.nombre.trim()}
          className="btn-primary text-xs py-1.5 px-4 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Guardar
        </button>
      </div>
    </div>
  )
}

export default function TabFichas({ fichas, usuarios, onCrear, onEditar, onToggle }: Props) {
  const [formActivo, setFormActivo] = useState<'nuevo' | string | null>(null)
  const [form, setForm] = useState<FormFicha>(FORM_VACIO)

  const instructores = usuarios.filter(u => u.rol === 'instructor')

  function onChange(campo: keyof FormFicha, valor: string) {
    setForm(p => ({ ...p, [campo]: valor }))
  }

  function abrirNuevo() {
    setFormActivo('nuevo')
    setForm(FORM_VACIO)
  }

  function abrirEditar(ficha: FichaAdmin) {
    setFormActivo(ficha.id)
    setForm({
      codigo: ficha.codigo,
      nombre: ficha.nombre,
      instructorId: ficha.instructorId,
      fechaInicio: ficha.fechaInicio,
      fechaFin: ficha.fechaFin,
    })
  }

  function cancelar() {
    setFormActivo(null)
    setForm(FORM_VACIO)
  }

  function guardar() {
    if (!form.codigo.trim() || !form.nombre.trim()) return
    if (formActivo === 'nuevo') {
      onCrear({
        codigo: form.codigo.trim(),
        nombre: form.nombre.trim(),
        instructorId: form.instructorId,
        aprendices: 0,
        fechaInicio: form.fechaInicio,
        fechaFin: form.fechaFin,
        activa: true,
      })
    } else if (formActivo) {
      onEditar(formActivo, {
        codigo: form.codigo.trim(),
        nombre: form.nombre.trim(),
        instructorId: form.instructorId,
        fechaInicio: form.fechaInicio,
        fechaFin: form.fechaFin,
      })
    }
    cancelar()
  }

  function nombreInstructor(id: string) {
    const u = instructores.find(i => i.id === id)
    return u ? `${u.nombres} ${u.apellidos}` : '—'
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-gray-800">Fichas de formación</h3>
        <button onClick={abrirNuevo} className="btn-primary text-xs py-1.5 px-4">+ Nueva ficha</button>
      </div>

      {formActivo === 'nuevo' && (
        <FormFichaInline
          form={form}
          instructores={instructores}
          onChange={onChange}
          onGuardar={guardar}
          onCancelar={cancelar}
        />
      )}

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr className="text-left text-xs text-lvogs-gris">
              <th className="px-4 py-3 font-semibold">Código</th>
              <th className="px-4 py-3 font-semibold">Programa</th>
              <th className="px-4 py-3 font-semibold">Instructor</th>
              <th className="px-4 py-3 font-semibold">Aprendices</th>
              <th className="px-4 py-3 font-semibold">Estado</th>
              <th className="px-4 py-3 font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {fichas.map(ficha => (
              <React.Fragment key={ficha.id}>
                <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-mono font-semibold text-xs text-gray-800">{ficha.codigo}</td>
                  <td className="px-4 py-3 text-gray-700">{ficha.nombre}</td>
                  <td className="px-4 py-3 text-gray-700">{nombreInstructor(ficha.instructorId)}</td>
                  <td className="px-4 py-3 text-gray-700">{ficha.aprendices}</td>
                  <td className="px-4 py-3">
                    <span className={`badge ${ficha.activa ? 'badge-verde' : 'bg-gray-100 text-gray-500'}`}>
                      {ficha.activa ? 'Activa' : 'Inactiva'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      <button
                        onClick={() => abrirEditar(ficha)}
                        className="text-xs text-lvogs-azul hover:underline font-medium"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => onToggle(ficha.id)}
                        className="text-xs text-gray-500 hover:underline"
                      >
                        {ficha.activa ? 'Desactivar' : 'Activar'}
                      </button>
                    </div>
                  </td>
                </tr>
                {formActivo === ficha.id && (
                  <tr className="bg-gray-50">
                    <td colSpan={6} className="px-4 py-3">
                      <FormFichaInline
                        form={form}
                        instructores={instructores}
                        onChange={onChange}
                        onGuardar={guardar}
                        onCancelar={cancelar}
                      />
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verificar TypeScript**

```bash
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend" && npx tsc --noEmit 2>&1 | head -20
```

- [ ] **Step 3: Commit**

```bash
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" add frontend/src/pages/admin/components/TabFichas.tsx
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" commit -m "feat(admin): TabFichas — tabla + formulario inline crear/editar + toggle"
```

---

### Task 5: Tab Usuarios (`TabUsuarios.tsx`)

**Files:**
- Create: `src/pages/admin/components/TabUsuarios.tsx`

- [ ] **Step 1: Crear el componente**

```tsx
// src/pages/admin/components/TabUsuarios.tsx
import React, { useState } from 'react'
import type { FichaAdmin, UsuarioAdmin } from '../data/adminDemo'
import type { FiltroRol } from '../hooks/usePanelAdmin'

interface Props {
  usuarios: UsuarioAdmin[]
  fichas: FichaAdmin[]
  filtroRol: FiltroRol
  onSetFiltro: (f: FiltroRol) => void
  onCrear: (datos: Omit<UsuarioAdmin, 'id'>) => void
  onEditar: (id: string, datos: Partial<Omit<UsuarioAdmin, 'id'>>) => void
  onToggle: (id: string) => void
}

interface FormUsuario {
  nombres: string
  apellidos: string
  email: string
  documento: string
  rol: 'aprendiz' | 'instructor' | 'admin'
  fichaId: string
}

const FORM_VACIO: FormUsuario = {
  nombres: '', apellidos: '', email: '', documento: '', rol: 'aprendiz', fichaId: '',
}

const ROL_BADGE: Record<string, string> = {
  aprendiz:   'bg-gray-100 text-gray-600',
  instructor: 'bg-blue-100 text-lvogs-azul',
  admin:      'bg-purple-100 text-purple-700',
}

const FILTROS: { id: FiltroRol; label: string }[] = [
  { id: 'todos',      label: 'Todos'      },
  { id: 'aprendiz',   label: 'Aprendiz'   },
  { id: 'instructor', label: 'Instructor' },
  { id: 'admin',      label: 'Admin'      },
]

function FormUsuarioInline({
  form,
  fichas,
  onChange,
  onGuardar,
  onCancelar,
}: {
  form: FormUsuario
  fichas: FichaAdmin[]
  onChange: (campo: keyof FormUsuario, valor: string) => void
  onGuardar: () => void
  onCancelar: () => void
}) {
  return (
    <div className="bg-gray-50 rounded-xl p-4 border-2 border-sena-verde-medio space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Nombres</label>
          <input className="input" value={form.nombres} onChange={e => onChange('nombres', e.target.value)} placeholder="Ana" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Apellidos</label>
          <input className="input" value={form.apellidos} onChange={e => onChange('apellidos', e.target.value)} placeholder="García" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Email</label>
          <input className="input" type="email" value={form.email} onChange={e => onChange('email', e.target.value)} placeholder="usuario@sena.edu.co" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Documento</label>
          <input className="input" value={form.documento} onChange={e => onChange('documento', e.target.value)} placeholder="1001234567" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Rol</label>
          <select className="input" value={form.rol} onChange={e => onChange('rol', e.target.value)}>
            <option value="aprendiz">Aprendiz</option>
            <option value="instructor">Instructor</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Ficha asignada</label>
          <select className="input" value={form.fichaId} onChange={e => onChange('fichaId', e.target.value)}>
            <option value="">— Sin ficha —</option>
            {fichas.map(f => (
              <option key={f.id} value={f.id}>{f.codigo} — {f.nombre}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex gap-2 justify-end">
        <button onClick={onCancelar} className="btn-secondary text-xs py-1.5 px-4">Cancelar</button>
        <button
          onClick={onGuardar}
          disabled={!form.nombres.trim() || !form.email.trim()}
          className="btn-primary text-xs py-1.5 px-4 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Guardar
        </button>
      </div>
    </div>
  )
}

export default function TabUsuarios({ usuarios, fichas, filtroRol, onSetFiltro, onCrear, onEditar, onToggle }: Props) {
  const [formActivo, setFormActivo] = useState<'nuevo' | string | null>(null)
  const [form, setForm] = useState<FormUsuario>(FORM_VACIO)

  function onChange(campo: keyof FormUsuario, valor: string) {
    setForm(p => ({ ...p, [campo]: valor }))
  }

  function abrirNuevo() {
    setFormActivo('nuevo')
    setForm(FORM_VACIO)
  }

  function abrirEditar(u: UsuarioAdmin) {
    setFormActivo(u.id)
    setForm({
      nombres: u.nombres, apellidos: u.apellidos,
      email: u.email, documento: u.documento,
      rol: u.rol, fichaId: u.fichaId,
    })
  }

  function cancelar() {
    setFormActivo(null)
    setForm(FORM_VACIO)
  }

  function guardar() {
    if (!form.nombres.trim() || !form.email.trim()) return
    if (formActivo === 'nuevo') {
      onCrear({ ...form, activo: true })
    } else if (formActivo) {
      onEditar(formActivo, form)
    }
    cancelar()
  }

  function nombreFicha(fichaId: string) {
    const f = fichas.find(x => x.id === fichaId)
    return f ? f.codigo : '—'
  }

  const usuariosFiltrados = filtroRol === 'todos'
    ? usuarios
    : usuarios.filter(u => u.rol === filtroRol)

  return (
    <div className="space-y-4">
      {/* Filtro pills + botón nuevo */}
      <div className="flex items-center gap-2 flex-wrap">
        {FILTROS.map(f => (
          <button
            key={f.id}
            onClick={() => onSetFiltro(f.id)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              filtroRol === f.id
                ? 'bg-sena-verde text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {f.label}
          </button>
        ))}
        <div className="ml-auto">
          <button onClick={abrirNuevo} className="btn-primary text-xs py-1.5 px-4">+ Nuevo usuario</button>
        </div>
      </div>

      {formActivo === 'nuevo' && (
        <FormUsuarioInline
          form={form}
          fichas={fichas}
          onChange={onChange}
          onGuardar={guardar}
          onCancelar={cancelar}
        />
      )}

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr className="text-left text-xs text-lvogs-gris">
              <th className="px-4 py-3 font-semibold">Nombre</th>
              <th className="px-4 py-3 font-semibold">Email</th>
              <th className="px-4 py-3 font-semibold">Documento</th>
              <th className="px-4 py-3 font-semibold">Rol</th>
              <th className="px-4 py-3 font-semibold">Ficha</th>
              <th className="px-4 py-3 font-semibold">Estado</th>
              <th className="px-4 py-3 font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuariosFiltrados.map(u => (
              <React.Fragment key={u.id}>
                <tr className={`border-b border-gray-100 transition-colors ${u.activo ? 'hover:bg-gray-50' : 'opacity-50'}`}>
                  <td className="px-4 py-3 font-medium text-gray-800">{u.nombres} {u.apellidos}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{u.email}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{u.documento}</td>
                  <td className="px-4 py-3">
                    <span className={`badge ${ROL_BADGE[u.rol]}`}>{u.rol}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{nombreFicha(u.fichaId)}</td>
                  <td className="px-4 py-3">
                    {u.activo
                      ? <span className="badge badge-verde">Activo</span>
                      : <span className="badge bg-gray-100 text-gray-500">Inactivo</span>
                    }
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      <button onClick={() => abrirEditar(u)} className="text-xs text-lvogs-azul hover:underline font-medium">
                        Editar
                      </button>
                      <button onClick={() => onToggle(u.id)} className="text-xs text-gray-500 hover:underline">
                        {u.activo ? 'Desactivar' : 'Activar'}
                      </button>
                    </div>
                  </td>
                </tr>
                {formActivo === u.id && (
                  <tr className="bg-gray-50">
                    <td colSpan={7} className="px-4 py-3">
                      <FormUsuarioInline
                        form={form}
                        fichas={fichas}
                        onChange={onChange}
                        onGuardar={guardar}
                        onCancelar={cancelar}
                      />
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verificar TypeScript**

```bash
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend" && npx tsc --noEmit 2>&1 | head -20
```

- [ ] **Step 3: Commit**

```bash
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" add frontend/src/pages/admin/components/TabUsuarios.tsx
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" commit -m "feat(admin): TabUsuarios — filtro pills + tabla + formulario inline"
```

---

### Task 6: Tab Sistema (`TabSistema.tsx`)

**Files:**
- Create: `src/pages/admin/components/TabSistema.tsx`

- [ ] **Step 1: Crear el componente**

```tsx
// src/pages/admin/components/TabSistema.tsx
import type { ConfigPlataforma } from '../data/adminDemo'
import { METRICAS_DEMO } from '../data/adminDemo'

interface Props {
  config: ConfigPlataforma
  onConfig: (c: ConfigPlataforma) => void
}

const SERVICIOS = [
  { nombre: 'API /health',   detalle: '42 ms'                },
  { nombre: 'Base de datos', detalle: 'PostgreSQL conectado' },
  { nombre: 'Auth',          detalle: 'JWT activo'           },
]

const CHANGELOG = [
  'Zonas 1–4 completadas',
  'Panel Instructor con rúbrica',
  'Panel Admin completo',
]

const ZONA_TOGGLES: { key: 'zona1' | 'zona2' | 'zona3' | 'zona4'; label: string }[] = [
  { key: 'zona1', label: 'Zona 1 disponible' },
  { key: 'zona2', label: 'Zona 2 disponible' },
  { key: 'zona3', label: 'Zona 3 disponible' },
  { key: 'zona4', label: 'Zona 4 disponible' },
]

const MAX_TIEMPO = 28

function PulseDot() {
  return (
    <span className="relative flex h-2.5 w-2.5">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sena-verde opacity-75" />
      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sena-verde" />
    </span>
  )
}

export default function TabSistema({ config, onConfig }: Props) {
  const m = METRICAS_DEMO

  function toggle(campo: keyof ConfigPlataforma) {
    onConfig({ ...config, [campo]: !config[campo] })
  }

  function setMensaje(v: string) {
    onConfig({ ...config, mensajeGlobal: v })
  }

  return (
    <div className="space-y-6">

      {/* Estado de servicios */}
      <div className="card p-6">
        <h3 className="font-semibold text-sm text-gray-800 mb-4">Estado de servicios</h3>
        <div className="space-y-3">
          {SERVICIOS.map(s => (
            <div key={s.nombre} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <PulseDot />
                <span className="text-sm text-gray-700">{s.nombre}</span>
              </div>
              <span className="text-xs text-sena-verde font-medium">{s.detalle}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Versión de la plataforma */}
      <div className="card p-6">
        <h3 className="font-semibold text-sm text-gray-800 mb-4">Versión de la plataforma</h3>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div>
            <p className="text-xs text-lvogs-gris">Versión</p>
            <p className="font-semibold text-gray-800">1.0.0</p>
          </div>
          <div>
            <p className="text-xs text-lvogs-gris">Entorno</p>
            <p className="font-semibold text-amber-600">DEV</p>
          </div>
          <div>
            <p className="text-xs text-lvogs-gris">Build</p>
            <p className="font-semibold text-gray-800">2026-05-23</p>
          </div>
        </div>
        <div>
          <p className="text-xs text-lvogs-gris mb-2">Changelog</p>
          <ul className="space-y-1">
            {CHANGELOG.map(item => (
              <li key={item} className="text-xs text-gray-700 flex items-start gap-2">
                <span className="text-sena-verde mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Métricas de uso */}
      <div className="card p-6">
        <h3 className="font-semibold text-sm text-gray-800 mb-4">Métricas de uso</h3>
        <div className="grid grid-cols-3 gap-4 mb-5">
          <div className="card p-4 text-center">
            <p className="text-2xl font-bold text-sena-verde">{m.sesionesActivas}</p>
            <p className="text-xs text-lvogs-gris mt-1">Sesiones activas</p>
          </div>
          <div className="card p-4 text-center">
            <p className="text-2xl font-bold text-purple-600">33%</p>
            <p className="text-xs text-lvogs-gris mt-1">Tasa completitud PHVA</p>
          </div>
          <div className="card p-4 text-center">
            <p className="text-2xl font-bold text-lvogs-azul">{m.xpPromedio}</p>
            <p className="text-xs text-lvogs-gris mt-1">XP promedio</p>
          </div>
        </div>
        <p className="text-xs font-medium text-gray-700 mb-3">Tiempo promedio por zona</p>
        <div className="space-y-2">
          {m.tiempoPorZona.map(z => (
            <div key={z.zona}>
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>{z.zona}</span>
                <span>{z.minutos} min</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-sena-verde rounded-full"
                  style={{ width: `${(z.minutos / MAX_TIEMPO) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Configuración de plataforma */}
      <div className="card p-6">
        <h3 className="font-semibold text-sm text-gray-800 mb-4">Configuración de plataforma</h3>
        <div className="space-y-3 mb-4">
          {ZONA_TOGGLES.map(z => (
            <label key={z.key} className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-gray-700">{z.label}</span>
              <input
                type="checkbox"
                checked={config[z.key]}
                onChange={() => toggle(z.key)}
                className="w-4 h-4 accent-sena-verde"
              />
            </label>
          ))}
          <label className="flex items-center justify-between cursor-pointer pt-1 border-t border-gray-100">
            <span className="text-sm font-medium text-lvogs-rojo">Modo mantenimiento</span>
            <input
              type="checkbox"
              checked={config.modoMantenimiento}
              onChange={() => toggle('modoMantenimiento')}
              className="w-4 h-4 accent-sena-verde"
            />
          </label>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Mensaje global (visible a aprendices)
          </label>
          <textarea
            className="input resize-none"
            rows={3}
            value={config.mensajeGlobal}
            onChange={e => setMensaje(e.target.value)}
            placeholder="Escribe un mensaje para todos los aprendices..."
          />
        </div>
      </div>

    </div>
  )
}
```

- [ ] **Step 2: Verificar TypeScript**

```bash
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend" && npx tsc --noEmit 2>&1 | head -20
```

- [ ] **Step 3: Commit**

```bash
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" add frontend/src/pages/admin/components/TabSistema.tsx
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" commit -m "feat(admin): TabSistema — servicios pulse, versión, métricas, config toggles"
```

---

### Task 7: PanelAdmin.tsx — integración final

**Files:**
- Modify: `src/pages/admin/PanelAdmin.tsx`

- [ ] **Step 1: Reemplazar el placeholder con el panel completo**

```tsx
// src/pages/admin/PanelAdmin.tsx
import { useAuth } from '@/context/AuthContext'
import { usePanelAdmin } from './hooks/usePanelAdmin'
import TabEstadisticas from './components/TabEstadisticas'
import TabFichas       from './components/TabFichas'
import TabUsuarios     from './components/TabUsuarios'
import TabSistema      from './components/TabSistema'
import type { Tab } from './hooks/usePanelAdmin'

const TABS: { id: Tab; label: string }[] = [
  { id: 'estadisticas', label: '📊 Estadísticas' },
  { id: 'fichas',       label: '📁 Fichas'       },
  { id: 'usuarios',     label: '👥 Usuarios'     },
  { id: 'sistema',      label: '⚙️ Sistema'      },
]

export default function PanelAdmin() {
  const { usuario, logout } = useAuth()
  const {
    tab, setTab,
    fichas, crearFicha, editarFicha, toggleFicha,
    usuarios, crearUsuario, editarUsuario, toggleUsuario,
    filtroRol, setFiltroRol,
    config, setConfig,
  } = usePanelAdmin()

  return (
    <div className="min-h-screen bg-lvogs-bg">

      {/* Banner modo mantenimiento */}
      {config.modoMantenimiento && (
        <div className="bg-lvogs-rojo text-white text-center text-xs py-2 font-medium px-4">
          ⚠️ Modo mantenimiento activo — los aprendices no pueden acceder a la plataforma
        </div>
      )}

      {/* Header */}
      <header className="bg-sena-verde text-white px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">⚙️</span>
            <div>
              <h1 className="font-semibold text-sm">LVOGS — Panel Administrador</h1>
              <p className="text-xs opacity-75">Gestión técnica de la plataforma</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium">{usuario?.nombres} {usuario?.apellidos}</p>
              <p className="text-xs opacity-75">Administrador</p>
            </div>
            <button onClick={logout} className="text-xs opacity-75 hover:opacity-100 underline">
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      {/* Contenido */}
      <div className="max-w-5xl mx-auto px-6 py-6">

        {/* Nav tabs */}
        <div className="flex gap-1 border-b border-gray-200 mb-6">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${
                tab === t.id
                  ? 'border-sena-verde text-sena-verde'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'estadisticas' && <TabEstadisticas />}
        {tab === 'fichas' && (
          <TabFichas
            fichas={fichas}
            usuarios={usuarios}
            onCrear={crearFicha}
            onEditar={editarFicha}
            onToggle={toggleFicha}
          />
        )}
        {tab === 'usuarios' && (
          <TabUsuarios
            usuarios={usuarios}
            fichas={fichas}
            filtroRol={filtroRol}
            onSetFiltro={setFiltroRol}
            onCrear={crearUsuario}
            onEditar={editarUsuario}
            onToggle={toggleUsuario}
          />
        )}
        {tab === 'sistema' && (
          <TabSistema config={config} onConfig={setConfig} />
        )}

      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verificar TypeScript**

```bash
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend" && npx tsc --noEmit 2>&1 | head -30
```

Esperado: sin errores.

- [ ] **Step 3: Verificar build**

```bash
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend" && npx vite build 2>&1 | tail -10
```

Esperado: `built in ...` sin errores de compilación.

- [ ] **Step 4: Commit**

```bash
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" add frontend/src/pages/admin/PanelAdmin.tsx
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" commit -m "feat(admin): PanelAdmin completo — 4 tabs, header SENA, banner mantenimiento"
```

- [ ] **Step 5: Push a GitHub**

```bash
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" push origin master
```
