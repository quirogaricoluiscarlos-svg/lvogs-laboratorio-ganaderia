# Panel del Administrador — Design Spec

## Goal

Reemplazar el placeholder `PanelAdmin.tsx` con un panel técnico completo de 4 tabs: Estadísticas globales, Fichas, Usuarios y Sistema. Todo en modo demo (datos hardcoded en frontend, sin backend). El admin demo es Laura Torres (`admin@demo.co`).

## Architecture

Panel de una sola página con navegación por tabs, mismo patrón que `PanelInstructor.tsx`. La ruta `/admin` ya existe en `App.tsx`. No se añaden sub-rutas ni librerías externas.

### Archivos

```
src/pages/admin/
  PanelAdmin.tsx                ← MODIFICAR: integrar tabs y hook
  data/
    adminDemo.ts                ← CREAR: fichas, usuarios, métricas demo
  hooks/
    usePanelAdmin.ts            ← CREAR: tab activo, CRUD fichas/usuarios en memoria, config
  components/
    TabEstadisticas.tsx         ← CREAR: KPIs + gráfico barras + top aprendices
    TabFichas.tsx               ← CREAR: tabla fichas + formulario crear/editar
    TabUsuarios.tsx             ← CREAR: tabla usuarios filtrada + formulario crear/editar
    TabSistema.tsx              ← CREAR: estado API + versión + métricas + toggles config
```

---

## Datos Demo (`adminDemo.ts`)

### Fichas

| Código | Programa | Instructor | Aprendices | Estado |
|---|---|---|---|---|
| DEMO-2025 | Técnico en Producción Ganadera | Carlos Mendoza | 6 | activa |
| AGRO-2024 | Técnico en Producción Ganadera | Pedro Ramos | 12 | inactiva |

### Usuarios (9 en total)

- 6 aprendices: Ana García, Luis Torres, Sofía Martínez, Carlos Ruiz, María López, Juan Pérez (mismos del panel instructor, ficha DEMO-2025)
- 2 instructores: Carlos Mendoza (DEMO-2025), Pedro Ramos (AGRO-2024)
- 1 admin: Laura Torres

### Métricas simuladas

- Sesiones activas: 14
- Tiempo promedio por zona: Z1=18min, Z2=22min, Z3=25min, Z4=28min
- Aprendices por zona completada: Z1=18, Z2=14, Z3=10, Z4=6
- Tasa completitud PHVA: 33% (6/18 aprendices con 4 zonas)
- XP promedio plataforma: 233 XP

---

## Hook (`usePanelAdmin.ts`)

Estado compartido entre tabs:

```typescript
type Tab = 'estadisticas' | 'fichas' | 'usuarios' | 'sistema'
type FiltroRol = 'todos' | 'aprendiz' | 'instructor' | 'admin'

interface FichaAdmin {
  id: string
  codigo: string
  nombre: string
  instructorId: string
  aprendices: number
  fechaInicio: string
  fechaFin: string
  activa: boolean
}

interface UsuarioAdmin {
  id: string
  nombres: string
  apellidos: string
  email: string
  documento: string
  rol: 'aprendiz' | 'instructor' | 'admin'
  fichaId: string
  activo: boolean
}

interface ConfigPlataforma {
  zona1: boolean
  zona2: boolean
  zona3: boolean
  zona4: boolean
  modoMantenimiento: boolean
  mensajeGlobal: string
}
```

El hook expone:
- `tab`, `setTab`
- `fichas`, `crearFicha`, `editarFicha`, `toggleFicha` (activa/inactiva)
- `usuarios`, `crearUsuario`, `editarUsuario`, `toggleUsuario`
- `filtroRol`, `setFiltroRol`
- `config`, `setConfig`
- `fichaEditando`, `setFichaEditando` (id o null)
- `usuarioEditando`, `setUsuarioEditando` (id o null)

---

## Tab 1 — Estadísticas

**4 cards KPI** en grilla 2×2:
- Total aprendices: 18 (verde SENA)
- Fichas activas: 1 (azul)
- Instructores: 2 (tierra/ámbar)
- XP promedio: 233 (purple)

