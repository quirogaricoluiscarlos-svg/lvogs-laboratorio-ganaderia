import Badge from '../common/Badge.jsx'
import Card from '../common/Card.jsx'

function getEvidenceSummary(evidence) {
  if (!evidence) return 'Sin evidencia registrada.'
  const firstValue = Object.values(evidence).find((value) => typeof value === 'string' && value.length > 0)
  return firstValue ?? 'Evidencia registrada con datos estructurados.'
}

export default function EvidenceViewer({ evidences }) {
  return (
    <div className="evidence-viewer">
      {evidences.map((item) => (
        <Card className="evidence-card" key={item.zoneId}>
          <div className="report-section__header">
            <div>
              <h4>{item.rap}</h4>
              <p>{item.zone}</p>
            </div>
            <Badge tone={item.evidence ? 'success' : 'warning'}>{item.evidence ? 'Entregada' : 'Pendiente'}</Badge>
          </div>
          <p>{getEvidenceSummary(item.evidence)}</p>
          <ul className="metric-list">
            <li className="metric-item">
              <span>Fecha</span>
              <strong>{item.date}</strong>
            </li>
            <li className="metric-item">
              <span>Rubrica</span>
              <strong>{item.rubricTitle}</strong>
            </li>
          </ul>
        </Card>
      ))}
    </div>
  )
}
