import { useState, useEffect } from 'react'
import type { InsigniaId, NivelExperiencia } from '@/types'

// ---- Configuración de insignias ----
export const INSIGNIAS_CONFIG: Record<InsigniaId, {
  nombre: string
  descripcion: string
  icono: string
  xp: number
}> = {
  diagnosticador_agudo:   { nombre: 'Diagnosticador Agudo',  descripcion: 'Completaste el diagnóstico de la finca',         icono: '🔍', xp: 100 },
  planificador_eficiente: { nombre: 'Planificador Eficiente',descripcion: 'Elaboraste un plan sin déficit presupuestal',     icono: '📋', xp: 150 },
  ojo_analitico:          { nombre: 'Ojo Analítico',         descripcion: 'Interpretaste correctamente los indicadores',     icono: '📊', xp: 150 },
  maestro_mejora:         { nombre: 'Maestro de la Mejora',  descripcion: 'Formulaste un plan de mejora viable',             icono: '🔧', xp: 200 },
  guardian_hato:          { nombre: 'Guardián del Hato',     descripcion: 'Mantuviste altos indicadores de bienestar',       icono: '🐄', xp: 50  },
  financista_verde:       { nombre: 'Financista Verde',      descripcion: 'Presupuesto equilibrado y sostenible',            icono: '💚', xp: 50  },
  resiliente:             { nombre: 'Resiliente',            descripcion: 'Superaste 3 eventos adversos',                   icono: '💪', xp: 75  },
  mentor:                 { nombre: 'Mentor',                descripcion: 'Ayudaste a otros aprendices',                    icono: '🤝', xp: 50  },
  ganadero_integral:      { nombre: 'Ganadero Integral',     descripcion: 'Completaste todas las zonas del laboratorio',    icono: '🏆', xp: 100 },
  elite_sostenible:       { nombre: 'Élite Sostenible',      descripcion: 'Puntaje superior a 90/100 en el laboratorio',    icono: '⭐', xp: 150 },
}

// ---- Niveles ----
export const NIVELES: Record<NivelExperiencia, { label: string; min: number; max: number; color: string }> = {
  aprendiz:      { label: 'Aprendiz',      min: 0,   max: 150, color: 'text-lvogs-gris'    },
  tecnico:       { label: 'Técnico',       min: 151, max: 300, color: 'text-lvogs-azul'    },
  profesional:   { label: 'Profesional',   min: 301, max: 450, color: 'text-sena-verde'    },
  especialista:  { label: 'Especialista',  min: 451, max: 550, color: 'text-lvogs-tierra'  },
  gestor_senior: { label: 'Gestor Senior', min: 551, max: 600, color: 'text-yellow-600'    },
}

// ---- Componente: Notificación de XP ganado ----
interface XPToastProps {
  cantidad: number
  motivo: string
  onDone: () => void
}

