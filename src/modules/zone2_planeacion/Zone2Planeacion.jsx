import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { getCurrentUser, getDemoUserByRole } from '../../services/auth.demo.service.js'
import { completeZoneWithEvidence, markZoneInProgress } from '../../services/progress.service.js'
import BudgetSimulator from './BudgetSimulator.jsx'
import FinanceBalanceGame from './FinanceBalanceGame.jsx'
import PlanningDecisionScenario from './PlanningDecisionScenario.jsx'
import SanitaryCalendar from './SanitaryCalendar.jsx'
import WorkOrders from './WorkOrders.jsx'
import Zone2EvidenceForm from './Zone2EvidenceForm.jsx'
import { planningRisks, protocols, quickQuiz, zone2Narrative } from './zone2.data.js'

export default function Zone2Planeacion() {
  const user = getCurrentUser()?.role === 'aprendiz' ? getCurrentUser() : getDemoUserByRole('aprendiz')
  const [progress, setProgress] = useState(() => markZoneInProgress(user.id, '2'))
  const [quizAnswers, setQuizAnswers] = useState({})
  const [quizChecked, setQuizChecked] = useState(false)
  const zoneCompleted = progress.zones?.['2']?.status === 'completada'
  const quizScore = useMemo(
    () => quickQuiz.filter((question) => quizAnswers[question.id] === question.answer).length,
    [quizAnswers],
  )

  function completeEvidence(evidence) {
    const nextProgress = completeZoneWithEvidence(
      user.id,
      '2',
      evidence,
      260,
      'planificador-eficiente',
    )
    setProgress(nextProgress)
  }

  return (
    <div className="zone1-page">
      <section className="zone1-hero">
        <div>
          <Badge tone="success">RAP 2 - Planeacion</Badge>
          <h1>{zone2Narrative.title}</h1>
          <p>{zone2Narrative.arrival}</p>
          <div className="zone1-actions">
            <Link to="/aprendiz" className="button button--secondary">Volver al dashboard</Link>
            <Badge tone={zoneCompleted ? 'success' : 'info'}>{zoneCompleted ? 'Zona completada' : 'En planeacion'}</Badge>
          </div>
        </div>
        <ChiguiBubble context="avance" message={zone2Narrative.donEsteban} />
      </section>

      <Card as="section" className="technical-note">
        <strong>Nota de referente tecnico</strong>
        <p>{zone2Narrative.technicalNote}</p>
      </Card>

      <section className="zone1-moment">
        <Badge tone="info">Momento 1</Badge>
        <h2>Activacion</h2>
        <div className="problem-grid">
          {planningRisks.map(([title, detail]) => (
            <Card key={title}><h3>{title}</h3><p>{detail}</p></Card>
          ))}
        </div>
      </section>

      <section className="zone1-moment">
        <Badge tone="info">Momento 2</Badge>
        <h2>Contextualizacion</h2>
        <p>
          La planeacion transforma la linea base en presupuesto, calendario sanitario,
          manejo reproductivo y ordenes de trabajo. Sin prioridades, el diagnostico
          no produce mejora operativa.
        </p>
      </section>

      <section className="zone1-moment">
        <Badge tone="info">Momento 3</Badge>
        <h2>Conceptual</h2>
        <div className="protocol-grid">
          {protocols.map((protocol) => (
            <details className="protocol-card" key={protocol.title}>
              <summary>{protocol.title}</summary>
              <ul>{protocol.steps.map((step) => <li key={step}>{step}</li>)}</ul>
            </details>
          ))}
        </div>
        <Card as="section" className="zone1-card">
          <h3>Cuestionario rapido</h3>
          <div className="quiz-grid">
            {quickQuiz.map((question) => (
              <fieldset className="quiz-card" key={question.id}>
                <legend>{question.question}</legend>
                {question.options.map((option) => (
                  <label key={option}>
                    <input
                      type="radio"
                      name={question.id}
                      value={option}
                      checked={quizAnswers[question.id] === option}
                      onChange={(event) => setQuizAnswers((current) => ({ ...current, [question.id]: event.target.value }))}
                    />
                    <span>{option}</span>
                  </label>
                ))}
                {quizChecked ? (
                  <p className={quizAnswers[question.id] === question.answer ? 'feedback-ok' : 'feedback-warn'}>
                    {quizAnswers[question.id] === question.answer ? question.feedback : `Revisa: ${question.feedback}`}
                  </p>
                ) : null}
              </fieldset>
            ))}
          </div>
          <Button type="button" onClick={() => setQuizChecked(true)}>Revisar cuestionario</Button>
          {quizChecked ? <ChiguiBubble context="avance" message={`Resultado del cuestionario: ${quizScore}/3.`} /> : null}
        </Card>
      </section>

      <section className="zone1-moment">
        <Badge tone="info">Momento 4</Badge>
        <h2>Procedimental</h2>
        <BudgetSimulator />
        <FinanceBalanceGame />
        <SanitaryCalendar />
        <WorkOrders />
      </section>

      <section className="zone1-moment">
        <Badge tone="info">Momento 5</Badge>
        <h2>Toma de decisiones</h2>
        <PlanningDecisionScenario />
      </section>

      <section className="zone1-moment">
        <Badge tone="info">Momento 6</Badge>
        <h2>Evidencia</h2>
        <Zone2EvidenceForm onComplete={completeEvidence} completed={zoneCompleted} />
      </section>

      <section className="zone1-moment">
        <Badge tone={zoneCompleted ? 'success' : 'warning'}>Momento 7</Badge>
        <h2>Retroalimentacion</h2>
        {zoneCompleted ? (
          <Card>
            <h3>Zona 2 completada</h3>
            <p>XP actual: <strong>{progress.xp}</strong>. Nivel: <strong>{progress.level}</strong>. Zona 3 desbloqueada.</p>
            <ChiguiBubble context="logro" message="Planificaste con criterio tecnico. Ahora puedes analizar resultados e indicadores." />
            <Link to="/zona/3" className="button button--primary">Ir a Zona 3</Link>
          </Card>
        ) : (
          <Card>
            <h3>Completa la evidencia para cerrar RAP 2</h3>
            <p>Al guardar se sumara XP, se asignara Planificador Eficiente y se desbloqueara Zona 3.</p>
          </Card>
        )}
      </section>
    </div>
  )
}
