import { useState, useRef } from 'react'
import type { ZonaId, MomentoId, TipoMedio } from '@/types'
import { rutaMedio, rutaMedioTransversal, placeholderPara } from '@/utils/medios'

interface VideoPlayerProps {
  zonaId?: ZonaId
  momento?: MomentoId
  numero?: number
  tipo?: TipoMedio
  transversal?: string        // para videos transversales
  titulo?: string             // título mostrado en el placeholder
  descripcion?: string        // descripción en el placeholder
  autoPlay?: boolean
  onEnded?: () => void        // callback cuando termina el video
  onPlay?: () => void         // callback cuando inicia la reproducción
  className?: string
}

export default function VideoPlayer({
  zonaId,
  momento,
  numero = 1,
  tipo = 'video',
  transversal,
  titulo = 'Video en producción',
  descripcion,
  autoPlay = false,
  onEnded,
  onPlay,
  className = '',
}: VideoPlayerProps) {
  const [error, setError]       = useState(false)
  const [playing, setPlaying]   = useState(false)
  const [progress, setProgress] = useState(0)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Construir ruta del video
  const src = transversal
    ? rutaMedioTransversal(transversal)
    : zonaId && momento
      ? rutaMedio(zonaId, momento, tipo, numero)
      : ''

  const handleError = () => setError(true)

  const handleTimeUpdate = () => {
    const v = videoRef.current
    if (!v || !v.duration) return
    setProgress(Math.round((v.currentTime / v.duration) * 100))
  }

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) { v.play() }
    else          { v.pause() }
  }

  // ---- PLACEHOLDER — video aún no producido ----
  if (error || !src) {
    return (
      <div className={`relative bg-gradient-to-br from-sena-verde-claro to-white
                       rounded-xl border-2 border-dashed border-sena-verde-medio
                       flex flex-col items-center justify-center p-8 min-h-48
                       ${className}`}>
        {/* Ícono cámara */}
        <div className="w-16 h-16 bg-sena-verde-claro rounded-full flex items-center
                        justify-center mb-4 text-3xl">
          🎬
        </div>

        {/* Badge "En producción" */}
        <span className="badge badge-verde mb-3 text-xs">
          Contenido en producción
        </span>

        {/* Título */}
        <p className="font-semibold text-sena-verde text-center text-sm mb-1">
          {titulo}
        </p>

        {/* Descripción */}
        {descripcion && (
          <p className="text-xs text-lvogs-gris text-center max-w-xs">
            {descripcion}
          </p>
        )}

        {/* Nombre de archivo esperado */}
        {src && (
          <div className="mt-4 bg-white border border-sena-verde-medio rounded-lg
                          px-3 py-2 w-full max-w-sm">
            <p className="text-xs text-lvogs-gris mb-0.5">Archivo esperado en:</p>
            <p className="font-mono text-xs text-sena-verde break-all">
              {src.replace('/media/', 'media/')}
            </p>
          </div>
        )}
      </div>
    )
  }

  // ---- REPRODUCTOR REAL ----
  return (
    <div className={`relative bg-black rounded-xl overflow-hidden group ${className}`}>
      <video
        ref={videoRef}
        src={src}
        className="w-full aspect-video object-contain"
        autoPlay={autoPlay}
        onError={handleError}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => { setPlaying(false); onEnded?.() }}
        onPlay={() => { setPlaying(true); onPlay?.() }}
        onPause={() => setPlaying(false)}
      />

      {/* Controles custom superpuestos */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t
                      from-black/70 to-transparent p-3 opacity-0
                      group-hover:opacity-100 transition-opacity duration-200">
        {/* Barra de progreso */}
        <div className="w-full bg-white/30 rounded-full h-1 mb-2 cursor-pointer">
          <div
            className="bg-sena-verde h-1 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Botón play/pause */}
        <button
          onClick={togglePlay}
          className="text-white text-sm flex items-center gap-2 hover:text-sena-verde-medio
                     transition-colors"
          aria-label={playing ? 'Pausar' : 'Reproducir'}
        >
          {playing ? '⏸ Pausar' : '▶ Reproducir'}
          <span className="text-white/60">{progress}%</span>
        </button>
      </div>

      {/* Overlay play inicial */}
      {!playing && progress === 0 && (
        <button
          onClick={togglePlay}
          className="absolute inset-0 flex items-center justify-center
                     bg-black/20 hover:bg-black/30 transition-colors"
          aria-label="Reproducir video"
        >
          <div className="w-16 h-16 bg-white/90 rounded-full flex items-center
                          justify-center shadow-lg hover:scale-105 transition-transform">
            <span className="text-sena-verde text-2xl ml-1">▶</span>
          </div>
        </button>
      )}
    </div>
  )
}
