import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'

const BIENVENIDA: Record<string, string> = {
  observador:  'Tu metodicidad será clave para identificar causas raíz con precisión. Cada dato de El Porvenir te llevará a una solución concreta.',
  comunicador: 'Tu capacidad de conectar problemas con causas te dará ventaja. Entender el por qué es el primer paso para el cambio real.',
}

export default function Momento1Activacion() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento, decisionesNarrativas } = useProgreso()
  const registrado = useRef(false)
  const yaCompletado = progreso?.zonas?.zona4?.momentosCompletados?.includes('m1') ?? false
  const [videoIniciado, setVideoIniciado] = useState(yaCompletado)

  const perfilM1       = decisionesNarrativas.m1
  const chigiuContexto = perfilM1 === 'observador'  ? 'bienvenida_observador'
                       : perfilM1 === 'comunicador' ? 'bienvenida_comunicador'
                       : 'bienvenida'

  const textoBienvenida = perfilM1
    ? (BIENVENIDA[perfilM1] ?? 'Bienvenido a la Zona de Mejoramiento. Vas a construir el plan de acción de El Porvenir.')
    : 'Bienvenido a la Zona de Mejoramiento. Vas a construir el plan de acción de El Porvenir.'

  useEffect(() => {
    if (videoIniciado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: 10, motivo: 'Mejoramiento continuo ganadero iniciado' })
      completarMomento('zona4', 'm1')
    }
  }, [videoIniciado, yaCompletado, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona4"
      momentoActual="m1"
      puedeAvanzar={videoIniciado}
      onSiguiente={() => navigate('/aprendiz/zona4/m2')}
    >
      <div className="space-y-6 max-w-3xl mx-auto">
        <div className="rounded-xl bg-gradient-to-br from-purple-700 to-purple-900 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 4 — Correctivos
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            MEJORAMIENTO: CONSTRUIMOS EL PLAN DE EL PORVENIR
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Diagnosticaste, planeaste y analizaste. Ahora es momento de actuar.
            El ciclo PHVA cierra con la acción correctiva.
          </p>
        </div>

        {perfilM1 && (
          <div className="card p-5 border-l-4 border-purple-600">
            <p className="text-xs font-semibold text-purple-600 uppercase tracking-wide mb-1">
              Tu perfil: {perfilM1}
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">{textoBienvenida}</p>
          </div>
        )}

        <VideoPlayer
          zonaId="zona4"
          momento="m1"
          numero={1}
          titulo="Mejoramiento continuo en ganadería: el ciclo PHVA"
          descripcion="Cómo transformar el diagnóstico en acciones correctivas concretas"
          onPlay={() => setVideoIniciado(true)}
        />

        {videoIniciado && (
          <div className="card p-4 text-center">
            <span className="text-sm text-purple-600 font-medium">
              ✓ +10 XP — Presioná Siguiente para comenzar el diagnóstico de causas
            </span>
          </div>
        )}
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona4" momentoId="m1" contexto={chigiuContexto} minimizable />
      </div>
    </ZonaLayout>
  )
}
