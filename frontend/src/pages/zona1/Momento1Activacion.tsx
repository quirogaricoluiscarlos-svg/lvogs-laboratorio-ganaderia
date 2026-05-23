import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useChatEsteban from './hooks/useChatEsteban'

export default function Momento1Activacion() {
  const navigate  = useNavigate()
  const { agregarXP, completarMomento, guardarDecisionNarrativa } = useProgreso()
  const [videoIniciado, setVideoIniciado] = useState(false)
  const chatRef    = useRef<HTMLDivElement>(null)
  const registrado = useRef(false)

  const { mensajes, fase, opcionesActuales, handleEleccion, eleccionFinal, escribiendo } =
    useChatEsteban(videoIniciado)

  // Registrar completado una sola vez
  useEffect(() => {
    if (fase === 'completado' && eleccionFinal && !registrado.current) {
      registrado.current = true
      guardarDecisionNarrativa('m1', eleccionFinal)
      agregarXP({ cantidad: 15, motivo: 'Misión aceptada — El Porvenir' })
      completarMomento('zona1', 'm1')
    }
  }, [fase, eleccionFinal, guardarDecisionNarrativa, agregarXP, completarMomento])

  // Auto-scroll del chat
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight
    }
  }, [mensajes, escribiendo])

  return (
    <ZonaLayout
      zonaId="zona1"
      momentoActual="m1"
      puedeAvanzar={fase === 'completado'}
      onSiguiente={() => navigate('/aprendiz/zona1/m2')}
    >
      <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-6">

        {/* ===== HERO ===== */}
        <div className="space-y-4">
          {/* Banner de misión */}
          <div className="rounded-xl bg-gradient-to-br from-sena-verde to-green-800 p-6 text-white">
            <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium
                             bg-white/20 text-white">
              RAP 1 — Diagnóstico
            </span>
            <h1 className="text-2xl font-bold tracking-tight mb-2">
              MISIÓN: SALVAR EL PORVENIR
            </h1>
            <p className="text-sm text-white/80 leading-relaxed">
              La finca enfrenta una crisis. Don Esteban necesita un gestor ganadero.
              Ese gestor eres tú.
            </p>
          </div>

          {/* Video */}
          <VideoPlayer
            zonaId="zona1"
            momento="m1"
            numero={1}
            titulo="Introducción: La finca El Porvenir"
            descripcion="Video introductorio de la misión"
            onPlay={() => setVideoIniciado(true)}
          />
        </div>

        {/* ===== CHAT ===== */}
        <div className="card flex flex-col" style={{ minHeight: '420px' }}>

          {/* Header Don Esteban */}
          <div className="flex items-center gap-3 p-4 border-b border-gray-100 flex-shrink-0">
            <div className="w-10 h-10 bg-lvogs-tierra rounded-full flex items-center
                            justify-center text-white font-bold text-sm flex-shrink-0">
              DE
            </div>
            <div>
              <p className="font-semibold text-sm text-gray-800">Don Esteban Ríos</p>
              <span className="text-xs text-lvogs-tierra font-medium">Propietario — El Porvenir</span>
            </div>
          </div>

          {/* Área de mensajes */}
          <div className="relative flex-1 overflow-hidden">

            {/* Overlay de bloqueo */}
            {!videoIniciado && (
              <div className="absolute inset-0 bg-white/85 backdrop-blur-sm flex flex-col
                              items-center justify-center z-10">
                <span className="text-3xl mb-3">🔒</span>
                <p className="text-sm text-lvogs-gris text-center px-6">
                  Inicia el video para comenzar la conversación con Don Esteban
                </p>
              </div>
            )}

            <div ref={chatRef} className="absolute inset-0 overflow-y-auto p-4 space-y-3">
              {mensajes.map(msg => (
                <div
                  key={msg.id}
                  className={`flex ${msg.autor === 'aprendiz' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] rounded-xl px-3 py-2 text-sm leading-relaxed ${
                    msg.autor === 'aprendiz'
                      ? 'bg-sena-verde text-white rounded-br-sm'
                      : 'bg-gray-100 text-gray-800 rounded-bl-sm'
                  }`}>
                    {msg.texto}
                  </div>
                </div>
              ))}

              {/* Indicador de escritura */}
              {escribiendo && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 rounded-xl px-4 py-3 flex gap-1.5 items-center">
                    {[0, 150, 300].map(delay => (
                      <span
                        key={delay}
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: `${delay}ms` }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Opciones de respuesta */}
          {opcionesActuales && (
            <div className="p-3 border-t border-gray-100 space-y-2 flex-shrink-0">
              {opcionesActuales.map(op => (
                <button
                  key={op.id}
                  onClick={() => handleEleccion(op.id)}
                  className="w-full text-left text-sm bg-sena-verde-claro hover:bg-sena-verde
                             hover:text-white border border-sena-verde-medio rounded-lg px-3 py-2
                             transition-colors duration-150"
                >
                  {op.texto}
                </button>
              ))}
            </div>
          )}

          {/* Estado completado */}
          {fase === 'completado' && (
            <div className="p-3 border-t border-gray-100 text-center flex-shrink-0">
              <span className="text-xs text-sena-verde font-medium">
                ✓ Misión aceptada — presiona Siguiente para continuar
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Chigui flotante — solo desktop */}
      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona1"
          momentoId="m1"
          contexto="bienvenida"
          minimizable
        />
      </div>
    </ZonaLayout>
  )
}
