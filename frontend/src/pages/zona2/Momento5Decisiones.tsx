import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useDecisionesZ2M5 from './hooks/useDecisionesZ2M5'

export default function Momento5Decisiones() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)

  const yaCompletado =
    progreso?.zonas?.zona2?.momentosCompletados?.includes('m5') ?? false

  const {
    escenario, escenarioIdx, totalEscenarios,
    opcionElegida, feedback, xpTotal, xpPorEscenario,
    completado, elegir, continuar, reintentar,
  } = useDecisionesZ2M5(yaCompletado)

  useEffect(() => {
    if (completado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: xpTotal, motivo: `Decisiones de planeación: ${xpTotal} XP` })
      completarMomento('zona2', 'm5')
    }
  }, [completado, yaCompletado, xpTotal, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona2"
      momentoActual="m5"
      puedeAvanzar={completado}
      onAnterior={() => navigate('/aprendiz/zona2/m4')}
      onSiguiente={() => navigate('/aprendiz/zona2/m6')}
    >
      <div className="max-w-2xl mx-auto space-y-6">

        {/* Banner azul */}
        <div className="rounded-xl bg-gradient-to-br from-lvogs-azul to-blue-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium
                           bg-white/20 text-white">
            RAP 2 — Planeación
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            DECISIONES: CRITERIO TÉCNICO EN PLANEACIÓN
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Cada decisión de planeación tiene consecuencias económicas.
            Elegí con criterio técnico.
          </p>
        </div>

        {/* Progreso */}
        <div>
          <div className="flex justify-between text-sm mb-1.5 text-lvogs-gris">
            <span>Escenario {escenarioIdx + 1} de {totalEscenarios}</span>
            <span>{xpTotal} XP acumulados</span>
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full">
            <div
              className="h-1.5 bg-lvogs-azul rounded-full transition-all duration-500"
              style={{
                width: `${((escenarioIdx + (completado ? 1 : 0)) / totalEscenarios) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Card del escenario */}
        {!completado && (
          <div className="card p-6 space-y-5">
            <div>
              <h2 className="font-semibold text-gray-800 text-lg mb-2">
                📋 {escenario.titulo}
              </h2>
              <p className="text-gray-600 leading-relaxed text-sm">{escenario.contexto}</p>
            </div>

            <div>
              <p className="text-xs font-semibold text-lvogs-gris uppercase mb-3">¿Qué hacés?</p>
              <div className="space-y-2">
                {escenario.opciones.map(op => {
                  const elegida       = opcionElegida === op.id
                  const deshabilitada = feedback !== null && !elegida
                  let estilo = 'border-gray-200 bg-white hover:border-lvogs-azul hover:bg-lvogs-azul-claro'
                  if (feedback === 'incorrecto' && elegida) {
                    estilo = 'border-lvogs-rojo bg-lvogs-rojo-claro cursor-default'
                  } else if (feedback === 'correcto' && elegida) {
                    estilo = 'border-lvogs-azul bg-lvogs-azul-claro cursor-default'
                  } else if (deshabilitada) {
                    estilo = 'border-gray-100 bg-gray-50 opacity-50 cursor-default'
                  }
                  return (
                    <button
                      key={op.id}
                      onClick={() => elegir(op.id)}
                      disabled={feedback !== null}
                      className={`w-full text-left text-sm border-2 rounded-xl px-4 py-3
                                  transition-all duration-150 leading-snug ${estilo}`}
                    >
                      {op.texto}
                    </button>
                  )
                })}
              </div>
            </div>

            {feedback === 'incorrecto' && (
              <div className="space-y-3">
                <p className="text-sm text-lvogs-rojo">
                  Esa no es la mejor decisión de planeación. Revisá el criterio y volvé a intentarlo.
                </p>
                <button onClick={reintentar} className="btn-secondary w-full">
                  Intentar de nuevo
                </button>
              </div>
            )}

            {feedback === 'correcto' && (
              <div className="space-y-3">
                <p className="text-sm text-lvogs-azul font-medium">
                  ✓ +{xpPorEscenario[escenarioIdx]} XP — Buen criterio de planeación
                </p>
                <button onClick={continuar} className="btn-primary w-full">
                  {escenarioIdx === totalEscenarios - 1
                    ? 'Ver resultado final →'
                    : 'Siguiente escenario →'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Panel final */}
        {completado && (
          <div className="card p-6 text-center space-y-2">
            <p className="text-lg font-semibold text-gray-800">✓ Decisiones completadas</p>
            <p className="text-sm text-lvogs-gris">
              Total: {xpTotal} XP — Presioná Siguiente para continuar.
            </p>
          </div>
        )}
      </div>

      {/* Chigui — solo desktop */}
      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona2"
          momentoId="m5"
          contexto={escenario.chigiuCorrecto}
          minimizable
        />
      </div>
    </ZonaLayout>
  )
}
