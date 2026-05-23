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
