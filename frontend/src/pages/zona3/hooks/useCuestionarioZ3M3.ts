import { useState } from 'react'

const PREGUNTAS = [
  {
    id: 'p1',
    texto: '¿Qué mide el Intervalo Entre Partos (IEP)?',
    opciones: [
      'El tiempo entre el parto y el primer celo',
      'El tiempo entre dos partos consecutivos de una misma vaca',
      'El número de partos por año en el hato',
      'La duración de la gestación bovina',
    ],
    correcta: 'El tiempo entre dos partos consecutivos de una misma vaca',
  },
  {
    id: 'p2',
    texto: 'Una tasa de natalidad del 62% en El Porvenir indica:',
    opciones: [
      'Que el 62% de las vacas están preñadas',
      'Que de cada 100 vacas, solo 62 parieron en el año',
      'Que el hato creció un 62% respecto al año anterior',
      'Que el 62% de los animales son hembras reproductoras',
    ],
    correcta: 'Que de cada 100 vacas, solo 62 parieron en el año',
  },
  {
    id: 'p3',
    texto: '¿Cuál de estos indicadores refleja mejor la eficiencia alimentaria del hato?',
    opciones: [
      'Tasa de mortalidad',
      'Intervalo entre partos',
      'Ganancia diaria de peso',
      'Tasa de natalidad',
    ],
    correcta: 'Ganancia diaria de peso',
  },
  {
    id: 'p4',
    texto: 'Una condición corporal de 2.4/5 en vacas de El Porvenir significa:',
    opciones: [
      'Estado nutricional óptimo para la producción',
      'Déficit nutricional que afecta reproducción y producción',
      'Exceso de grasa que reduce la fertilidad',
      'Condición aceptable para ganado de ceba',
    ],
    correcta: 'Déficit nutricional que afecta reproducción y producción',
  },
  {
    id: 'p5',
    texto: 'Para mejorar la producción de leche de 4.2 a 6 L/vaca/día, la primera acción técnica sería:',
    opciones: [
      'Aumentar el número de vacas en ordeño',
      'Mejorar la nutrición y condición corporal del hato',
      'Cambiar la raza del ganado',
      'Ampliar los potreros disponibles',
    ],
    correcta: 'Mejorar la nutrición y condición corporal del hato',
  },
] as const

const IDS = PREGUNTAS.map(p => p.id)
const RESPUESTAS_INICIALES = Object.fromEntries(IDS.map(id => [id, '']))

export default function useCuestionarioZ3M3(yaCompletado = false) {
  const [respuestas, setRespuestas] = useState<Record<string, string>>(
    yaCompletado
      ? Object.fromEntries(PREGUNTAS.map(p => [p.id, p.correcta]))
      : { ...RESPUESTAS_INICIALES }
  )
  const [enviado, setEnviado] = useState(yaCompletado)

  const completado = IDS.every(id => respuestas[id] !== '')

  const puntaje = enviado
    ? PREGUNTAS.filter(p => respuestas[p.id] === p.correcta).length
    : 0

  const xpGanado = puntaje * 3

  const responder = (preguntaId: string, opcion: string) => {
    if (enviado) return
    setRespuestas(prev => ({ ...prev, [preguntaId]: opcion }))
  }

  const enviar = () => {
    if (completado && !enviado) setEnviado(true)
  }

  return { preguntas: PREGUNTAS, respuestas, completado, enviado, puntaje, xpGanado, responder, enviar }
}
