import { useState } from 'react'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { rubricLevels, rubricRap3 } from './zone3.data.js'

const initialEvidence = {
  calculatedIndicators: '',
  criticalIndicators: '',
  interpretation: '',
  probableCauses: '',
  analyticalConclusions: '',
  preliminaryRecommendations: '',
}

export default function Zone3EvidenceForm({ onComplete, completed }) {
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
        <Badge tone="success">Evidencia RAP 3</Badge>
        <h3>Informe analitico de indicadores</h3>
        <form className="evidence-form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="calculatedIndicators">Indicadores calculados</label>
            <textarea id="calculatedIndicators" rows="3" value={evidence.calculatedIndicators} onChange={(event) => updateField('calculatedIndicators', event.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="criticalIndicators">Indicadores criticos</label>
            <textarea id="criticalIndicators" rows="3" value={evidence.criticalIndicators} onChange={(event) => updateField('criticalIndicators', event.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="interpretation">Interpretacion de resultados</label>
            <textarea id="interpretation" rows="3" value={evidence.interpretation} onChange={(event) => updateField('interpretation', event.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="probableCauses">Causas probables</label>
            <textarea id="probableCauses" rows="3" value={evidence.probableCauses} onChange={(event) => updateField('probableCauses', event.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="analyticalConclusions">Conclusiones analiticas</label>
            <textarea id="analyticalConclusions" rows="3" value={evidence.analyticalConclusions} onChange={(event) => updateField('analyticalConclusions', event.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="preliminaryRecommendations">Recomendaciones preliminares</label>
            <textarea id="preliminaryRecommendations" rows="3" value={evidence.preliminaryRecommendations} onChange={(event) => updateField('preliminaryRecommendations', event.target.value)} required />
          </div>
          <Button type="submit">Guardar evidencia y completar Zona 3</Button>
        </form>
        {saved || completed ? (
          <ChiguiBubble context="logro" message="Los numeros hablan; ahora toca ajustar." />
        ) : null}
      </Card>
      <Card as="section" className="zone1-card">
        <Badge tone="info">Rubrica RAP 3</Badge>
        <h3>Criterios de valoracion</h3>
        <div className="responsive-table" role="region" aria-label="Rubrica RAP 3">
          <table>
            <thead>
              <tr>
                <th>Criterio</th>
                {rubricLevels.map((level) => <th key={level}>{level}</th>)}
              </tr>
            </thead>
            <tbody>
              {rubricRap3.map((criterion) => (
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
