import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { getCurrentUser, getDemoUserByRole } from '../../services/auth.demo.service.js'
import { completeZoneWithEvidence, markZoneInProgress } from '../../services/progress.service.js'
import AnalyticsDecisionScenario from './AnalyticsDecisionScenario.jsx'
import DashboardConfigurator from './DashboardConfigurator.jsx'
import DataDetectiveGame from './DataDetectiveGame.jsx'
import IndicatorsSimulator from './IndicatorsSimulator.jsx'
import Zone3EvidenceForm from './Zone3EvidenceForm.jsx'
import {
  formulas,
  glossary,
  indicatorPanel,
  keyIndicators,
  protocols,
  quickQuiz,
  zone3Narrative,
} from './zone3.data.js'

export default function Zone3Analitica() {
  const user = getCurrentUser()?.role === 'aprendiz' ? getCurrentUser() : getDemoUserByRole('aprendiz')
  const [progress, setProgress] = useState(() => markZoneInProgress(user.id, '3'))
  const [quizAnswers, setQuizAnswers] = useState({})
  const [quizChecked, setQuizChecked] = useState(false)
  const zoneCompleted = progress.zones?.['3']?.status === 'completada'
  const quizScore = useMemo(
    () => quickQuiz.filter((question) => quizAnswers[question.id] === question.answer).length,
    [quizAnswers],
  )

  function completeEvidence(evidence) {
    const nextProgress = completeZoneWithEvidence(user.id, '3', evidence, 300, 'ojo-analitico')
    setProgress(nextProgress)
  }

  return (
    <div className="zone1-page">
      <section className="zone1-hero">
        <div>
          <Badge tone="success">RAP 3 - Analitica Ganadera</Badge>
          <h1>{zone3Narrative.title}</h1>
          <p>{zone3Narrative.arrival}</p>
          <div className="zone1-actions">
            <Link to="/aprendiz" className="button button--secondary">Volver al dashboard</Link>
            <Badge tone={zoneCompleted ? 'success' : 'info'}>{zoneCompleted ? 'Zona completada' : 'En analisis'}</Badge>
          </div>
        </div>
        <ChiguiBubble context="avance" message={zone3Narrative.donEsteban} />
      </section>

      <Card as="section" className="technical-note">
        <strong>Nota de referente tecnico</strong>
        <p>{zone3Narrative.technicalNote}</p>
      </Card>

      <section className="zone1-moment">
        <Badge tone="info">Momento 1</Badge>
        <h2>Activacion</h2>
        <p>Dos fincas con igual inversion pueden tener resultados muy distintos. La diferencia aparece cuando una mide, compara metas y ajusta con datos.</p>
        <div className="indicator-grid">
          {indicatorPanel.map(([name, status, detail]) => (
            <Card key={name}>
              <span className={`status-dot status-dot--${status}`}>{status}</span>
              <h3>{name}</h3>
              <p>{detail}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="zone1-moment">
        <Badge tone="info">Momento 2</Badge>
        <h2>Contextualizacion</h2>
        <p>Medir permite mejorar porque conecta resultados productivos, reproductivos y financieros con decisiones concretas de manejo.</p>
        <div className="glossary-grid">
          {keyIndicators.map((indicator) => (
            <Card key={indicator}><h3>{indicator}</h3><p>Indicador clave para seguimiento del hato.</p></Card>
          ))}
        </div>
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
          <h3>Formulas base</h3>
          <ul>{formulas.map((formula) => <li key={formula}>{formula}</li>)}</ul>
        </Card>
        <div className="glossary-grid">
          {glossary.map(([term, definition]) => (
            <Card key={term}><h3>{term}</h3><p>{definition}</p></Card>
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
        <IndicatorsSimulator />
        <DataDetectiveGame />
        <DashboardConfigurator />
      </section>

      <section className="zone1-moment">
        <Badge tone="info">Momento 5</Badge>
        <h2>Toma de decisiones</h2>
        <AnalyticsDecisionScenario />
      </section>

      <section className="zone1-moment">
        <Badge tone="info">Momento 6</Badge>
        <h2>Evidencia</h2>
        <Zone3EvidenceForm onComplete={completeEvidence} completed={zoneCompleted} />
      </section>

      <section className="zone1-moment">
        <Badge tone={zoneCompleted ? 'success' : 'warning'}>Momento 7</Badge>
        <h2>Retroalimentacion</h2>
        {zoneCompleted ? (
          <Card>
            <h3>Zona 3 completada</h3>
            <p>XP actual: <strong>{progress.xp}</strong>. Nivel: <strong>{progress.level}</strong>. Zona 4 desbloqueada.</p>
            <ChiguiBubble context="logro" message="Los numeros hablan; ahora toca ajustar." />
            <Link to="/zona/4" className="button button--primary">Ir a Zona 4</Link>
          </Card>
        ) : (
          <Card>
            <h3>Completa la evidencia para cerrar RAP 3</h3>
            <p>Al guardar se sumara XP, se asignara Ojo Analitico y se desbloqueara Zona 4.</p>
          </Card>
        )}
      </section>
    </div>
  )
}
