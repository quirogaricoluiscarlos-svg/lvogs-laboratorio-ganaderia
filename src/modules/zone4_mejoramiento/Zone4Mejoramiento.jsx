import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { getCurrentUser, getDemoUserByRole } from '../../services/auth.demo.service.js'
import { completeZoneWithEvidence, markZoneInProgress } from '../../services/progress.service.js'
import CorrectivePriorityGame from './CorrectivePriorityGame.jsx'
import ImprovementDecisionScenario from './ImprovementDecisionScenario.jsx'
import ImprovementPlanForm from './ImprovementPlanForm.jsx'
import RootCauseSimulator from './RootCauseSimulator.jsx'
import Zone4EvidenceForm from './Zone4EvidenceForm.jsx'
import {
  glossary,
  phvaSteps,
  protocols,
  quickQuiz,
  zone4Narrative,
} from './zone4.data.js'

export default function Zone4Mejoramiento() {
  const user = getCurrentUser()?.role === 'aprendiz' ? getCurrentUser() : getDemoUserByRole('aprendiz')
  const [progress, setProgress] = useState(() => markZoneInProgress(user.id, '4'))
  const [quizAnswers, setQuizAnswers] = useState({})
  const [quizChecked, setQuizChecked] = useState(false)
  const zoneCompleted = progress.zones?.['4']?.status === 'completada'
  const quizScore = useMemo(
    () => quickQuiz.filter((question) => quizAnswers[question.id] === question.answer).length,
    [quizAnswers],
  )

  function completeEvidence(evidence) {
    const nextProgress = completeZoneWithEvidence(
      user.id,
      '4',
      evidence,
      340,
      'maestro-mejora',
    )
    setProgress(nextProgress)
  }

  return (
    <div className="zone1-page">
      <section className="zone1-hero">
        <div>
          <Badge tone="success">RAP 4 - Mejoramiento</Badge>
          <h1>{zone4Narrative.title}</h1>
          <p>{zone4Narrative.arrival}</p>
          <div className="zone1-actions">
            <Link to="/aprendiz" className="button button--secondary">Volver al dashboard</Link>
            <Badge tone={zoneCompleted ? 'success' : 'info'}>{zoneCompleted ? 'Zona completada' : 'En mejora'}</Badge>
          </div>
        </div>
        <ChiguiBubble context="avance" message={zone4Narrative.donEsteban} />
      </section>

      <Card as="section" className="technical-note">
        <strong>Nota de referente tecnico</strong>
        <p>{zone4Narrative.technicalNote}</p>
      </Card>

      <section className="zone1-moment">
        <Badge tone="info">Momento 1</Badge>
        <h2>Activacion</h2>
        <p>
          El Porvenir ya tiene diagnostico, planeacion e indicadores. Ahora el reto
          es corregir causas reales sin perder viabilidad tecnica ni sostenibilidad.
        </p>
        <div className="problem-grid">
          <Card><h3>Indicadores criticos</h3><p>Baja ganancia de peso, mortalidad de terneros y riesgos sanitarios requieren correctivos.</p></Card>
          <Card><h3>Presion operativa</h3><p>Don Esteban exige resultados, pero las mejoras deben poder ejecutarse y medirse.</p></Card>
        </div>
      </section>

      <section className="zone1-moment">
        <Badge tone="info">Momento 2</Badge>
        <h2>Contextualizacion</h2>
        <p>
          El mejoramiento continuo conecta sostenibilidad, productividad y Buenas
          Practicas Ganaderas mediante el ciclo PHVA.
        </p>
        <div className="glossary-grid">
          {phvaSteps.map(([step, detail]) => (
            <Card key={step}><h3>{step}</h3><p>{detail}</p></Card>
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
                    <input type="radio" name={question.id} value={option} checked={quizAnswers[question.id] === option} onChange={(event) => setQuizAnswers((current) => ({ ...current, [question.id]: event.target.value }))} />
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
        <RootCauseSimulator />
        <CorrectivePriorityGame />
        <ImprovementPlanForm />
      </section>

      <section className="zone1-moment">
        <Badge tone="info">Momento 5</Badge>
        <h2>Toma de decisiones</h2>
        <ImprovementDecisionScenario />
      </section>

      <section className="zone1-moment">
        <Badge tone="info">Momento 6</Badge>
        <h2>Evidencia</h2>
        <Zone4EvidenceForm onComplete={completeEvidence} completed={zoneCompleted} />
      </section>

      <section className="zone1-moment">
        <Badge tone={zoneCompleted ? 'success' : 'warning'}>Momento 7</Badge>
        <h2>Retroalimentacion</h2>
        {zoneCompleted ? (
          <Card>
            <h3>Ruta RAP completada</h3>
            <p>XP actual: <strong>{progress.xp}</strong>. Nivel: <strong>{progress.level}</strong>. Insignias finales asignadas segun desempeno.</p>
            <ChiguiBubble context="logro" message="Tu Plan Integral esta listo. Ahora puedes presentarlo como un gestor profesional." />
            <Link to="/reporte" className="button button--primary">Ver reporte</Link>
          </Card>
        ) : (
          <Card>
            <h3>Completa la evidencia para cerrar RAP 4</h3>
            <p>Al guardar se sumara XP, se asignara Maestro de la Mejora y, si corresponde, Ganadero Integral y Elite Sostenible.</p>
          </Card>
        )}
      </section>
    </div>
  )
}
