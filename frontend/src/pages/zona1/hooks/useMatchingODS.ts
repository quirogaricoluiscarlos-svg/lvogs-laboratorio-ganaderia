import { useState, useCallback } from 'react'

// ---- Datos del matching ----
export const ODS_ITEMS = [
  { id: 'ods2',  emoji: '🌾', codigo: 'ODS 2',  nombre: 'Hambre Cero' },
  { id: 'ods12', emoji: '♻️', codigo: 'ODS 12', nombre: 'Producción y Consumo Responsables' },
  { id: 'ods15', emoji: '🌿', codigo: 'ODS 15', nombre: 'Vida de Ecosistemas Terrestres' },
] as const

export const SITUACIONES = [
  {
    id: 'sit_ecosistemas',
    texto: 'Los potreros degradados y sin sombra de El Porvenir deterioran el suelo y la biodiversidad.',
  },
  {
    id: 'sit_alimentaria',
    texto: 'La baja producción de leche y carne de El Porvenir reduce el acceso a proteína animal en la región.',
  },
  {
    id: 'sit_insumos',
    texto: 'El uso ineficiente de insumos y la sobrexplotación de potreros generan pérdidas económicas y daño ambiental.',
  },
] as const

const PARES_CORRECTOS: Record<string, string> = {
  ods2:  'sit_alimentaria',
  ods12: 'sit_insumos',
  ods15: 'sit_ecosistemas',
}

type FeedbackItem = 'pendiente' | 'correcto' | 'incorrecto'

const IDS_ODS = ODS_ITEMS.map(o => o.id)

const PARES_INICIALES: Record<string, string | null> =
  Object.fromEntries(IDS_ODS.map(id => [id, null]))

const FEEDBACK_INICIAL: Record<string, FeedbackItem> =
  Object.fromEntries(IDS_ODS.map(id => [id, 'pendiente' as FeedbackItem]))

export default function useMatchingODS(yaCompletado = false) {
  const [pares, setPares] = useState<Record<string, string | null>>(
    yaCompletado ? { ...PARES_CORRECTOS } : { ...PARES_INICIALES }
  )
  const [feedback, setFeedback] = useState<Record<string, FeedbackItem>>(
    yaCompletado
      ? Object.fromEntries(IDS_ODS.map(id => [id, 'correcto' as FeedbackItem]))
      : { ...FEEDBACK_INICIAL }
  )
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const [completado, setCompletado] = useState(yaCompletado)

  const todosPareados = Object.values(pares).every(v => v !== null)

  const handleDragStart = useCallback((odsId: string) => {
    setDraggingId(odsId)
  }, [])

  const handleDragEnd = useCallback(() => {
    setDraggingId(null)
  }, [])

  const handleDrop = useCallback((situacionId: string) => {
    if (!draggingId) return
    const dragged = draggingId
    setDraggingId(null)

    setPares(prev => {
      const next = { ...prev }
      // Si la situación ya tenía otro ODS asignado, liberarlo
      const odsAnterior = Object.keys(next).find(k => next[k] === situacionId)
      if (odsAnterior) next[odsAnterior] = null
      next[dragged] = situacionId
      return next
    })
    setFeedback(prev => ({ ...prev, [dragged]: 'pendiente' }))
  }, [draggingId])

  const verificar = useCallback(() => {
    const nuevoFeedback: Record<string, FeedbackItem> = {}
    const nuevosPares: Record<string, string | null> = { ...pares }

    IDS_ODS.forEach(odsId => {
      if (pares[odsId] === PARES_CORRECTOS[odsId]) {
        nuevoFeedback[odsId] = 'correcto'
      } else {
        nuevoFeedback[odsId] = 'incorrecto'
        nuevosPares[odsId] = null
      }
    })

    setFeedback(nuevoFeedback)
    setPares(nuevosPares)

    if (Object.values(nuevoFeedback).every(f => f === 'correcto')) {
      setCompletado(true)
    }
  }, [pares])

  return {
    odsItems:        ODS_ITEMS,
    situaciones:     SITUACIONES,
    pares,
    feedback,
    draggingId,
    completado,
    todosPareados,
    handleDragStart,
    handleDragEnd,
    handleDrop,
    verificar,
  }
}
