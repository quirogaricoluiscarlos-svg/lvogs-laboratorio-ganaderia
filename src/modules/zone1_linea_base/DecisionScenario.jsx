import { useState } from 'react'
import Badge from '../../components/common/Badge.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { criticalEvent, decisionScenario } from './zone1.data.js'

export default function DecisionScenario() {
  const [decision, setDecision] = useState(null)
  const [priority, setPriority] = useState(null)

  const selectedDecision = decisionScenario.options.find((option) => option.id === decision)
  const selectedPriority = criticalEvent.options.find((option) => option.id === priority)

  return (
    <div className="zone1-stack">
      <Card as="section" className="zone1-card">
        <Badge tone="info">Escenario</Badge>
        <h3>{decisionScenario.title}</h3>
        <p>Selecciona la accion mas responsable para reconstruir la informacion.</p>
        <div className="option-grid">
          {decisionScenario.options.map((option) => (
            <label className="option-card" key={option.id}>
              <input
                type="radio"
                name="decision"
                value={option.id}
                checked={decision === option.id}
                onChange={(event) => setDecision(event.target.value)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
        {selectedDecision ? (
          <ChiguiBubble
            context={selectedDecision.recommended ? 'logro' : 'avance'}
            message={selectedDecision.consequence}
          />
        ) : null}
      </Card>
      <Card as="section" className="zone1-card">
        <Badge tone="warning">Evento critico</Badge>
        <h3>{criticalEvent.title}</h3>
        <p>{criticalEvent.prompt}</p>
        <div className="option-grid">
          {criticalEvent.options.map((option) => (
            <label className="option-card" key={option.id}>
              <input
                type="radio"
                name="priority"
                value={option.id}
                checked={priority === option.id}
                onChange={(event) => setPriority(event.target.value)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
        {selectedPriority ? (
          <ChiguiBubble
            context={selectedPriority.recommended ? 'logro' : 'avance'}
            message={selectedPriority.consequence}
          />
        ) : null}
      </Card>
    </div>
  )
}
