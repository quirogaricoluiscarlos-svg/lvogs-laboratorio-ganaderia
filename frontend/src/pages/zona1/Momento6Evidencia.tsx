import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useEvidenciaM6 from './hooks/useEvidenciaM6'
import { CATEGORIAS } from './hooks/useInventarioM4'

export default function Momento6Evidencia() {
  const navigate   = useNavigate()
  const {
    progreso, agregarXP, completarMomento,
    guardarDecisionNarrativa, decisionesNarrativas,
  } = useProgreso()
  const registrado = useRef(false)

  const yaCompletado =
    progreso?.zonas?.zona1?.momentosCompletados?.includes('m6') ?? false

  const inventarioM4 = (() => {
    try {
      return JSON.parse(decisionesNarrativas.m4 ?? '{}') as Record<string, number>
    } catch {
      return null
    }
  })()

  const {
    infraestructura, recursosNaturales, talentHumano, conclusiones,
    valido, enviado,
    setInfraestructura, setRecursosNaturales, setTalentHumano, setConclusiones,
    enviar,
  } = useEvidenciaM6(yaCompletado)

  const totalInventario = inventarioM4
    ? Object.values(inventarioM4).reduce((s, n) => s + n, 0)
    : 0

  useEffect(() => {
    if (enviado && !registrado.current && !yaCompletado) {
      registrado.current = true
      guardarDecisionNarrativa('m6', JSON.stringify({
        infraestructura,
        recursosNaturales,
        talentHumano,
        conclusiones,
      }))
      agregarXP({ cantidad: 20, motivo: 'Diagnóstico de El Porvenir entregado' })
      completarMomento('zona1', 'm6')
    }
  }, [enviado, yaCompletado, infraestructura, recursosNaturales,
      talentHumano, conclusiones, guardarDecisionNarrativa, agregarXP, completarMomento])

  const CAMPOS: {
    key:         string
    label:       string
    rows:        number
    placeholder: string
    value:       string
    setter:      (val: string) => void
  }[] = [
    {
      key: 'infraestructura', label: 'Infraestructura observada', rows: 3,
      placeholder: 'Describí el estado de cercas, corrales, bebederos y bodegas...',
      value: infraestructura, setter: setInfraestructura,
    },
    {
      key: 'recursosNaturales', label: 'Recursos naturales', rows: 3,
      placeholder: 'Describí el estado del pasto, acceso al agua y condición del suelo...',
      value: recursosNaturales, setter: setRecursosNaturales,
    },
    {
      key: 'talentHumano', label: 'Talento humano', rows: 2,
      placeholder: 'Describí el personal disponible y sus responsabilidades en la finca...',
      value: talentHumano, setter: setTalentHumano,
    },
    {
      key: 'conclusiones', label: 'Conclusiones del diagnóstico', rows: 4,
      placeholder: 'Resumí los hallazgos principales y las prioridades de mejora...',
      value: conclusiones, setter: setConclusiones,
    },
  ]

  return (
    <ZonaLayout
      zonaId="zona1"
      momentoActual="m6"
      puedeAvanzar={enviado}
      onAnterior={() => navigate('/aprendiz/zona1/m5')}
      onSiguiente={() => navigate('/aprendiz/zona1/m7')}
    >
      <div className="space-y-6">

        {/* Banner */}
        <div className="rounded-xl bg-gradient-to-br from-sena-verde to-green-800 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium
                           bg-white/20 text-white">
            RAP 1 — Diagnóstico
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            EVIDENCIA: DIAGNÓSTICO DE EL PORVENIR
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Completá el formulario con tus observaciones.
            Este documento quedará en tu Plan Integral.
          </p>
        </div>

        {/* Bloque 1: Inventario read-only */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-800">📋 Inventario de animales</h2>
            <span className="badge badge-verde">M4 Completado</span>
          </div>
          {inventarioM4 ? (
            <div className="space-y-0">
              {CATEGORIAS.map(cat => (
                <div key={cat.id}
                  className="flex justify-between text-sm py-1.5 border-b border-gray-50">
                  <span className="text-gray-700">{cat.label}</span>
                  <span className="font-semibold text-gray-800">
                    {inventarioM4[cat.id] ?? 0}
                  </span>
                </div>
              ))}
              <div className="flex justify-between text-sm py-1.5 font-semibold text-gray-800">
                <span>Total</span>
                <span>{totalInventario}</span>
              </div>
            </div>
          ) : (
            <p className="text-sm text-lvogs-gris">
              Datos de inventario no disponibles.
            </p>
          )}
        </div>

        {/* Bloque 2: Formulario de observaciones */}
        <div className="card p-6 space-y-5">
          <h2 className="font-semibold text-gray-800">📝 Observaciones del diagnóstico</h2>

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
            </div>
          ))}

          {!enviado && (
            <button
              onClick={enviar}
              disabled={!valido}
              className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Enviar diagnóstico →
            </button>
          )}
        </div>

        {/* Bloque 3: Card de resumen post-envío */}
        {enviado && (
          <div className="rounded-xl border-2 border-sena-verde bg-sena-verde-claro p-6 space-y-3">
            <p className="font-semibold text-gray-800">
              ✓ Diagnóstico enviado al Plan Integral — +20 XP
            </p>
            <div className="text-sm text-gray-700 space-y-1">
              <p>
                <span className="font-medium">Inventario:</span>{' '}
                {inventarioM4
                  ? `${totalInventario} animales en 7 categorías`
                  : 'Ver datos en M4'}
              </p>
              <p>
                <span className="font-medium">Infraestructura:</span>{' '}
                {infraestructura.slice(0, 80)}{infraestructura.length > 80 ? '…' : ''}
              </p>
              <p>
                <span className="font-medium">Conclusiones:</span>{' '}
                {conclusiones.slice(0, 80)}{conclusiones.length > 80 ? '…' : ''}
              </p>
            </div>
            <p className="text-sm text-lvogs-gris">
              Presioná Siguiente para ir a la Retroalimentación.
            </p>
          </div>
        )}
      </div>

      {/* Chigui — solo desktop */}
      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona1"
          momentoId="m6"
          contexto="evidencia_lista"
          minimizable
        />
      </div>
    </ZonaLayout>
  )
}
