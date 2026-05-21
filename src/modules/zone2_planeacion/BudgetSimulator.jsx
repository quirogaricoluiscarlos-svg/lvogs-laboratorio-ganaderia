import { useMemo, useState } from 'react'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { budgetItems } from './zone2.data.js'

const budgetLimit = 3000000

export default function BudgetSimulator() {
  const [selected, setSelected] = useState([])
  const [checked, setChecked] = useState(false)

  const summary = useMemo(() => {
    const items = budgetItems.filter((item) => selected.includes(item.id))
    return {
      cost: items.reduce((total, item) => total + item.cost, 0),
      impact: items.reduce((total, item) => total + item.impact, 0),
      includesCritical: selected.includes('agua') && selected.includes('sanidad'),
    }
  }, [selected])

  function toggleItem(id) {
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  return (
    <Card as="section" className="zone1-card">
      <Badge tone="success">Simulador</Badge>
      <h3>Presupuesto operativo</h3>
      <p>Selecciona acciones sin superar $3.000.000 y protege las prioridades tecnicas.</p>
      <div className="option-grid">
        {budgetItems.map((item) => (
          <label className="option-card" key={item.id}>
            <input type="checkbox" checked={selected.includes(item.id)} onChange={() => toggleItem(item.id)} />
            <span>
              <strong>{item.name}</strong>
              <br />${item.cost.toLocaleString('es-CO')} - impacto {item.impact}
            </span>
          </label>
        ))}
      </div>
      <Button type="button" onClick={() => setChecked(true)}>Evaluar presupuesto</Button>
      {checked ? (
        <ChiguiBubble
          context={summary.cost <= budgetLimit && summary.includesCritical ? 'logro' : 'avance'}
          message={`Costo: $${summary.cost.toLocaleString('es-CO')}. Impacto: ${summary.impact}. ${
            summary.cost > budgetLimit
              ? 'Supera el presupuesto disponible.'
              : summary.includesCritical
                ? 'Incluye agua y sanidad, buena base de priorizacion.'
                : 'Revisa si incluiste agua y sanidad como prioridades.'
          }`}
        />
      ) : null}
    </Card>
  )
}
