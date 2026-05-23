import { useState, ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { useProgreso } from '@/context/ProgresoContext'
import { XPBar, XPToast, InsigniaModal } from '@/components/shared/Gamificacion'
import type { ZonaId, MomentoId, InsigniaId } from '@/types'

// ---- Configuración de zonas ----
const ZONAS_CONFIG = {
  zona1: { num: 1, nombre: 'Línea Base',   color: 'bg-sena-verde',      emoji: '🔍', totalMomentos: 7 },
  zona2: { num: 2, nombre: 'Planeación',   color: 'bg-lvogs-azul',      emoji: '📋', totalMomentos: 7 },
  zona3: { num: 3, nombre: 'Analítica',    color: 'bg-lvogs-tierra',    emoji: '📊', totalMomentos: 7 },
  zona4: { num: 4, nombre: 'Mejoramiento', color: 'bg-purple-600',      emoji: '🔧', totalMomentos: 7 },
}

const MOMENTOS_LABELS: Record<MomentoId, string> = {
  m1: 'Activación',
  m2: 'Contextualización',
  m3: 'Conceptual',
  m4: 'Procedimental',
  m5: 'Decisiones',
  m6: 'Evidencia',
  m7: 'Retroalimentación',
}

// ---- Props ----
interface ZonaLayoutProps {
  zonaId: ZonaId
  momentoActual: MomentoId
  children: ReactNode
  onSiguiente?: () => void
  onAnterior?: () => void
  puedeAvanzar?: boolean      // controla si el botón "Siguiente" está activo
  mostrarNavegacion?: boolean
}

export default function ZonaLayout({
  zonaId,
  momentoActual,
  children,
  onSiguiente,
  onAnterior,
  puedeAvanzar = true,
  mostrarNavegacion = true,
}: ZonaLayoutProps) {
  const navigate  = useNavigate()
  const { usuario, logout } = useAuth()
  const { xpTotal, nivel, ultimoXP, insignias } = useProgreso()

  const [menuAbierto, setMenuAbierto]         = useState(false)
  const [insigniaModal, setInsigniaModal]     = useState<InsigniaId | null>(null)

  const zona    = ZONAS_CONFIG[zonaId]
  const momentos= Object.keys(MOMENTOS_LABELS) as MomentoId[]
  const idxActual = momentos.indexOf(momentoActual)
  const pctZona = Math.round(((idxActual + 1) / zona.totalMomentos) * 100)

  return (
    <div className="min-h-screen bg-lvogs-bg flex flex-col">

      {/* ---- HEADER ---- */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center gap-3">

          {/* Logo + zona */}
          <button
            onClick={() => navigate('/aprendiz')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            aria-label="Ir al inicio"
          >
            <span className="text-xl">🐄</span>
            <span className="font-semibold text-sm text-gray-800 hidden sm:block">LVOGS</span>
          </button>

          {/* Separador */}
          <span className="text-gray-300 hidden sm:block">/</span>

          {/* Zona actual */}
          <div className={`badge text-white ${zona.color} hidden sm:flex`}>
            {zona.emoji} Zona {zona.num} — {zona.nombre}
          </div>

          {/* Momento actual */}
          <span className="text-xs text-lvogs-gris hidden md:block">
            {MOMENTOS_LABELS[momentoActual]}
          </span>

          {/* Espaciador */}
          <div className="flex-1" />

          {/* XP compact */}
          <XPBar xpTotal={xpTotal} nivel={nivel} compact />

          {/* Menú usuario */}
          <div className="relative">
            <button
              onClick={() => setMenuAbierto(m => !m)}
              className="w-8 h-8 bg-sena-verde-claro rounded-full flex items-center
                         justify-center text-sena-verde font-semibold text-xs
                         hover:bg-sena-verde hover:text-white transition-colors"
              aria-label="Menú usuario"
            >
              {usuario?.nombres?.[0]}{usuario?.apellidos?.[0]}
            </button>

            {menuAbierto && (
              <div className="absolute right-0 top-10 w-48 bg-white border border-gray-100
                              rounded-xl shadow-card-hover z-50 py-1 animate-fade-in">
                <div className="px-3 py-2 border-b border-gray-50">
                  <p className="text-sm font-medium text-gray-800">
                    {usuario?.nombres}
                  </p>
                  <p className="text-xs text-lvogs-gris">{usuario?.email}</p>
                </div>
                <button
                  onClick={() => navigate('/aprendiz')}
                  className="w-full text-left px-3 py-2 text-sm text-gray-700
                             hover:bg-lvogs-gris-claro transition-colors"
                >
                  🗺️ Mapa de zonas
                </button>
                <button
                  onClick={logout}
                  className="w-full text-left px-3 py-2 text-sm text-lvogs-rojo
                             hover:bg-lvogs-rojo-claro transition-colors"
                >
                  Cerrar sesión
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Barra de progreso de zona */}
        <div className="h-1 bg-gray-100">
          <div
            className={`h-1 ${zona.color} transition-all duration-500`}
            style={{ width: `${pctZona}%` }}
          />
        </div>
      </header>

      {/* ---- NAVEGACIÓN DE MOMENTOS ---- */}
      {mostrarNavegacion && (
        <div className="bg-white border-b border-gray-100 overflow-x-auto">
          <div className="max-w-5xl mx-auto px-4">
            <div className="flex gap-1 py-2 min-w-max">
              {momentos.map((m, idx) => {
                const completado = idx < idxActual
                const actual     = m === momentoActual
                return (
                  <div
                    key={m}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg
                                text-xs font-medium transition-all duration-200
                                ${actual
                                  ? `${zona.color} text-white`
                                  : completado
                                    ? 'bg-sena-verde-claro text-sena-verde'
                                    : 'text-lvogs-gris'
                                }`}
                  >
                    {completado
                      ? <span className="text-sena-verde">✓</span>
                      : <span className={`w-4 h-4 rounded-full flex items-center justify-center
                                          text-xs ${actual ? 'bg-white/20' : 'bg-gray-100'}`}>
                          {idx + 1}
                        </span>
                    }
                    <span className="hidden sm:block">{MOMENTOS_LABELS[m]}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* ---- CONTENIDO PRINCIPAL ---- */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-6">
        {children}
      </main>

      {/* ---- NAVEGACIÓN INFERIOR ---- */}
      {mostrarNavegacion && (onAnterior || onSiguiente) && (
        <div className="sticky bottom-0 bg-white border-t border-gray-100 z-30">
          <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">

            {/* Anterior */}
            <button
              onClick={onAnterior}
              disabled={!onAnterior || idxActual === 0}
              className="btn-secondary flex items-center gap-2 disabled:opacity-30
                         disabled:cursor-not-allowed"
            >
              ← Anterior
            </button>

            {/* Indicador de momento */}
            <span className="text-xs text-lvogs-gris">
              {idxActual + 1} / {zona.totalMomentos}
            </span>

            {/* Siguiente */}
            <button
              onClick={onSiguiente}
              disabled={!onSiguiente || !puedeAvanzar}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium
                          text-sm transition-all duration-150 active:scale-95
                          ${puedeAvanzar
                            ? `${zona.color} text-white hover:opacity-90`
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          }`}
            >
              {idxActual === zona.totalMomentos - 1 ? '🏆 Finalizar zona' : 'Siguiente →'}
            </button>
          </div>
        </div>
      )}

      {/* ---- TOASTS Y MODALES ---- */}
      {ultimoXP && (
        <XPToast
          cantidad={ultimoXP.cantidad}
          motivo={ultimoXP.motivo}
          onDone={() => {}}
        />
      )}

      {insigniaModal && (
        <InsigniaModal
          insigniaId={insigniaModal}
          onClose={() => setInsigniaModal(null)}
        />
      )}

      {/* Cerrar menú al hacer clic fuera */}
      {menuAbierto && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setMenuAbierto(false)}
        />
      )}
    </div>
  )
}
