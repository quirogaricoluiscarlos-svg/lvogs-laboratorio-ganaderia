import { useState, useCallback, useMemo } from 'react'

export interface Pregunta {
  id:       string
  texto:    string
  opciones: string[]
  correcta: string
}

const PREGUNTAS: Pregunta[] = [
  // ---- Presupuesto ----
  {
    id: 'q_p1',
    texto: '¿Cuál es el primer paso para construir un presupuesto ganadero?',
    opciones: [
      'Identificar todas las fuentes de ingreso esperadas (venta de leche, carne, animales).',
      'Calcular el margen bruto del período anterior.',
      'Listar los egresos fijos del mes.',
      'Contactar al banco para pedir un préstamo.',
    ],
    correcta: 'Identificar todas las fuentes de ingreso esperadas (venta de leche, carne, animales).',
  },
  {
    id: 'q_p2',
    texto: '¿Qué muestra el margen bruto en un presupuesto?',
    opciones: [
      'El total de los egresos del período.',
      'La diferencia entre ingresos totales y egresos totales del período.',
      'El porcentaje de ganancia sobre cada animal vendido.',
      'El saldo de la cuenta bancaria al cierre del mes.',
    ],
    correcta: 'La diferencia entre ingresos totales y egresos totales del período.',
  },
  {
    id: 'q_p3',
    texto: '¿Qué debe hacerse cuando el presupuesto muestra un déficit?',
    opciones: [
      'Cerrar la finca temporalmente.',
      'Ignorarlo si es pequeño.',
      'Revisar y recortar egresos no esenciales o ajustar los ingresos proyectados.',
      'Vender todos los animales de inmediato.',
    ],
    correcta: 'Revisar y recortar egresos no esenciales o ajustar los ingresos proyectados.',
  },
  // ---- Calendario sanitario ----
  {
    id: 'q_c1',
    texto: '¿Qué actividad sanitaria es obligatoria por normativa y debe incluirse siempre en el calendario?',
    opciones: [
      'La desparasitación mensual.',
      'La vacuna contra la fiebre aftosa.',
      'El suministro de vitaminas trimestrales.',
      'El baño garrapaticida semanal.',
    ],
    correcta: 'La vacuna contra la fiebre aftosa.',
  },
  {
    id: 'q_c2',
    texto: '¿Por qué es importante respetar los períodos de retiro en el calendario sanitario?',
    opciones: [
      'Para ahorrar dinero en medicamentos.',
      'Para evitar residuos de medicamentos en la carne que afecten la salud del consumidor.',
      'Porque los animales crecen más rápido sin medicamentos.',
      'Para cumplir con el horario de la finca.',
    ],
    correcta: 'Para evitar residuos de medicamentos en la carne que afecten la salud del consumidor.',
  },
]

const RESP_CORRECTAS = Object.fromEntries(PREGUNTAS.map(p => [p.id, p.correcta]))
const RESP_INICIALES  = Object.fromEntries(PREGUNTAS.map(p => [p.id, '']))

export default function useCuestionarioZ2M3(yaCompletado = false) {
  const [respuestas, setRespuestas] = useState<Record<string, string>>(
    yaCompletado ? { ...RESP_CORRECTAS } : { ...RESP_INICIALES }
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
