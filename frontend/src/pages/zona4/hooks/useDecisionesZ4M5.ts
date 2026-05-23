import { useState, useCallback } from 'react'

const ESCENARIOS = [
  {
    id: 'e1',
    titulo: 'Acción sin resultado inmediato',
    contexto: 'Llevas 2 meses con el plan sanitario y la mortalidad bajó del 8% al 6%. Aún está por encima de la meta (≤ 3%). ¿Qué hacés?',
    opciones: [
      { id: 'a', texto: 'Abandonás el plan — no está llegando a la meta' },
      { id: 'b', texto: 'Sostenés el plan y ajustás algún protocolo específico del seguimiento' },
      { id: 'c', texto: 'Acelerás todo el plan al mismo tiempo para lograr la meta más rápido' },
    ],
    correcta: 'b', xp: 15,
    chigiuCorrecto: 'negociacion', chigiuError: 'resistencia',
  },
  {
    id: 'e2',
    titulo: 'Don Esteban quiere detener el plan',
    contexto: 'Don Esteban dice que el plan es muy costoso y quiere pausarlo. La mortalidad bajó a 5% y el plan va por buen camino. ¿Cómo respondés?',
    opciones: [
      { id: 'a', texto: 'Aceptás pausar para no generar conflicto con el propietario' },
      { id: 'b', texto: 'Le explicás que hay que esperar más tiempo sin mostrar datos concretos' },
      { id: 'c', texto: 'Le mostrás que la mortalidad redujo pérdidas económicas y que el costo del plan es menor que no actuar' },
    ],
    correcta: 'c', xp: 15,
    chigiuCorrecto: 'negociacion', chigiuError: 'priorizar',
  },
  {
    id: 'e3',
    titulo: 'Problema imprevisto durante la implementación',
    contexto: 'Aparece un brote de garrapatas mientras implementás el plan nutricional. ¿Cómo priorizás?',
    opciones: [
      { id: 'a', texto: 'Detenés el plan nutricional para atender el brote primero' },
      { id: 'b', texto: 'Atendés el brote en paralelo sin detener el plan nutricional — son acciones independientes' },
      { id: 'c', texto: 'Esperás que el brote se resuelva solo — son problemas menores' },
    ],
    correcta: 'b', xp: 20,
    chigiuCorrecto: 'priorizar', chigiuError: 'resistencia',
  },
] as const

type Feedback = 'correcto' | 'incorrecto' | null

export default function useDecisionesZ4M5(yaCompletado = false) {
  const [escenarioIdx,   setEscenarioIdx]   = useState(yaCompletado ? ESCENARIOS.length - 1 : 0)
  const [opcionElegida,  setOpcionElegida]  = useState<string | null>(null)
  const [feedback,       setFeedback]       = useState<Feedback>(null)
  const [xpPorEscenario, setXpPorEscenario] = useState<number[]>([])
  const [completado,     setCompletado]     = useState(yaCompletado)

  const escenario       = ESCENARIOS[Math.min(escenarioIdx, ESCENARIOS.length - 1)]
  const totalEscenarios = ESCENARIOS.length
  const xpTotal         = xpPorEscenario.reduce((s, n) => s + n, 0)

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
