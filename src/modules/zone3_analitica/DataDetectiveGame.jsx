import { useState } from 'react'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { detectiveCases } from './zone3.data.js'

export default function DataDetectiveGame() {
  const [answers, setAnswers] = useState({})
  const [score, setScore] = useState(null)

  function evaluate() {
    const hits = detectiveCases.filter((caseItem) => answers[caseItem.id] === caseItem.answer).length
    setScore({
      hits,
      errors: detectiveCases.length - hits,
      total: detectiveCases.length,
    })
  }

  return (
    <Card as="section" className="zone1-card">
      <Badge tone="warning">Juego</Badge>
      <h3>Detective de Datos</h3>
      <p>Detecta errores frecuentes antes de tomar decisiones con indicadores.</p>
      <div className="herd-game-grid">
        {detectiveCases.map((caseItem) => (
          <div className="herd-card" key={caseItem.id}>
            <strong>{caseItem.title}</strong>
            <p>{caseItem.clue}</p>
            <select
              value={answers[caseItem.id] ?? ''}
              onChange={(event) =>
                setAnswers((current) => ({ ...current, [caseItem.id]: event.target.value }))
              }
            >
              <option value="">Selecciona hallazgo</option>
              {caseItem.options.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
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
