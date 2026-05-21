import { useState } from 'react'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { rubricLevels, rubricRap1 } from './zone1.data.js'

const initialEvidence = {
  inventorySummary: '',
  infrastructureProblems: '',
  identifiedResources: '',
  diagnosticConclusion: '',
  recommendedActions: '',
}

export default function Zone1EvidenceForm({ onComplete, completed }) {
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
        <Badge tone="success">Evidencia RAP 1</Badge>
        <h3>Informe diagnostico preliminar</h3>
        <form className="evidence-form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="inventorySummary">Resumen del inventario</label>
            <textarea id="inventorySummary" rows="3" value={evidence.inventorySummary} onChange={(event) => updateField('inventorySummary', event.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="infrastructureProblems">Principales problemas de infraestructura</label>
            <textarea id="infrastructureProblems" rows="3" value={evidence.infrastructureProblems} onChange={(event) => updateField('infrastructureProblems', event.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="identifiedResources">Recursos identificados</label>
            <textarea id="identifiedResources" rows="3" value={evidence.identifiedResources} onChange={(event) => updateField('identifiedResources', event.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="diagnosticConclusion">Conclusion diagnostica</label>
            <textarea id="diagnosticConclusion" rows="3" value={evidence.diagnosticConclusion} onChange={(event) => updateField('diagnosticConclusion', event.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="recommendedActions">Acciones iniciales recomendadas</label>
            <textarea id="recommendedActions" rows="3" value={evidence.recommendedActions} onChange={(event) => updateField('recommendedActions', event.target.value)} required />
          </div>
          <Button type="submit">
            Guardar evidencia y completar Zona 1
          </Button>
        </form>
        {saved || completed ? (
          <ChiguiBubble
            context="logro"
            message="Has dado el primer paso para entender la finca. Ahora, a planificar!"
          />
        ) : null}
      </Card>
      <Card as="section" className="zone1-card">
        <Badge tone="info">Rubrica RAP 1</Badge>
        <h3>Criterios de valoracion</h3>
        <div className="responsive-table" role="region" aria-label="Rubrica RAP 1">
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
              {rubricRap1.map((criterion) => (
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
