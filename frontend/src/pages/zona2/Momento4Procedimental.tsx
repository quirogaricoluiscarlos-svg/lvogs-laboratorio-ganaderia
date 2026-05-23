import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import usePresupuestoZ2M4 from './hooks/usePresupuestoZ2M4'

export default function Momento4Procedimental() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)

  const yaCompletado =
    progreso?.zonas?.zona2?.momentosCompletados?.includes('m4') ?? false

  const {
    ingresos, egresos, valores,
    totalIngresos, totalEgresos, margenBruto,
    esDeficit, calculado, completado, puedeCalcular,
    setValor, calcular,
  } = usePresupuestoZ2M4(yaCompletado)

  useEffect(() => {
    if (completado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: 20, motivo: 'Presupuesto de El Porvenir calculado' })
      completarMomento('zona2', 'm4')
    }
  }, [completado, yaCompletado, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona2"
      momentoActual="m4"
      puedeAvanzar={completado}
      onAnterior={() => navigate('/aprendiz/zona2/m3')}
      onSiguiente={() => navigate('/aprendiz/zona2/m5')}
    >
      <div className="space-y-6">

        {/* Bloque 1: Banner + Animación */}
        <div className="space-y-4">
          <div className="rounded-xl bg-gradient-to-br from-lvogs-azul to-blue-800 p-6 text-white">
            <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium
                             bg-white/20 text-white">
              RAP 2 — Planeación
            </span>
            <h1 className="text-2xl font-bold tracking-tight mb-2">
              PROCEDIMENTAL: SIMULADOR DE PRESUPUESTO
            </h1>
            <p className="text-sm text-white/80 leading-relaxed">
              Ingresá los ingresos y egresos mensuales estimados
              de El Porvenir para ver si el plan es viable.
            </p>
          </div>
          <VideoPlayer
            zonaId="zona2"
            momento="m4"
            numero={1}
            tipo="animacion"
            titulo="Demo: cómo usar el simulador de presupuesto"
            descripcion="Cómo ingresar datos y ver el resultado"
          />
        </div>

        {/* Bloque 2: Tabla de presupuesto */}
        <div className="card p-6 space-y-6">

          {/* Sección INGRESOS */}
          <div>
            <h2 className="font-semibold text-gray-800 mb-3">
              📈 Ingresos mensuales estimados
            </h2>
            <div className="space-y-1">
              {ingresos.map(cat => (
                <div key={cat.id}
                  className="flex items-center gap-4 py-2 border-b border-gray-50">
                  <span className="flex-1 text-sm text-gray-700">{cat.label}</span>
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-lvogs-gris">$</span>
                    <input
                      type="number"
                      min="0"
                      value={valores[cat.id] || ''}
                      onChange={e => setValor(cat.id, Number(e.target.value))}
                      disabled={calculado}
                      placeholder="0"
                      className="w-36 text-right input py-1.5 text-sm
                                 disabled:opacity-60 disabled:cursor-default"
                    />
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-4 py-2 font-semibold">
                <span className="flex-1 text-sm text-gray-800">Total ingresos</span>
                <span className="text-sm text-sena-verde">
                  $ {totalIngresos.toLocaleString('es-CO')}
                </span>
              </div>
            </div>
          </div>

          {/* Sección EGRESOS */}
          <div>
            <h2 className="font-semibold text-gray-800 mb-3">
              📉 Egresos mensuales estimados
            </h2>
            <div className="space-y-1">
              {egresos.map(cat => (
                <div key={cat.id}
                  className="flex items-center gap-4 py-2 border-b border-gray-50">
                  <span className="flex-1 text-sm text-gray-700">{cat.label}</span>
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-lvogs-gris">$</span>
                    <input
                      type="number"
                      min="0"
                      value={valores[cat.id] || ''}
                      onChange={e => setValor(cat.id, Number(e.target.value))}
                      disabled={calculado}
                      placeholder="0"
                      className="w-36 text-right input py-1.5 text-sm
                                 disabled:opacity-60 disabled:cursor-default"
                    />
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-4 py-2 font-semibold">
                <span className="flex-1 text-sm text-gray-800">Total egresos</span>
                <span className="text-sm text-lvogs-rojo">
                  $ {totalEgresos.toLocaleString('es-CO')}
                </span>
              </div>
            </div>
          </div>

          {/* Resultado post-cálculo */}
          {calculado && (
            <div className={`rounded-xl border-2 p-4 ${
              esDeficit
                ? 'border-lvogs-rojo bg-lvogs-rojo-claro'
                : 'border-sena-verde bg-sena-verde-claro'
            }`}>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-800">Margen bruto mensual</span>
                <span className={`font-bold text-lg ${
                  esDeficit ? 'text-lvogs-rojo' : 'text-sena-verde'
                }`}>
                  $ {margenBruto.toLocaleString('es-CO')}
                </span>
              </div>
              <p className="text-sm mt-1 text-gray-600">
                {esDeficit
                  ? '⚠️ Déficit — los egresos superan los ingresos. Revisá con Chigui.'
                  : '✓ Superávit — el plan es financieramente viable.'
                }
              </p>
            </div>
          )}

          {/* Botón calcular */}
          {!calculado && (
            <button
              onClick={calcular}
              disabled={!puedeCalcular}
              className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Calcular presupuesto →
            </button>
          )}

          {/* Completado */}
          {completado && (
            <div className="text-center py-1">
              <span className="text-xs text-lvogs-gris">
                ✓ +20 XP — Presupuesto guardado. Presioná Siguiente para continuar.
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Chigui — solo desktop */}
      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui
          zonaId="zona2"
          momentoId="m4"
          contexto={calculado && esDeficit ? 'presupuesto_deficit' : 'proveedor'}
          minimizable
        />
      </div>
    </ZonaLayout>
  )
}
