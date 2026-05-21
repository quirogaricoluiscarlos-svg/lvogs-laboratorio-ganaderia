import { useState } from 'react'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { rootCauseProblem } from './zone4.data.js'

export default function RootCauseSimulator() {
  const [answers, setAnswers] = useState({})
  const [rootCause, setRootCause] = useState('')
  const [result, setResult] = useState(null)

  function evaluate() {
    const hits = rootCauseProblem.causes.filter((cause) => answers[cause.id] === cause.category).length
    setResult({
      hits,
      total: rootCauseProblem.causes.length,
      rootOk: rootCause === rootCauseProblem.rootCauseId,
    })
  }

  return (
    <Card as="section" className="zone1-card">
      <Badge tone="success">Simulador</Badge>
      <h3>Espina de pescado: {rootCauseProblem.title}</h3>
      <p>Clasifica cada causa y selecciona la causa raiz mas accionable.</p>
      <div className="checklist-grid">
        {rootCauseProblem.causes.map((cause) => (
          <div className="checklist-item" key={cause.id}>
            <strong>{cause.label}</strong>
            <select value={answers[cause.id] ?? ''} onChange={(event) => setAnswers((current) => ({ ...current, [cause.id]: event.target.value }))}>
              <option value="">Categoria</option>
              {rootCauseProblem.categories.map((category) => <option key={category} value={category}>{category}</option>)}
            </select>
            <label>
              <input type="radio" name="rootCause" value={cause.id} checked={rootCause === cause.id} onChange={(event) => setRootCause(event.target.value)} /> causa raiz
            </label>
          </div>
        ))}
      </div>
      <Button type="button" onClick={evaluate}>Evaluar causa raiz</Button>
      {result ? (
        <ChiguiBubble
          context={result.rootOk ? 'logro' : 'avance'}
          message={`Clasificacion: ${result.hits}/${result.total}. ${
            result.rootOk ? 'La falta de rotacion explica el problema y permite actuar.' : 'Revisa si la causa elegida corrige el origen y no solo un sintoma.'
          }`}
        />
      ) : null}
    </Card>
  )
}
