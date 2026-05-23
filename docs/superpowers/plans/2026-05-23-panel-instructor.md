# Panel del Instructor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reemplazar el placeholder `PanelInstructor.tsx` con un panel funcional de 3 tabs: Dashboard de progreso, Evidencias con rúbrica y Exportar (CSV + PDF), todo en modo demo.

**Architecture:** Panel de una sola página con navegación por tabs. El estado compartido (tab activo, aprendiz seleccionado, calificaciones) vive en `usePanelInstructor.ts`. Los 6 aprendices demo con evidencias hardcoded se definen en `aprendicesDemo.ts`. No se añaden sub-rutas ni librerías externas.

**Tech Stack:** React 18 + TypeScript + Tailwind CSS. Tipos globales en `frontend/src/types/index.ts`. Ruta `/instructor` ya existe en `App.tsx`.

---

## File Map

```
frontend/src/pages/instructor/
  PanelInstructor.tsx                ← MODIFICAR: integrar tabs y hook
  data/
    aprendicesDemo.ts                ← CREAR: 6 aprendices + FICHA_DEMO
  hooks/
    usePanelInstructor.ts            ← CREAR: estado compartido entre tabs
  components/
    TabDashboard.tsx                 ← CREAR: estadísticas + tabla de progreso
    TabEvidencias.tsx                ← CREAR: selector + evidencias + rúbrica
    TabExportar.tsx                  ← CREAR: CSV nativo + PDF via window.print()
```

---

### Task 1: Datos demo de aprendices

**Files:**
- Create: `frontend/src/pages/instructor/data/aprendicesDemo.ts`

- [ ] **Step 1: Crear el archivo de datos**

