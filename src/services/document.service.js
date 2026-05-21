import badges from '../data/badges.json'
import fichas from '../data/fichas.demo.json'
import { post } from './api.client.js'
import { getCurrentUser, getDemoUserByRole } from './auth.demo.service.js'
import { getProgressForUser } from './progress.service.js'
import { readStorage } from './storage.service.js'

const sectionDefinitions = [
  {
    zoneId: '1',
    title: 'Diagnostico y Linea Base',
    description: 'Caracterizacion inicial, inventario, infraestructura y recursos.',
  },
  {
    zoneId: '2',
    title: 'Planeacion y Programacion',
    description: 'Presupuesto, sanidad, reproduccion, ordenes de trabajo y proveedores.',
  },
  {
    zoneId: '3',
    title: 'Analitica Ganadera',
    description: 'Indicadores, dashboard, tendencias y decisiones basadas en datos.',
  },
  {
    zoneId: '4',
    title: 'Mejoramiento',
    description: 'Causa raiz, correctivos, acciones preventivas y plan final.',
  },
]

function getFallbackUser() {
  return getDemoUserByRole('aprendiz')
}

function getBadgeDetails(progressBadges = []) {
  return progressBadges.map((badgeId) => badges.find((badge) => badge.id === badgeId)).filter(Boolean)
}

function formatEvidence(evidence) {
  if (!evidence) return []
  return Object.entries(evidence)
    .filter(([, value]) => value !== null && value !== undefined && value !== '')
    .map(([key, value]) => ({
      label: key,
      value: typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value),
    }))
}

function buildSections(progress) {
  return sectionDefinitions.map((section) => {
    const zone = progress.zones?.[section.zoneId]
    const evidence = progress.evidences?.[section.zoneId]

    return {
      ...section,
      status: zone?.status ?? 'pendiente',
      complete: zone?.status === 'completada' && Boolean(evidence),
      evidence,
      fields: formatEvidence(evidence),
    }
  })
}

function buildDecisions() {
  return [
    { source: 'Checklist infraestructura', data: readStorage('lvogs.zone1.infrastructure', null) },
    { source: 'Calendario sanitario', data: readStorage('lvogs.zone2.sanitaryCalendar', null) },
    { source: 'Ordenes de trabajo', data: readStorage('lvogs.zone2.workOrders', null) },
    { source: 'Indicadores calculados', data: readStorage('lvogs.zone3.indicators', null) },
    { source: 'Dashboard analitico', data: readStorage('lvogs.zone3.dashboard', null) },
    { source: 'Plan de mejora', data: readStorage('lvogs.zone4.improvementPlan', null) },
  ].filter((item) => item.data)
}

function buildConclusions(sections, progress) {
  const missing = sections.filter((section) => !section.complete)

  if (missing.length) {
    return [
      'El Plan Integral aun esta incompleto porque faltan evidencias por consolidar.',
      `Evidencias pendientes: ${missing.map((section) => section.title).join(', ')}.`,
      'Se recomienda completar todas las zonas antes de generar una version final para presentacion.',
    ]
  }

  return [
    'El aprendiz completo las cuatro zonas RAP y consolido un ciclo integral de diagnostico, planeacion, analitica y mejoramiento.',
    `El progreso registra ${progress.xp} XP, nivel ${progress.level} e insignias asociadas al desempeno formativo.`,
    'El Plan Integral puede presentarse como evidencia academica del rol de gestor de operaciones ganaderas sostenibles.',
  ]
}

export function buildIntegralPlan() {
  const user = getCurrentUser()?.role === 'aprendiz' ? getCurrentUser() : getFallbackUser()
  const progress = getProgressForUser(user.id)
  const ficha = user.ficha ?? fichas.find((item) => item.id === user.fichaId)
  const sections = buildSections(progress)
  const completedSections = sections.filter((section) => section.complete).length
  const completeness = Math.round((completedSections / sections.length) * 100)
  const decisions = buildDecisions()
  const badgeDetails = getBadgeDetails(progress.badges)

  return {
    title: 'Plan Integral de Operaciones Ganaderas Sostenibles',
    generatedAt: new Date().toISOString(),
    user,
    ficha,
    progress,
    sections,
    decisions,
    badges: badgeDetails,
    completeness,
    isComplete: completedSections === sections.length,
    conclusions: buildConclusions(sections, progress),
    technicalNote:
      'Este recurso se desarrolla con fines academicos y toma como referentes generales lineamientos tecnicos y normativos del ICA, FEDEGAN, AGROSAVIA, SENA y Buenas Practicas Ganaderas. La validacion tecnica oficial podra adelantarse en una fase institucional posterior.',
  }
}

export function prepareReportForServer(report = buildIntegralPlan()) {
  return {
    userId: report.user.id,
    title: report.title,
    status: report.isComplete ? 'completo' : 'incompleto',
    payload: report,
    generatedAt: report.generatedAt,
  }
}

export async function sendReportToServer(report = buildIntegralPlan()) {
  return post('/reports', prepareReportForServer(report))
}
