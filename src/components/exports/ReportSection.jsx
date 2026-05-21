import Badge from '../common/Badge.jsx'
import Card from '../common/Card.jsx'

function formatLabel(label) {
  return String(label)
    .replace(/([A-Z])/g, ' $1')
    .replace(/_/g, ' ')
    .replace(/^./, (value) => value.toUpperCase())
}

export default function ReportSection({ section }) {
  return (
    <Card className="report-section">
      <div className="report-section__header">
        <div>
          <h3>{section.title}</h3>
          <p>{section.description}</p>
        </div>
        <Badge tone={section.complete ? 'success' : 'warning'}>
          {section.complete ? 'Completa' : 'Pendiente'}
        </Badge>
      </div>

      {section.fields.length ? (
        <dl className="report-fields">
          {section.fields.slice(0, 8).map((field) => (
            <div className="report-field" key={field.label}>
              <dt>{formatLabel(field.label)}</dt>
              <dd>{field.value}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="report-empty">Aun no hay evidencia registrada para esta seccion.</p>
      )}
    </Card>
  )
}
