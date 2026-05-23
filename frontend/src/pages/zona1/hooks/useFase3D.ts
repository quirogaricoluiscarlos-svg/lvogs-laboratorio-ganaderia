import { useState, useCallback } from 'react'

const TOTAL_ANIMALES = 11

export default function useFase3D() {
  const [inspeccionados, setInspeccionados] = useState<Set<string>>(new Set())
  const [fallbackActivo, setFallbackActivo] = useState(false)

  const todosInspeccionados = inspeccionados.size >= TOTAL_ANIMALES

  const registrarInspeccion = useCallback((animalId: string) => {
    setInspeccionados(prev => new Set([...prev, animalId]))
  }, [])

  const activarFallback = useCallback(() => {
    setFallbackActivo(true)
  }, [])

  return {
    inspeccionados,
    todosInspeccionados,
    fallbackActivo,
    registrarInspeccion,
    activarFallback,
  }
}
