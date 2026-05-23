import { useState, useCallback } from 'react'

export default function useEvidenciaM6(yaCompletado = false) {
  const INIT = yaCompletado ? 'Diagnóstico completado.' : ''

  const [infraestructura,   _setInfraestructura]   = useState(INIT)
  const [recursosNaturales, _setRecursosNaturales] = useState(INIT)
  const [talentHumano,      _setTalentHumano]      = useState(INIT)
  const [conclusiones,      _setConclusiones]      = useState(INIT)
  const [enviado,           setEnviado]            = useState(yaCompletado)

  const valido =
    infraestructura.trim()   !== '' &&
    recursosNaturales.trim() !== '' &&
    talentHumano.trim()      !== '' &&
    conclusiones.trim()      !== ''

  const setInfraestructura = useCallback((val: string) => {
    if (enviado) return
    _setInfraestructura(val)
  }, [enviado])

  const setRecursosNaturales = useCallback((val: string) => {
    if (enviado) return
    _setRecursosNaturales(val)
  }, [enviado])

  const setTalentHumano = useCallback((val: string) => {
    if (enviado) return
    _setTalentHumano(val)
  }, [enviado])

  const setConclusiones = useCallback((val: string) => {
    if (enviado) return
    _setConclusiones(val)
  }, [enviado])

  const enviar = useCallback(() => {
    if (!valido || enviado) return
    setEnviado(true)
  }, [valido, enviado])

  return {
    infraestructura,
    recursosNaturales,
    talentHumano,
    conclusiones,
    valido,
    enviado,
    setInfraestructura,
    setRecursosNaturales,
    setTalentHumano,
    setConclusiones,
    enviar,
  }
}
