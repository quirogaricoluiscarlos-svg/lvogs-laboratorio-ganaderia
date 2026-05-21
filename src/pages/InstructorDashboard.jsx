import { useMemo, useState } from 'react'
import Badge from '../components/common/Badge.jsx'
import Button from '../components/common/Button.jsx'
import SyncStatus from '../components/common/SyncStatus.jsx'
import InstructorFilters from '../components/dashboards/InstructorFilters.jsx'
import InstructorSummaryCards from '../components/dashboards/InstructorSummaryCards.jsx'
import LearnerDetailPanel from '../components/dashboards/LearnerDetailPanel.jsx'
import LearnerProgressTable from '../components/dashboards/LearnerProgressTable.jsx'
import AppLayout from '../components/layout/AppLayout.jsx'
import fichas from '../data/fichas.demo.json'
import users from '../data/users.demo.json'
import { getCurrentUser, getDemoUserByRole } from '../services/auth.demo.service.js'
import { exportInstructorFichaExcel } from '../services/exportExcel.service.js'
import { getProgressForUser } from '../services/progress.service.js'

const zoneLabels = {
  1: 'Zona 1',
  2: 'Zona 2',
  3: 'Zona 3',
  4: 'Zona 4',
}

const evidenceLabels = {
  1: { rap: 'RAP 1', zone: 'Zona 1 - Linea Base', rubricTitle: 'Diagnostico y Linea Base' },
  2: { rap: 'RAP 2', zone: 'Zona 2 - Planeacion', rubricTitle: 'Planeacion y Programacion' },
  3: { rap: 'RAP 3', zone: 'Zona 3 - Analitica Ganadera', rubricTitle: 'Analitica Ganadera' },
  4: { rap: 'RAP 4', zone: 'Zona 4 - Mejoramiento', rubricTitle: 'Mejoramiento' },
}

function normalizeProgress(user) {
  return user.demoProgress ?? getProgressForUser(user.id)
}

function getGeneralProgress(progress) {
  const zones = Object.values(progress.zones ?? {})
  if (!zones.length) return 0
  return Math.round(zones.reduce((sum, zone) => sum + (zone.progress ?? 0), 0) / zones.length)
}

function getCurrentZone(progress) {
  const zones = progress.zones ?? {}
  const completed = Object.values(zones).filter((zone) => zone.status === 'completada').length
  if (completed === 4) return 'Completado'
  const activeEntry = Object.entries(zones).find(([, zone]) => zone.status === 'en progreso')
  if (activeEntry) return zoneLabels[activeEntry[0]]
  if (completed === 0) return 'sin iniciar'
  return zoneLabels[String(completed + 1)] ?? 'sin iniciar'
}

function getLearnerStatus(progress) {
  const completed = Object.values(progress.zones ?? {}).filter((zone) => zone.status === 'completada').length
  if (completed === 4) return 'completado'
  if (completed === 0 && getGeneralProgress(progress) === 0) return 'sin iniciar'
  return 'en progreso'
}

function getRisk(user, progress) {
  if (user.riskOverride === 'rojo') return { tone: 'rojo', label: 'Rojo' }
  const generalProgress = getGeneralProgress(progress)
  const lastAccessTime = user.lastAccess ? new Date(user.lastAccess).getTime() : 0
  const inactiveDays = lastAccessTime ? Math.floor((new Date('2026-05-20').getTime() - lastAccessTime) / 86400000) : 99

  if (inactiveDays >= 8 || generalProgress < 15) return { tone: 'rojo', label: 'Rojo' }
  if (inactiveDays >= 4 || generalProgress < 45) return { tone: 'amarillo', label: 'Amarillo' }
  return { tone: 'verde', label: 'Verde' }
}

function getRecommendations(learner) {
  if (learner.risk.tone === 'rojo') {
    return [
      'Contactar al aprendiz y definir un compromiso de avance corto.',
      'Priorizar evidencia pendiente de la zona actual.',
      'Revisar barreras de acceso o comprension del laboratorio.',
    ]
  }

  if (learner.risk.tone === 'amarillo') {
    return [
      'Programar seguimiento preventivo durante la semana.',
      'Revisar calidad de la evidencia antes del cierre RAP.',
    ]
  }

  return ['Mantener seguimiento regular y promover retroalimentacion sobre evidencias avanzadas.']
}

function buildEvidenceList(progress) {
  return [1, 2, 3, 4].map((zoneId) => {
    const evidence = progress.evidences?.[zoneId]
    return {
      zoneId,
      ...evidenceLabels[zoneId],
      evidence,
      date: evidence?.savedAt ?? 'Pendiente',
      status: evidence ? 'Entregada' : 'Pendiente',
    }
  })
}

