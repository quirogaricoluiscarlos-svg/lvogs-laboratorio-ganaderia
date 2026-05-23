import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ZonaLayout, VideoPlayer, Chigui } from '@/components/shared'
import Boundary3D from '@/components/shared/Boundary3D'
import FincaElPorvenir3D from '@/components/shared/FincaElPorvenir3D'
import { useProgreso } from '@/context/ProgresoContext'
import useMatchingODS from './hooks/useMatchingODS'
import useFase3D from './hooks/useFase3D'

export default function Momento2Contextualizacion() {
  const navigate   = useNavigate()
  const { progreso, agregarXP, completarMomento, guardarDecisionNarrativa } = useProgreso()
  const registrado = useRef(false)

  const yaCompletado =
    progreso?.zonas?.zona1?.momentosCompletados?.includes('m2') ?? false

  const {
    odsItems, situaciones, pares, feedback, draggingId,
    completado, todosPareados, handleDragStart, handleDragEnd, handleDrop, verificar,
  } = useMatchingODS(yaCompletado)

  const {
    inspeccionados, todosInspeccionados, fallbackActivo,
    registrarInspeccion, activarFallback,
  } = useFase3D()

  // Mostrar fase ODS si: todos inspeccionados, fallback activo, o ya completado previamente
  const mostrarODS = todosInspeccionados || fallbackActivo || yaCompletado

  useEffect(() => {
    if (completado && !registrado.current && !yaCompletado) {
      registrado.current = true
      guardarDecisionNarrativa('m2', JSON.stringify({
        totalInspeccionados: inspeccionados.size,
        animalesIds: [...inspeccionados],
      }))
      agregarXP({ cantidad: 15, motivo: 'Contexto ODS comprendido' })
      completarMomento('zona1', 'm2')
    }
  }, [completado, yaCompletado, inspeccionados, guardarDecisionNarrativa, agregarXP, completarMomento])

  return (
    <ZonaLayout
      zonaId="zona1"
      momentoActual="m2"
      puedeAvanzar={completado}
      onAnterior={() => navigate('/aprendiz/zona1/m1')}
      onSiguiente={() => navigate('/aprendiz/zona1/m3')}
    >
      <AnimatePresence mode="wait">

        {/* ===== FASE 1: Exploración 3D ===== */}
        {!mostrarODS && (
          <motion.div
            key="fase3d"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            <div className="card p-4 flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-gray-800 mb-0.5">
                  Recorrido: Finca El Porvenir
                </h2>
                <p className="text-sm text-lvogs-gris">
                  Hacé clic en cada bovino para registrar tu observación.
                </p>
              </div>
              <span className="text-sm font-semibold text-sena-verde flex-shrink-0 ml-4">
                {inspeccionados.size} / 11
              </span>
            </div>

            <Boundary3D
              onError={activarFallback}
              className="h-[300px] md:h-[520px] rounded-xl overflow-hidden"
            >
              <FincaElPorvenir3D
                onAnimalConfirmado={registrarInspeccion}
                inspeccionados={inspeccionados}
              />
            </Boundary3D>
          </motion.div>
        )}

        {/* ===== FASE 2: Matching ODS ===== */}
        {mostrarODS && (
          <motion.div
            key="fase-ods"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Bloque 1: Banner + Animación */}
            <div className="space-y-4">
              <div className="rounded-xl bg-gradient-to-br from-sena-verde to-green-800 p-6 text-white">
                <span className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-medium
                                 bg-white/20 text-white">
                  RAP 1 — Diagnóstico
                </span>
                <h1 className="text-2xl font-bold tracking-tight mb-2">
                  CONTEXTO: ¿POR QUÉ IMPORTA EL PORVENIR?
                </h1>
                <p className="text-sm text-white/80 leading-relaxed">
                  La ganadería sostenible no es solo producción — es seguridad alimentaria,
                  uso responsable de recursos y cuidado del ecosistema. Tres ODS guían este diagnóstico.
                </p>
              </div>
              <VideoPlayer
                zonaId="zona1"
                momento="m2"
                numero={1}
                tipo="animacion"
                titulo="Los ODS y la ganadería sostenible"
                descripcion="Animación sobre ODS 2, 12 y 15 aplicados a la ganadería"
              />
            </div>

            {/* Bloque 2: Matching */}
            <div className="card p-6 space-y-4">
              <div>
                <h2 className="font-semibold text-gray-800 mb-1">
                  Conecta cada ODS con su situación en El Porvenir
                </h2>
                <p className="text-sm text-lvogs-gris">
                  Arrastrá cada ODS hacia la situación que mejor lo representa.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Columna izquierda: ODS draggables */}
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-lvogs-gris uppercase tracking-wide">
                    ODS
                  </p>
                  {odsItems.map(ods => (
                    pares[ods.id] === null
                      ? (
                        <div
                          key={ods.id}
                          draggable
                          onDragStart={() => handleDragStart(ods.id)}
                          onDragEnd={handleDragEnd}
                          className={`flex items-center gap-3 bg-sena-verde-claro
                                      border-2 border-sena-verde-medio rounded-xl px-4 py-3
                                      cursor-grab select-none transition-all duration-150
                                      hover:border-sena-verde hover:shadow-sm
                                      ${draggingId === ods.id ? 'opacity-50 scale-95' : ''}`}
                        >
                          <span className="text-2xl flex-shrink-0">{ods.emoji}</span>
                          <div>
                            <p className="text-xs font-bold text-sena-verde">{ods.codigo}</p>
                            <p className="text-xs text-lvogs-gris leading-tight">{ods.nombre}</p>
                          </div>
                        </div>
                      )
                      : (
                        <div
                          key={ods.id}
                          className="border-2 border-dashed border-gray-200 rounded-xl h-16
                                     flex items-center justify-center text-xs text-gray-400"
                        >
                          ya asignado
                        </div>
                      )
                  ))}
                </div>

                {/* Columna derecha: drop zones */}
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-lvogs-gris uppercase tracking-wide">
                    Situaciones
                  </p>
                  {situaciones.map(sit => {
                    const odsEnEstaZona = odsItems.find(o => pares[o.id] === sit.id)
                    const esCorrecta    = odsEnEstaZona
                      ? feedback[odsEnEstaZona.id] === 'correcto'
                      : false
                    return (
                      <div
                        key={sit.id}
                        onDragOver={e => e.preventDefault()}
                        onDrop={() => { if (!esCorrecta) handleDrop(sit.id) }}
                        className={`rounded-xl border-2 p-3 min-h-16 transition-colors duration-150
                          ${!odsEnEstaZona
                            ? 'border-dashed border-gray-300 bg-gray-50 hover:border-sena-verde-medio hover:bg-sena-verde-claro'
                            : esCorrecta
                              ? 'border-sena-verde bg-sena-verde-claro cursor-default'
                              : 'border-sena-verde-medio bg-sena-verde-claro'
                          }`}
                      >
                        {odsEnEstaZona && (
                          <div className="flex items-center gap-1.5 mb-1.5">
                            <span className="text-sm">{odsEnEstaZona.emoji}</span>
                            <span className="text-xs font-semibold text-sena-verde">
                              {odsEnEstaZona.codigo}{esCorrecta ? ' ✓' : ''}
                            </span>
                          </div>
                        )}
                        <p className="text-sm text-gray-700 leading-relaxed">{sit.texto}</p>
                      </div>
                    )
                  })}
                </div>
              </div>

              {todosPareados && !completado && (
                <button onClick={verificar} className="btn-primary w-full">
                  Verificar conexiones →
                </button>
              )}

              {completado && (
                <div className="text-center py-2">
                  <span className="text-sm text-sena-verde font-medium">
                    ✓ ¡Correcto! Ya entendés cómo conectan los ODS con la realidad de El Porvenir.
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* Chigui flotante — solo desktop */}
      <div className="fixed bottom-20 right-4 z-50 max-w-xs hidden lg:block">
        <Chigui zonaId="zona1" momentoId="m2" contexto="ods" minimizable />
      </div>
    </ZonaLayout>
  )
}
