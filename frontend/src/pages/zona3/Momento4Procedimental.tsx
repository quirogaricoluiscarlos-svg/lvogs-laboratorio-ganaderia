import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import { useProgreso } from '@/context/ProgresoContext'
import useCalculadoraZ3M4 from './hooks/useCalculadoraZ3M4'

const METAS = [
  { id: 'lecheVaca',  label: 'Producción leche/vaca/día', unidad: 'L/vaca/día', meta: 6,   op: '>=' },
  { id: 'gdp',        label: 'Ganancia diaria de peso',   unidad: 'kg/día',     meta: 0.5, op: '>=' },
  { id: 'natalidad',  label: 'Tasa de natalidad',         unidad: '%',          meta: 75,  op: '>=' },
  { id: 'mortalidad', label: 'Tasa de mortalidad',        unidad: '%',          meta: 3,   op: '<=' },
]

function semaforo(id: string, val: number) {
  if (id === 'mortalidad') return val <= 3 ? 'verde' : val <= 6 ? 'amarillo' : 'rojo'
  const metas: Record<string, [number, number]> = {
    lecheVaca: [6, 4.5], gdp: [0.5, 0.35], natalidad: [75, 60],
  }
  const [ok, warn] = metas[id] ?? [1, 0.5]
  return val >= ok ? 'verde' : val >= warn ? 'amarillo' : 'rojo'
}

const SEMAFORO_COLOR = { verde: 'text-sena-verde', amarillo: 'text-yellow-600', rojo: 'text-lvogs-rojo' }

export default function Momento4Procedimental() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento } = useProgreso()
  const registrado = useRef(false)
  const yaCompletado = progreso?.zonas?.zona3?.momentosCompletados?.includes('m4') ?? false

  const { inputs, valores, resultados, calculado, completado, puedeCalcular, setValor, calcular } =
    useCalculadoraZ3M4(yaCompletado)

  useEffect(() => {
    if (completado && !registrado.current && !yaCompletado) {
      registrado.current = true
      agregarXP({ cantidad: 20, motivo: 'KPIs de El Porvenir calculados' })
      completarMomento('zona3', 'm4')
    }
  }, [completado, yaCompletado, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona3"
      momentoActual="m4"
      puedeAvanzar={completado}
      onAnterior={() => navigate('/aprendiz/zona3/m3')}
      onSiguiente={() => navigate('/aprendiz/zona3/m5')}
    >
      <div className="space-y-6">
        <div className="space-y-4">
          <div className="rounded-xl bg-gradient-to-br from-lvogs-tierra to-yellow-800 p-6 text-white">
            <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium bg-white/20">
              RAP 3 — Evaluación
            </span>
            <h1 className="text-2xl font-bold tracking-tight mb-2">
              PROCEDIMENTAL: CALCULADORA DE KPIs
            </h1>
            <p className="text-sm text-white/80 leading-relaxed">
              Ingresá los datos crudos de El Porvenir para calcular automáticamente
              los indicadores productivos y compararlos con las metas.
            </p>
          </div>
          <VideoPlayer zonaId="zona3" momento="m4" numero={1} tipo="animacion"
            titulo="Demo: cómo usar la calculadora de KPIs"
            descripcion="Cómo ingresar datos y leer los resultados" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card p-6 space-y-4">
            <h2 className="font-semibold text-gray-800">📋 Datos de entrada</h2>
            {inputs.map(inp => (
              <div key={inp.id} className="flex items-center gap-3">
                <label className="flex-1 text-sm text-gray-700">
                  {inp.label}
                  <span className="text-xs text-lvogs-gris ml-1">({inp.unidad})</span>
                </label>
                <input
                  type="number"
                  min="0"
                  value={valores[inp.id] || ''}
                  onChange={e => setValor(inp.id, Number(e.target.value))}
                  disabled={calculado}
                  placeholder={String(inp.ejemplo)}
                  className="w-28 text-right input py-1.5 text-sm disabled:opacity-60 disabled:cursor-default"
                />
              </div>
            ))}
            {!calculado && (
              <button
                onClick={calcular}
                disabled={!puedeCalcular}
                className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed mt-2"
                style={{ background: puedeCalcular ? 'var(--lvogs-tierra)' : undefined }}
              >
                Calcular indicadores →
              </button>
            )}
          </div>

          <div className="card p-6 space-y-4">
            <h2 className="font-semibold text-gray-800">📊 Resultados</h2>
            {!resultados ? (
              <p className="text-sm text-lvogs-gris text-center py-8">
                Ingresá los datos y presioná "Calcular" para ver los resultados.
              </p>
            ) : (
              <div className="space-y-3">
                {METAS.map(m => {
                  const val = resultados[m.id as keyof typeof resultados]
                  const sem = semaforo(m.id, val)
                  return (
                    <div key={m.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                      <div>
                        <p className="text-sm font-medium text-gray-800">{m.label}</p>
                        <p className="text-xs text-lvogs-gris">Meta: {m.op} {m.meta} {m.unidad}</p>
                      </div>
                      <div className="text-right">
                        <p className={`text-lg font-bold ${SEMAFORO_COLOR[sem]}`}>
                          {val.toFixed(2)}
                        </p>
                        <p className="text-xs text-lvogs-gris">{m.unidad}</p>
                      </div>
                    </div>
                  )
                })}
                {completado && (
                  <div className="rounded-xl border-2 border-lvogs-tierra bg-amber-50 p-3 text-center">
                    <p className="text-sm font-semibold text-gray-800">✓ +20 XP — KPIs calculados</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona3" momentoId="m4" contexto="simulador_inicio" minimizable />
      </div>
    </ZonaLayout>
  )
}