export function XPToast({ cantidad, motivo, onDone }: XPToastProps) {
  useEffect(() => {
    const t = setTimeout(onDone, 3000)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div className="fixed top-20 right-4 z-50 animate-bounce-xp">
      <div className="bg-yellow-400 text-yellow-900 rounded-xl px-4 py-3
                      shadow-lg flex items-center gap-3">
        <span className="text-2xl">⭐</span>
        <div>
          <p className="font-bold text-lg leading-none">+{cantidad} XP</p>
          <p className="text-xs opacity-80 mt-0.5">{motivo}</p>
        </div>
      </div>
    </div>
  )
}

// ---- Componente: Modal de insignia desbloqueada ----
interface InsigniaModalProps {
  insigniaId: InsigniaId
  onClose: () => void
}

export function InsigniaModal({ insigniaId, onClose }: InsigniaModalProps) {
  const cfg = INSIGNIAS_CONFIG[insigniaId]

  useEffect(() => {
    const t = setTimeout(onClose, 5000)
    return () => clearTimeout(t)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center
                    bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl p-8 max-w-sm w-full mx-4
                      shadow-2xl animate-slide-up text-center">

        {/* Ícono grande */}
        <div className="text-6xl mb-4 animate-bounce-xp">{cfg.icono}</div>

        {/* Badge "Nueva insignia" */}
        <span className="badge badge-verde mb-3">¡Nueva insignia desbloqueada!</span>

        <h3 className="text-xl font-bold text-gray-800 mb-2">{cfg.nombre}</h3>
        <p className="text-sm text-lvogs-gris mb-4">{cfg.descripcion}</p>

        {/* XP ganado */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-2 mb-6">
          <span className="text-yellow-700 font-bold">+{cfg.xp} XP</span>
          <span className="text-yellow-600 text-sm ml-2">ganados</span>
        </div>

        <button
          onClick={onClose}
          className="btn-primary w-full"
        >
          ¡Genial, a seguir! →
        </button>
      </div>
    </div>
  )
}

// ---- Componente: Barra de XP y nivel ----
interface XPBarProps {
  xpTotal: number
  nivel: NivelExperiencia
  compact?: boolean
}

export function XPBar({ xpTotal, nivel, compact = false }: XPBarProps) {
  const cfg       = NIVELES[nivel]
  const rango     = cfg.max - cfg.min
  const progreso  = Math.min(((xpTotal - cfg.min) / rango) * 100, 100)
  const siguiente = Object.values(NIVELES).find(n => n.min > cfg.max)

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <span className="xp-counter">⭐ {xpTotal} XP</span>
        <span className={`text-xs font-medium ${cfg.color}`}>{cfg.label}</span>
      </div>
    )
  }

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-2">
        <div>
          <span className={`font-semibold text-sm ${cfg.color}`}>{cfg.label}</span>
          {siguiente && (
            <span className="text-xs text-lvogs-gris ml-2">
              → {siguiente.label} en {siguiente.min - xpTotal} XP
            </span>
          )}
        </div>
        <span className="xp-counter">⭐ {xpTotal} XP</span>
      </div>

      {/* Barra de progreso */}
      <div className="w-full bg-gray-100 rounded-full h-2">
        <div
          className="bg-sena-verde h-2 rounded-full transition-all duration-500"
          style={{ width: `${progreso}%` }}
        />
      </div>

      <div className="flex justify-between text-xs text-lvogs-gris mt-1">
        <span>{cfg.min}</span>
        <span>{cfg.max}</span>
      </div>
    </div>
  )
}

// ---- Componente: Grid de insignias ----
interface InsigniasGridProps {
  obtenidas: InsigniaId[]
  mostrarTodas?: boolean
}

export function InsigniasGrid({ obtenidas, mostrarTodas = false }: InsigniasGridProps) {
  const todas = Object.entries(INSIGNIAS_CONFIG) as [InsigniaId, typeof INSIGNIAS_CONFIG[InsigniaId]][]
  const lista = mostrarTodas ? todas : todas.filter(([id]) => obtenidas.includes(id))

  if (lista.length === 0) return (
    <p className="text-sm text-lvogs-gris text-center py-4">
      Aún no has desbloqueado insignias. ¡Completa tu primera zona!
    </p>
  )

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {lista.map(([id, cfg]) => {
        const obtenida = obtenidas.includes(id)
        return (
          <div
            key={id}
            className={`card p-3 text-center transition-all duration-200
                        ${obtenida ? '' : 'opacity-40 grayscale'}`}
            title={obtenida ? cfg.descripcion : 'Bloqueada'}
          >
            <div className="text-3xl mb-2">{cfg.icono}</div>
            <p className="text-xs font-medium text-gray-700 leading-tight">{cfg.nombre}</p>
            {obtenida && (
              <span className="badge badge-verde mt-1 text-xs">+{cfg.xp} XP</span>
            )}
            {!obtenida && (
              <span className="text-xs text-lvogs-gris mt-1 block">🔒 Bloqueada</span>
            )}
          </div>
        )
      })}
    </div>
  )
}
