import { useState, useCallback, useRef } from 'react'

export const CATEGORIAS = [
  { id: 'vaca_parida',     label: 'Vaca parida',        hint: 'Hembra adulta con ternero al pie, lactando' },
  { id: 'vaca_horra',      label: 'Vaca horra',         hint: 'Hembra adulta sin ternero, no lactando' },
  { id: 'novilla_vientre', label: 'Novilla de vientre', hint: 'Hembra joven, sin primer parto' },
  { id: 'toro',            label: 'Toro',               hint: 'Macho reproductor entero' },
  { id: 'novillo_ceba',    label: 'Novillo de ceba',    hint: 'Macho joven destinado a ceba' },
  { id: 'ternero',         label: 'Ternero',            hint: 'Cría macho menor de 1 año' },
  { id: 'ternera',         label: 'Ternera',            hint: 'Cría hembra menor de 1 año' },
] as const

const INVENTARIO_CORRECTO: Record<string, number> = {
  vaca_parida:     2,   // b1, b2 — inspeccionados en M2
  vaca_horra:      2,   // b9, b10
  novilla_vientre: 1,   // b4
  toro:            1,   // b8
  novillo_ceba:    3,   // b5, b6, b7
  ternero:         1,   // b3
  ternera:         1,   // b11
}                       // suma: 11

const IDS = CATEGORIAS.map(c => c.id)
const CONTEOS_INICIALES = Object.fromEntries(IDS.map(id => [id, 0]))
const ERRORES_INICIALES = Object.fromEntries(IDS.map(id => [id, false]))

export default function useInventarioM4(yaCompletado = false) {
  const [conteos, setConteos]       = useState<Record<string, number>>(
    yaCompletado ? { ...INVENTARIO_CORRECTO } : { ...CONTEOS_INICIALES }
  )
  const [errores, setErrores]       = useState<Record<string, boolean>>({ ...ERRORES_INICIALES })
  const [errorTotal, setErrorTotal] = useState(false)
  const [completado, setCompletado] = useState(yaCompletado)
  const [xpGanado, setXpGanado]     = useState(yaCompletado ? 15 : 0)
  const primerIntento               = useRef(true)

  const totalIngresado = Object.values(conteos).reduce((s, n) => s + n, 0)

  const incrementar = useCallback((catId: string) => {
    if (completado) return
    setConteos(prev => ({ ...prev, [catId]: prev[catId] + 1 }))
  }, [completado])

  const decrementar = useCallback((catId: string) => {
    if (completado) return
    setConteos(prev => ({ ...prev, [catId]: Math.max(0, prev[catId] - 1) }))
  }, [completado])

  const verificar = useCallback(() => {
    if (completado) return

    const total = Object.values(conteos).reduce((s, n) => s + n, 0)
    const nuevoErrorTotal = total !== 11
    const nuevosErrores: Record<string, boolean> = {}
    let todoOk = !nuevoErrorTotal

    IDS.forEach(id => {
      const err = conteos[id] !== INVENTARIO_CORRECTO[id]
      nuevosErrores[id] = err
      if (err) todoOk = false
    })

    setErrorTotal(nuevoErrorTotal)
    setErrores(nuevosErrores)

    if (todoOk) {
      const xp = primerIntento.current ? 25 : 15
      setXpGanado(xp)
      setCompletado(true)
    }
    primerIntento.current = false
  }, [conteos, completado])

  return {
    categorias:     CATEGORIAS,
    conteos,
    errores,
    errorTotal,
    totalIngresado,
    completado,
    xpGanado,
    incrementar,
    decrementar,
    verificar,
  }
}
