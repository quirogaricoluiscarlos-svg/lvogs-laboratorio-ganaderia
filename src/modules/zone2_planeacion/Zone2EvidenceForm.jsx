import { useState } from 'react'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { rubricLevels, rubricRap2 } from './zone2.data.js'

const initialEvidence = {
  budgetSummary: '',
  sanitaryPlan: '',
  reproductivePlan: '',
  workPriorities: '',
  supplierJustification: '',
}

export default function Zone2EvidenceForm({ onComplete, completed }) {
  const [evidence, setEvidence] = useState(initialEvidence)
  const [saved, setSaved] = useState(false)

  function updateField(field, value) {
    setEvidence((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onComplete(evidence)
    setSaved(true)
  }

  return (
    <div className="zone1-stack">
      <Card as="section" className="zone1-card">
        <Badge tone="success">Evidencia RAP 2</Badge>
        <h3>Plan operativo de produccion</h3>
        <form className="evidence-form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="budgetSummary">Resumen del presupuesto</label>
            <textarea id="budgetSummary" rows="3" value={evidence.budgetSummary} onChange={(event) => updateField('budgetSummary', event.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="sanitaryPlan">Plan sanitario</label>
            <textarea id="sanitaryPlan" rows="3" value={evidence.sanitaryPlan} onChange={(event) => updateField('sanitaryPlan', event.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="reproductivePlan">Plan reproductivo</label>
            <textarea id="reproductivePlan" rows="3" value={evidence.reproductivePlan} onChange={(event) => updateField('reproductivePlan', event.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="workPriorities">Ordenes de trabajo priorizadas</label>
            <textarea id="workPriorities" rows="3" value={evidence.workPriorities} onChange={(event) => updateField('workPriorities', event.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="supplierJustification">Justificacion de proveedores</label>
            <textarea id="supplierJustification" rows="3" value={evidence.supplierJustification} onChange={(event) => updateField('supplierJustification', event.target.value)} required />
          </div>
          <Button type="submit">Guardar evidencia y completar Zona 2</Button>
        </form>
        {saved || completed ? (
          <ChiguiBubble
            context="logro"
            message="Tu plan ya convierte la linea base en acciones. Ahora podras analizar indicadores."
          />
        ) : null}
      </Card>
      <Card as="section" className="zone1-card">
        <Badge tone="info">Rubrica RAP 2</Badge>
        <h3>Criterios de valoracion</h3>
        <div className="responsive-table" role="region" aria-label="Rubrica RAP 2">
          <table>
            <thead>
              <tr>
                <th>Criterio</th>
                {rubricLevels.map((level) => (
                  <th key={level}>{level}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rubricRap2.map((criterion) => (
                <tr key={criterion}>
                  <td>{criterion}</td>
                  {rubricLevels.map((level) => (
                    <td key={level}>Descriptor {level}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
