import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'

const FEEDBACK_PERFIL: Record<string, string> = {
  observador:  'Tu metodicidad al planear marca la diferencia. Cada dato del presupuesto fue un insumo para decisiones más sólidas.',
  comunicador: 'Planear con visión de equipo es tu fortaleza. Tu capacidad de escuchar al entorno guió un plan más realista y ejecutable.',
}

export default function Momento7Retroalimentacion() {
  const navigate   = useNavigate()
  const {
    progreso, xpTotal, agregarXP, completarMomento,
    desbloquearInsignia, decisionesNarrativas,
  } = useProgreso()
  const registrado = useRef(false)
  const [checked, setChecked] = useState(false)

  const yaCompletado =
    progreso?.zonas?.zona2?.momentosCompletados?.includes('m7') ?? false

  const perfilAprendiz = decisionesNarrativas.m1

  const textoPerfil = perfilAprendiz
    ? (FEEDBACK_PERFIL[perfilAprendiz] ?? 'Has completado la planeación de El Porvenir con rigor técnico.')
    : 'Has completado la planeación de El Porvenir con rigor técnico.'

  useEffect(() => {
    if (!yaCompletado && !registrado.current) {
      registrado.current = true
      desbloquearInsignia('planificador_eficiente')
      agregarXP({ cantidad: 15, motivo: 'Zona 2 completada' })
      completarMomento('zona2', 'm7')
    }
  }, [yaCompletado, desbloquearInsignia, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona2"
      momentoActual="m7"
      puedeAvanzar={checked}
      onAnterior={() => navigate('/aprendiz/zona2/m6')}
      onSiguiente={() => navigate('/aprendiz')}
    >
      <div className="max-w-2xl mx-auto space-y-6">

        {/* Banner */}
        <div className="rounded-xl bg-gradient-to-br from-lvogs-azul to-blue-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium
                           bg-white/20 text-white">
            RAP 2 — Planeación
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            RETROALIMENTACIÓN: ZONA 2 COMPLETADA
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Has completado la planeación de la finca El Porvenir.
          </p>
        </div>

        {/* Card logros */}
        <div className="card p-6 space-y-3">
          <h2 className="font-semibold text-gray-800 text-lg">
            🏆 Zona 2 — Planeación completada
          </h2>
          <p className="text-sm text-lvogs-gris">{xpTotal} XP acumulados en esta sesión</p>
          <div className="flex flex-wrap gap-2">
            {['M1', 'M2', 'M3', 'M4', 'M5', 'M6'].map(m => (
              <span key={m} className="badge bg-blue-100 text-lvogs-azul">✓ {m}</span>
            ))}
          </div>
        </div>

        {/* Card perfil */}
        <div className="card p-6 space-y-3">
          <h2 className="font-semibold text-gray-800">📋 Tu perfil de planeación</h2>
          {perfilAprendiz && (
            <span className="badge badge-azul capitalize">{perfilAprendiz}</span>
          )}
          <p className="text-sm text-gray-700 leading-relaxed">{textoPerfil}</p>
        </div>

        {/* Card insignia */}
        <div className="card p-6 space-y-3 border-2 border-yellow-300 bg-yellow-50">
          <h2 className="font-semibold text-gray-800">🎖 Insignia desbloqueada</h2>
          <p className="font-semibold text-gray-800">Planificador Eficiente</p>
          <p className="text-sm text-gray-600">
            Has demostrado capacidad para elaborar un plan de mejora viable y fundamentado
            en el diagnóstico real de El Porvenir.
          </p>
        </div>

        {/* Checkbox confirmación */}
        <div className="card p-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={checked}
              onChange={e => setChecked(e.target.checked)}
              className="w-4 h-4 accent-lvogs-azul"
            />
            <span className="text-sm text-gray-700">
              He revisado mi plan y estoy listo para continuar
            </span>
          </label>
        </div>

      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona2" momentoId="m7" contexto="cierre" minimizable />
      </div>
    </ZonaLayout>
  )
}
