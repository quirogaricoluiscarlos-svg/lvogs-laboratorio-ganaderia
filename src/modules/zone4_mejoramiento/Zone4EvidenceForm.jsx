import { useState } from 'react'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { rubricLevels, rubricRap4 } from './zone4.data.js'

const initialEvidence = {
  problemSynthesis: '',
  selectedRootCause: '',
  correctiveActions: '',
  preventiveActions: '',
  implementationSchedule: '',
  followUpIndicators: '',
  finalConclusion: '',
}

export default function Zone4EvidenceForm({ onComplete, completed }) {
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
        <Badge tone="success">Evidencia RAP 4</Badge>
        <h3>Plan final de mejoramiento</h3>
        <form className="evidence-form" onSubmit={handleSubmit}>
          {[
            ['problemSynthesis', 'Sintesis del problema principal'],
            ['selectedRootCause', 'Causa raiz seleccionada'],
            ['correctiveActions', 'Acciones correctivas'],
            ['preventiveActions', 'Acciones preventivas'],
            ['implementationSchedule', 'Cronograma de implementacion'],
            ['followUpIndicators', 'Indicadores de seguimiento'],
            ['finalConclusion', 'Conclusion final del mejoramiento'],
          ].map(([field, label]) => (
            <div className="field" key={field}>
              <label htmlFor={field}>{label}</label>
              <textarea id={field} rows="3" value={evidence[field]} onChange={(event) => updateField(field, event.target.value)} required />
            </div>
          ))}
          <Button type="submit">Guardar evidencia y completar Zona 4</Button>
        </form>
        {saved || completed ? (
          <ChiguiBubble context="logro" message="Tu Plan Integral esta listo. Ahora puedes presentarlo como un gestor profesional." />
        ) : null}
      </Card>
      <Card as="section" className="zone1-card">
        <Badge tone="info">Rubrica RAP 4</Badge>
        <h3>Criterios de valoracion</h3>
        <div className="responsive-table" role="region" aria-label="Rubrica RAP 4">
          <table>
            <thead>
              <tr>
                <th>Criterio</th>
                {rubricLevels.map((level) => <th key={level}>{level}</th>)}
              </tr>
            </thead>
            <tbody>
              {rubricRap4.map((criterion) => (
                <tr key={criterion}>
                  <td>{criterion}</td>
                  {rubricLevels.map((level) => <td key={level}>Descriptor {level}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
