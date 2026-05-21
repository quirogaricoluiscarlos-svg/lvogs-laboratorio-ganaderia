import { useState } from 'react'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { animalCategories, herdGameAnimals } from './zone1.data.js'

export default function ClassifyHerdGame() {
  const [answers, setAnswers] = useState({})
  const [score, setScore] = useState(null)

  function evaluate() {
    const hits = herdGameAnimals.filter((animal) => answers[animal.id] === animal.category).length
    setScore({
      hits,
      errors: herdGameAnimals.length - hits,
      total: herdGameAnimals.length,
    })
  }

  return (
    <Card as="section" className="zone1-card">
      <Badge tone="warning">Juego</Badge>
      <h3>Clasifica el Hato</h3>
      <p>Lee la pista de cada animal y selecciona su categoria productiva.</p>
      <div className="herd-game-grid">
        {herdGameAnimals.map((animal) => (
          <div className="herd-card" key={animal.id}>
            <strong>{animal.id}</strong>
            <p>{animal.clue}</p>
            <select
              value={answers[animal.id] ?? ''}
              onChange={(event) =>
                setAnswers((current) => ({ ...current, [animal.id]: event.target.value }))
              }
            >
              <option value="">Categoria</option>
              {animalCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
      <Button type="button" onClick={evaluate}>
        Calcular puntaje
      </Button>
      {score ? (
        <ChiguiBubble
          context={score.errors === 0 ? 'logro' : 'avance'}
          message={`Puntaje: ${score.hits}/${score.total}. Aciertos: ${score.hits}. Errores: ${score.errors}.`}
        />
      ) : null}
    </Card>
  )
}
