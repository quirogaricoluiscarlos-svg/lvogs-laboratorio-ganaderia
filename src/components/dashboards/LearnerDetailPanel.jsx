import Badge from '../common/Badge.jsx'
import Card from '../common/Card.jsx'
import EvidenceViewer from '../evidences/EvidenceViewer.jsx'
import RubricViewer from '../evidences/RubricViewer.jsx'
import RiskBadge from './RiskBadge.jsx'

export default function LearnerDetailPanel({ learner }) {
  if (!learner) {
    return (
      <Card>
        <h2>Detalle del aprendiz</h2>
        <p>Selecciona un aprendiz para revisar progreso, evidencias y riesgo academico.</p>
      </Card>
    )
  }

  return (
    <aside className="learner-detail">
      <Card>
        <div className="report-section__header">
          <div>
            <Badge tone="info">{learner.fichaCode}</Badge>
            <h2>{learner.name}</h2>
            <p>Documento {learner.document}</p>
          </div>
          <RiskBadge risk={learner.risk} />
        </div>
        <ul className="metric-list">
          <li className="metric-item">
            <span>Progreso general</span>
            <strong>{learner.generalProgress}%</strong>
          </li>
          <li className="metric-item">
            <span>XP</span>
            <strong>{learner.xp}</strong>
          </li>
          <li className="metric-item">
            <span>Insignias</span>
            <strong>{learner.badges.length}</strong>
          </li>
        </ul>
      </Card>

      <Card>
        <h3>Progreso por zona</h3>
        <div className="zone-progress-list">
          {learner.zoneProgress.map((zone) => (
            <div className="zone-progress-item" key={zone.zoneId}>
              <span>{zone.label}</span>
              <strong>{zone.progress}%</strong>
              <small>{zone.status}</small>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h3>Insignias</h3>
        <div className="report-badge-row">
          {learner.badges.length ? (
            learner.badges.map((badge) => (
              <Badge tone="success" key={badge}>
                {badge}
              </Badge>
            ))
          ) : (
            <span>Sin insignias registradas.</span>
          )}
        </div>
      </Card>

      <Card>
        <h3>Recomendaciones para el instructor</h3>
        <ul className="report-list">
          {learner.recommendations.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Card>

      <section className="report-block">
        <h3>Evidencias RAP</h3>
        <EvidenceViewer evidences={learner.evidences} />
      </section>

      <section className="report-block">
        <h3>Rubricas</h3>
        <RubricViewer learnerId={learner.id} />
      </section>

      <Card>
        <h3>Bitacora de decisiones</h3>
        <ul className="report-list">
          {learner.decisions.length ? (
            learner.decisions.map((decision) => <li key={decision}>{decision}</li>)
          ) : (
            <li>Sin decisiones complementarias registradas en modo demo.</li>
          )}
        </ul>
      </Card>
    </aside>
  )
}
