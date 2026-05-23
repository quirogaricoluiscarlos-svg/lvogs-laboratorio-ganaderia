import { useState, useCallback } from 'react'

export type CategoriaRaiz = 'nutricional' | 'reproductivo' | 'sanitario' | 'de manejo'

export const PROBLEMAS_CAUSAS = [
  { id: 'leche',      problema: 'Baja producción de leche',       valor: '4.2 L/vaca/día', correcta: 'nutricional'  as CategoriaRaiz },
  { id: 'iep',        problema: 'Intervalo entre partos elevado', valor: '420 días',       correcta: 'reproductivo' as CategoriaRaiz },
  { id: 'mortalidad', problema: 'Alta tasa de mortalidad',        valor: '8%',             correcta: 'sanitario'    as CategoriaRaiz },
  { id: 'gdp',        problema: 'Baja ganancia diaria de peso',   valor: '0.35 kg/día',   correcta: 'nutricional'  as CategoriaRaiz },
  { id: 'cc',         problema: 'Condición corporal baja',        valor: '2.4/5',          correcta: 'nutricional'  as CategoriaRaiz },
] as const

export const CATEGORIAS: CategoriaRaiz[] = ['nutricional', 'reproductivo', 'sanitario', 'de manejo']

export default function useCausasZ4M2(yaCompletado = false) {
  const [clasificaciones, setClasificaciones] = useState<Record<string, CategoriaRaiz | null>>(
    Object.fromEntries(PROBLEMAS_CAUSAS.map(p => [p.id, yaCompletado ? p.correcta : null]))
  )
  const [feedback, setFeedback] = useState<Record<string, boolean | null>>(
    Object.fromEntries(PROBLEMAS_CAUSAS.map(p => [p.id, yaCompletado ? true : null]))
  )
  const [completado, setCompletado] = useState(yaCompletado)

  const todosClasificados = PROBLEMAS_CAUSAS.every(p => clasificaciones[p.id] !== null)

  const clasificar = useCallback((id: string, categoria: CategoriaRaiz) => {
    if (completado) return
    setClasificaciones(prev => ({ ...prev, [id]: categoria }))
    setFeedback(prev => ({ ...prev, [id]: null }))
  }, [completado])

  const verificar = useCallback(() => {
    const nuevoFeedback: Record<string, boolean> = {}
    let todosCorrectos = true
    PROBLEMAS_CAUSAS.forEach(p => {
      const correcto = clasificaciones[p.id] === p.correcta
      nuevoFeedback[p.id] = correcto
      if (!correcto) todosCorrectos = false
    })
    setFeedback(nuevoFeedback)
    if (todosCorrectos) setCompletado(true)
  }, [clasificaciones])

  return { problemas: PROBLEMAS_CAUSAS, categorias: CATEGORIAS, clasificaciones, feedback, completado, todosClasificados, clasificar, verificar }
}
