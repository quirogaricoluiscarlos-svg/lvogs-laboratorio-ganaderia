import { useState } from 'react'

const MIN_LEN = 30

export default function useEvidenciaZ2M6(yaCompletado = false) {
  const pre = yaCompletado ? '(plan completado en sesión anterior)' : ''

  const [objetivo,    setObjetivo]    = useState(pre)
  const [acciones,    setAcciones]    = useState(pre)
  const [cronograma,  setCronograma]  = useState(pre)
  const [indicadores, setIndicadores] = useState(pre)
  const [enviado,     setEnviado]     = useState(yaCompletado)

  const valido =
    objetivo.length    >= MIN_LEN &&
    acciones.length    >= MIN_LEN &&
    cronograma.length  >= MIN_LEN &&
    indicadores.length >= MIN_LEN

  const enviar = () => { if (valido) setEnviado(true) }

  return {
    objetivo,    setObjetivo,
    acciones,    setAcciones,
    cronograma,  setCronograma,
    indicadores, setIndicadores,
    valido,
    enviado,
    enviar,
  }
}
