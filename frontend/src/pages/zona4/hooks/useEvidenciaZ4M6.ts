import { useState } from 'react'

const MIN_LEN = 30

export default function useEvidenciaZ4M6(yaCompletado = false) {
  const pre = yaCompletado ? '(plan completado en sesión anterior)' : ''
  const [problemaPriorizado, setProblemaPriorizado] = useState(pre)
  const [acciones,           setAcciones]           = useState(pre)
  const [indicadores,        setIndicadores]        = useState(pre)
  const [compromisos,        setCompromisos]        = useState(pre)
  const [enviado,            setEnviado]            = useState(yaCompletado)

  const valido =
    problemaPriorizado.length >= MIN_LEN &&
    acciones.length           >= MIN_LEN &&
    indicadores.length        >= MIN_LEN &&
    compromisos.length        >= MIN_LEN

  const enviar = () => { if (valido) setEnviado(true) }

  return {
    problemaPriorizado, setProblemaPriorizado,
    acciones,           setAcciones,
    indicadores,        setIndicadores,
    compromisos,        setCompromisos,
    valido, enviado, enviar,
  }
}
