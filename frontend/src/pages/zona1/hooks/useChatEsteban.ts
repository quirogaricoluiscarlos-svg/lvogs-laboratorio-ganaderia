import { useState, useEffect, useCallback, useRef } from 'react'

export type FaseChat = 'bloqueado' | 'intro' | 'ronda1' | 'espera' | 'ronda2' | 'completado'

export interface MensajeChat {
  id: string
  autor: 'esteban' | 'aprendiz'
  texto: string
}

export interface OpcionChat {
  id: string
  texto: string
}

// ---- Script completo ----
const SCRIPT_INTRO = [
  'Buenas… me alegra que hayas venido. Soy Esteban Ríos, dueño de El Porvenir.',
  'La finca está pasando por un momento difícil. El ganado está flaco, la producción bajó, y el banco me está apretando.',
]

const OPCIONES_RONDA1: OpcionChat[] = [
  { id: 'r1_a', texto: 'Don Esteban, cuente conmigo.' },
  { id: 'r1_b', texto: '¿Cuánto tiempo tenemos?' },
]

const RESPUESTA_R1: Record<string, string> = {
  r1_a: 'Eso es lo que necesitaba escuchar.',
  r1_b: 'Poco. Por eso necesito alguien que entienda esto rápido.',
}

const SCRIPT_ESPERA = [
  'Lo que más me preocupa es que no sé bien qué está fallando. Necesito alguien que me ayude a ver la finca con ojos frescos.',
  'Pero antes de empezar… ¿cómo prefiere trabajar usted?',
]

const OPCIONES_RONDA2: OpcionChat[] = [
  { id: 'r2_a', texto: 'Primero observo todo sin tocar nada, luego hablo.' },
  { id: 'r2_b', texto: 'Me gusta preguntar a todos desde el primer día.' },
]

const DECISION_MAP: Record<string, string> = {
  r2_a: 'observador',
  r2_b: 'comunicador',
}

const MENSAJE_FINAL = 'Bien. Entonces empecemos. La finca lo espera.'

// ---- Hook ----
export default function useChatEsteban(videoIniciado: boolean) {
  const [mensajes, setMensajes]               = useState<MensajeChat[]>([])
  const [fase, setFase]                       = useState<FaseChat>('bloqueado')
  const [opcionesActuales, setOpcionesActuales] = useState<OpcionChat[] | null>(null)
  const [eleccionFinal, setEleccionFinal]     = useState<string | null>(null)
  const [escribiendo, setEscribiendo]         = useState(false)
  const procesandoRef                         = useRef(false)
  const msgCounterRef                         = useRef(0)
  const nextId = () => String(++msgCounterRef.current)

  const enviarSecuencial = useCallback(async (textos: string[], onComplete: () => void) => {
    if (procesandoRef.current) return
    procesandoRef.current = true
    setEscribiendo(true)

    for (let i = 0; i < textos.length; i++) {
      if (i > 0) await new Promise<void>(r => setTimeout(r, 800))
      const texto = textos[i]
      setMensajes(prev => [...prev, {
        id: nextId(),
        autor: 'esteban',
        texto,
      }])
    }

    setEscribiendo(false)
    procesandoRef.current = false
    setTimeout(onComplete, 400)
    // deps vacíos: setMensajes y state setters son referencias estables en React
  }, [])

  // Desbloquear al iniciar video
  useEffect(() => {
    if (videoIniciado && fase === 'bloqueado') {
      setFase('intro')
      enviarSecuencial(SCRIPT_INTRO, () => {
        setFase('ronda1')
        setOpcionesActuales(OPCIONES_RONDA1)
      })
    }
  }, [videoIniciado, fase, enviarSecuencial])

  const handleEleccion = useCallback((opcionId: string) => {
    if (fase === 'ronda1') {
      const opcion = OPCIONES_RONDA1.find(o => o.id === opcionId)
      if (!opcion) return
      setOpcionesActuales(null)
      setMensajes(prev => [...prev, { id: nextId(), autor: 'aprendiz', texto: opcion.texto }])
      setFase('espera')
      enviarSecuencial([RESPUESTA_R1[opcionId], ...SCRIPT_ESPERA], () => {
        setFase('ronda2')
        setOpcionesActuales(OPCIONES_RONDA2)
      })
    } else if (fase === 'ronda2') {
      const opcion = OPCIONES_RONDA2.find(o => o.id === opcionId)
      if (!opcion) return
      setOpcionesActuales(null)
      setMensajes(prev => [...prev, { id: nextId(), autor: 'aprendiz', texto: opcion.texto }])
      const decision = DECISION_MAP[opcionId]
      if (!decision) return
      setEleccionFinal(decision)
      enviarSecuencial([MENSAJE_FINAL], () => setFase('completado'))
    }
  }, [fase, enviarSecuencial])

  return { mensajes, fase, opcionesActuales, handleEleccion, eleccionFinal, escribiendo }
}
