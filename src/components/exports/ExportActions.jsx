import Button from '../common/Button.jsx'
import { exportPlanExcel } from '../../services/exportExcel.service.js'
import { exportPlanPdf } from '../../services/exportPdf.service.js'

export default function ExportActions({ report }) {
  return (
    <div className="export-actions" aria-label="Acciones de exportacion">
      <Button onClick={() => exportPlanPdf(report)}>Exportar PDF</Button>
      <Button variant="secondary" onClick={() => exportPlanExcel(report)}>
        Exportar Excel
      </Button>
      {!report.isComplete && (
        <p>La vista previa puede generarse, pero la version final requiere completar las 4 zonas.</p>
      )}
    </div>
  )
}