```typescript
import type { NivelExperiencia, InsigniaId, ZonaId } from '@/types'

export interface EvidenciaDemo {
  zonaId: ZonaId
  texto: string
}

export interface AprendizDemo {
  id: string
  nombres: string
  apellidos: string
  email: string
  documento: string
  xpTotal: number
  nivel: NivelExperiencia
  insignias: InsigniaId[]
  zonasCompletadas: ZonaId[]
  evidencias: EvidenciaDemo[]
}

export const FICHA_DEMO = {
  codigo: 'DEMO-2025',
  nombre: 'Técnico en Producción Ganadera',
  instructor: 'Carlos Mendoza',
}

export const APRENDICES_DEMO: AprendizDemo[] = [
  {
    id: 'ap-1',
    nombres: 'Ana',
    apellidos: 'García',
    email: 'ana.garcia@sena.edu.co',
    documento: '1001234567',
    xpTotal: 320,
    nivel: 'profesional',
    insignias: ['diagnosticador_agudo', 'planificador_eficiente', 'ojo_analitico', 'maestro_mejora'],
    zonasCompletadas: ['zona1', 'zona2', 'zona3', 'zona4'],
    evidencias: [
      { zonaId: 'zona1', texto: 'La finca El Porvenir cuenta con 45 bovinos con condición corporal de 2.4/5, indicando subnutrición generalizada. Se identificaron deficiencias en infraestructura de ordeño y ausencia de plan sanitario preventivo. Se propone suplementación estratégica y mejora de praderas como acciones prioritarias para revertir los indicadores productivos.' },
      { zonaId: 'zona2', texto: 'Presupuesto anual proyecta ingresos por $48.500.000 y egresos por $41.200.000, con margen bruto del 15%. Se priorizaron: programa sanitario completo, suplementación mineral y mejora de cercas perimetrales. El plan es viable con recursos propios y ejecutable en el primer semestre sin necesidad de crédito externo.' },
      { zonaId: 'zona3', texto: 'Tablero muestra producción de leche en rojo (4.2 L/vaca/día vs meta 6.5), mortalidad crítica (8% vs meta 3%) e IEP fuera de rango (420 días vs meta 365). Tendencia general: deteriorando. Se requiere intervención inmediata en nutrición y protocolo reproductivo para revertir los indicadores críticos del hato.' },
      { zonaId: 'zona4', texto: 'Problema priorizado: baja producción de leche por déficit nutricional. Acciones: suplementación energética con bloques multinutricionales, rotación de potreros cada 21 días y análisis de suelos. Meta: alcanzar 5.5 L/vaca/día al tercer mes. Seguimiento mensual con registro en planillas de producción individual.' },
    ],
  },
  {
    id: 'ap-2',
    nombres: 'Luis',
    apellidos: 'Torres',
    email: 'luis.torres@sena.edu.co',
    documento: '1007654321',
    xpTotal: 310,
    nivel: 'profesional',
    insignias: ['diagnosticador_agudo', 'planificador_eficiente', 'ojo_analitico', 'maestro_mejora'],
    zonasCompletadas: ['zona1', 'zona2', 'zona3', 'zona4'],
    evidencias: [
      { zonaId: 'zona1', texto: 'Diagnóstico completo de El Porvenir: 45 animales con condición corporal deficiente, ausencia de registros productivos y praderas degradadas. Infraestructura de ordeño en estado regular requiere adecuaciones para cumplir normas de bienestar animal. Mortalidad del 8% duplica el límite técnico recomendado del 3%.' },
      { zonaId: 'zona2', texto: 'Plan de acción con presupuesto de $43.800.000. Tres prioridades: calendario sanitario completo ($8.200.000), mejora del sistema de ordeño ($12.500.000) y programa nutricional de suplementación ($6.800.000). Proyección de recuperar inversión en 18 meses mediante incremento en producción láctea y reducción de mortalidad.' },
      { zonaId: 'zona3', texto: 'IEP de 420 días es el indicador más crítico. Mortalidad elevada y baja condición corporal son consecuencia directa del déficit nutricional sistémico. Tendencia deteriorando en todos los indicadores reproductivos. Recomendación: protocolo de sincronización con nutrición estratégica de transición para vacas preparto.' },
      { zonaId: 'zona4', texto: 'Causa raíz: manejo reproductivo deficiente que genera IEP de 420 días. Plan correctivo: protocolo IATF en vacas con más de 60 días postparto. Responsable: médico veterinario. Plazo: 3 meses. Indicador de seguimiento: reducción de IEP a 390 días en el primer ciclo completo de evaluación.' },
    ],
  },
  {
    id: 'ap-3',
    nombres: 'Sofía',
    apellidos: 'Martínez',
    email: 'sofia.martinez@sena.edu.co',
    documento: '1009876543',
    xpTotal: 280,
    nivel: 'tecnico',
    insignias: ['diagnosticador_agudo', 'planificador_eficiente', 'ojo_analitico'],
    zonasCompletadas: ['zona1', 'zona2', 'zona3'],
    evidencias: [
      { zonaId: 'zona1', texto: 'Sistema doble propósito con bajo rendimiento. Inventario de 45 animales con predominio de vacas paridas y baja producción láctea. Debilidades: ausencia de registros, praderas sin fertilizar y mortalidad en terneros del 8%, superando el límite aceptable. Se propone plan de choque en sanidad y nutrición como acciones inmediatas.' },
      { zonaId: 'zona2', texto: 'Presupuesto equilibrado: ingresos $48.500.000 y egresos $40.100.000. Prioridades: programa sanitario preventivo (urgente), mejora nutricional de praderas (importante) y sistematización de registros (estratégico). Cronograma de ejecución semestral con hitos medibles mensualmente para seguimiento del instructor.' },
      { zonaId: 'zona3', texto: '4 de 6 indicadores en estado crítico. Producción de leche (4.2 L/día) e IEP (420 días) más alejados de la meta. Condición corporal 2.4 confirma déficit nutricional sistémico. Tendencia: deteriorando. Se requiere plan de choque en nutrición antes de abordar los indicadores reproductivos secundarios.' },
    ],
  },
  {
    id: 'ap-4',
    nombres: 'Carlos',
    apellidos: 'Ruiz',
    email: 'carlos.ruiz@sena.edu.co',
    documento: '1003456789',
    xpTotal: 245,
    nivel: 'tecnico',
    insignias: ['diagnosticador_agudo', 'planificador_eficiente', 'ojo_analitico'],
    zonasCompletadas: ['zona1', 'zona2', 'zona3'],
    evidencias: [
      { zonaId: 'zona1', texto: 'El Porvenir presenta deficiencias críticas en manejo sanitario y nutricional. Con 45 bovinos y producción de 4.2 litros por vaca al día, la finca está por debajo de estándares técnicos del sistema doble propósito. Infraestructura de corrales y sala de ordeño requiere inversión para garantizar inocuidad de la leche producida.' },
      { zonaId: 'zona2', texto: 'Planeación con margen bruto proyectado del 14.8%. Acciones priorizadas: vacunación completa del hato, ajuste de carga animal a capacidad de las praderas e implementación de sistema básico de registros. El plan es ejecutable con recursos propios sin necesidad de crédito externo en el primer semestre.' },
      { zonaId: 'zona3', texto: 'Mortalidad del 8% representa el doble del límite técnico recomendado. Ganancia diaria de peso de 0.35 kg/día en novillos está por debajo de la meta de 0.6 kg/día. Condición corporal 2.4 indica subalimentación generalizada. Se recomienda plan nutricional de emergencia en los próximos 30 días como intervención prioritaria.' },
    ],
  },
  {
    id: 'ap-5',
    nombres: 'María',
    apellidos: 'López',
    email: 'maria.lopez@sena.edu.co',
    documento: '1005432109',
    xpTotal: 160,
    nivel: 'tecnico',
    insignias: ['diagnosticador_agudo', 'planificador_eficiente'],
    zonasCompletadas: ['zona1', 'zona2'],
    evidencias: [
      { zonaId: 'zona1', texto: 'Finca con potencial productivo limitado por malas prácticas de manejo. 45 animales con condición corporal promedio de 2.4. Las instalaciones de ordeño están en estado regular. La ausencia de registros impide evaluar la evolución productiva histórica, lo que dificulta tomar decisiones basadas en datos concretos.' },
      { zonaId: 'zona2', texto: 'Plan enfocado en las tres urgencias identificadas: sanidad, nutrición y registros. Presupuesto anual de $43.500.000 con ingresos proyectados de $48.500.000. La priorización se basó en el impacto esperado sobre los indicadores críticos identificados en la fase de diagnóstico de El Porvenir.' },
    ],
  },
  {
    id: 'ap-6',
    nombres: 'Juan',
    apellidos: 'Pérez',
    email: 'juan.perez@sena.edu.co',
    documento: '1008765432',
    xpTotal: 85,
    nivel: 'aprendiz',
    insignias: ['diagnosticador_agudo'],
    zonasCompletadas: ['zona1'],
    evidencias: [
      { zonaId: 'zona1', texto: 'En la finca El Porvenir encontramos varios problemas en el manejo del ganado. Los animales tienen baja condición corporal y la producción de leche es muy baja con 4.2 litros por vaca al día. La mortalidad es alta con un 8% que está por encima de lo recomendado. Se necesita mejorar la alimentación y el manejo sanitario.' },
    ],
  },
]
```

