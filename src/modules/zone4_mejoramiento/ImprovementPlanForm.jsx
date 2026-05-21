import { useEffect, useState } from 'react'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { readStorage, writeStorage } from '../../services/storage.service.js'

const STORAGE_KEY = 'lvogs.zone4.improvementPlan'

const initialPlan = {
  problem: '',
  rootCause: '',
  smartObjective: '',
  correctiveAction: '',
  preventiveAction: '',
  owner: '',
  deadline: '',
  followUpIndicator: '',
  target: '',
  budget: '',
  observations: '',
}

export default function ImprovementPlanForm() {
  const [plan, setPlan] = useState(initialPlan)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setPlan(readStorage(STORAGE_KEY, initialPlan))
  }, [])

  function update(field, value) {
    setPlan((current) => ({ ...current, [field]: value }))
  }

  function save() {
    writeStorage(STORAGE_KEY, plan)
    setSaved(true)
  }

  return (
    <Card as="section" className="zone1-card">
      <Badge tone="info">Plan de mejora</Badge>
      <h3>Formulario PHVA</h3>
      <div className="evidence-form">
        {[
          ['problem', 'Problema priorizado'],
          ['rootCause', 'Causa raiz'],
          ['smartObjective', 'Objetivo SMART'],
          ['correctiveAction', 'Accion correctiva'],
          ['preventiveAction', 'Accion preventiva'],
          ['owner', 'Responsable'],
          ['deadline', 'Plazo'],
          ['followUpIndicator', 'Indicador de seguimiento'],
          ['target', 'Meta'],
          ['budget', 'Presupuesto estimado'],
          ['observations', 'Observaciones'],
        ].map(([field, label]) => (
          <div className="field" key={field}>
            <label htmlFor={field}>{label}</label>
            <textarea id={field} rows="2" value={plan[field]} onChange={(event) => update(field, event.target.value)} />
          </div>
        ))}
      </div>
      <Button type="button" onClick={save}>Guardar plan de mejora</Button>
      {saved ? <ChiguiBubble context="logro" message="Plan de mejora guardado localmente." /> : null}
    </Card>
  )
}
