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
