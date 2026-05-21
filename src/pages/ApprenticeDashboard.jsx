import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import Badge from '../components/common/Badge.jsx'
import Card from '../components/common/Card.jsx'
import SyncStatus from '../components/common/SyncStatus.jsx'
import AppLayout from '../components/layout/AppLayout.jsx'
import ChiguiBubble from '../components/chigui/ChiguiBubble.jsx'
import FarmMap from '../components/map/FarmMap.jsx'
import { getCurrentUser, getDemoUserByRole } from '../services/auth.demo.service.js'
import { getUnlockedBadges } from '../services/gamification.service.js'
import { getProgressForUser } from '../services/progress.service.js'

export default function ApprenticeDashboard() {
  const user = getCurrentUser()?.role === 'aprendiz' ? getCurrentUser() : getDemoUserByRole('aprendiz')
  const progress = useMemo(() => getProgressForUser(user.id), [user.id])
  const unlockedBadges = getUnlockedBadges(progress.xp)
  const completedZones = Object.values(progress.zones).filter((zone) => zone.status === 'completada').length
  const generalProgress = Math.round((completedZones / 4) * 100)

  return (
    <AppLayout>
      <section className="page-title">
        <Badge tone="success">Aprendiz</Badge>
        <h1>Hola, {user.name}</h1>
        <p>
          Ficha {user.ficha?.code ?? user.fichaId} - {user.ficha?.program}
        </p>
      </section>
      <SyncStatus />
      <div className="page-grid">
        <FarmMap progress={progress} />
        <div>
          <ChiguiBubble context="bienvenida" />
          <Card>
            <h2>Progreso del aprendiz</h2>
            <ul className="metric-list">
              <li className="metric-item">
                <span>Progreso general</span>
                <strong>{generalProgress}%</strong>
              </li>
              <li className="metric-item">
                <span>XP actual</span>
                <strong>{progress.xp}</strong>
              </li>
              <li className="metric-item">
                <span>Nivel</span>
                <strong>{progress.level}</strong>
              </li>
              <li className="metric-item">
                <span>Ultima actividad</span>
                <strong>{progress.lastActivity}</strong>
              </li>
            </ul>
            <div className="dashboard-actions">
              <Link className="button button--secondary" to="/reporte">
                Ver Plan Integral
              </Link>
            </div>
          </Card>
          <Card>
            <h2>Insignias</h2>
            <ul className="badge-list">
              {unlockedBadges.map((badge) => (
                <li className="metric-item" key={badge.id}>
                  <span>{badge.name}</span>
                  <Badge tone={badge.status === 'unlocked' ? 'success' : 'warning'}>
                    {badge.status === 'unlocked' ? 'Activa' : 'Pendiente'}
                  </Badge>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
