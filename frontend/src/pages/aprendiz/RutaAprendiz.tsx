import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { useProgreso } from '@/context/ProgresoContext'
import Zona1Router from '@/pages/zona1/Zona1Router'
import Zona2Router from '@/pages/zona2/Zona2Router'
import Zona3Router from '@/pages/zona3/Zona3Router'
import Zona4Router from '@/pages/zona4/Zona4Router'

// Placeholder mientras construimos las zonas
function Dashboard() {
  const { usuario } = useAuth()
  const { xpTotal, nivel, insignias } = useProgreso()
  const navigate = useNavigate()

  const zonas = [
    { id: 'zona1', num: 1, nombre: 'Línea Base',   emoji: '🔍', rap: 'RAP 1 — Diagnóstico',  disponible: true  },
    { id: 'zona2', num: 2, nombre: 'Planeación',   emoji: '📋', rap: 'RAP 2 — Planeación',   disponible: true  },
    { id: 'zona3', num: 3, nombre: 'Analítica',    emoji: '📊', rap: 'RAP 3 — Evaluación',   disponible: true  },
    { id: 'zona4', num: 4, nombre: 'Mejoramiento', emoji: '🔧', rap: 'RAP 4 — Correctivos',  disponible: true  },
  ]

  return (
    <div className="min-h-screen bg-lvogs-bg">

      {/* Header */}
      <header className="bg-sena-verde text-white px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🐄</span>
            <div>
              <h1 className="font-semibold text-sm">LVOGS</h1>
              <p className="text-xs opacity-75">Laboratorio Virtual Ganadero</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="xp-counter">
              ⭐ {xpTotal} XP
            </div>
            <div className="text-right">
              <p className="text-sm font-medium">
                {usuario?.nombres} {usuario?.apellidos}
              </p>
              <p className="text-xs opacity-75 capitalize">{nivel}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Contenido */}
      <main className="max-w-4xl mx-auto px-6 py-8">

        {/* Bienvenida */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800">
            Bienvenido, {usuario?.nombres} 👋
          </h2>
          <p className="text-sm text-lvogs-gris mt-1">
            Finca "El Porvenir" te espera. Selecciona una zona para comenzar tu misión.
          </p>
        </div>

        {/* Mapa de zonas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {zonas.map(z => (
            <div
              key={z.id}
              className={`card p-5 transition-all duration-200 ${
                z.disponible
                  ? 'card-hover border-sena-verde-medio'
                  : 'opacity-50 cursor-not-allowed'
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl">{z.emoji}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="badge badge-verde">Zona {z.num}</span>
                    {!z.disponible && (
                      <span className="badge bg-gray-100 text-gray-500">🔒 Bloqueada</span>
                    )}
                  </div>
                  <h3 className="font-semibold text-gray-800 text-sm">{z.nombre}</h3>
                  <p className="text-xs text-lvogs-gris mt-0.5">{z.rap}</p>
                </div>
              </div>
              {z.disponible && (
                <button
                  onClick={() => navigate(`/aprendiz/${z.id}`)}
                  className="btn-primary w-full mt-4 text-xs py-2"
                >
                  Iniciar zona →
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Insignias */}
        {insignias.length > 0 && (
          <div className="card p-5">
            <h3 className="font-semibold text-sm text-gray-800 mb-3">
              Tus insignias ({insignias.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {insignias.map(i => (
                <span key={i} className="badge badge-verde capitalize">
                  🏅 {i.replace(/_/g, ' ')}
                </span>
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  )
}

export default function RutaAprendiz() {
  return (
    <Routes>
      <Route index element={<Dashboard />} />
      <Route path="zona1/*" element={<Zona1Router />} />
      <Route path="zona2/*" element={<Zona2Router />} />
      <Route path="zona3/*" element={<Zona3Router />} />
      <Route path="zona4/*" element={<Zona4Router />} />
      <Route path="*" element={<Navigate to="/aprendiz" replace />} />
    </Routes>
  )
}
