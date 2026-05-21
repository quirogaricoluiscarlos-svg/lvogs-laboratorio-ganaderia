import { useMemo } from 'react'
import Badge from '../components/common/Badge.jsx'
import ExportActions from '../components/exports/ExportActions.jsx'
import ReportPreview from '../components/exports/ReportPreview.jsx'
import AppLayout from '../components/layout/AppLayout.jsx'
import { buildIntegralPlan } from '../services/document.service.js'

export default function ReportPage() {
  const report = useMemo(() => buildIntegralPlan(), [])

  return (
    <AppLayout>
      <section className="page-title">
        <Badge tone="info">Motor documental</Badge>
        <h1>Plan integral de operaciones ganaderas sostenibles</h1>
        <p>
          Vista previa consolidada de evidencias RAP, progreso, insignias y conclusiones
          del recorrido formativo LVOGS.
        </p>
      </section>
      <ExportActions report={report} />
      <ReportPreview report={report} />
    </AppLayout>
  )
}
