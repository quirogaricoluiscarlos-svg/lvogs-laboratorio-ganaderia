import { useMemo, useState } from 'react'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { financeGameItems } from './zone2.data.js'

const limit = 2500000

export default function FinanceBalanceGame() {
  const [selected, setSelected] = useState([])
  const [score, setScore] = useState(null)
  const result = useMemo(() => {
    const items = financeGameItems.filter((item) => selected.includes(item.id))
    return {
      cost: items.reduce((total, item) => total + item.cost, 0),
      value: items.reduce((total, item) => total + item.value, 0),
    }
  }, [selected])

  function toggle(id) {
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  function evaluate() {
    setScore(result.cost <= limit ? result.value : Math.max(0, result.value - 4))
  }

  return (
    <Card as="section" className="zone1-card">
      <Badge tone="warning">Juego</Badge>
      <h3>Equilibra las Finanzas</h3>
      <p>Arma un paquete de acciones de alto valor sin superar $2.500.000.</p>
      <div className="herd-game-grid">
        {financeGameItems.map((item) => (
          <label className="herd-card" key={item.id}>
            <input type="checkbox" checked={selected.includes(item.id)} onChange={() => toggle(item.id)} />
            <strong>{item.name}</strong>
            <span>${item.cost.toLocaleString('es-CO')} - valor {item.value}</span>
          </label>
        ))}
      </div>
      <Button type="button" onClick={evaluate}>Calcular puntaje</Button>
      {score !== null ? (
        <ChiguiBubble
          context={score >= 10 && result.cost <= limit ? 'logro' : 'avance'}
          message={`Puntaje: ${score}. Costo: $${result.cost.toLocaleString('es-CO')}. ${
            result.cost > limit ? 'El paquete excede el limite.' : 'El paquete esta dentro del limite.'
          }`}
        />
      ) : null}
    </Card>
  )
}
