import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'

const FEEDBACK_PERFIL: Record<string, string> = {
  observador:  'Tu ojo analítico es tu mayor activo. Leer datos con precisión te permitió tomar decisiones fundamentadas en evidencia real.',
  comunicador: 'Tu capacidad de contextualizar los datos marcó la diferencia. Los números cobran sentido cuando se explican con claridad y propósito.',
}

export default function Momento7Retroalimentacion() {
  const navigate   = useNavigate()
  const { progreso, xpTotal, agregarXP, completarMomento, desbloquearInsignia, decisionesNarrativas } = useProgreso()
  const registrado = useRef(false)
  const [checked, setChecked] = useState(false)
  const yaCompletado = progreso?.zonas?.zona3?.momentosCompletados?.includes('m7') ?? false

  const perfilAprendiz = decisionesNarrativas.m1
  const textoPerfil = perfilAprendiz
    ? (FEEDBACK_PERFIL[perfilAprendiz] ?? 'Has completado el análisis de El Porvenir con rigor técnico.')
    : 'Has completado el análisis de El Porvenir con rigor técnico.'

  useEffect(() => {
    if (!yaCompletado && !registrado.current) {
      registrado.current = true
      desbloquearInsignia('ojo_analitico')
      agregarXP({ cantidad: 15, motivo: 'Zona 3 completada' })
      completarMomento('zona3', 'm7')
    }
  }, [yaCompletado, desbloquearInsignia, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona3"
      momentoActual="m7"
      puedeAvanzar={checked}
      onAnterior={() => navigate('/aprendiz/zona3/m6')}
      onSiguiente={() => navigate('/aprendiz')}
    >
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="rounded-xl bg-gradient-to-br from-lvogs-tierra to-yellow-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 3 — Evaluación
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            RETROALIMENTACIÓN: ZONA 3 COMPLETADA
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Has completado el análisis de indicadores de El Porvenir.
          </p>
        </div>

        <div className="card p-6 space-y-3">
          <h2 className="font-semibold text-gray-800 text-lg">🏆 Zona 3 — Analítica completada</h2>
          <p className="text-sm text-lvogs-gris">{xpTotal} XP acumulados en esta sesión</p>
          <div className="flex flex-wrap gap-2">
            {['M1', 'M2', 'M3', 'M4', 'M5', 'M6'].map(m => (
              <span key={m} className="badge bg-amber-100 text-lvogs-tierra">✓ {m}</span>
            ))}
          </div>
        </div>

        <div className="card p-6 space-y-3">
          <h2 className="font-semibold text-gray-800">🔍 Tu perfil analítico</h2>
          {perfilAprendiz && (
            <span className="badge bg-amber-100 text-lvogs-tierra capitalize">{perfilAprendiz}</span>
          )}
          <p className="text-sm text-gray-700 leading-relaxed">{textoPerfil}</p>
        </div>

        <div className="card p-6 space-y-3 border-2 border-yellow-300 bg-yellow-50">
          <h2 className="font-semibold text-gray-800">🎖 Insignia desbloqueada</h2>
          <p className="font-semibold text-gray-800">Ojo Analítico</p>
          <p className="text-sm text-gray-600">
            Has demostrado capacidad para leer, calcular e interpretar indicadores
            ganaderos reales con criterio técnico.
          </p>
        </div>

        <div className="card p-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={checked}
              onChange={e => setChecked(e.target.checked)}
              className="w-4 h-4 accent-lvogs-tierra"
            />
            <span className="text-sm text-gray-700">
              He revisado mi informe y estoy listo para continuar
            </span>
          </label>
        </div>
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona3" momentoId="m7" contexto="cierre" minimizable />
      </div>
    </ZonaLayout>
  )
}
