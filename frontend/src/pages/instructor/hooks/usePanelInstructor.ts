import { useState } from 'react'
import type { NivelRubrica, ZonaId } from '@/types'

export type Tab = 'dashboard' | 'evidencias' | 'exportar'

export interface CalificacionZona {
  criterios: Record<string, NivelRubrica>
  comentario: string
  guardada: boolean
}

type Calificaciones = Record<string, CalificacionZona>

const VACIA: CalificacionZona = { criterios: {}, comentario: '', guardada: false }

function clave(aprendizId: string, zonaId: ZonaId) {
  return `${aprendizId}-${zonaId}`
}

export function usePanelInstructor() {
  const [tab, setTab] = useState<Tab>('dashboard')
  const [aprendizSeleccionado, setAprendizSeleccionado] = useState('ap-1')
  const [calificaciones, setCalificaciones] = useState<Calificaciones>({})

  function getCalificacion(aprendizId: string, zonaId: ZonaId): CalificacionZona {
    return calificaciones[clave(aprendizId, zonaId)] ?? VACIA
  }

  function actualizarCriterio(aprendizId: string, zonaId: ZonaId, criterio: string, nivel: NivelRubrica) {
    const k = clave(aprendizId, zonaId)
    setCalificaciones(prev => ({
      ...prev,
      [k]: { ...(prev[k] ?? VACIA), criterios: { ...(prev[k]?.criterios ?? {}), [criterio]: nivel } },
    }))
  }

  function actualizarComentario(aprendizId: string, zonaId: ZonaId, comentario: string) {
    const k = clave(aprendizId, zonaId)
    setCalificaciones(prev => ({
      ...prev,
      [k]: { ...(prev[k] ?? VACIA), comentario },
    }))
  }

  function guardarCalificacion(aprendizId: string, zonaId: ZonaId) {
    const k = clave(aprendizId, zonaId)
    setCalificaciones(prev => ({
      ...prev,
      [k]: { ...(prev[k] ?? VACIA), guardada: true },
    }))
  }

  function irAEvidencias(aprendizId: string) {
    setAprendizSeleccionado(aprendizId)
    setTab('evidencias')
  }

  return {
    tab, setTab,
    aprendizSeleccionado, setAprendizSeleccionado,
    calificaciones,
    getCalificacion,
    actualizarCriterio,
    actualizarComentario,
    guardarCalificacion,
    irAEvidencias,
  }
}
