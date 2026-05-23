import { useState, useCallback } from 'react'

export type Semaforo = 'verde' | 'amarillo' | 'rojo'

export const KPI_ITEMS = [
  { id: 'leche',      label: 'Producción de leche',         unidad: 'L/vaca/día', valor: 4.2,  meta: '≥ 6'   },
  { id: 'peso',       label: 'Ganancia diaria de peso',     unidad: 'kg/día',     valor: 0.35, meta: '≥ 0.5' },
  { id: 'natalidad',  label: 'Tasa de natalidad',           unidad: '%',          valor: 62,   meta: '≥ 75'  },
  { id: 'mortalidad', label: 'Tasa de mortalidad',          unidad: '%',          valor: 8,    meta: '≤ 3'   },
  { id: 'iep',        label: 'Intervalo entre partos',      unidad: 'días',       valor: 420,  meta: '≤ 365' },
  { id: 'cc',         label: 'Condición corporal promedio', unidad: '1–5',        valor: 2.4,  meta: '≥ 3'   },
] as const

const CORRECTAS: Record<string, Semaforo> = {
  leche: 'rojo', peso: 'amarillo', natalidad: 'rojo',
  mortalidad: 'rojo', iep: 'rojo', cc: 'amarillo',
}

export default function useIndicadoresM2(yaCompletado = false) {
  const [clasificaciones, setClasificaciones] = useState<Record<string, Semaforo | null>>(
    Object.fromEntries(KPI_ITEMS.map(k => [k.id, yaCompletado ? CORRECTAS[k.id] : null]))
  )
  const [feedback, setFeedback] = useState<Record<string, boolean | null>>(
    Object.fromEntries(KPI_ITEMS.map(k => [k.id, yaCompletado ? true : null]))
  )
  const [completado, setCompletado] = useState(yaCompletado)

  const todosClasificados = KPI_ITEMS.every(k => clasificaciones[k.id] !== null)

  const clasificar = useCallback((id: string, valor: Semaforo) => {
    if (completado) return
    setClasificaciones(prev => ({ ...prev, [id]: valor }))
    setFeedback(prev => ({ ...prev, [id]: null }))
  }, [completado])

  const verificar = useCallback(() => {
    const nuevoFeedback: Record<string, boolean> = {}
    let todosCorrectos = true
    KPI_ITEMS.forEach(k => {
      const correcto = clasificaciones[k.id] === CORRECTAS[k.id]
      nuevoFeedback[k.id] = correcto
      if (!correcto) todosCorrectos = false
    })
    setFeedback(nuevoFeedback)
    if (todosCorrectos) setCompletado(true)
  }, [clasificaciones])

  return { kpis: KPI_ITEMS, clasificaciones, feedback, completado, todosClasificados, clasificar, verificar }
}