- [ ] **Step 2: Verificar TypeScript**

```powershell
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npx tsc --noEmit
```
Esperado: sin output (sin errores).

---

### Task 2: Hook de estado compartido

**Files:**
- Create: `frontend/src/pages/instructor/hooks/usePanelInstructor.ts`

- [ ] **Step 1: Crear el hook**

```typescript
import { useState } from 'react'
import type { NivelRubrica, ZonaId } from '@/types'

export type Tab = 'dashboard' | 'evidencias' | 'exportar'

export interface CalificacionZona {
  criterios: Record<string, NivelRubrica>
  comentario: string
  guardada: boolean
}

type Calificaciones = Record<string, CalificacionZona>

const VACIA: CalificacionZona = { criterios: {}, comentario: '', guardada: false }

function clave(aprendizId: string, zonaId: ZonaId) {
  return `${aprendizId}-${zonaId}`
}

export function usePanelInstructor() {
  const [tab, setTab] = useState<Tab>('dashboard')
  const [aprendizSeleccionado, setAprendizSeleccionado] = useState('ap-1')
  const [calificaciones, setCalificaciones] = useState<Calificaciones>({})

  function getCalificacion(aprendizId: string, zonaId: ZonaId): CalificacionZona {
    return calificaciones[clave(aprendizId, zonaId)] ?? VACIA
  }

  function actualizarCriterio(aprendizId: string, zonaId: ZonaId, criterio: string, nivel: NivelRubrica) {
    const k = clave(aprendizId, zonaId)
    setCalificaciones(prev => ({
      ...prev,
      [k]: { ...(prev[k] ?? VACIA), criterios: { ...(prev[k]?.criterios ?? {}), [criterio]: nivel } },
    }))
  }

  function actualizarComentario(aprendizId: string, zonaId: ZonaId, comentario: string) {
    const k = clave(aprendizId, zonaId)
    setCalificaciones(prev => ({
      ...prev,
      [k]: { ...(prev[k] ?? VACIA), comentario },
    }))
  }

  function guardarCalificacion(aprendizId: string, zonaId: ZonaId) {
    const k = clave(aprendizId, zonaId)
    setCalificaciones(prev => ({
      ...prev,
      [k]: { ...(prev[k] ?? VACIA), guardada: true },
    }))
  }

  function irAEvidencias(aprendizId: string) {
    setAprendizSeleccionado(aprendizId)
    setTab('evidencias')
  }

  return {
    tab, setTab,
    aprendizSeleccionado, setAprendizSeleccionado,
    calificaciones,
    getCalificacion,
    actualizarCriterio,
    actualizarComentario,
    guardarCalificacion,
    irAEvidencias,
  }
}
```

