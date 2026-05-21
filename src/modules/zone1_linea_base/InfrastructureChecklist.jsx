import { useEffect, useState } from 'react'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { readStorage, writeStorage } from '../../services/storage.service.js'
import { infrastructureItems } from './zone1.data.js'

const STORAGE_KEY = 'lvogs.zone1.infrastructure'

export default function InfrastructureChecklist() {
  const [items, setItems] = useState({})
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setItems(readStorage(STORAGE_KEY, {}))
  }, [])

  function updateItem(item, field, value) {
    setItems((current) => ({
      ...current,
      [item]: {
        ...(current[item] ?? {}),
        [field]: value,
      },
    }))
  }

  function saveChecklist() {
    writeStorage(STORAGE_KEY, items)
    setSaved(true)
  }

  return (
    <Card as="section" className="zone1-card">
      <Badge tone="info">Checklist</Badge>
      <h3>Infraestructura critica</h3>
      <p>Califica cada elemento y registra una observacion breve.</p>
      <div className="checklist-grid">
        {infrastructureItems.map((item) => (
          <div className="checklist-item" key={item}>
            <strong>{item}</strong>
            <select
              value={items[item]?.rating ?? ''}
              onChange={(event) => updateItem(item, 'rating', event.target.value)}
            >
              <option value="">Calificar</option>
              <option value="bueno">bueno</option>
              <option value="regular">regular</option>
              <option value="malo">malo</option>
            </select>
            <input
              type="text"
              value={items[item]?.observation ?? ''}
              placeholder="Observacion breve"
              onChange={(event) => updateItem(item, 'observation', event.target.value)}
            />
          </div>
        ))}
      </div>
      <Button type="button" onClick={saveChecklist}>
        Guardar checklist
      </Button>
      {saved ? <ChiguiBubble context="logro" message="Checklist guardado en localStorage." /> : null}
    </Card>
  )
}
