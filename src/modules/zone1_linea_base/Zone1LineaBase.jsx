import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { getCurrentUser, getDemoUserByRole } from '../../services/auth.demo.service.js'
import { completeZoneWithEvidence, getProgressForUser, markZoneInProgress } from '../../services/progress.service.js'
import ClassifyHerdGame from './ClassifyHerdGame.jsx'
import DecisionScenario from './DecisionScenario.jsx'
import InfrastructureChecklist from './InfrastructureChecklist.jsx'
import InventorySimulator from './InventorySimulator.jsx'
import Zone1EvidenceForm from './Zone1EvidenceForm.jsx'
import {
  glossary,
  missions,
  protocols,
  quickQuiz,
  visibleProblems,
  zone1Narrative,
} from './zone1.data.js'

export default function Zone1LineaBase() {
  const user = getCurrentUser()?.role === 'aprendiz' ? getCurrentUser() : getDemoUserByRole('aprendiz')
  const [progress, setProgress] = useState(() => markZoneInProgress(user.id, '1'))
  const [activationAnswer, setActivationAnswer] = useState('')
  const [quizAnswers, setQuizAnswers] = useState({})
  const [quizChecked, setQuizChecked] = useState(false)

  const zoneCompleted = progress.zones?.['1']?.status === 'completada'

  const quizScore = useMemo(
    () => quickQuiz.filter((question) => quizAnswers[question.id] === question.answer).length,
    [quizAnswers],
  )

  function completeEvidence(evidence) {
    const nextProgress = completeZoneWithEvidence(
      user.id,
      '1',
      {
        ...evidence,
        activationAnswer,
      },
      220,
    )
    setProgress(nextProgress)
  }

  return (
    <div className="zone1-page">
      <section className="zone1-hero">
        <div>
          <Badge tone="success">RAP 1 - Linea Base</Badge>
          <h1>{zone1Narrative.title}</h1>
          <p>{zone1Narrative.arrival}</p>
          <div className="zone1-actions">
            <Link to="/aprendiz" className="button button--secondary">
              Volver al dashboard
            </Link>
            <Badge tone={zoneCompleted ? 'success' : 'info'}>
              {zoneCompleted ? 'Zona completada' : 'En diagnostico'}
            </Badge>
          </div>
        </div>
        <ChiguiBubble context="bienvenida" message={zone1Narrative.donEsteban} />
      </section>

      <Card as="section" className="technical-note">
        <strong>Nota de referente tecnico</strong>
        <p>{zone1Narrative.technicalNote}</p>
      </Card>

      <section className="zone1-moment" id="momento-1">
        <Badge tone="info">Momento 1</Badge>
        <h2>Activacion</h2>
        <div className="problem-grid">
          {visibleProblems.map((problem) => (
            <Card key={problem.id}>
              <h3>{problem.title}</h3>
              <p>{problem.detail}</p>
            </Card>
          ))}
        </div>
        <div className="field">
          <label htmlFor="activationAnswer">
            Cuales crees que son los tres problemas mas graves que observas en El Porvenir?
          </label>
          <textarea
            id="activationAnswer"
            rows="4"
            value={activationAnswer}
            onChange={(event) => setActivationAnswer(event.target.value)}
          />
        </div>
      </section>

      <section className="zone1-moment" id="momento-2">
        <Badge tone="info">Momento 2</Badge>
        <h2>Contextualizacion</h2>
        <p>
          El diagnostico ganadero permite reconocer el punto de partida de la finca,
          priorizar riesgos y tomar decisiones sostenibles con base en datos reales.
        </p>
        <div className="mission-grid">
          {missions.map((mission) => (
            <Card key={mission}>
              <h3>{mission}</h3>
              <p>Recolecta informacion critica para construir una linea base confiable.</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="zone1-moment" id="momento-3">
        <Badge tone="info">Momento 3</Badge>
        <h2>Conceptual</h2>
        <div className="protocol-grid">
          {protocols.map((protocol) => (
            <details className="protocol-card" key={protocol.title}>
              <summary>{protocol.title}</summary>
              <ul>
                {protocol.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
        <div className="glossary-grid">
          {glossary.map(([term, definition]) => (
            <Card key={term}>
              <h3>{term}</h3>
              <p>{definition}</p>
            </Card>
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
                      onChange={(event) =>
                        setQuizAnswers((current) => ({ ...current, [question.id]: event.target.value }))
                      }
                    />
                    <span>{option}</span>
                  </label>
                ))}
                {quizChecked ? (
                  <p className={quizAnswers[question.id] === question.answer ? 'feedback-ok' : 'feedback-warn'}>
                    {quizAnswers[question.id] === question.answer
                      ? question.feedback
                      : `Revisa: ${question.feedback}`}
                  </p>
                ) : null}
              </fieldset>
            ))}
          </div>
          <Button type="button" onClick={() => setQuizChecked(true)}>
            Revisar cuestionario
          </Button>
          {quizChecked ? (
            <ChiguiBubble context="avance" message={`Resultado del cuestionario: ${quizScore}/3.`} />
          ) : null}
        </Card>
      </section>

      <section className="zone1-moment" id="momento-4">
        <Badge tone="info">Momento 4</Badge>
        <h2>Procedimental</h2>
        <InventorySimulator />
        <InfrastructureChecklist />
        <ClassifyHerdGame />
      </section>

      <section className="zone1-moment" id="momento-5">
        <Badge tone="info">Momento 5</Badge>
        <h2>Toma de decisiones</h2>
        <DecisionScenario />
      </section>

      <section className="zone1-moment" id="momento-6">
        <Badge tone="info">Momento 6</Badge>
        <h2>Evidencia</h2>
        <Zone1EvidenceForm onComplete={completeEvidence} completed={zoneCompleted} />
      </section>

      <section className="zone1-moment" id="momento-7">
        <Badge tone={zoneCompleted ? 'success' : 'warning'}>Momento 7</Badge>
        <h2>Retroalimentacion</h2>
        {zoneCompleted ? (
          <Card>
            <h3>Zona 1 completada</h3>
            <p>
              XP actual: <strong>{progress.xp}</strong>. Nivel:{' '}
              <strong>{progress.level}</strong>. Zona 2 desbloqueada para iniciar
              planeacion.
            </p>
            <ChiguiBubble
              context="logro"
              message="Has dado el primer paso para entender la finca. Ahora, a planificar!"
            />
            <Link to="/zona/2" className="button button--primary">
              Ir a Zona 2
            </Link>
          </Card>
        ) : (
          <Card>
            <h3>Completa la evidencia para cerrar RAP 1</h3>
            <p>
              Al guardar la evidencia se sumara XP, se asignara la insignia
              Diagnosticador Agudo y se desbloqueara Zona 2.
            </p>
          </Card>
        )}
      </section>
    </div>
  )
}
