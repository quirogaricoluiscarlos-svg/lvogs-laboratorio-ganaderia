import { useState } from 'react'

const PREGUNTAS = [
  {
    id: 'p1',
    texto: '¿Cuál es el orden correcto del ciclo PHVA?',
    opciones: [
      'Hacer → Planificar → Actuar → Verificar',
      'Planificar → Hacer → Verificar → Actuar',
      'Planificar → Actuar → Verificar → Hacer',
      'Verificar → Planificar → Hacer → Actuar',
    ],
    correcta: 'Planificar → Hacer → Verificar → Actuar',
  },
  {
    id: 'p2',
    texto: 'Una acción correctiva en El Porvenir es:',
    opciones: [
      'Prevenir un problema que aún no ocurrió',
      'Eliminar la causa de un problema ya detectado',
      'Registrar un problema para análisis posterior',
      'Monitorear un indicador en buen estado',
    ],
    correcta: 'Eliminar la causa de un problema ya detectado',
  },
  {
    id: 'p3',
    texto: 'Para mejorar la condición corporal de las vacas, lo primero es:',
    opciones: [
      'Cambiar de raza ganadera',
      'Aumentar el área de pastoreo',
      'Revisar y ajustar la dieta y suplementación',
      'Reducir la carga animal',
    ],
    correcta: 'Revisar y ajustar la dieta y suplementación',
  },
  {
    id: 'p4',
    texto: 'Un Plan de Acción Correctiva (PACA) debe incluir obligatoriamente:',
    opciones: [
      'Solo la acción y el responsable',
      'Problema, causa raíz, acción, responsable y plazo',
      'El presupuesto detallado de cada acción',
      'Un análisis comparativo con otras fincas',
    ],
    correcta: 'Problema, causa raíz, acción, responsable y plazo',
  },
  {
    id: 'p5',
    texto: '¿Cómo se sabe si una acción correctiva funcionó?',
    opciones: [
      'Cuando el propietario está satisfecho',
      'Cuando el costo baja',
      'Cuando el indicador supera la meta establecida',
      'Cuando pasa el tiempo definido en el plan',
    ],
    correcta: 'Cuando el indicador supera la meta establecida',
  },
] as const

const IDS = PREGUNTAS.map(p => p.id)

export default function useCuestionarioZ4M3(yaCompletado = false) {
  const [respuestas, setRespuestas] = useState<Record<string, string>>(
    yaCompletado
      ? Object.fromEntries(PREGUNTAS.map(p => [p.id, p.correcta]))
      : Object.fromEntries(IDS.map(id => [id, '']))
  )
  const [enviado, setEnviado] = useState(yaCompletado)

  const completado = IDS.every(id => respuestas[id] !== '')
  const puntaje    = enviado ? PREGUNTAS.filter(p => respuestas[p.id] === p.correcta).length : 0
  const xpGanado   = puntaje * 3

  const responder = (preguntaId: string, opcion: string) => {
    if (enviado) return
    setRespuestas(prev => ({ ...prev, [preguntaId]: opcion }))
  }

  const enviar = () => { if (completado && !enviado) setEnviado(true) }

  return { preguntas: PREGUNTAS, respuestas, completado, enviado, puntaje, xpGanado, responder, enviar }
}
