import { useEffect, useState } from 'react'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { readStorage, writeStorage } from '../../services/storage.service.js'
import { workOrderTemplates } from './zone2.data.js'

const STORAGE_KEY = 'lvogs.zone2.workOrders'

export default function WorkOrders() {
  const [orders, setOrders] = useState([])
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setOrders(readStorage(STORAGE_KEY, workOrderTemplates.map((task) => ({ task, priority: 'media' }))))
  }, [])

  function update(index, field, value) {
    setOrders((current) => current.map((order, i) => (i === index ? { ...order, [field]: value } : order)))
  }

  function save() {
    writeStorage(STORAGE_KEY, orders)
    setSaved(true)
  }

  return (
    <Card as="section" className="zone1-card">
      <Badge tone="info">Ordenes</Badge>
      <h3>Ordenes de trabajo</h3>
      <div className="checklist-grid">
        {orders.map((order, index) => (
          <div className="checklist-item" key={order.task}>
            <strong>{order.task}</strong>
            <select value={order.priority} onChange={(event) => update(index, 'priority', event.target.value)}>
              <option value="alta">alta</option>
              <option value="media">media</option>
              <option value="baja">baja</option>
            </select>
            <input type="text" placeholder="Responsable" value={order.owner ?? ''} onChange={(event) => update(index, 'owner', event.target.value)} />
          </div>
        ))}
      </div>
      <Button type="button" onClick={save}>Guardar ordenes</Button>
      {saved ? <ChiguiBubble context="logro" message="Ordenes de trabajo guardadas localmente." /> : null}
    </Card>
  )
}
