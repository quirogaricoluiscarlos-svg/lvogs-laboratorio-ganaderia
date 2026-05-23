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
