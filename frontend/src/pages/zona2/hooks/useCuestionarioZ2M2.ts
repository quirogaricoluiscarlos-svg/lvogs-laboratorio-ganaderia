import { useState, useCallback } from 'react'

export interface PreguntaEje {
  id:       string
  eje:      string
  emoji:    string
  texto:    string
  opciones: string[]
  correcta: string
}

const PREGUNTAS: PreguntaEje[] = [
  {
    id: 'q_sanidad', eje: 'Sanidad', emoji: '🏥',
    texto: '¿Cuál es el objetivo principal del eje Sanidad en un plan ganadero?',
    opciones: [
      'Prevenir enfermedades y mantener el hato sano mediante vacunaciones y controles periódicos.',
      'Aumentar la producción de leche y carne en el menor tiempo posible.',
      'Gestionar la venta de animales en el mejor momento del mercado.',
      'Controlar el ciclo reproductivo del hato.',
    ],
    correcta: 'Prevenir enfermedades y mantener el hato sano mediante vacunaciones y controles periódicos.',
  },
  {
    id: 'q_alim', eje: 'Alimentación', emoji: '🌿',
    texto: '¿Qué planifica el eje Alimentación?',
    opciones: [
      'La frecuencia de vacunación anual del hato.',
      'El manejo de pasturas, suplementación y acceso al agua para garantizar la nutrición del hato.',
      'El registro de nacimientos y muertes del hato.',
      'Los canales de comercialización de la producción.',
    ],
    correcta: 'El manejo de pasturas, suplementación y acceso al agua para garantizar la nutrición del hato.',
  },
  {
    id: 'q_repro', eje: 'Reproducción', emoji: '🐄',
    texto: '¿Cuál es el indicador clave del eje Reproducción?',
    opciones: [
      'El precio de venta de los animales por kilogramo.',
      'La tasa de mortalidad del hato.',
      'El porcentaje de natalidad y el intervalo entre partos.',
      'La cantidad de suplemento alimenticio consumido.',
    ],
    correcta: 'El porcentaje de natalidad y el intervalo entre partos.',
  },
  {
    id: 'q_comerc', eje: 'Comercialización', emoji: '💰',
    texto: '¿Qué ayuda a decidir el eje Comercialización?',
    opciones: [
      'Cuándo y cómo vender la producción para maximizar el ingreso de la finca.',
      'Qué vacunas aplicar en cada etapa del año.',
      'Cuánto pasto sembrar por potrero.',
      'Cuál es la condición corporal ideal del hato.',
    ],
    correcta: 'Cuándo y cómo vender la producción para maximizar el ingreso de la finca.',
  },
]

type FeedbackItem = 'correcto' | 'incorrecto' | 'pendiente'

const IDS = PREGUNTAS.map(p => p.id)

export default function useCuestionarioZ2M2(yaCompletado = false) {
  const [respuestas, setRespuestas] = useState<Record<string, string>>(
    yaCompletado
      ? Object.fromEntries(PREGUNTAS.map(p => [p.id, p.correcta]))
      : Object.fromEntries(IDS.map(id => [id, '']))
  )
  const [feedback, setFeedback] = useState<Record<string, FeedbackItem>>(
    yaCompletado
      ? Object.fromEntries(IDS.map(id => [id, 'correcto' as FeedbackItem]))
      : Object.fromEntries(IDS.map(id => [id, 'pendiente' as FeedbackItem]))
  )
  const [completado, setCompletado] = useState(yaCompletado)

  const puntaje  = Object.values(feedback).filter(f => f === 'correcto').length
  const xpGanado = 10 + puntaje * 2

  const canVerify = !completado &&
    PREGUNTAS.every(p => feedback[p.id] === 'correcto' || respuestas[p.id] !== '')

  const responder = useCallback((qId: string, opcion: string) => {
    setRespuestas(prev => ({ ...prev, [qId]: opcion }))
    setFeedback(prev => ({ ...prev, [qId]: 'pendiente' }))
  }, [])

  const verificar = useCallback(() => {
    setFeedback(prev => {
      const next = { ...prev }
      PREGUNTAS.forEach(p => {
        if (next[p.id] === 'correcto') return
        next[p.id] = respuestas[p.id] === p.correcta ? 'correcto' : 'incorrecto'
      })
      if (Object.values(next).every(f => f === 'correcto')) {
        setCompletado(true)
      }
      return next
    })
  }, [respuestas])

  return {
    preguntas:  PREGUNTAS,
    respuestas,
    feedback,
    completado,
    canVerify,
    puntaje,
    xpGanado,
    responder,
    verificar,
  }
}
