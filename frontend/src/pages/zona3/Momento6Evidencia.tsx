import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useEvidenciaZ3M6 from './hooks/useEvidenciaZ3M6'

export default function Momento6Evidencia() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento, guardarDecisionNarrativa } = useProgreso()
  const registrado = useRef(false)
  const yaCompletado = progreso?.zonas?.zona3?.momentosCompletados?.includes('m6') ?? false

  const {
    hallazgos, setHallazgos,
    indicadorCritico, setIndicadorCritico,
    tendencia, setTendencia,
    recomendaciones, setRecomendaciones,
    valido, enviado, enviar,
  } = useEvidenciaZ3M6(yaCompletado)

  useEffect(() => {
    if (enviado && !registrado.current && !yaCompletado) {
      registrado.current = true
      guardarDecisionNarrativa('m6', JSON.stringify({ hallazgos, indicadorCritico, tendencia, recomendaciones }))
      agregarXP({ cantidad: 20, motivo: 'Informe analítico de El Porvenir entregado' })
      completarMomento('zona3', 'm6')
    }
  }, [enviado, yaCompletado, hallazgos, indicadorCritico, tendencia, recomendaciones,
      guardarDecisionNarrativa, agregarXP, completarMomento])

  const textCampos = [
    { key: 'hallazgos',        label: 'Hallazgos principales',          rows: 3, placeholder: 'Describí los principales problemas que encontraste en los KPIs de El Porvenir...', value: hallazgos,        setter: setHallazgos },
    { key: 'indicadorCritico', label: 'Indicador más crítico y por qué', rows: 3, placeholder: 'Identificá el indicador que más urgentemente necesita atención y explicá por qué...', value: indicadorCritico, setter: setIndicadorCritico },
    { key: 'recomendaciones',  label: 'Recomendaciones',                 rows: 4, placeholder: 'Proponé acciones concretas para mejorar los indicadores críticos de El Porvenir...', value: recomendaciones,  setter: setRecomendaciones },
  ]

  return (
    <ZonaLayout
      zonaId="zona3"
      momentoActual="m6"
      puedeAvanzar={enviado}
      onAnterior={() => navigate('/aprendiz/zona3/m5')}
      onSiguiente={() => navigate('/aprendiz/zona3/m7')}
    >
      <div className="space-y-6">
        <div className="rounded-xl bg-gradient-to-br from-lvogs-tierra to-yellow-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 3 — Evaluación
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            EVIDENCIA: INFORME ANALÍTICO
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Redactá tu informe de análisis de El Porvenir.
            Este documento quedará registrado en tu Plan Integral.
          </p>
        </div>

        <div className="card p-6 space-y-5">
          <h2 className="font-semibold text-gray-800">📊 Informe de análisis</h2>

          {textCampos.map(campo => (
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
                <p className="text-xs text-lvogs-tierra mt-1">
                  Mínimo 30 caracteres ({campo.value.length}/30)
                </p>
              )}
            </div>
          ))}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Tendencia general <span className="text-lvogs-rojo">*</span>
            </label>
            <div className="flex gap-3 flex-wrap">
              {['mejorando', 'estable', 'deteriorando'].map(t => (
                <button
                  key={t}
                  onClick={() => !enviado && setTendencia(t)}
                  disabled={enviado}
                  className={`px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all duration-150 capitalize
                    ${tendencia === t
                      ? 'border-lvogs-tierra bg-amber-50 text-lvogs-tierra'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-lvogs-tierra'
                    } disabled:cursor-default`}
                >
                  {t === 'mejorando' ? '📈' : t === 'estable' ? '📊' : '📉'} {t}
                </button>
              ))}
            </div>
          </div>

          {!enviado && (
            <button
              onClick={enviar}
              disabled={!valido}
              className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ background: valido ? 'var(--lvogs-tierra)' : undefined }}
            >
              Entregar informe →
            </button>
          )}
        </div>

        {enviado && (
          <div className="rounded-xl border-2 border-lvogs-tierra bg-amber-50 p-6 space-y-2">
            <p className="font-semibold text-gray-800">✓ Informe analítico entregado — +20 XP</p>
            <p className="text-sm text-gray-600 leading-relaxed">
              Tu análisis quedó guardado en el Plan Integral.
              Presioná Siguiente para ver tu retroalimentación.
            </p>
          </div>
        )}
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona3" momentoId="m6" contexto="evidencia_lista" minimizable />
      </div>
    </ZonaLayout>
  )
}
