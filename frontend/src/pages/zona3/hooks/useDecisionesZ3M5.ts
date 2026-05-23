import { useState, useCallback } from 'react'

const ESCENARIOS = [
  {
    id: 'e1',
    titulo: 'Mortalidad en descenso',
    contexto: 'Tras 3 meses de mejoras sanitarias, la tasa de mortalidad bajó del 8% al 4%. Aún está por encima de la meta (≤ 3%). ¿Cuál es la interpretación correcta?',
    opciones: [
      { id: 'a', texto: 'El plan falló — seguimos por encima de la meta' },
      { id: 'b', texto: 'Mejora significativa, pero hay que sostener y ajustar el plan sanitario' },
      { id: 'c', texto: 'El indicador ya es aceptable, podemos detener las acciones sanitarias' },
    ],
    correcta: 'b', xp: 15,
    chigiuCorrecto: 'interpretacion_correcta', chigiuError: 'interpretacion_error',
  },
  {
    id: 'e2',
    titulo: 'IEP fuera de rango',
    contexto: 'El Intervalo Entre Partos promedio del hato es de 420 días (meta: ≤ 365). Don Esteban pregunta qué revisar primero.',
    opciones: [
      { id: 'a', texto: 'Aumentar la cantidad de toros en el hato' },
      { id: 'b', texto: 'Cambiar la raza del ganado a una más prolífica' },
      { id: 'c', texto: 'Revisar la condición corporal al parto y el manejo reproductivo' },
    ],
    correcta: 'c', xp: 15,
    chigiuCorrecto: 'reproduccion_correcta', chigiuError: 'reproduccion_error',
  },
  {
    id: 'e3',
    titulo: 'Lectura del tablero completo',
    contexto: 'Al revisar todos los indicadores de El Porvenir, 4 de 6 están en rojo. ¿Cuál es la conclusión analítica correcta?',
    opciones: [
      { id: 'a', texto: 'El hato está en colapso — hay que vender todos los animales' },
      { id: 'b', texto: 'Los indicadores en amarillo ya no requieren atención' },
      { id: 'c', texto: 'La finca tiene problemas sistémicos que requieren un plan integral de mejora' },
    ],
    correcta: 'c', xp: 20,
    chigiuCorrecto: 'diagnostico_sistemico', chigiuError: 'diagnostico_error',
  },
] as const

type Feedback = 'correcto' | 'incorrecto' | null

export default function useDecisionesZ3M5(yaCompletado = false) {
  const [escenarioIdx, setEscenarioIdx] = useState(yaCompletado ? ESCENARIOS.length - 1 : 0)
  const [opcionElegida, setOpcionElegida] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<Feedback>(null)
  const [xpPorEscenario, setXpPorEscenario] = useState<number[]>([])
  const [completado, setCompletado] = useState(yaCompletado)

  const escenario      = ESCENARIOS[Math.min(escenarioIdx, ESCENARIOS.length - 1)]
  const totalEscenarios = ESCENARIOS.length
  const xpTotal        = xpPorEscenario.reduce((s, n) => s + n, 0)

  const elegir = useCallback((opcionId: string) => {
    if (feedback !== null || completado) return
    setOpcionElegida(opcionId)
    setFeedback(opcionId === escenario.correcta ? 'correcto' : 'incorrecto')
  }, [feedback, completado, escenario])

  const continuar = useCallback(() => {
    if (feedback !== 'correcto') return
    setXpPorEscenario(prev => [...prev, escenario.xp])
    if (escenarioIdx >= ESCENARIOS.length - 1) {
      setCompletado(true)
    } else {
      setEscenarioIdx(i => i + 1)
      setOpcionElegida(null)
      setFeedback(null)
    }
  }, [feedback, escenario, escenarioIdx])

  const reintentar = useCallback(() => {
    setOpcionElegida(null)
    setFeedback(null)
  }, [])

  return {
    escenario, escenarioIdx, totalEscenarios,
    opcionElegida, feedback, xpTotal,
    xpPorEscenario: ESCENARIOS.map((_, i) => xpPorEscenario[i] ?? ESCENARIOS[i].xp),
    completado, elegir, continuar, reintentar,
  }
}
