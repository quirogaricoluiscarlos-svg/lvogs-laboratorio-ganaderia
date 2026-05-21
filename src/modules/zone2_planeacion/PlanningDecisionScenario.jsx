import { useState } from 'react'
import Badge from '../../components/common/Badge.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { climateEvent, decisionScenario, supplierDecision } from './zone2.data.js'

function DecisionBlock({ scenario, groupName }) {
  const [selected, setSelected] = useState(null)
  const option = scenario.options.find((item) => item.id === selected)

  return (
    <Card as="section" className="zone1-card">
      <Badge tone={groupName === 'clima' ? 'warning' : 'info'}>{scenario.title}</Badge>
      {'prompt' in scenario ? <p>{scenario.prompt}</p> : <p>Selecciona la alternativa mas sostenible.</p>}
      <div className="option-grid">
        {scenario.options.map((item) => (
          <label className="option-card" key={item.id}>
            <input
              type="radio"
              name={groupName}
              value={item.id}
              checked={selected === item.id}
              onChange={(event) => setSelected(event.target.value)}
            />
            <span>{item.label}</span>
          </label>
        ))}
      </div>
      {option ? (
        <ChiguiBubble context={option.recommended ? 'logro' : 'avance'} message={option.consequence} />
      ) : null}
    </Card>
  )
}

export default function PlanningDecisionScenario() {
  return (
    <div className="zone1-stack">
      <DecisionBlock scenario={decisionScenario} groupName="concentrado" />
      <DecisionBlock scenario={climateEvent} groupName="clima" />
      <DecisionBlock scenario={supplierDecision} groupName="proveedor" />
    </div>
  )
}
