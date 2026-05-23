import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'

const FEEDBACK_PERFIL: Record<string, string> = {
  observador:  'Tu enfoque metódico fue clave. Antes de actuar, observaste con detalle — esa cualidad es esencial en el diagnóstico ganadero.',
  comunicador: 'Tu instinto de preguntar y dialogar enriqueció el diagnóstico. Las personas de la finca tienen información que los números no muestran.',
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
    progreso?.zonas?.zona1?.momentosCompletados?.includes('m7') ?? false

  const perfilAprendiz = decisionesNarrativas.m1

  const textoPerfil = perfilAprendiz
    ? (FEEDBACK_PERFIL[perfilAprendiz] ?? 'Has completado el diagnóstico con rigor y compromiso técnico.')
    : 'Has completado el diagnóstico con rigor y compromiso técnico.'

  useEffect(() => {
    if (!yaCompletado && !registrado.current) {
      registrado.current = true
      desbloquearInsignia('diagnosticador_agudo')
      agregarXP({ cantidad: 15, motivo: 'Zona 1 completada' })
      completarMomento('zona1', 'm7')
    }
  }, [yaCompletado, desbloquearInsignia, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona1"
      momentoActual="m7"
      puedeAvanzar={checked}
      onAnterior={() => navigate('/aprendiz/zona1/m6')}
      onSiguiente={() => navigate('/aprendiz')}
    >
      <div className="max-w-2xl mx-auto space-y-6">

        {/* Banner */}
        <div className="rounded-xl bg-gradient-to-br from-sena-verde to-green-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium
                           bg-white/20 text-white">
            RAP 1 — Diagnóstico
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            RETROALIMENTACIÓN: ZONA 1 COMPLETADA
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Has completado el diagnóstico de la finca El Porvenir.
          </p>
        </div>

        {/* Card 1: Resumen de logros */}
        <div className="card p-6 space-y-3">
          <h2 className="font-semibold text-gray-800 text-lg">
            🏆 Zona 1 — Línea Base completada
          </h2>
          <p className="text-sm text-lvogs-gris">{xpTotal} XP acumulados en esta sesión</p>
          <div className="flex flex-wrap gap-2">
            {['M1', 'M2', 'M3', 'M4', 'M5', 'M6'].map(m => (
              <span key={m} className="badge badge-verde">✓ {m}</span>
            ))}
          </div>
        </div>

        {/* Card 2: Perfil de diagnóstico */}
        <div className="card p-6 space-y-3">
          <h2 className="font-semibold text-gray-800">🔍 Tu perfil de diagnóstico</h2>
          {perfilAprendiz && (
            <span className="badge badge-azul capitalize">{perfilAprendiz}</span>
          )}
          <p className="text-sm text-gray-700 leading-relaxed">{textoPerfil}</p>
        </div>

        {/* Card 3: Insignia */}
        <div className="card p-6 space-y-3 border-2 border-yellow-300 bg-yellow-50">
          <h2 className="font-semibold text-gray-800">🎖 Insignia desbloqueada</h2>
          <p className="font-semibold text-gray-800">Diagnosticador Agudo</p>
          <p className="text-sm text-gray-600">
            Has demostrado capacidad para identificar problemas en un sistema ganadero real.
          </p>
        </div>

        {/* Checkbox de confirmación */}
        <div className="card p-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={checked}
              onChange={e => setChecked(e.target.checked)}
              className="w-4 h-4 accent-sena-verde"
            />
            <span className="text-sm text-gray-700">
              He revisado mi diagnóstico y estoy listo para continuar
            </span>
          </label>
        </div>

      </div>

      {/* Chigui — solo desktop */}
      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona1"
          momentoId="m7"
          contexto="cierre"
          minimizable
        />
      </div>
    </ZonaLayout>
  )
}
