import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'

export default function Momento1Activacion() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento, decisionesNarrativas } = useProgreso()
  const registrado = useRef(false)

  const yaCompletado =
    progreso?.zonas?.zona2?.momentosCompletados?.includes('m1') ?? false

  const [videoIniciado, setVideoIniciado] = useState(yaCompletado)

  const perfilM1 = decisionesNarrativas.m1

  const chigiuContexto =
    perfilM1 === 'observador'  ? 'bienvenida_observador'
  : perfilM1 === 'comunicador' ? 'bienvenida_comunicador'
  : 'bienvenida'

  useEffect(() => {
    if (videoIniciado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: 10, motivo: 'Zona 2 — Planeación iniciada' })
      completarMomento('zona2', 'm1')
    }
  }, [videoIniciado, yaCompletado, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona2"
      momentoActual="m1"
      puedeAvanzar={videoIniciado}
      onSiguiente={() => navigate('/aprendiz/zona2/m2')}
    >
      <div className="space-y-6">

        {/* Banner azul */}
        <div className="rounded-xl bg-gradient-to-br from-lvogs-azul to-blue-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium
                           bg-white/20 text-white">
            RAP 2 — Planeación
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            MISIÓN: PLANIFICAR EL FUTURO DE EL PORVENIR
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Ya sabés qué hay en la finca. Ahora viene lo difícil:
            planificar cómo mejorarla con los recursos disponibles.
          </p>
        </div>

        {/* Video testimonio */}
        <VideoPlayer
          zonaId="zona2"
          momento="m1"
          numero={1}
          titulo="Testimonio: lo que cuesta no planificar"
          descripcion="Un ganadero comparte lo que aprendió al no tener un plan"
          onPlay={() => setVideoIniciado(true)}
        />

        {/* Texto motivacional */}
        <div className="card p-6 space-y-3">
          <h2 className="font-semibold text-gray-800">¿Por qué planificar?</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            El diagnóstico que hiciste en la Zona 1 reveló los problemas de El Porvenir.
            Sin un plan, esos problemas seguirán. Con un plan basado en datos,
            Don Esteban puede tomar decisiones mejores y más seguras.
          </p>
        </div>

      </div>

      {/* Chigui — solo desktop */}
      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona2"
          momentoId="m1"
          contexto={chigiuContexto}
          minimizable
        />
      </div>
    </ZonaLayout>
  )
}