- [ ] **Step 2: Commit datos + hook**

```powershell
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" add frontend/src/pages/instructor/
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" commit -m "feat(instructor): datos demo y hook de estado del panel"
```

---

### Task 3: Tab Dashboard

**Files:**
- Create: `frontend/src/pages/instructor/components/TabDashboard.tsx`

- [ ] **Step 1: Crear el componente**

```tsx
import type { AprendizDemo } from '../data/aprendicesDemo'
import type { ZonaId } from '@/types'

const ZONA_BADGE: Record<ZonaId, string> = {
  zona1: 'bg-green-100 text-sena-verde',
  zona2: 'bg-blue-100 text-lvogs-azul',
  zona3: 'bg-amber-100 text-lvogs-tierra',
  zona4: 'bg-purple-100 text-purple-700',
}

const NIVEL_BADGE: Record<string, string> = {
  aprendiz:      'bg-gray-100 text-gray-600',
  tecnico:       'bg-blue-100 text-blue-700',
  profesional:   'bg-green-100 text-green-700',
  especialista:  'bg-amber-100 text-amber-700',
  gestor_senior: 'bg-purple-100 text-purple-700',
}

const ZONAS: ZonaId[] = ['zona1', 'zona2', 'zona3', 'zona4']

interface Props {
  aprendices: AprendizDemo[]
  onVerEvidencias: (id: string) => void
}

export default function TabDashboard({ aprendices, onVerEvidencias }: Props) {
  const promedioZonas = aprendices.reduce((s, a) => s + a.zonasCompletadas.length, 0) / aprendices.length
  const promedioXP    = Math.round(aprendices.reduce((s, a) => s + a.xpTotal, 0) / aprendices.length)
  const phvaCompletos = aprendices.filter(a => a.zonasCompletadas.length === 4).length

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-sena-verde">
            {promedioZonas.toFixed(1)}<span className="text-base font-normal text-gray-400">/4</span>
          </p>
          <p className="text-xs text-lvogs-gris mt-1">Zonas completadas (promedio)</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-lvogs-azul">
            {promedioXP} <span className="text-base font-normal text-gray-400">XP</span>
          </p>
          <p className="text-xs text-lvogs-gris mt-1">XP promedio del grupo</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-purple-700">
            {phvaCompletos}<span className="text-base font-normal text-gray-400">/{aprendices.length}</span>
          </p>
          <p className="text-xs text-lvogs-gris mt-1">Ciclo PHVA completo</p>
        </div>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {['Aprendiz', 'Zonas', 'XP', 'Nivel', 'Insignias', ''].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-600 uppercase">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {aprendices.map(a => (
              <tr key={a.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <p className="font-medium text-gray-800">{a.nombres} {a.apellidos}</p>
                  <p className="text-xs text-lvogs-gris">{a.email}</p>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    {ZONAS.map(z => (
                      <span
                        key={z}
                        className={`text-xs px-1.5 py-0.5 rounded font-medium ${
                          a.zonasCompletadas.includes(z) ? ZONA_BADGE[z] : 'bg-gray-100 text-gray-300'
                        }`}
                      >
                        {z.replace('zona', 'Z')}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3 font-medium text-gray-800">{a.xpTotal}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${NIVEL_BADGE[a.nivel]}`}>
                    {a.nivel}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-600">🏅 {a.insignias.length}</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => onVerEvidencias(a.id)}
                    className="text-xs text-sena-verde font-medium hover:underline"
                  >
                    Ver evidencias →
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
```

---

### Task 4: Tab Evidencias

**Files:**
- Create: `frontend/src/pages/instructor/components/TabEvidencias.tsx`

- [ ] **Step 1: Crear el componente**

```tsx
import type { AprendizDemo } from '../data/aprendicesDemo'
import type { ZonaId, NivelRubrica } from '@/types'
import type { CalificacionZona } from '../hooks/usePanelInstructor'

