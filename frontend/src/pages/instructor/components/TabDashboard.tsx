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
