import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useDecisionesZ3M5 from './hooks/useDecisionesZ3M5'

export default function Momento5Decisiones() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)
  const yaCompletado = progreso?.zonas?.zona3?.momentosCompletados?.includes('m5') ?? false

  const {
    escenario, escenarioIdx, totalEscenarios,
    opcionElegida, feedback, xpTotal, xpPorEscenario,
    completado, elegir, continuar, reintentar,
  } = useDecisionesZ3M5(yaCompletado)

  useEffect(() => {
    if (completado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: xpTotal, motivo: `Interpretación analítica: ${xpTotal} XP` })
      completarMomento('zona3', 'm5')
    }
  }, [completado, yaCompletado, xpTotal, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona3"
      momentoActual="m5"
      puedeAvanzar={completado}
      onAnterior={() => navigate('/aprendiz/zona3/m4')}
      onSiguiente={() => navigate('/aprendiz/zona3/m6')}
    >
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="rounded-xl bg-gradient-to-br from-lvogs-tierra to-yellow-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 3 — Evaluación
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            DECISIONES: INTERPRETACIÓN ANALÍTICA
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Leer datos es solo el primer paso. Interpretarlos con criterio técnico
            es lo que distingue a un gestor ganadero.
          </p>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1.5 text-lvogs-gris">
            <span>Escenario {escenarioIdx + 1} de {totalEscenarios}</span>
            <span>{xpTotal} XP acumulados</span>
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full">
            <div
              className="h-1.5 bg-lvogs-tierra rounded-full transition-all duration-500"
              style={{ width: `${((escenarioIdx + (completado ? 1 : 0)) / totalEscenarios) * 100}%` }}
            />
          </div>
        </div>

        {!completado && (
          <div className="card p-6 space-y-5">
            <div>
              <h2 className="font-semibold text-gray-800 text-lg mb-2">
                📋 {escenario.titulo}
              </h2>
              <p className="text-gray-600 leading-relaxed text-sm">{escenario.contexto}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-lvogs-gris uppercase mb-3">¿Cuál es tu interpretación?</p>
              <div className="space-y-2">
                {escenario.opciones.map(op => {
                  const elegida       = opcionElegida === op.id
                  const deshabilitada = feedback !== null && !elegida
                  let estilo = 'border-gray-200 bg-white hover:border-lvogs-tierra hover:bg-amber-50'
                  if (feedback === 'incorrecto' && elegida) estilo = 'border-lvogs-rojo bg-red-50 cursor-default'
                  else if (feedback === 'correcto' && elegida) estilo = 'border-lvogs-tierra bg-amber-50 cursor-default'
                  else if (deshabilitada) estilo = 'border-gray-100 bg-gray-50 opacity-50 cursor-default'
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
                  Esa interpretación no es la más precisa técnicamente. Revisá el contexto e intentá de nuevo.
                </p>
                <button onClick={reintentar} className="btn-secondary w-full">Intentar de nuevo</button>
              </div>
            )}

            {feedback === 'correcto' && (
              <div className="space-y-3">
                <p className="text-sm text-lvogs-tierra font-medium">
                  ✓ +{xpPorEscenario[escenarioIdx]} XP — Interpretación correcta
                </p>
                <button
                  onClick={continuar}
                  className="btn-primary w-full"
                  style={{ background: 'var(--lvogs-tierra)' }}
                >
                  {escenarioIdx < totalEscenarios - 1 ? 'Siguiente escenario →' : 'Ver resultado final →'}
                </button>
              </div>
            )}
          </div>
        )}

        {completado && (
          <div className="card p-6 text-center space-y-2">
            <p className="text-lg font-semibold text-gray-800">✓ Interpretación analítica completada</p>
            <p className="text-sm text-lvogs-gris">Total: {xpTotal} XP — Presioná Siguiente para continuar.</p>
          </div>
        )}
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona3"
          momentoId="m5"
          contexto={feedback === 'correcto' ? escenario.chigiuCorrecto : feedback === 'incorrecto' ? escenario.chigiuError : 'decision1_a'}
          minimizable
        />
      </div>
    </ZonaLayout>
  )
}
