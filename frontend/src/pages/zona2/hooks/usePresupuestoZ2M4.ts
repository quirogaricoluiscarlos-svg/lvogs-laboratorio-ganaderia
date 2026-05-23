import { useState, useCallback } from 'react'

export const INGRESOS_CATS = [
  { id: 'leche',    label: 'Venta de leche' },
  { id: 'carne',    label: 'Venta de carne / novillos' },
  { id: 'animales', label: 'Venta de animales pie de cría' },
] as const

export const EGRESOS_CATS = [
  { id: 'alimentacion',    label: 'Alimentación (suplementos, sales)' },
  { id: 'sanidad',         label: 'Sanidad (vacunas, medicamentos)' },
  { id: 'manoObra',        label: 'Mano de obra' },
  { id: 'infraestructura', label: 'Mantenimiento de infraestructura' },
] as const

const VALORES_EJEMPLO: Record<string, number> = {
  leche: 3000000, carne: 2000000, animales: 500000,
  alimentacion: 1500000, sanidad: 300000, manoObra: 800000, infraestructura: 200000,
}

const VALORES_INICIALES: Record<string, number> = Object.fromEntries(
  [...INGRESOS_CATS, ...EGRESOS_CATS].map(c => [c.id, 0])
)

export default function usePresupuestoZ2M4(yaCompletado = false) {
  const [valores, setValores] = useState<Record<string, number>>(
    yaCompletado ? { ...VALORES_EJEMPLO } : { ...VALORES_INICIALES }
  )
  const [calculado, setCalculado] = useState(yaCompletado)

  const totalIngresos = INGRESOS_CATS.reduce((s, c) => s + (valores[c.id] ?? 0), 0)
  const totalEgresos  = EGRESOS_CATS.reduce((s, c) => s + (valores[c.id] ?? 0), 0)
  const margenBruto   = totalIngresos - totalEgresos
  const esDeficit     = margenBruto < 0
  const completado    = calculado
  const puedeCalcular = !calculado && Object.values(valores).some(v => v > 0)

  const setValor = useCallback((id: string, v: number) => {
    if (calculado) return
    setValores(prev => ({ ...prev, [id]: Math.max(0, v) }))
  }, [calculado])

  const calcular = useCallback(() => {
    if (!puedeCalcular) return
    setCalculado(true)
  }, [puedeCalcular])

  return {
    ingresos:     INGRESOS_CATS,
    egresos:      EGRESOS_CATS,
    valores,
    totalIngresos,
    totalEgresos,
    margenBruto,
    esDeficit,
    calculado,
    completado,
    puedeCalcular,
    setValor,
    calcular,
  }
}
