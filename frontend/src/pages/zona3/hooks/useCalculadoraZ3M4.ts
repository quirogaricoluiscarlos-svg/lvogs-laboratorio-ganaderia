import { useState, useCallback } from 'react'

export const INPUTS_CALC = [
  { id: 'vacasOrdeno',   label: 'Vacas en ordeño',             unidad: 'cabezas', ejemplo: 8   },
  { id: 'litrosDia',     label: 'Litros de leche/día (total)', unidad: 'L',       ejemplo: 33  },
  { id: 'kgInicial',     label: 'Peso inicial novillos',       unidad: 'kg',      ejemplo: 180 },
  { id: 'kgFinal',       label: 'Peso final novillos',         unidad: 'kg',      ejemplo: 230 },
  { id: 'diasEngorde',   label: 'Días de engorde',             unidad: 'días',    ejemplo: 140 },
  { id: 'partos',        label: 'Partos en el año',            unidad: 'eventos', ejemplo: 7   },
  { id: 'vacasTotales',  label: 'Total vacas reproductoras',   unidad: 'cabezas', ejemplo: 11  },
  { id: 'muertes',       label: 'Animales muertos en el año',  unidad: 'cabezas', ejemplo: 1   },
  { id: 'totalAnimales', label: 'Total animales del hato',     unidad: 'cabezas', ejemplo: 11  },
] as const

export interface ResultadosKPI {
  lecheVaca:  number
  gdp:        number
  natalidad:  number
  mortalidad: number
}

export default function useCalculadoraZ3M4(yaCompletado = false) {
  const [valores, setValores] = useState<Record<string, number>>(
    Object.fromEntries(INPUTS_CALC.map(i => [i.id, yaCompletado ? i.ejemplo : 0]))
  )
  const [resultados, setResultados] = useState<ResultadosKPI | null>(
    yaCompletado
      ? { lecheVaca: 33/8, gdp: (230-180)/140, natalidad: (7/11)*100, mortalidad: (1/11)*100 }
      : null
  )
  const [calculado, setCalculado] = useState(yaCompletado)

  const completado    = calculado
  const puedeCalcular = !calculado && Object.values(valores).some(v => v > 0)

  const setValor = useCallback((id: string, v: number) => {
    if (calculado) return
    setValores(prev => ({ ...prev, [id]: Math.max(0, v) }))
  }, [calculado])

  const calcular = useCallback(() => {
    if (!puedeCalcular) return
    const v = valores
    setResultados({
      lecheVaca:  v.vacasOrdeno   > 0 ? v.litrosDia / v.vacasOrdeno             : 0,
      gdp:        v.diasEngorde   > 0 ? (v.kgFinal - v.kgInicial) / v.diasEngorde : 0,
      natalidad:  v.vacasTotales  > 0 ? (v.partos   / v.vacasTotales)  * 100       : 0,
      mortalidad: v.totalAnimales > 0 ? (v.muertes  / v.totalAnimales) * 100       : 0,
    })
    setCalculado(true)
  }, [puedeCalcular, valores])

  return { inputs: INPUTS_CALC, valores, resultados, calculado, completado, puedeCalcular, setValor, calcular }
}
