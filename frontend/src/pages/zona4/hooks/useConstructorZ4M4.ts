import { useState, useCallback } from 'react'

type CampoId = 'accion' | 'plazo' | 'responsable'

interface CampoConfig {
  opciones: readonly string[]
  correcta: string
}

interface ProblemaConfig {
  id:     string
  titulo: string
  valor:  string
  campos: Record<CampoId, CampoConfig>
}

export const PROBLEMAS_PACA: readonly ProblemaConfig[] = [
  {
    id: 'leche', titulo: 'Baja producción de leche', valor: '4.2 L/vaca/día (meta: ≥ 6)',
    campos: {
      accion: {
        opciones: [
          'Suplementación energética y mineral para vacas en producción',
          'Aumentar el número de ordeños diarios',
          'Cambiar a raza de alta producción láctea',
        ],
        correcta: 'Suplementación energética y mineral para vacas en producción',
      },
      plazo: {
        opciones: ['1–3 meses', '3–6 meses', '6–12 meses'],
        correcta: '3–6 meses',
      },
      responsable: {
        opciones: ['Don Esteban', 'Técnico veterinario', 'Trabajador de campo'],
        correcta: 'Técnico veterinario',
      },
    },
  },
  {
    id: 'mortalidad', titulo: 'Alta tasa de mortalidad', valor: '8% (meta: ≤ 3%)',
    campos: {
      accion: {
        opciones: [
          'Plan sanitario: vacunación + desparasitación + bioseguridad',
          'Reducir la carga animal en los potreros',
          'Mejorar el agua de bebida',
        ],
        correcta: 'Plan sanitario: vacunación + desparasitación + bioseguridad',
      },
      plazo: {
        opciones: ['1–3 meses', '3–6 meses', '6–12 meses'],
        correcta: '1–3 meses',
      },
      responsable: {
        opciones: ['Don Esteban', 'Trabajador de campo', 'Médico veterinario'],
        correcta: 'Médico veterinario',
      },
    },
  },
  {
    id: 'iep', titulo: 'IEP elevado', valor: '420 días (meta: ≤ 365)',
    campos: {
      accion: {
        opciones: [
          'Añadir más toros al hato',
          'Cambiar de raza a una más prolífica',
          'Protocolo de sincronización reproductiva + manejo nutricional posparto',
        ],
        correcta: 'Protocolo de sincronización reproductiva + manejo nutricional posparto',
      },
      plazo: {
        opciones: ['1–3 meses', '3–6 meses', '6–12 meses'],
        correcta: '3–6 meses',
      },
      responsable: {
        opciones: ['Don Esteban', 'Trabajador de campo', 'Técnico veterinario'],
        correcta: 'Técnico veterinario',
      },
    },
  },
]

type Selecciones    = Record<string, Record<CampoId, string | null>>
type FeedbackItem   = Record<CampoId, boolean | null>
type FeedbackState  = Record<string, FeedbackItem | null>

const CAMPOS: CampoId[] = ['accion', 'plazo', 'responsable']

function initSelecciones(yaCompletado: boolean): Selecciones {
  return Object.fromEntries(
    PROBLEMAS_PACA.map(p => [
      p.id,
      yaCompletado
        ? { accion: p.campos.accion.correcta, plazo: p.campos.plazo.correcta, responsable: p.campos.responsable.correcta }
        : { accion: null, plazo: null, responsable: null },
    ])
  )
}

export { CAMPOS }
export type { CampoId }

export default function useConstructorZ4M4(yaCompletado = false) {
  const [selecciones, setSelecciones] = useState<Selecciones>(() => initSelecciones(yaCompletado))
  const [feedback,    setFeedback]    = useState<FeedbackState>(
    Object.fromEntries(PROBLEMAS_PACA.map(p => [p.id, null]))
  )
  const [completado, setCompletado] = useState(yaCompletado)

  const todosSeleccionados = PROBLEMAS_PACA.every(p => {
    const s = selecciones[p.id]
    return s.accion !== null && s.plazo !== null && s.responsable !== null
  })

  const seleccionar = useCallback((problemaId: string, campo: CampoId, valor: string) => {
    if (completado) return
    setSelecciones(prev => ({ ...prev, [problemaId]: { ...prev[problemaId], [campo]: valor } }))
    setFeedback(prev => {
      const fb = prev[problemaId]
      return { ...prev, [problemaId]: fb ? { ...fb, [campo]: null } : null }
    })
  }, [completado])

  const verificar = useCallback(() => {
    const nuevoFeedback: FeedbackState = {}
    let todosCorrecto = true
    PROBLEMAS_PACA.forEach(p => {
      const s = selecciones[p.id]
      const fb: FeedbackItem = {
        accion:      s.accion      === p.campos.accion.correcta,
        plazo:       s.plazo       === p.campos.plazo.correcta,
        responsable: s.responsable === p.campos.responsable.correcta,
      }
      nuevoFeedback[p.id] = fb
      if (!fb.accion || !fb.plazo || !fb.responsable) todosCorrecto = false
    })
    setFeedback(nuevoFeedback)
    if (todosCorrecto) setCompletado(true)
  }, [selecciones])

  return { problemas: PROBLEMAS_PACA, selecciones, feedback, completado, todosSeleccionados, seleccionar, verificar }
}
