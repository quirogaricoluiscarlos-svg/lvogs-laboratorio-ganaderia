import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useIndicadoresM2, { type Semaforo } from './hooks/useIndicadoresM2'

const SEMAFORO_STYLES: Record<Semaforo, string> = {
  verde:    'bg-green-100 border-sena-verde text-sena-verde',
  amarillo: 'bg-yellow-100 border-yellow-500 text-yellow-700',
  rojo:     'bg-red-100 border-lvogs-rojo text-lvogs-rojo',
}

const SEMAFORO_LABELS: Record<Semaforo, string> = {
  verde: '🟢 Verde', amarillo: '🟡 Amarillo', rojo: '🔴 Rojo',
}

export default function Momento2Contextualizacion() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)
  const yaCompletado = progreso?.zonas?.zona3?.momentosCompletados?.includes('m2') ?? false

  const { kpis, clasificaciones, feedback, completado, todosClasificados, clasificar, verificar } =
    useIndicadoresM2(yaCompletado)

  useEffect(() => {
    if (completado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: 15, motivo: 'Tablero de indicadores clasificado' })
      completarMomento('zona3', 'm2')
    }
  }, [completado, yaCompletado, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona3"
      momentoActual="m2"
      puedeAvanzar={completado}
      onAnterior={() => navigate('/aprendiz/zona3/m1')}
      onSiguiente={() => navigate('/aprendiz/zona3/m3')}
    >
      <div className="space-y-6">
        <div className="rounded-xl bg-gradient-to-br from-lvogs-tierra to-yellow-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 3 — Evaluación
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            CONTEXTO: TABLERO DE INDICADORES
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Estos son los indicadores reales de El Porvenir. Clasificá cada uno
            según su estado: verde (bien), amarillo (alerta) o rojo (crítico).
          </p>
        </div>

        <div className="card p-6 space-y-4">
          <h2 className="font-semibold text-gray-800">
            Clasificá cada indicador según la meta
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs font-semibold text-lvogs-gris uppercase tracking-wide border-b border-gray-100">
                  <th className="pb-2 pr-4">Indicador</th>
                  <th className="pb-2 pr-4">Valor actual</th>
                  <th className="pb-2 pr-4">Meta</th>
                  <th className="pb-2">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {kpis.map(kpi => {
                  const clasif = clasificaciones[kpi.id]
                  const fb     = feedback[kpi.id]
                  return (
                    <tr key={kpi.id} className={`${fb === false ? 'bg-red-50' : fb === true ? 'bg-green-50' : ''}`}>
                      <td className="py-3 pr-4 font-medium text-gray-800">{kpi.label}</td>
                      <td className="py-3 pr-4 text-gray-700">
                        {kpi.valor} <span className="text-lvogs-gris text-xs">{kpi.unidad}</span>
                      </td>
                      <td className="py-3 pr-4 text-lvogs-gris">{kpi.meta} {kpi.unidad}</td>
                      <td className="py-3">
                        {completado ? (
                          <span className={`inline-flex items-center px-2 py-1 rounded-lg border text-xs font-semibold
                            ${clasif ? SEMAFORO_STYLES[clasif] : ''}`}>
                            {clasif ? SEMAFORO_LABELS[clasif] : '—'}
                          </span>
                        ) : (
                          <div className="flex gap-1.5 flex-wrap">
                            {(['verde', 'amarillo', 'rojo'] as Semaforo[]).map(s => (
                              <button
                                key={s}
                                onClick={() => clasificar(kpi.id, s)}
                                className={`px-2 py-1 rounded-lg border text-xs font-semibold transition-all duration-150
                                  ${clasif === s
                                    ? SEMAFORO_STYLES[s]
                                    : 'border-gray-200 bg-white text-gray-500 hover:border-gray-400'
                                  }`}
                              >
                                {SEMAFORO_LABELS[s]}
                              </button>
                            ))}
                          </div>
                        )}
                        {fb === false && (
                          <p className="text-xs text-lvogs-rojo mt-1">Revisá — clasificación incorrecta</p>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {!completado && (
            <button
              onClick={verificar}
              disabled={!todosClasificados}
              className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Verificar clasificación →
            </button>
          )}

          {completado && (
            <div className="rounded-xl border-2 border-lvogs-tierra bg-amber-50 p-4">
              <p className="font-semibold text-gray-800">
                ✓ Clasificación correcta — +15 XP
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Identificaste correctamente los indicadores críticos de El Porvenir.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona3" momentoId="m2" contexto="tablero" minimizable />
      </div>
    </ZonaLayout>
  )
}
