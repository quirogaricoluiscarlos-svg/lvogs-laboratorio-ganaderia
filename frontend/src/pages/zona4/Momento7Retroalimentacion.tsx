import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'

const FEEDBACK_PERFIL: Record<string, string> = {
  observador:  'Tu rigor sistemático convirtió datos en decisiones. Has completado el ciclo de mejora de El Porvenir con evidencia sólida.',
  comunicador: 'Tu visión de contexto te permitió comunicar el plan y sostenerlo. El Porvenir tiene ahora un gestor integral.',
}

export default function Momento7Retroalimentacion() {
  const navigate   = useNavigate()
  const { progreso, xpTotal, agregarXP, completarMomento, desbloquearInsignia, decisionesNarrativas } = useProgreso()
  const registrado = useRef(false)
  const [checked, setChecked] = useState(false)
  const yaCompletado = progreso?.zonas?.zona4?.momentosCompletados?.includes('m7') ?? false

  const perfilAprendiz = decisionesNarrativas.m1
  const textoPerfil = perfilAprendiz
    ? (FEEDBACK_PERFIL[perfilAprendiz] ?? 'Has completado el ciclo de mejora continua de El Porvenir.')
    : 'Has completado el ciclo de mejora continua de El Porvenir.'

  useEffect(() => {
    if (!yaCompletado && !registrado.current) {
      registrado.current = true
      desbloquearInsignia('maestro_mejora')
      agregarXP({ cantidad: 15, motivo: 'Zona 4 completada — Plan Integral finalizado' })
      completarMomento('zona4', 'm7')
    }
  }, [yaCompletado, desbloquearInsignia, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona4"
      momentoActual="m7"
      puedeAvanzar={checked}
      onAnterior={() => navigate('/aprendiz/zona4/m6')}
      onSiguiente={() => navigate('/aprendiz')}
    >
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="rounded-xl bg-gradient-to-br from-purple-700 to-purple-900 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 4 — Correctivos
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            RETROALIMENTACIÓN: ZONA 4 COMPLETADA
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Has completado el ciclo de mejora continua de El Porvenir.
          </p>
        </div>

        <div className="card p-6 space-y-3">
          <h2 className="font-semibold text-gray-800 text-lg">🏆 Zona 4 — Mejoramiento completado</h2>
          <p className="text-sm text-lvogs-gris">{xpTotal} XP acumulados en esta sesión</p>
          <div className="flex flex-wrap gap-2">
            {['M1', 'M2', 'M3', 'M4', 'M5', 'M6'].map(m => (
              <span key={m} className="badge bg-purple-100 text-purple-700">✓ {m}</span>
            ))}
          </div>
        </div>

        <div className="card p-6 space-y-3 bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-gray-200">
          <h2 className="font-semibold text-gray-800">🗺️ Plan Integral completado</h2>
          <p className="text-sm text-gray-600 mb-3">Has completado el ciclo PHVA completo de El Porvenir:</p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { emoji: '🔍', zona: 'Zona 1', nombre: 'Línea Base',   color: 'bg-green-100 text-sena-verde border-sena-verde' },
              { emoji: '📋', zona: 'Zona 2', nombre: 'Planeación',   color: 'bg-blue-100 text-lvogs-azul border-lvogs-azul' },
              { emoji: '📊', zona: 'Zona 3', nombre: 'Analítica',    color: 'bg-amber-100 text-lvogs-tierra border-lvogs-tierra' },
              { emoji: '🔧', zona: 'Zona 4', nombre: 'Mejoramiento', color: 'bg-purple-100 text-purple-700 border-purple-400' },
            ].map(z => (
              <div key={z.zona} className={`flex items-center gap-2 p-3 rounded-xl border-2 ${z.color}`}>
                <span className="text-xl">{z.emoji}</span>
                <div>
                  <p className="text-xs font-semibold">{z.zona}</p>
                  <p className="text-xs">{z.nombre}</p>
                </div>
                <span className="ml-auto font-bold">✓</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6 space-y-3">
          <h2 className="font-semibold text-gray-800">🔧 Tu perfil de mejoramiento</h2>
          {perfilAprendiz && (
            <span className="badge bg-purple-100 text-purple-700 capitalize">{perfilAprendiz}</span>
          )}
          <p className="text-sm text-gray-700 leading-relaxed">{textoPerfil}</p>
        </div>

        <div className="card p-6 space-y-3 border-2 border-yellow-300 bg-yellow-50">
          <h2 className="font-semibold text-gray-800">🎖 Insignia desbloqueada</h2>
          <p className="font-semibold text-gray-800">Maestro de Mejora</p>
          <p className="text-sm text-gray-600">
            Has demostrado capacidad para identificar causas raíz, construir un plan correctivo
            y sostenerlo ante obstáculos reales. El Porvenir tiene un gestor integral.
          </p>
        </div>

        <div className="card p-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={checked}
              onChange={e => setChecked(e.target.checked)}
              className="w-4 h-4 accent-purple-600"
            />
            <span className="text-sm text-gray-700">
              He revisado mi plan y estoy listo para finalizar el laboratorio
            </span>
          </label>
        </div>
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona4" momentoId="m7" contexto="cierre" minimizable />
      </div>
    </ZonaLayout>
  )
}
