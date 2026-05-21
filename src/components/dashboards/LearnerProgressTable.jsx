import Button from '../common/Button.jsx'
import RiskBadge from './RiskBadge.jsx'

export default function LearnerProgressTable({ learners, selectedLearnerId, onSelectLearner }) {
  return (
    <div className="responsive-table instructor-table">
      <table>
        <thead>
          <tr>
            <th>Aprendiz</th>
            <th>Documento</th>
            <th>Ficha</th>
            <th>Progreso</th>
            <th>Zona actual</th>
            <th>Ultimo acceso</th>
            <th>Evidencias</th>
            <th>XP</th>
            <th>Insignias</th>
            <th>Riesgo</th>
            <th>Detalle</th>
          </tr>
        </thead>
        <tbody>
          {learners.map((learner) => (
            <tr className={selectedLearnerId === learner.id ? 'is-selected' : ''} key={learner.id}>
              <td>{learner.name}</td>
              <td>{learner.document}</td>
              <td>{learner.fichaCode}</td>
              <td>{learner.generalProgress}%</td>
              <td>{learner.currentZone}</td>
              <td>{learner.lastAccess}</td>
              <td>{learner.evidenceCount}/4</td>
              <td>{learner.xp}</td>
              <td>{learner.badges.length}</td>
              <td>
                <RiskBadge risk={learner.risk} />
              </td>
              <td>
                <Button variant="secondary" onClick={() => onSelectLearner(learner.id)}>
                  Ver
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!learners.length && <p className="report-empty">No hay aprendices para los filtros seleccionados.</p>}
    </div>
  )
}
