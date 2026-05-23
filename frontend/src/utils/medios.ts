import type { ZonaId, MomentoId, TipoMedio } from '@/types'

// Base path de medios (relativo a /public en Vite)
const MEDIA_BASE = '/media'
const PLACEHOLDER_BASE = '/media/placeholders'

// Nombres de placeholders por tipo
const PLACEHOLDERS: Record<TipoMedio, string> = {
  video:        `${PLACEHOLDER_BASE}/video_en_produccion.mp4`,
  animacion:    `${PLACEHOLDER_BASE}/animacion_en_produccion.mp4`,
  recorrido360: `${PLACEHOLDER_BASE}/360_en_produccion.jpg`,
}

/**
 * Construye la ruta de un medio según la convención del proyecto.
 * Convención: {zona}_{rap}_{momento}_{tipo}_{numero}.{ext}
 */
export function rutaMedio(
  zonaId: ZonaId,
  momento: MomentoId,
  tipo: TipoMedio,
  numero: number = 1
): string {
  const rapNum = zonaId.replace('zona', '')
  const ext    = tipo === 'recorrido360' ? 'jpg' : 'mp4'
  const tipoStr = tipo === 'recorrido360' ? '360' : tipo === 'animacion' ? 'anim' : 'video'
  const carpeta = tipo === 'recorrido360' ? 'recorridos360'
                : tipo === 'animacion'    ? `animaciones/${zonaId}`
                : `videos/${zonaId}`

  const archivo = `${zonaId}_rap${rapNum}_${momento}_${tipoStr}_${String(numero).padStart(2,'0')}.${ext}`
  return `${MEDIA_BASE}/${carpeta}/${archivo}`
}

/**
 * Para medios transversales
 * Ej: rutaMedioTransversal('onboarding_video_01')
 */
export function rutaMedioTransversal(nombre: string): string {
  return `${MEDIA_BASE}/videos/transversal/transversal_${nombre}.mp4`
}

/**
 * Devuelve el placeholder si el archivo no carga
 */
export function placeholderPara(tipo: TipoMedio): string {
  return PLACEHOLDERS[tipo]
}

/**
 * Información de un medio (para logs y debug)
 */
export function infoMedio(ruta: string) {
  const partes = ruta.split('/').pop()?.replace(/\.\w+$/, '').split('_') ?? []
  return { archivo: ruta.split('/').pop(), partes }
}
