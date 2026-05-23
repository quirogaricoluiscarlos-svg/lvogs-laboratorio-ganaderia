import { useState, useCallback, useMemo } from 'react'

export interface Pregunta {
  id:       string
  texto:    string
  opciones: string[]
  correcta: string
  nota?:    string
}

const PREGUNTAS: Pregunta[] = [
  {
    id: 'q1',
    texto: '¿Cómo se clasifica una hembra adulta que tiene ternero al pie y está lactando?',
    opciones: ['Vaca horra', 'Vaca parida', 'Novilla de vientre', 'Ternera'],
    correcta: 'Vaca parida',
  },
  {
    id: 'q2',
    texto: '¿Cuál es la categoría de una hembra adulta que NO está lactando ni gestando actualmente?',
    opciones: ['Vaca parida', 'Ternera', 'Vaca horra', 'Novilla de vientre'],
    correcta: 'Vaca horra',
  },
  {
    id: 'q3',
    texto: 'Una hembra joven que aún no ha tenido su primer parto y está destinada a reproducción se llama:',
    opciones: ['Ternera', 'Vaca horra', 'Toro', 'Novilla de vientre'],
    correcta: 'Novilla de vientre',
  },
  {
    id: 'q4',
    texto: '¿Qué diferencia principal tiene un Toro frente a un Novillo de ceba?',
    opciones: [
      'El toro es más pesado',
      'El toro es reproductor (entero); el novillo va a ceba',
      'El novillo tiene cuernos y el toro no',
      'No hay diferencia, son la misma categoría',
    ],
    correcta: 'El toro es reproductor (entero); el novillo va a ceba',
  },
  {
    id: 'q5',
    texto: 'Don Esteban describe a uno de sus animales: "Hembra adulta, sin ternero al pie, lleva 8 meses vacía." ¿Cuál es su categoría?',
    opciones: ['Ternera', 'Novilla de vientre', 'Vaca parida', 'Vaca horra'],
    correcta: 'Vaca horra',
    nota: 'Este animal lo viste en El Porvenir durante el recorrido.',
  },
]

const RESPUESTAS_CORRECTAS = Object.fromEntries(PREGUNTAS.map(p => [p.id, p.correcta]))
const RESPUESTAS_INICIALES  = Object.fromEntries(PREGUNTAS.map(p => [p.id, '']))

export default function useCuestionarioM3(yaCompletado = false) {
  const [respuestas, setRespuestas] = useState<Record<string, string>>(
    yaCompletado ? { ...RESPUESTAS_CORRECTAS } : { ...RESPUESTAS_INICIALES }
  )
  const [enviado, setEnviado] = useState(yaCompletado)

  const completado = Object.values(respuestas).every(r => r !== '')

  const puntaje = useMemo(() => {
    if (!enviado) return 0
    return PREGUNTAS.filter(p => respuestas[p.id] === p.correcta).length
  }, [enviado, respuestas])

  const xpGanado = 10 + puntaje * 2

  const responder = useCallback((qId: string, opcion: string) => {
    if (enviado) return
    setRespuestas(prev => ({ ...prev, [qId]: opcion }))
  }, [enviado])

  const enviar = useCallback(() => {
    if (!completado || enviado) return
    setEnviado(true)
  }, [completado, enviado])

  return {
    preguntas:  PREGUNTAS,
    respuestas,
    completado,
    enviado,
    puntaje,
    xpGanado,
    responder,
    enviar,
  }
}
