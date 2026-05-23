import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useCuestionarioZ2M3 from './hooks/useCuestionarioZ2M3'

export default function Momento3Conceptual() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)

  const yaCompletado =
    progreso?.zonas?.zona2?.momentosCompletados?.includes('m3') ?? false

  const {
    preguntas, respuestas, completado, enviado,
    puntaje, xpGanado, responder, enviar,
  } = useCuestionarioZ2M3(yaCompletado)

  const respondidas = Object.values(respuestas).filter(r => r !== '').length

  useEffect(() => {
    if (enviado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: xpGanado, motivo: `Presupuesto y calendario: ${puntaje}/5` })
      completarMomento('zona2', 'm3')
    }
  }, [enviado, yaCompletado, xpGanado, puntaje, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona2"
      momentoActual="m3"
      puedeAvanzar={enviado}
      onAnterior={() => navigate('/aprendiz/zona2/m2')}
      onSiguiente={() => navigate('/aprendiz/zona2/m4')}
    >
      <div className="space-y-4">

        {/* Banner azul */}
        <div className="rounded-xl bg-gradient-to-br from-lvogs-azul to-blue-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium
                           bg-white/20 text-white">
            RAP 2 — Planeación
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            CONCEPTOS: PRESUPUESTO Y CALENDARIO SANITARIO
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Antes de planificar, necesitás dominar
            las dos herramientas clave de El Porvenir.
          </p>
        </div>

        {/* Grid: quiz + videos */}
        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-6">

          {/* ===== QUIZ ===== */}
          <div className="card p-6 space-y-6">

            {/* Barra de progreso */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Pregunta {respondidas} de {preguntas.length}
                </span>
                {enviado && (
                  <span className={`text-sm font-semibold ${
                    puntaje >= 3 ? 'text-sena-verde' : 'text-lvogs-tierra'
                  }`}>
                    {puntaje}/{preguntas.length} correctas
                  </span>
                )}
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1.5">
                <div
                  className="bg-lvogs-azul h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${(respondidas / preguntas.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Preguntas */}
            {preguntas.map((pregunta, idx) => (
              <div key={pregunta.id} className={idx > 0 ? 'border-t border-gray-100 pt-6' : ''}>
                <p className="font-semibold text-gray-800 mb-1 leading-snug">
                  {idx + 1}. {pregunta.texto}
                </p>
                <div className="space-y-2 mt-3">
                  {pregunta.opciones.map(opcion => {
                    const elegida    = respuestas[pregunta.id] === opcion
                    const esCorrecta = opcion === pregunta.correcta

                    let estilo = 'border-gray-200 bg-white hover:border-lvogs-azul hover:bg-lvogs-azul-claro'
                    if (!enviado && elegida) {
                      estilo = 'border-lvogs-azul bg-lvogs-azul-claro'
                    } else if (enviado && esCorrecta) {
                      estilo = 'border-sena-verde bg-sena-verde-claro cursor-default'
                    } else if (enviado && elegida && !esCorrecta) {
                      estilo = 'border-lvogs-rojo bg-lvogs-rojo-claro cursor-default'
                    } else if (enviado) {
                      estilo = 'border-gray-100 bg-gray-50 opacity-60 cursor-default'
                    }

                    return (
                      <button
                        key={opcion}
                        onClick={() => responder(pregunta.id, opcion)}
                        disabled={enviado}
                        className={`w-full text-left text-sm border-2 rounded-xl px-4 py-2.5
                                    transition-all duration-150 flex items-center justify-between
                                    ${estilo}`}
                      >
                        <span>{opcion}</span>
                        {enviado && esCorrecta && (
                          <span className="text-sena-verde font-bold flex-shrink-0 ml-2">✓</span>
                        )}
                        {enviado && elegida && !esCorrecta && (
                          <span className="text-lvogs-rojo font-bold flex-shrink-0 ml-2">✗</span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}

            {/* Botón ver resultados */}
            {completado && !enviado && (
              <button onClick={enviar} className="btn-primary w-full">
                Ver resultados →
              </button>
            )}

            {/* Panel de resultado */}
            {enviado && (
              <div className={`rounded-xl border-2 p-4 ${
                puntaje >= 3
                  ? 'border-sena-verde bg-sena-verde-claro'
                  : 'border-yellow-300 bg-yellow-50'
              }`}>
                <p className="font-semibold text-gray-800 mb-1">
                  {puntaje} / {preguntas.length} correctas — +{xpGanado} XP
                </p>
                <p className="text-sm text-lvogs-gris">
                  {puntaje === preguntas.length
                    ? '¡Perfecto! Estás listo para armar el plan de El Porvenir.'
                    : puntaje >= 3
                      ? '¡Bien! Repasá los videos si querés reforzar.'
                      : 'Mirá los videos de apoyo antes de continuar.'
                  }
                </p>
              </div>
            )}
          </div>

          {/* ===== VIDEOS DE APOYO ===== */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-700 flex items-center gap-2">
              📹 Videos de apoyo
            </h3>
            <VideoPlayer
              zonaId="zona2"
              momento="m3"
              numero={1}
              titulo="Tutorial: presupuesto en 5 pasos"
              descripcion="Cómo calcular ingresos, egresos y margen bruto"
            />
            <VideoPlayer
              zonaId="zona2"
              momento="m3"
              numero={2}
              titulo="Calendario sanitario anual"
              descripcion="Cómo programar vacunas, desparasitaciones y vitaminas"
            />
          </div>

        </div>
      </div>

      {/* Chigui — solo desktop */}
      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona2"
          momentoId="m3"
          contexto="bienvenida"
          minimizable
        />
      </div>
    </ZonaLayout>
  )
}
