import { useState, useCallback } from 'react'

interface OpcionEscenario {
  id:         string
  texto:      string
  esCorrecta: boolean
}

interface Escenario {
  id:             string
  titulo:         string
  contexto:       string
  opciones:       OpcionEscenario[]
  chigiuCorrecto: string
  chigiuError:    string
}

const ESCENARIOS: Escenario[] = [
  {
    id:       'e1',
    titulo:   'Discrepancia en el conteo',
    contexto: 'El peón registró 10 animales ayer, pero vos contaste 11 hoy. Don Esteban necesita un número confiable para el reporte. ¿Qué hacés?',
    opciones: [
      { id: 'e1_a', texto: 'Repito el conteo completo con el peón para confirmar la cifra exacta.', esCorrecta: true  },
      { id: 'e1_b', texto: 'Promedio los dos registros y anoto el número que me parezca más razonable.', esCorrecta: false },
      { id: 'e1_c', texto: 'Asumo el dato del peón y registro 10 — él estuvo más cerca del animal.', esCorrecta: false },
    ],
    chigiuCorrecto: 'decision1_a',
    chigiuError:    'decision1_c',
  },
  {
    id:       'e2',
    titulo:   'Recursos limitados',
    contexto: 'El presupuesto de El Porvenir alcanza para solucionar un solo problema esta semana. ¿Cuál priorizás primero?',
    opciones: [
      { id: 'e2_a', texto: 'El acceso al agua y la alimentación del hato.',       esCorrecta: true  },
      { id: 'e2_b', texto: 'Las reparaciones de cercas y corrales deteriorados.', esCorrecta: false },
      { id: 'e2_c', texto: 'La compra de medicamentos preventivos para el hato.', esCorrecta: false },
    ],
    chigiuCorrecto: 'prioridad_agua',
    chigiuError:    'animales_faltantes',
  },
]

const calcularXP = (intento: number): number =>
  intento === 1 ? 20 : intento === 2 ? 10 : 5

export default function useDecisionesM5(yaCompletado = false) {
  const [escenarioIdx,   setEscenarioIdx]   = useState(yaCompletado ? 1 : 0)
  const [intentos,       setIntentos]       = useState(1)
  const [opcionElegida,  setOpcionElegida]  = useState<string | null>(null)
  const [feedback,       setFeedback]       = useState<'correcto' | 'incorrecto' | null>(
    yaCompletado ? 'correcto' : null
  )
  const [xpPorEscenario, setXpPorEscenario] = useState<[number, number]>(
    yaCompletado ? [20, 20] : [0, 0]
  )
  const [completado,     setCompletado]     = useState(yaCompletado)

  const escenario       = ESCENARIOS[escenarioIdx]
  const xpTotal         = xpPorEscenario[0] + xpPorEscenario[1]
  const totalEscenarios = ESCENARIOS.length

  const elegir = useCallback((opcionId: string) => {
    if (feedback === 'correcto' || completado) return
    const opcion = ESCENARIOS[escenarioIdx].opciones.find(o => o.id === opcionId)
    if (!opcion) return
    setOpcionElegida(opcionId)
    if (opcion.esCorrecta) {
      const xp = calcularXP(intentos)
      setXpPorEscenario(prev => {
        const next: [number, number] = [...prev] as [number, number]
        next[escenarioIdx] = xp
        return next
      })
      setFeedback('correcto')
    } else {
      setIntentos(prev => prev + 1)
      setFeedback('incorrecto')
    }
  }, [feedback, completado, escenarioIdx, intentos])

  const continuar = useCallback(() => {
    if (feedback !== 'correcto') return
    if (escenarioIdx === 0) {
      setEscenarioIdx(1)
      setIntentos(1)
      setFeedback(null)
      setOpcionElegida(null)
    } else {
      setCompletado(true)
    }
  }, [feedback, escenarioIdx])

  const reintentar = useCallback(() => {
    setFeedback(null)
    setOpcionElegida(null)
  }, [])

  return {
    escenario,
    escenarioIdx,
    totalEscenarios,
    opcionElegida,
    feedback,
    xpTotal,
    xpPorEscenario,
    completado,
    elegir,
    continuar,
    reintentar,
  }
}