**Gráfico de barras horizontal** (divs con width proporcional, sin librería):
- Título: "Aprendices por zona completada"
- 4 barras: Z1=18 (100%), Z2=14 (78%), Z3=10 (56%), Z4=6 (33%)
- Colores: Z1=verde, Z2=azul, Z3=ámbar, Z4=purple

**Top 3 aprendices** (tabla simple):
- Ana García — 320 XP — profesional — 4 zonas
- Luis Torres — 310 XP — profesional — 4 zonas
- Sofía Martínez — 280 XP — técnico — 3 zonas

---

## Tab 2 — Fichas

**Cabecera:** botón "Nueva ficha +" abre formulario inline (no modal, se inserta como primera fila expandida).

**Tabla de fichas:**
- Columnas: Código, Programa, Instructor, Aprendices, Estado (badge), Acciones
- Badge estado: activa=verde, inactiva=gris
- Acciones por fila: "Editar" (abre formulario inline bajo la fila) + "Activar/Desactivar"

**Formulario crear/editar** (inline, campos):
- Código (text, requerido)
- Nombre del programa (text, requerido)
- Instructor asignado (select con los instructores disponibles)
- Fecha inicio (date)
- Fecha fin (date)
- Botones: "Guardar" y "Cancelar"

Los cambios persisten en el estado del hook (se pierden al recargar — aceptable en demo).

---

## Tab 3 — Usuarios

**Filtro por rol:** botones tipo pill — Todos | Aprendiz | Instructor | Admin. Filtra la tabla en tiempo real.

**Cabecera:** botón "Nuevo usuario +"

**Tabla de usuarios:**
- Columnas: Nombre, Email, Documento, Rol (badge), Ficha, Estado, Acciones
- Badge rol: aprendiz=gris, instructor=azul, admin=purple
- Usuarios inactivos: fila con opacidad 50% + badge "Inactivo"
- Acciones: "Editar" + "Activar/Desactivar"

**Formulario crear/editar** (inline):
- Nombres, apellidos, email, documento (text)
- Rol (select: aprendiz | instructor | admin)
- Ficha asignada (select con fichas disponibles)
- Botones: "Guardar" y "Cancelar"

---

## Tab 4 — Sistema

4 bloques apilados:

### Estado de servicios
Card con 3 indicadores con punto verde animado (CSS pulse):
- API `/health` ✓ — 42 ms
- Base de datos ✓ — PostgreSQL conectado
- Auth ✓ — JWT activo

### Versión de la plataforma
- Versión: 1.0.0
- Entorno: DEV
- Build: 2026-05-23
- Changelog (3 items): "Zonas 1–4 completadas", "Panel Instructor con rúbrica", "Panel Admin completo"

### Métricas de uso
3 cards pequeñas en grilla:
- Sesiones activas: 14
- Tiempo promedio por zona: barras horizontales Z1–Z4 (18/22/25/28 min)
- Tasa completitud PHVA: 33%

### Configuración de plataforma
- 4 toggles (switch): Zona 1, Zona 2, Zona 3, Zona 4 disponibles
- 1 toggle: Modo mantenimiento (si activo → banner rojo en la cabecera del panel)
- Textarea: Mensaje global (texto libre, se mostraría a aprendices)
- Estado en el hook (memoria de sesión)

---

## Diseño Visual

Sigue los patrones del proyecto:
- Header verde SENA (`bg-sena-verde text-white`) igual que instructor
- Tabs: `border-b-2 border-sena-verde text-sena-verde` activo vs `text-gray-500` inactivo
- Cards: `className="card p-6"`
- Formularios inline: fondo `bg-gray-50 rounded-xl p-4 border-2 border-sena-verde-medio`
- Toggles: `<input type="checkbox">` con `accent-sena-verde`

## Restricciones

- Sin librerías nuevas (sin react-table, sin chart.js, sin nada extra)
- CRUD persiste solo en memoria de sesión (se pierde al recargar — aceptable en demo)
- Panel solo accesible si `usuario.rol === 'admin'` (ya controlado por `App.tsx`)
- TypeScript estricto, sin errores en `tsc --noEmit`
