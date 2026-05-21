import { useMemo, useState } from 'react'
import rubrics from '../../data/rubrics.json'
import { readStorage, writeStorage } from '../../services/storage.service.js'
import Badge from '../common/Badge.jsx'
import Card from '../common/Card.jsx'

const levels = ['insuficiente', 'basico', 'competente', 'avanzado']

export default function RubricViewer({ learnerId }) {
  const storageKey = `lvogs.rubricScores.${learnerId}`
  const initialScores = useMemo(() => readStorage(storageKey, {}), [storageKey])
  const [scores, setScores] = useState(initialScores)

  function updateScore(zoneId, level) {
    const nextScores = {
      ...scores,
      [zoneId]: {
        level,
        savedAt: new Date().toISOString(),
      },
    }
    setScores(nextScores)
    writeStorage(storageKey, nextScores)
  }

  return (
    <div className="rubric-viewer">
      {rubrics.map((rubric) => (
        <Card className="rubric-card" key={rubric.zoneId}>
          <div className="report-section__header">
            <div>
              <Badge tone="info">{rubric.rap}</Badge>
              <h4>{rubric.title}</h4>
            </div>
            <select
              aria-label={`Nivel ${rubric.rap}`}
              value={scores[rubric.zoneId]?.level ?? ''}
              onChange={(event) => updateScore(rubric.zoneId, event.target.value)}
            >
              <option value="">Sin calificar</option>
              {levels.map((level) => (
                <option value={level} key={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>
          <ul className="report-list">
            {rubric.criteria.map((criterion) => (
              <li key={criterion}>{criterion}</li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  )
}