const NIVELES: NivelRubrica[] = ['insuficiente', 'basico', 'competente', 'avanzado']

const NIVEL_COLOR: Record<NivelRubrica, string> = {
  insuficiente: 'border-lvogs-rojo bg-red-50 text-lvogs-rojo',
  basico:       'border-yellow-400 bg-yellow-50 text-yellow-700',
  competente:   'border-lvogs-azul bg-blue-50 text-lvogs-azul',
  avanzado:     'border-sena-verde bg-green-50 text-sena-verde',
}

const CRITERIOS: Record<ZonaId, string[]> = {
  zona1: ['Descripción del estado actual', 'Identificación de problemas', 'Propuesta de solución'],
  zona2: ['Coherencia del presupuesto', 'Priorización de acciones', 'Viabilidad del plan'],
  zona3: ['Interpretación de indicadores', 'Análisis de tendencias', 'Conclusiones técnicas'],
  zona4: ['Identificación de causa raíz', 'Plan de acción correctivo', 'Compromisos del equipo'],
}

const ZONA_NOMBRE: Record<ZonaId, string> = {
  zona1: 'Zona 1 — Diagnóstico',
  zona2: 'Zona 2 — Planeación',
  zona3: 'Zona 3 — Analítica',
  zona4: 'Zona 4 — Mejoramiento',
}

interface Props {
  aprendices: AprendizDemo[]
  aprendizSeleccionado: string
  onSelectAprendiz: (id: string) => void
  getCalificacion: (aprendizId: string, zonaId: ZonaId) => CalificacionZona
  onCriterio: (aprendizId: string, zonaId: ZonaId, criterio: string, nivel: NivelRubrica) => void
  onComentario: (aprendizId: string, zonaId: ZonaId, comentario: string) => void
  onGuardar: (aprendizId: string, zonaId: ZonaId) => void
}

