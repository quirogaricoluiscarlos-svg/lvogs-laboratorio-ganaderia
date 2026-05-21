import Badge from '../common/Badge.jsx'
import Card from '../common/Card.jsx'
import ChiguiBubble from '../chigui/ChiguiBubble.jsx'
import ReportSection from './ReportSection.jsx'

export default function ReportPreview({ report }) {
  const missingSections = report.sections.filter((section) => !section.complete)

  return (
    <div className="report-preview">
      <Card className="report-cover">
        <Badge tone={report.isComplete ? 'success' : 'warning'}>
          {report.isComplete ? 'Plan Integral listo para exportar.' : 'Plan Integral incompleto'}
        </Badge>
        <h2>{report.title}</h2>
        <p>Portada institucional LVOGS/SENA para evidencia final del aprendiz.</p>
        <div className="report-meta-grid">
          <span>
            <strong>Aprendiz</strong>
            {report.user.name}
          </span>
          <span>
            <strong>Ficha</strong>
            {report.ficha?.code ?? report.user.fichaId ?? 'Sin ficha'}
          </span>
          <span>
            <strong>Progreso</strong>
            {report.completeness}%
          </span>
          <span>
            <strong>XP / nivel</strong>
            {report.progress.xp} XP / Nivel {report.progress.level}
          </span>
        </div>
      </Card>

      <ChiguiBubble context={report.isComplete ? 'logro' : 'avance'} />

      {!report.isComplete && (
        <div className="alert-panel" role="status">
          <strong>El Plan Integral aún está incompleto.</strong>
          <span>Completa todas las zonas para exportar la versión final.</span>
          <small>Faltan: {missingSections.map((section) => section.title).join(', ')}.</small>
        </div>
      )}

      {report.isComplete && (
        <div className="alert-panel alert-panel--success" role="status">
          <strong>Plan Integral listo para exportar.</strong>
          <span>Las cuatro evidencias RAP estan disponibles para consolidacion final.</span>
        </div>
      )}

      <section className="report-block">
        <h2>Introduccion</h2>
        <p>
          Este documento consolida el recorrido formativo del aprendiz en las zonas de diagnostico,
          planeacion, analitica y mejoramiento de la finca modelo El Porvenir.
        </p>
      </section>

      <section className="report-block">
        <h2>Secciones del Plan Integral</h2>
        <div className="report-section-grid">
          {report.sections.map((section) => (
            <ReportSection section={section} key={section.zoneId} />
          ))}
        </div>
      </section>

      <section className="report-block">
        <h2>Resumen de gamificacion</h2>
        <div className="report-badge-row">
          {report.badges.length ? (
            report.badges.map((badge) => (
              <Badge tone="success" key={badge.id}>
                {badge.name}
              </Badge>
            ))
          ) : (
            <span>Sin insignias registradas.</span>
          )}
        </div>
      </section>

      <section className="report-block">
        <h2>Conclusiones automaticas</h2>
        <ul className="report-list">
          {report.conclusions.map((conclusion) => (
            <li key={conclusion}>{conclusion}</li>
          ))}
        </ul>
      </section>

      <section className="technical-note">
        <h2>Nota de referente tecnico</h2>
        <p>{report.technicalNote}</p>
      </section>

      <section className="report-block">
        <h2>Anexos</h2>
        <p>
          Se registran {report.decisions.length} fuentes complementarias entre simuladores,
          calendarios, ordenes, tableros y planes guardados localmente.
        </p>
      </section>
    </div>
  )
}
