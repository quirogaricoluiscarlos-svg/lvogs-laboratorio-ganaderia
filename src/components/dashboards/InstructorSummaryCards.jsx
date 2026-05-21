import Badge from '../common/Badge.jsx'
import Card from '../common/Card.jsx'

export default function InstructorSummaryCards({ summary }) {
  const cards = [
    { label: 'Aprendices', value: summary.totalLearners },
    { label: 'Progreso promedio', value: `${summary.averageProgress}%` },
    { label: 'Aprendices en riesgo', value: summary.riskLearners },
    { label: 'Evidencias entregadas', value: summary.evidenceCount },
    { label: 'XP promedio', value: summary.averageXp },
  ]

  return (
    <section className="instructor-summary-grid">
      {cards.map((card) => (
        <Card className="summary-card" key={card.label}>
          <span>{card.label}</span>
          <strong>{card.value}</strong>
        </Card>
      ))}
      <Card className="summary-card summary-card--wide">
        <span>Distribucion por zona</span>
        <div className="zone-distribution">
          {summary.zoneDistribution.map((zone) => (
            <Badge tone="info" key={zone.label}>
              {zone.label}: {zone.count}
            </Badge>
          ))}
        </div>
      </Card>
    </section>
  )
}
