import { useState } from 'react'
import Badge from '../../components/common/Badge.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { decisionScenarios } from './zone4.data.js'

export default function ImprovementDecisionScenario() {
  const [answers, setAnswers] = useState({})

  return (
    <div className="zone1-stack">
      {decisionScenarios.map((scenario, index) => {
        const selected = scenario.options.find((option) => option.id === answers[scenario.title])
        return (
          <Card as="section" className="zone1-card" key={scenario.title}>
            <Badge tone={index === 0 ? 'warning' : 'info'}>{scenario.title}</Badge>
            <p>Elige la respuesta mas viable y sostenible.</p>
            <div className="option-grid">
              {scenario.options.map((option) => (
                <label className="option-card" key={option.id}>
                  <input type="radio" name={scenario.title} value={option.id} checked={answers[scenario.title] === option.id} onChange={(event) => setAnswers((current) => ({ ...current, [scenario.title]: event.target.value }))} />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
            {selected ? <ChiguiBubble context={selected.recommended ? 'logro' : 'avance'} message={selected.consequence} /> : null}
          </Card>
        )
      })}
    </div>
  )
}
