import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useCausasZ4M2, { type CategoriaRaiz } from './hooks/useCausasZ4M2'

const CATEGORIA_STYLES: Record<CategoriaRaiz, string> = {
  nutricional:   'bg-amber-100 border-amber-500 text-amber-700',
  reproductivo:  'bg-pink-100 border-pink-500 text-pink-700',
  sanitario:     'bg-blue-100 border-blue-500 text-blue-700',
  'de manejo':   'bg-gray-100 border-gray-500 text-gray-700',
}

const CATEGORIA_EMOJI: Record<CategoriaRaiz, string> = {
  nutricional:  '🌾',
  reproductivo: '🐄',
  sanitario:    '💉',
  'de manejo':  '🔧',
}

export default function Momento2Contextualizacion() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)
  const yaCompletado = progreso?.zonas?.zona4?.momentosCompletados?.includes('m2') ?? false

  const { problemas, categorias, clasificaciones, feedback, completado, todosClasificados, clasificar, verificar } =
    useCausasZ4M2(yaCompletado)

  useEffect(() => {
    if (completado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: 15, motivo: 'Causas raíz de El Porvenir identificadas' })
      completarMomento('zona4', 'm2')
    }
  }, [completado, yaCompletado, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona4"
      momentoActual="m2"
      puedeAvanzar={completado}
      onAnterior={() => navigate('/aprendiz/zona4/m1')}
      onSiguiente={() => navigate('/aprendiz/zona4/m3')}
    >
      <div className="space-y-6">
        <div className="rounded-xl bg-gradient-to-br from-purple-700 to-purple-900 p-6 text-white">
          <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
            RAP 4 — Correctivos
          </span>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            CONTEXTO: DIAGNÓSTICO DE CAUSAS RAÍZ
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Antes de corregir, hay que entender el origen. Clasificá cada problema
            de El Porvenir según su categoría de causa raíz.
          </p>
        </div>

        <div className="card p-4 bg-purple-50 border border-purple-200">
          <p className="text-xs font-semibold text-purple-700 uppercase tracking-wide mb-2">Categorías de causa raíz</p>
          <div className="flex flex-wrap gap-2">
            {categorias.map(c => (
              <span key={c} className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-xs font-semibold ${CATEGORIA_STYLES[c]}`}>
                {CATEGORIA_EMOJI[c]} {c}
              </span>
            ))}
          </div>
        </div>

        <div className="card p-6 space-y-4">
          <h2 className="font-semibold text-gray-800">Clasificá el problema según su causa principal</h2>

          <div className="space-y-4">
            {problemas.map(p => {
              const clasif = clasificaciones[p.id]
              const fb     = feedback[p.id]
              return (
                <div
                  key={p.id}
                  className={`p-4 rounded-xl border-2 transition-colors ${
                    fb === false ? 'border-lvogs-rojo bg-red-50'
                    : fb === true  ? 'border-purple-400 bg-purple-50'
                    : 'border-gray-200 bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <p className="font-medium text-gray-800 text-sm">{p.problema}</p>
                      <p className="text-xs text-lvogs-gris">{p.valor}</p>
                    </div>
                    {fb === true  && <span className="text-purple-600 font-bold text-lg">✓</span>}
                    {fb === false && <span className="text-lvogs-rojo font-bold text-lg">✗</span>}
                  </div>

                  {completado ? (
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-xs font-semibold ${clasif ? CATEGORIA_STYLES[clasif as CategoriaRaiz] : ''}`}>
                      {clasif ? `${CATEGORIA_EMOJI[clasif as CategoriaRaiz]} ${clasif}` : '—'}
                    </span>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {categorias.map(cat => (
                        <button
                          key={cat}
                          onClick={() => clasificar(p.id, cat)}
                          className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all duration-150
                            ${clasif === cat
                              ? CATEGORIA_STYLES[cat]
                              : 'border-gray-200 bg-white text-gray-500 hover:border-gray-400'
                            }`}
                        >
                          {CATEGORIA_EMOJI[cat]} {cat}
                        </button>
                      ))}
                    </div>
                  )}

                  {fb === false && (
                    <p className="text-xs text-lvogs-rojo mt-2">Revisá — la causa raíz no es la correcta</p>
                  )}
                </div>
              )
            })}
          </div>

          {!completado && (
            <button
              onClick={verificar}
              disabled={!todosClasificados}
              className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ background: todosClasificados ? 'rgb(126 34 206)' : undefined }}
            >
              Verificar clasificación →
            </button>
          )}

          {completado && (
            <div className="rounded-xl border-2 border-purple-500 bg-purple-50 p-4">
              <p className="font-semibold text-gray-800">✓ Causas raíz identificadas — +15 XP</p>
              <p className="text-sm text-gray-600 mt-1">
                Identificaste correctamente el origen de cada problema de El Porvenir.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona4" momentoId="m1" contexto="bienvenida" minimizable />
      </div>
    </ZonaLayout>
  )
}
