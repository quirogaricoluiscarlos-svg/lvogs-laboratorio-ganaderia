import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useCuestionarioZ2M2 from './hooks/useCuestionarioZ2M2'

export default function Momento2Contextualizacion() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)

  const yaCompletado =
    progreso?.zonas?.zona2?.momentosCompletados?.includes('m2') ?? false

  const {
    preguntas, respuestas, feedback, completado,
    canVerify, puntaje, xpGanado, responder, verificar,
  } = useCuestionarioZ2M2(yaCompletado)

  useEffect(() => {
    if (completado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: xpGanado, motivo: `Ejes de planeación: ${puntaje}/4` })
      completarMomento('zona2', 'm2')
    }
  }, [completado, yaCompletado, xpGanado, puntaje, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona2"
      momentoActual="m2"
      puedeAvanzar={completado}
      onAnterior={() => navigate('/aprendiz/zona2/m1')}
      onSiguiente={() => navigate('/aprendiz/zona2/m3')}
    >
      <div className="space-y-6">

        {/* Bloque 1: Banner + Animación */}
        <div className="space-y-4">
          <div className="rounded-xl bg-gradient-to-br from-lvogs-azul to-blue-800 p-6 text-white">
            <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium
                             bg-white/20 text-white">
              RAP 2 — Planeación
            </span>
            <h1 className="text-2xl font-bold tracking-tight mb-2">
              CONTEXTO: LOS 4 EJES DE LA PLANEACIÓN GANADERA
            </h1>
            <p className="text-sm text-white/80 leading-relaxed">
              Toda planeación exitosa cubre 4 dimensiones clave.
              Comprendelas antes de armar el plan de El Porvenir.
            </p>
          </div>
          <VideoPlayer
            zonaId="zona2"
            momento="m2"
            numero={1}
            tipo="animacion"
            titulo="Los 4 ejes de gestión ganadera"
            descripcion="Sanidad · Alimentación · Reproducción · Comercialización"
          />
        </div>

        {/* Bloque 2: Quiz */}
        <div className="card p-6 space-y-6">

          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-800">¿Qué planifica cada eje?</h2>
            <span className="text-sm font-semibold text-lvogs-azul">
              {puntaje} / 4 correctas
            </span>
          </div>

          {preguntas.map((p, idx) => {
            const fb = feedback[p.id]
            return (
              <div key={p.id} className={idx > 0 ? 'border-t border-gray-100 pt-6' : ''}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">{p.emoji}</span>
                  <span className="badge badge-azul">{p.eje}</span>
                </div>
                <p className="font-semibold text-gray-800 mb-3 leading-snug">{p.texto}</p>
                <div className="space-y-2">
                  {p.opciones.map(op => {
                    const elegida = respuestas[p.id] === op
                    let estilo = 'border-gray-200 bg-white hover:border-lvogs-azul hover:bg-lvogs-azul-claro'
                    if (fb === 'correcto' && op === p.correcta) {
                      estilo = 'border-lvogs-azul bg-lvogs-azul-claro cursor-default'
                    } else if (fb === 'incorrecto' && elegida) {
                      estilo = 'border-lvogs-rojo bg-lvogs-rojo-claro cursor-default'
                    } else if (fb === 'pendiente' && elegida) {
                      estilo = 'border-lvogs-azul bg-lvogs-azul-claro'
                    } else if (fb === 'correcto') {
                      estilo = 'border-gray-100 bg-gray-50 opacity-50 cursor-default'
                    }
                    return (
                      <button
                        key={op}
                        onClick={() => responder(p.id, op)}
                        disabled={fb === 'correcto'}
                        className={`w-full text-left text-sm border-2 rounded-xl px-4 py-2.5
                                    transition-all duration-150 flex items-center justify-between
                                    ${estilo}`}
                      >
                        <span>{op}</span>
                        {fb === 'correcto' && op === p.correcta && (
                          <span className="text-lvogs-azul font-bold flex-shrink-0 ml-2">✓</span>
                        )}
                        {fb === 'incorrecto' && elegida && (
                          <span className="text-lvogs-rojo font-bold flex-shrink-0 ml-2">✗</span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}

          {canVerify && (
            <button onClick={verificar} className="btn-primary w-full">
              Verificar →
            </button>
          )}

          {completado && (
            <div className="rounded-xl border-2 border-lvogs-azul bg-lvogs-azul-claro p-4">
              <p className="font-semibold text-gray-800">
                +{xpGanado} XP — ¡Bien! Ya entendés los ejes de la planeación.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Chigui — solo desktop */}
      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona2"
          momentoId="m2"
          contexto="bienvenida"
          minimizable
        />
      </div>
    </ZonaLayout>
  )
}
