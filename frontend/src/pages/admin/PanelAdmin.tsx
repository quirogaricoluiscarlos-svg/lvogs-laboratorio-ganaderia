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
