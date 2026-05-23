import { useState } from 'react'

const MIN_LEN = 30

export default function useEvidenciaZ3M6(yaCompletado = false) {
  const pre = yaCompletado ? '(informe completado en sesión anterior)' : ''
  const [hallazgos,        setHallazgos]        = useState(pre)
  const [indicadorCritico, setIndicadorCritico] = useState(pre)
  const [tendencia,        setTendencia]        = useState(yaCompletado ? 'deteriorando' : '')
  const [recomendaciones,  setRecomendaciones]  = useState(pre)
  const [enviado,          setEnviado]          = useState(yaCompletado)

  const valido =
    hallazgos.length        >= MIN_LEN &&
    indicadorCritico.length >= MIN_LEN &&
    tendencia               !== ''     &&
    recomendaciones.length  >= MIN_LEN

  const enviar = () => { if (valido) setEnviado(true) }

  return {
    hallazgos, setHallazgos,
    indicadorCritico, setIndicadorCritico,
    tendencia, setTendencia,
    recomendaciones, setRecomendaciones,
    valido, enviado, enviar,
  }
}
