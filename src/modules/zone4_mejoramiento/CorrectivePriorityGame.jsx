import { useState } from 'react'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { priorityOptions, priorityProblems } from './zone4.data.js'

export default function CorrectivePriorityGame() {
  const [answers, setAnswers] = useState({})
  const [score, setScore] = useState(null)

  function evaluate() {
    const hits = priorityProblems.filter((problem) => answers[problem.id] === problem.priority).length
    setScore({ hits, errors: priorityProblems.length - hits, total: priorityProblems.length })
  }

  return (
    <Card as="section" className="zone1-card">
      <Badge tone="warning">Juego</Badge>
      <h3>Prioriza el Correctivo</h3>
      <p>Clasifica cada problema en la matriz de urgencia e importancia.</p>
      <div className="herd-game-grid">
        {priorityProblems.map((problem) => (
          <div className="herd-card" key={problem.id}>
            <strong>{problem.label}</strong>
            <select value={answers[problem.id] ?? ''} onChange={(event) => setAnswers((current) => ({ ...current, [problem.id]: event.target.value }))}>
              <option value="">Prioridad</option>
              {priorityOptions.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </div>
        ))}
      </div>
      <Button type="button" onClick={evaluate}>Calcular puntaje</Button>
      {score ? (
        <ChiguiBubble
          context={score.errors === 0 ? 'logro' : 'avance'}
          message={`Puntaje: ${score.hits}/${score.total}. Aciertos: ${score.hits}. Errores: ${score.errors}.`}
        />
      ) : null}
    </Card>
  )
}