export default function TabEvidencias({
  aprendices, aprendizSeleccionado, onSelectAprendiz,
  getCalificacion, onCriterio, onComentario, onGuardar,
}: Props) {
  const aprendiz = aprendices.find(a => a.id === aprendizSeleccionado)!

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Aprendiz</label>
        <select
          value={aprendizSeleccionado}
          onChange={e => onSelectAprendiz(e.target.value)}
          className="input max-w-sm"
        >
          {aprendices.map(a => (
            <option key={a.id} value={a.id}>
              {a.nombres} {a.apellidos} — {a.zonasCompletadas.length} zona(s) completada(s)
            </option>
          ))}
        </select>
      </div>

      {aprendiz.evidencias.map(ev => {
        const zonaId  = ev.zonaId
        const cal     = getCalificacion(aprendiz.id, zonaId)
        const todos   = CRITERIOS[zonaId].every(c => cal.criterios[c])

        return (
          <div
            key={zonaId}
            className={`card p-6 space-y-4 border-2 ${cal.guardada ? 'border-sena-verde bg-green-50' : 'border-gray-200'}`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-800">{ZONA_NOMBRE[zonaId]}</h3>
              {cal.guardada && <span className="badge bg-green-100 text-sena-verde">✓ Calificada</span>}
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Evidencia entregada (M6)</p>
              <p className="text-sm text-gray-700 bg-gray-50 rounded-xl p-4 leading-relaxed">{ev.texto}</p>
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-3">Rúbrica de evaluación</p>
              <div className="space-y-3">
                {CRITERIOS[zonaId].map(criterio => (
                  <div key={criterio}>
                    <p className="text-sm font-medium text-gray-700 mb-1.5">{criterio}</p>
                    <div className="flex flex-wrap gap-2">
                      {NIVELES.map(nivel => {
                        const elegido = cal.criterios[criterio] === nivel
                        return (
                          <button
                            key={nivel}
                            onClick={() => !cal.guardada && onCriterio(aprendiz.id, zonaId, criterio, nivel)}
                            disabled={cal.guardada}
                            className={`text-xs border-2 rounded-xl px-3 py-1.5 capitalize font-medium transition-all disabled:cursor-default ${
                              elegido ? NIVEL_COLOR[nivel] : 'border-gray-200 bg-white text-gray-500 hover:border-gray-400'
                            }`}
                          >
                            {nivel}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">
                Comentario del instructor
              </label>
              <textarea
                rows={2}
                value={cal.comentario}
                onChange={e => !cal.guardada && onComentario(aprendiz.id, zonaId, e.target.value)}
                disabled={cal.guardada}
                placeholder="Retroalimentación para el aprendiz..."
                className="input resize-none disabled:opacity-60 disabled:cursor-default"
              />
            </div>

            {!cal.guardada && (
              <button
                onClick={() => onGuardar(aprendiz.id, zonaId)}
                disabled={!todos}
                className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Guardar calificación →
              </button>
            )}
          </div>
        )
      })}
    </div>
  )
}
```

- [ ] **Step 2: Commit Dashboard + Evidencias**

```powershell
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" add frontend/src/pages/instructor/
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" commit -m "feat(instructor): TabDashboard y TabEvidencias con rúbrica"
```

---

### Task 5: Tab Exportar

**Files:**
- Create: `frontend/src/pages/instructor/components/TabExportar.tsx`

- [ ] **Step 1: Crear el componente**

```tsx
import { FICHA_DEMO } from '../data/aprendicesDemo'
import type { AprendizDemo } from '../data/aprendicesDemo'
import type { CalificacionZona } from '../hooks/usePanelInstructor'

interface Props {
  aprendices: AprendizDemo[]
  calificaciones: Record<string, CalificacionZona>
}

export default function TabExportar({ aprendices, calificaciones }: Props) {
  const promedioZonas  = aprendices.reduce((s, a) => s + a.zonasCompletadas.length, 0) / aprendices.length
  const promedioXP     = Math.round(aprendices.reduce((s, a) => s + a.xpTotal, 0) / aprendices.length)
  const phvaCompletos  = aprendices.filter(a => a.zonasCompletadas.length === 4).length

  function exportarCSV() {
    const headers = ['Nombre', 'Email', 'Documento', 'Zonas Completadas', 'XP Total', 'Nivel', 'Insignias', 'Zonas Calificadas']
    const rows = aprendices.map(a => {
      const calificadas = a.zonasCompletadas.filter(z => calificaciones[`${a.id}-${z}`]?.guardada).length
      return [
        `${a.nombres} ${a.apellidos}`,
        a.email,
        a.documento,
        a.zonasCompletadas.length,
        a.xpTotal,
        a.nivel,
        a.insignias.length,
        calificadas,
      ].join(',')
    })
    const csv  = [headers.join(','), ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url  = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href     = url
    link.download = `reporte-lvogs-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="card p-6 space-y-4">
        <h3 className="font-semibold text-gray-800">📄 Exportar reporte del grupo</h3>
        <p className="text-sm text-lvogs-gris">
          Ficha <strong>{FICHA_DEMO.codigo}</strong> — {FICHA_DEMO.nombre} — {aprendices.length} aprendices
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div className="border-2 border-gray-200 rounded-xl p-4 space-y-2">
            <p className="font-medium text-gray-800 text-sm">📊 CSV</p>
            <p className="text-xs text-lvogs-gris">
              Tabla con nombre, zonas, XP, nivel, insignias y calificaciones. Compatible con Excel.
            </p>
            <button onClick={exportarCSV} className="btn-primary w-full text-sm py-2">
              Descargar CSV →
            </button>
          </div>

          <div className="border-2 border-gray-200 rounded-xl p-4 space-y-2">
            <p className="font-medium text-gray-800 text-sm">🖨️ PDF</p>
            <p className="text-xs text-lvogs-gris">
              Reporte formateado con tabla del grupo y resumen estadístico. Listo para imprimir.
            </p>
            <button onClick={() => window.print()} className="btn-secondary w-full text-sm py-2">
              Imprimir / Guardar PDF →
            </button>
          </div>
        </div>
      </div>

      {/* Área de impresión — invisible en pantalla, visible en @media print */}
      <div
        id="lvogs-print-area"
        style={{ overflow: 'hidden', height: 0 }}
      >
        <style>{`
          @media print {
            body * { visibility: hidden; }
            #lvogs-print-area { visibility: visible; height: auto !important; overflow: visible !important; position: absolute; top: 0; left: 0; width: 100%; }
            #lvogs-print-area * { visibility: visible; }
          }
        `}</style>

        <div style={{ fontFamily: 'sans-serif', padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '2px solid #006400', paddingBottom: '1rem' }}>
            <div>
              <h1 style={{ margin: 0, fontSize: '1.25rem', color: '#006400' }}>
                LVOGS — Laboratorio Virtual Ganadero
              </h1>
              <p style={{ margin: '0.25rem 0 0', fontSize: '0.875rem', color: '#555' }}>
                Ficha {FICHA_DEMO.codigo} — {FICHA_DEMO.nombre}
              </p>
            </div>
            <div style={{ textAlign: 'right', fontSize: '0.75rem', color: '#555' }}>
              <p style={{ margin: 0 }}>Instructor: {FICHA_DEMO.instructor}</p>
              <p style={{ margin: 0 }}>Generado: {new Date().toLocaleDateString('es-CO')}</p>
            </div>
          </div>

          <h2 style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>Progreso del grupo</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem', marginBottom: '2rem' }}>
            <thead>
              <tr style={{ background: '#f3f4f6' }}>
                {['Aprendiz', 'Email', 'Zonas', 'XP', 'Nivel', 'Insignias', 'Calificadas'].map(h => (
                  <th key={h} style={{ border: '1px solid #ddd', padding: '0.4rem 0.6rem', textAlign: 'left' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {aprendices.map(a => {
                const calificadas = a.zonasCompletadas.filter(z => calificaciones[`${a.id}-${z}`]?.guardada).length
                return (
                  <tr key={a.id}>
                    <td style={{ border: '1px solid #ddd', padding: '0.4rem 0.6rem' }}>{a.nombres} {a.apellidos}</td>
                    <td style={{ border: '1px solid #ddd', padding: '0.4rem 0.6rem', fontSize: '0.7rem' }}>{a.email}</td>
                    <td style={{ border: '1px solid #ddd', padding: '0.4rem 0.6rem', textAlign: 'center' }}>{a.zonasCompletadas.length}/4</td>
                    <td style={{ border: '1px solid #ddd', padding: '0.4rem 0.6rem', textAlign: 'center' }}>{a.xpTotal}</td>
                    <td style={{ border: '1px solid #ddd', padding: '0.4rem 0.6rem', textTransform: 'capitalize' }}>{a.nivel}</td>
                    <td style={{ border: '1px solid #ddd', padding: '0.4rem 0.6rem', textAlign: 'center' }}>{a.insignias.length}</td>
                    <td style={{ border: '1px solid #ddd', padding: '0.4rem 0.6rem', textAlign: 'center' }}>{calificadas}/{a.zonasCompletadas.length}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>

          <h2 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Resumen estadístico</h2>
          <ul style={{ fontSize: '0.8rem', lineHeight: '1.8', paddingLeft: '1.25rem' }}>
            <li>Total aprendices: {aprendices.length}</li>
            <li>Ciclo PHVA completo: {phvaCompletos} aprendices</li>
            <li>XP promedio del grupo: {promedioXP} XP</li>
            <li>Zonas completadas promedio: {promedioZonas.toFixed(1)}/4</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
```

---

### Task 6: Integrar PanelInstructor.tsx

**Files:**
- Modify: `frontend/src/pages/instructor/PanelInstructor.tsx`

- [ ] **Step 1: Reemplazar el placeholder con el panel completo**

```tsx
import { useAuth } from '@/context/AuthContext'
import { APRENDICES_DEMO, FICHA_DEMO } from './data/aprendicesDemo'
import { usePanelInstructor } from './hooks/usePanelInstructor'
import TabDashboard  from './components/TabDashboard'
import TabEvidencias from './components/TabEvidencias'
import TabExportar   from './components/TabExportar'
import type { Tab } from './hooks/usePanelInstructor'

const TABS: { id: Tab; label: string }[] = [
  { id: 'dashboard',  label: '📊 Dashboard'  },
  { id: 'evidencias', label: '📋 Evidencias' },
  { id: 'exportar',   label: '⬇️ Exportar'   },
]

export default function PanelInstructor() {
  const { usuario, logout } = useAuth()
  const {
    tab, setTab,
    aprendizSeleccionado, setAprendizSeleccionado,
    calificaciones,
    getCalificacion,
    actualizarCriterio,
    actualizarComentario,
    guardarCalificacion,
    irAEvidencias,
  } = usePanelInstructor()

  return (
    <div className="min-h-screen bg-lvogs-bg">
      <header className="bg-sena-verde text-white px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📊</span>
            <div>
              <h1 className="font-semibold text-sm">LVOGS — Panel Instructor</h1>
              <p className="text-xs opacity-75">Ficha {FICHA_DEMO.codigo} — {FICHA_DEMO.nombre}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium">{usuario?.nombres} {usuario?.apellidos}</p>
              <p className="text-xs opacity-75">Instructor</p>
            </div>
            <button onClick={logout} className="text-xs opacity-75 hover:opacity-100 underline">
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-6">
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

        {tab === 'dashboard' && (
          <TabDashboard aprendices={APRENDICES_DEMO} onVerEvidencias={irAEvidencias} />
        )}
        {tab === 'evidencias' && (
          <TabEvidencias
            aprendices={APRENDICES_DEMO}
            aprendizSeleccionado={aprendizSeleccionado}
            onSelectAprendiz={setAprendizSeleccionado}
            getCalificacion={getCalificacion}
            onCriterio={actualizarCriterio}
            onComentario={actualizarComentario}
            onGuardar={guardarCalificacion}
          />
        )}
        {tab === 'exportar' && (
          <TabExportar aprendices={APRENDICES_DEMO} calificaciones={calificaciones} />
        )}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verificar TypeScript**

```powershell
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npx tsc --noEmit
```
Esperado: sin output (sin errores).

- [ ] **Step 3: Verificar build de producción**

```powershell
cd "F:\LABORATIRO VIRTUAL GANADERIA 2.0\frontend"
npx vite build
```
Esperado: `✓ built in X.XXs` sin errores.

- [ ] **Step 4: Commit final y push**

```powershell
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" add frontend/src/pages/instructor/
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" commit -m "feat(instructor): panel completo con dashboard, rúbrica y exportar"
git -C "F:\LABORATIRO VIRTUAL GANADERIA 2.0" push
```

---

## Self-Review

**Spec coverage:**
- ✅ Panel con 3 tabs — PanelInstructor.tsx Task 6
- ✅ 6 aprendices demo con progreso variado — aprendicesDemo.ts Task 1
- ✅ Dashboard con estadísticas + tabla — TabDashboard Task 3
- ✅ Rúbrica 3 criterios × 4 zonas con 4 niveles — TabEvidencias Task 4
- ✅ Calificaciones guardadas en memoria de sesión — usePanelInstructor Task 2
- ✅ CSV sin librerías externas — TabExportar Task 5
- ✅ PDF via window.print() + visibility CSS — TabExportar Task 5
- ✅ "Ver evidencias →" navega al Tab Evidencias pre-filtrado — irAEvidencias hook

**Placeholders:** ninguno.

**Type consistency:** `CalificacionZona`, `Tab`, `AprendizDemo`, `EvidenciaDemo` definidos en Task 1-2 y usados consistentemente en Tasks 3-6. `NivelRubrica` y `ZonaId` importados de `@/types`.
