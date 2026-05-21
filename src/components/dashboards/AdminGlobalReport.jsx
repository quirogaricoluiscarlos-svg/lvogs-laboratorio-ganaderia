import Badge from '../common/Badge.jsx'
import Card from '../common/Card.jsx'

export default function AdminGlobalReport({ report }) {
  return (
    <section className="admin-global-report">
      <Card>
        <h2>Vista global del sistema</h2>
        <div className="report-meta-grid">
          <span>
            <strong>Usuarios por rol</strong>
            Aprendices {report.roleDistribution.aprendiz}, instructores {report.roleDistribution.instructor},
            administradores {report.roleDistribution.administrador}
          </span>
          <span>
            <strong>Evidencias</strong>
            {report.evidenceCount} evidencias registradas
          </span>
        </div>
      </Card>
      <Card>
        <h3>Aprendices por ficha</h3>
        <div className="zone-distribution">
          {report.learnersByFicha.map((item) => (
            <Badge tone="info" key={item.code}>
              {item.code}: {item.count}
            </Badge>
          ))}
        </div>
      </Card>
      <Card>
        <h3>Progreso y riesgo por ficha</h3>
        <div className="zone-progress-list">
          {report.fichaProgress.map((item) => (
            <div className="zone-progress-item" key={item.code}>
              <span>{item.code}</span>
              <strong>{item.averageProgress}%</strong>
              <small>Riesgo: {item.riskCount}</small>
            </div>
          ))}
        </div>
      </Card>
    </section>
  )
}