function buildLearners(assignedFichas) {
  return users
    .filter((user) => user.role === 'aprendiz' && assignedFichas.some((ficha) => ficha.id === user.fichaId))
    .map((user) => {
      const ficha = assignedFichas.find((item) => item.id === user.fichaId)
      const progress = normalizeProgress(user)
      const generalProgress = getGeneralProgress(progress)
      const evidences = buildEvidenceList(progress)
      const learner = {
        ...user,
        fichaCode: ficha?.code ?? user.fichaId,
        fichaName: ficha?.name ?? user.fichaId,
        progress,
        generalProgress,
        currentZone: getCurrentZone(progress),
        status: getLearnerStatus(progress),
        evidenceCount: evidences.filter((item) => item.evidence).length,
        evidences,
        xp: progress.xp ?? user.initialXp ?? 0,
        level: progress.level ?? user.initialLevel ?? 1,
        badges: progress.badges ?? [],
        lastAccess: user.lastAccess ?? progress.lastActivity ?? 'Sin registro',
        zoneProgress: [1, 2, 3, 4].map((zoneId) => ({
          zoneId,
          label: zoneLabels[zoneId],
          status: progress.zones?.[zoneId]?.status ?? 'pendiente',
          progress: progress.zones?.[zoneId]?.progress ?? 0,
        })),
        decisions: [
          progress.lastActivity ? `Ultima actividad: ${progress.lastActivity}` : null,
          progress.evidences ? `Evidencias registradas: ${Object.keys(progress.evidences).length}` : null,
        ].filter(Boolean),
      }
      learner.risk = getRisk(user, progress)
      learner.recommendations = getRecommendations(learner)
      return learner
    })
}

function buildSummary(learners) {
  const totalLearners = learners.length
  const averageProgress = totalLearners
    ? Math.round(learners.reduce((sum, learner) => sum + learner.generalProgress, 0) / totalLearners)
    : 0
  const averageXp = totalLearners ? Math.round(learners.reduce((sum, learner) => sum + learner.xp, 0) / totalLearners) : 0
  const evidenceCount = learners.reduce((sum, learner) => sum + learner.evidenceCount, 0)
  const riskLearners = learners.filter((learner) => learner.risk.tone !== 'verde').length
  const zoneDistribution = ['sin iniciar', 'Zona 1', 'Zona 2', 'Zona 3', 'Zona 4', 'Completado'].map((label) => ({
    label,
    count: learners.filter((learner) => learner.currentZone === label).length,
  }))

  return { totalLearners, averageProgress, averageXp, evidenceCount, riskLearners, zoneDistribution }
}

function matchesXpRange(learner, range) {
  if (range === 'all') return true
  if (range === '1000+') return learner.xp >= 1000
  const [min, max] = range.split('-').map(Number)
  return learner.xp >= min && learner.xp <= max
}

function filterLearners(learners, filters) {
  return learners.filter((learner) => {
    const byFicha = filters.fichaId === 'all' || learner.fichaId === filters.fichaId
    const byZone = filters.zone === 'all' || learner.currentZone === filters.zone
    const byStatus = filters.status === 'all' || learner.status === filters.status
    const byRisk = filters.risk === 'all' || learner.risk.tone === filters.risk
    const byXp = matchesXpRange(learner, filters.xpRange)
    return byFicha && byZone && byStatus && byRisk && byXp
  })
}

export default function InstructorDashboard() {
  const instructor = getCurrentUser()?.role === 'instructor' ? getCurrentUser() : getDemoUserByRole('instructor')
  const assignedFichas = fichas.filter((ficha) => instructor.fichas?.includes(ficha.id) || ficha.instructorId === instructor.id)
  const [filters, setFilters] = useState({
    fichaId: assignedFichas[0]?.id ?? 'all',
    zone: 'all',
    status: 'all',
    risk: 'all',
    xpRange: 'all',
  })

  const learners = useMemo(() => buildLearners(assignedFichas), [assignedFichas])
  const filteredLearners = useMemo(() => filterLearners(learners, filters), [learners, filters])
  const [selectedLearnerId, setSelectedLearnerId] = useState(filteredLearners[0]?.id ?? learners[0]?.id)
  const selectedLearner = filteredLearners.find((learner) => learner.id === selectedLearnerId) ?? filteredLearners[0]
  const selectedFicha = filters.fichaId === 'all' ? null : assignedFichas.find((ficha) => ficha.id === filters.fichaId)
  const summary = buildSummary(filteredLearners)
  const evidenceRows = filteredLearners.flatMap((learner) =>
    learner.evidences.map((evidence) => ({ ...evidence, learnerName: learner.name, summary: evidence.evidence ? 'Evidencia registrada' : 'Sin evidencia' })),
  )

  return (
    <AppLayout>
      <section className="page-title">
        <Badge tone="info">Instructor</Badge>
        <h1>Seguimiento de fichas</h1>
        <p>
          {instructor.name} puede revisar progreso por RAP, evidencias, riesgo academico y exportar el
          seguimiento demo sin acceder a herramientas administrativas.
        </p>
      </section>
      <SyncStatus />

      <InstructorFilters filters={filters} fichas={assignedFichas} onChange={setFilters} />

      <div className="instructor-toolbar">
        <div>
          <strong>Ficha activa</strong>
          <span>{selectedFicha ? `${selectedFicha.code} - ${selectedFicha.program}` : 'Todas las fichas asignadas'}</span>
        </div>
        <Button
          onClick={() =>
            exportInstructorFichaExcel({
              ficha: selectedFicha,
              summary,
              learners: filteredLearners,
              evidences: evidenceRows,
            })
          }
        >
          Exportar ficha
        </Button>
      </div>

      <InstructorSummaryCards summary={summary} />

      <section className="instructor-layout">
        <div className="instructor-main">
          <LearnerProgressTable
            learners={filteredLearners}
            selectedLearnerId={selectedLearner?.id}
            onSelectLearner={setSelectedLearnerId}
          />
        </div>
        <LearnerDetailPanel learner={selectedLearner} />
      </section>
    </AppLayout>
  )
}
