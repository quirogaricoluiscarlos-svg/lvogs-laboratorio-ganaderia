import Card from '../common/Card.jsx'

export default function AdminSummaryCards({ summary }) {
  const cards = [
    ['Aprendices activos', summary.activeApprentices],
    ['Instructores activos', summary.activeInstructors],
    ['Administradores', summary.admins],
    ['Total fichas', summary.totalFichas],
    ['Fichas activas', summary.activeFichas],
    ['Fichas inactivas', summary.inactiveFichas],
    ['Progreso global', `${summary.globalProgress}%`],
    ['Usuarios en riesgo', summary.riskUsers],
  ]

  return (
    <section className="admin-summary-grid">
      {cards.map(([label, value]) => (
        <Card className="summary-card" key={label}>
          <span>{label}</span>
          <strong>{value}</strong>
        </Card>
      ))}
    </section>
  )
}
