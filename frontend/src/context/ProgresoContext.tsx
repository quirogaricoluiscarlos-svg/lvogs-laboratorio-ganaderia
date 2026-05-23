import { createContext, useContext, useState, ReactNode } from 'react'
import type { ProgresoAprendiz, ZonaId, MomentoId, InsigniaId, NivelExperiencia } from '@/types'

interface XPEvent {
  cantidad: number
  motivo: string
}

interface ProgresoContextType {
  progreso: ProgresoAprendiz | null
  xpTotal: number
  nivel: NivelExperiencia
  insignias: InsigniaId[]
  agregarXP: (evento: XPEvent) => void
  desbloquearInsignia: (id: InsigniaId) => void
  completarMomento: (zonaId: ZonaId, momentoId: MomentoId) => void
  ultimoXP: XPEvent | null
  decisionesNarrativas: Partial<Record<MomentoId, string>>
  guardarDecisionNarrativa: (momentoId: MomentoId, valor: string) => void
}

const ProgresoContext = createContext<ProgresoContextType | null>(null)

function calcularNivel(xp: number): NivelExperiencia {
  if (xp <= 150)  return 'aprendiz'
  if (xp <= 300)  return 'tecnico'
  if (xp <= 450)  return 'profesional'
  if (xp <= 550)  return 'especialista'
  return 'gestor_senior'
}

export function ProgresoProvider({ children }: { children: ReactNode }) {
  const [xpTotal, setXpTotal] = useState(0)
  const [insignias, setInsignias] = useState<InsigniaId[]>([])
  const [ultimoXP, setUltimoXP] = useState<XPEvent | null>(null)
  const [decisionesNarrativas, setDecisionesNarrativas] = useState<Partial<Record<MomentoId, string>>>({})
  const [progreso, setProgreso] = useState<ProgresoAprendiz | null>(null)

  const agregarXP = (evento: XPEvent) => {
    setXpTotal(prev => prev + evento.cantidad)
    setUltimoXP(evento)
    setTimeout(() => setUltimoXP(null), 3000)
  }

  const desbloquearInsignia = (id: InsigniaId) => {
    setInsignias(prev => prev.includes(id) ? prev : [...prev, id])
  }

  const completarMomento = (zonaId: ZonaId, momentoId: MomentoId) => {
    setProgreso(prev => {
      if (!prev) return prev
      return {
        ...prev,
        zonas: {
          ...prev.zonas,
          [zonaId]: {
            ...prev.zonas[zonaId],
            momentosCompletados: [
              ...prev.zonas[zonaId].momentosCompletados,
              momentoId
            ]
          }
        }
      }
    })
  }

  const guardarDecisionNarrativa = (momentoId: MomentoId, valor: string) => {
    setDecisionesNarrativas(prev => ({ ...prev, [momentoId]: valor }))
  }

  return (
    <ProgresoContext.Provider value={{
      progreso,
      xpTotal,
      nivel: calcularNivel(xpTotal),
      insignias,
      agregarXP,
      desbloquearInsignia,
      completarMomento,
      ultimoXP,
      decisionesNarrativas,
      guardarDecisionNarrativa,
    }}>
      {children}
    </ProgresoContext.Provider>
  )
}

export function useProgreso() {
  const ctx = useContext(ProgresoContext)
  if (!ctx) throw new Error('useProgreso debe usarse dentro de ProgresoProvider')
  return ctx
}
