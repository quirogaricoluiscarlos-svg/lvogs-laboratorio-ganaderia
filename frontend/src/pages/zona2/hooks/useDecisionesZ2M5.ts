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
    id: 'e1', titulo: 'Alimentación sostenible',
    contexto: 'El hato necesita más alimento pero el presupuesto es ajustado. ¿Cuál es la mejor estrategia a largo plazo?',
    opciones: [
      { id: 'e1_a', texto: 'Comprar concentrado comercial todos los meses.',                                                              esCorrecta: false },
      { id: 'e1_b', texto: 'Sembrar pasto de corte — requiere inversión inicial pero reduce costos desde el mes 2.',                      esCorrecta: true  },
      { id: 'e1_c', texto: 'Reducir el número de animales para bajar los costos de alimentación.',                                        esCorrecta: false },
    ],
    chigiuCorrecto: 'alza_sostenible',
    chigiuError:    'alza_sostenible',
  },
  {
    id: 'e2', titulo: 'Déficit presupuestal',
    contexto: 'El presupuesto del mes muestra un déficit de $500.000. Don Esteban necesita una decisión rápida.',
    opciones: [
      { id: 'e2_a', texto: 'Pedir un préstamo de corto plazo para cubrir el déficit.',                                                   esCorrecta: false },
      { id: 'e2_b', texto: 'Revisar los egresos y recortar lo no esencial (mantenimiento puede esperar).',                               esCorrecta: true  },
      { id: 'e2_c', texto: 'Vender un novillo de inmediato aunque no esté en peso óptimo.',                                              esCorrecta: false },
    ],
    chigiuCorrecto: 'alza_sostenible',
    chigiuError:    'alza_sostenible',
  },
  {
    id: 'e3', titulo: 'Timing de comercialización',
    contexto: 'Los novillos están listos pero el precio del mercado está bajo hoy. ¿Qué hacés?',
    opciones: [
      { id: 'e3_a', texto: 'Venderlos ahora para recuperar la inversión lo antes posible.',                                               esCorrecta: false },
      { id: 'e3_b', texto: 'Esperar 3-4 semanas monitoreando el mercado — el costo de mantenerlos es menor que la pérdida por precio bajo.', esCorrecta: true },
      { id: 'e3_c', texto: 'Sacrificarlos para venta directa sin intermediario.',                                                         esCorrecta: false },
    ],
    chigiuCorrecto: 'alza_sostenible',
    chigiuError:    'alza_sostenible',
  },
]

const calcularXP = (intento: number): number =>
  intento === 1 ? 20 : intento === 2 ? 10 : 5

export default function useDecisionesZ2M5(yaCompletado = false) {
  const [escenarioIdx,   setEscenarioIdx]   = useState(yaCompletado ? 2 : 0)
  const [intentos,       setIntentos]       = useState(1)
  const [opcionElegida,  setOpcionElegida]  = useState<string | null>(null)
  const [feedback,       setFeedback]       = useState<'correcto' | 'incorrecto' | null>(
    yaCompletado ? 'correcto' : null
  )
  const [xpPorEscenario, setXpPorEscenario] = useState<[number, number, number]>(
    yaCompletado ? [20, 20, 20] : [0, 0, 0]
  )
  const [completado,     setCompletado]     = useState(yaCompletado)

  const escenario       = ESCENARIOS[escenarioIdx]
  const xpTotal         = xpPorEscenario[0] + xpPorEscenario[1] + xpPorEscenario[2]
  const totalEscenarios = ESCENARIOS.length

  const elegir = useCallback((opcionId: string) => {
    if (feedback === 'correcto' || completado) return
    const opcion = ESCENARIOS[escenarioIdx].opciones.find(o => o.id === opcionId)
    if (!opcion) return
    setOpcionElegida(opcionId)
    if (opcion.esCorrecta) {
      const xp = calcularXP(intentos)
      setXpPorEscenario(prev => {
        const next: [number, number, number] = [...prev] as [number, number, number]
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
    if (escenarioIdx < 2) {
      setEscenarioIdx(prev => prev + 1)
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
