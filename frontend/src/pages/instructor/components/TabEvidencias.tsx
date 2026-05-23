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
