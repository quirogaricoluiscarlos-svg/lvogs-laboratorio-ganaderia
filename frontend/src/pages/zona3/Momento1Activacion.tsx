import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'

const BIENVENIDA: Record<string, string> = {
  observador:  'Tu perfil metódico es perfecto para el análisis. Vas a leer datos de El Porvenir y sacar conclusiones con criterio técnico.',
  comunicador: 'Tu capacidad de contextualizar información te dará ventaja. Los datos ganaderos cobran sentido cuando se interpretan en su entorno.',
}

export default function Momento1Activacion() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento, decisionesNarrativas } = useProgreso()
  const registrado = useRef(false)
  const yaCompletado = progreso?.zonas?.zona3?.momentosCompletados?.includes('m1') ?? false
  const [videoIniciado, setVideoIniciado] = useState(yaCompletado)

  const perfilM1       = decisionesNarrativas.m1
  const chigiuContexto = perfilM1 === 'observador'  ? 'bienvenida_observador'
                       : perfilM1 === 'comunicador' ? 'bienvenida_comunicador'
                       : 'bienvenida'

  const textoBienvenida = perfilM1
    ? (BIENVENIDA[perfilM1] ?? 'Bienvenido a la Zona de Analítica. Evaluá los indicadores de El Porvenir.')
    : 'Bienvenido a la Zona de Analítica. Evaluá los indicadores de El Porvenir.'

  useEffect(() => {
    if (videoIniciado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: 10, motivo: 'Analítica ganadera iniciada' })
      completarMomento('zona3', 'm1')
    }
  }, [videoIniciado, yaCompletado, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona3"
      momentoActual="m1"
      puedeAvanzar={videoIniciado}
      onSiguiente={() => navigate('/aprendiz/zona3/m2')}
    >
      <div className="space-y-6 max-w-3xl mx-auto">
        <div className="rounded-xl bg-gradient-to-br from-lvogs-tierra to-yellow-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 3 — Evaluación
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            ANALÍTICA: LEEMOS LOS DATOS DE EL PORVENIR
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Un buen gestor ganadero no adivina — mide. Los indicadores productivos
            revelan la verdad sobre el estado real de la finca.
          </p>
        </div>

        {perfilM1 && (
          <div className="card p-5 border-l-4 border-lvogs-tierra">
            <p className="text-xs font-semibold text-lvogs-tierra uppercase tracking-wide mb-1">
              Tu perfil: {perfilM1}
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">{textoBienvenida}</p>
          </div>
        )}

        <VideoPlayer
          zonaId="zona3"
          momento="m1"
          numero={1}
          titulo="Analítica ganadera: ¿para qué medir?"
          descripcion="Por qué los indicadores son la base de cualquier decisión técnica"
          onPlay={() => setVideoIniciado(true)}
        />

        {videoIniciado && (
          <div className="card p-4 text-center">
            <span className="text-sm text-lvogs-tierra font-medium">
              ✓ +10 XP — Presioná Siguiente para comenzar el análisis
            </span>
          </div>
        )}
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona3" momentoId="m1" contexto={chigiuContexto} minimizable />
      </div>
    </ZonaLayout>
  )
}
