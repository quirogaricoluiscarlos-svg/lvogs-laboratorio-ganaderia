import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useConstructorZ4M4, { CAMPOS, type CampoId } from './hooks/useConstructorZ4M4'

const CAMPO_LABELS: Record<CampoId, string> = {
  accion:      '⚙️ Acción correctiva',
  plazo:       '📅 Plazo',
  responsable: '👤 Responsable',
}

export default function Momento4Procedimental() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)
  const yaCompletado = progreso?.zonas?.zona4?.momentosCompletados?.includes('m4') ?? false

  const { problemas, selecciones, feedback, completado, todosSeleccionados, seleccionar, verificar } =
    useConstructorZ4M4(yaCompletado)

  useEffect(() => {
    if (completado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: 20, motivo: 'PACA de El Porvenir construido' })
      completarMomento('zona4', 'm4')
    }
  }, [completado, yaCompletado, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona4"
      momentoActual="m4"
      puedeAvanzar={completado}
      onAnterior={() => navigate('/aprendiz/zona4/m3')}
      onSiguiente={() => navigate('/aprendiz/zona4/m5')}
    >
      <div className="space-y-6">
        <div className="rounded-xl bg-gradient-to-br from-purple-700 to-purple-900 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 4 — Correctivos
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            PROCEDIMENTAL: CONSTRUCTOR DE PACA
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Construí el Plan de Acción Correctiva (PACA) para los 3 problemas críticos
            de El Porvenir. Seleccioná la acción, el plazo y el responsable correcto para cada uno.
          </p>
        </div>

        <div className="space-y-4">
          {problemas.map((problema, idx) => {
            const sel = selecciones[problema.id]
            const fb  = feedback[problema.id]
            const todosCorrecto = fb && fb.accion && fb.plazo && fb.responsable
            return (
              <div
                key={problema.id}
                className={`card p-6 space-y-4 border-2 transition-colors ${
                  todosCorrecto    ? 'border-purple-400 bg-purple-50'
                  : fb             ? 'border-orange-300 bg-orange-50'
                  : 'border-gray-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-purple-600 text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-gray-800">{problema.titulo}</p>
                    <p className="text-xs text-lvogs-gris">{problema.valor}</p>
                  </div>
                  {todosCorrecto && <span className="ml-auto text-purple-600 font-bold text-lg">✓</span>}
                </div>

                {CAMPOS.map(campo => {
                  const opciones = problema.campos[campo].opciones
                  const selVal   = sel[campo]
                  const fbVal    = fb?.[campo]
                  return (
                    <div key={campo}>
                      <p className="text-xs font-semibold text-gray-600 mb-2">
                        {CAMPO_LABELS[campo]}
                        {fbVal === false && <span className="text-lvogs-rojo ml-2">✗ Revisá</span>}
                        {fbVal === true  && <span className="text-purple-600 ml-2">✓</span>}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {opciones.map(op => {
                          const elegida = selVal === op
                          let estilo = 'border-gray-200 bg-white text-gray-600 hover:border-purple-400'
                          if (completado && elegida) estilo = 'border-purple-500 bg-purple-100 text-purple-800'
                          else if (!completado && elegida && fbVal === false) estilo = 'border-lvogs-rojo bg-red-50 text-lvogs-rojo'
                          else if (!completado && elegida && fbVal === true)  estilo = 'border-purple-500 bg-purple-100 text-purple-800'
                          else if (!completado && elegida) estilo = 'border-purple-500 bg-purple-50 text-purple-700'
                          return (
                            <button
                              key={op}
                              onClick={() => seleccionar(problema.id, campo, op)}
                              disabled={completado}
                              className={`text-xs border-2 rounded-xl px-3 py-2 transition-all duration-150 text-left leading-snug
                                          max-w-xs disabled:cursor-default ${estilo}`}
                            >
                              {op}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            )
          })}
        </div>

        {!completado && (
          <button
            onClick={verificar}
            disabled={!todosSeleccionados}
            className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background: todosSeleccionados ? 'rgb(126 34 206)' : undefined }}
          >
            Verificar PACA →
          </button>
        )}

        {completado && (
          <div className="rounded-xl border-2 border-purple-500 bg-purple-50 p-4 text-center">
            <p className="font-semibold text-gray-800">✓ PACA construido correctamente — +20 XP</p>
            <p className="text-sm text-gray-600 mt-1">
              Tu Plan de Acción Correctiva está listo. Presioná Siguiente para practicar la implementación.
            </p>
          </div>
        )}
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona4" momentoId="m4" contexto="priorizar" minimizable />
      </div>
    </ZonaLayout>
  )
}
