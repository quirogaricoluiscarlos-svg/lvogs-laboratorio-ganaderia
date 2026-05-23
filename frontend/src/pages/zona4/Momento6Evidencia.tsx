import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useEvidenciaZ4M6 from './hooks/useEvidenciaZ4M6'

export default function Momento6Evidencia() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento, guardarDecisionNarrativa } = useProgreso()
  const registrado = useRef(false)
  const yaCompletado = progreso?.zonas?.zona4?.momentosCompletados?.includes('m6') ?? false

  const {
    problemaPriorizado, setProblemaPriorizado,
    acciones,           setAcciones,
    indicadores,        setIndicadores,
    compromisos,        setCompromisos,
    valido, enviado, enviar,
  } = useEvidenciaZ4M6(yaCompletado)

  useEffect(() => {
    if (enviado && !registrado.current && !yaCompletado) {
      registrado.current = true
      guardarDecisionNarrativa('m6', JSON.stringify({ problemaPriorizado, acciones, indicadores, compromisos }))
      agregarXP({ cantidad: 20, motivo: 'Plan de Mejoramiento Final de El Porvenir entregado' })
      completarMomento('zona4', 'm6')
    }
  }, [enviado, yaCompletado, problemaPriorizado, acciones, indicadores, compromisos,
      guardarDecisionNarrativa, agregarXP, completarMomento])

  const CAMPOS = [
    { key: 'problemaPriorizado', label: 'Problema priorizado',        rows: 3, placeholder: 'Describí cuál es el problema más crítico de El Porvenir y por qué lo priorizaste...', value: problemaPriorizado, setter: setProblemaPriorizado },
    { key: 'acciones',           label: 'Acciones correctivas',       rows: 4, placeholder: 'Describí las acciones concretas que vas a implementar para resolver el problema...', value: acciones,           setter: setAcciones },
    { key: 'indicadores',        label: 'Indicadores de seguimiento', rows: 3, placeholder: 'Definí cómo vas a medir el progreso y cuándo considerás que la acción fue exitosa...', value: indicadores,        setter: setIndicadores },
    { key: 'compromisos',        label: 'Compromisos del equipo',     rows: 3, placeholder: 'Describí quién hace qué y en qué plazo. Incluí responsables concretos...', value: compromisos,        setter: setCompromisos },
  ]

  return (
    <ZonaLayout
      zonaId="zona4"
      momentoActual="m6"
      puedeAvanzar={enviado}
      onAnterior={() => navigate('/aprendiz/zona4/m5')}
      onSiguiente={() => navigate('/aprendiz/zona4/m7')}
    >
      <div className="space-y-6">
        <div className="rounded-xl bg-gradient-to-br from-purple-700 to-purple-900 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 4 — Correctivos
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            EVIDENCIA: PLAN DE MEJORAMIENTO FINAL
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Redactá tu Plan de Mejoramiento Final para El Porvenir.
            Este documento cierra tu Plan Integral de la finca.
          </p>
        </div>

        <div className="card p-6 space-y-5">
          <h2 className="font-semibold text-gray-800">📋 Plan de Mejoramiento</h2>

          {CAMPOS.map(campo => (
            <div key={campo.key}>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                {campo.label} <span className="text-lvogs-rojo">*</span>
              </label>
              <textarea
                rows={campo.rows}
                placeholder={campo.placeholder}
                value={campo.value}
                onChange={e => campo.setter(e.target.value)}
                disabled={enviado}
                className="input resize-none disabled:opacity-60 disabled:cursor-default"
              />
              {!enviado && campo.value.length > 0 && campo.value.length < 30 && (
                <p className="text-xs text-purple-600 mt-1">
                  Mínimo 30 caracteres ({campo.value.length}/30)
                </p>
              )}
            </div>
          ))}

          {!enviado && (
            <button
              onClick={enviar}
              disabled={!valido}
              className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ background: valido ? 'rgb(126 34 206)' : undefined }}
            >
              Entregar Plan de Mejoramiento →
            </button>
          )}
        </div>

        {enviado && (
          <div className="rounded-xl border-2 border-purple-500 bg-purple-50 p-6 space-y-2">
            <p className="font-semibold text-gray-800">✓ Plan de Mejoramiento entregado — +20 XP</p>
            <p className="text-sm text-gray-600 leading-relaxed">
              Tu plan quedó guardado en el Plan Integral de El Porvenir.
              Presioná Siguiente para recibir tu retroalimentación final.
            </p>
          </div>
        )}
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona4" momentoId="m1" contexto="bienvenida" minimizable />
      </div>
    </ZonaLayout>
  )
}
