import { useState } from 'react'
import Button from '../common/Button.jsx'
import Card from '../common/Card.jsx'

export default function InstructorAssignmentPanel({ instructors, fichas, onAssign }) {
  const [instructorId, setInstructorId] = useState(instructors[0]?.id ?? '')
  const [fichaId, setFichaId] = useState(fichas[0]?.id ?? '')

  return (
    <Card className="admin-section">
      <h2>Asignacion de instructores</h2>
      <div className="assignment-form">
        <label>
          Instructor
          <select value={instructorId} onChange={(event) => setInstructorId(event.target.value)}>
            {instructors.map((instructor) => (
              <option value={instructor.id} key={instructor.id}>
                {instructor.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Ficha
          <select value={fichaId} onChange={(event) => setFichaId(event.target.value)}>
            {fichas.map((ficha) => (
              <option value={ficha.id} key={ficha.id}>
                {ficha.code} - {ficha.program}
              </option>
            ))}
          </select>
        </label>
        <Button onClick={() => onAssign(instructorId, fichaId)}>Guardar relacion</Button>
      </div>
      <div className="assignment-list">
        {instructors.map((instructor) => (
          <div className="zone-progress-item" key={instructor.id}>
            <span>{instructor.name}</span>
            <strong>{instructor.assignedFichaCodes.join(', ') || 'Sin fichas'}</strong>
          </div>
        ))}
      </div>
    </Card>
  )
}
