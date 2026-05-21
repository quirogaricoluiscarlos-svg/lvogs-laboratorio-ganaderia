import { useEffect, useState } from 'react'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { readStorage, writeStorage } from '../../services/storage.service.js'
import { sanitaryActivities } from './zone2.data.js'

const STORAGE_KEY = 'lvogs.zone2.sanitaryCalendar'

export default function SanitaryCalendar() {
  const [calendar, setCalendar] = useState({})
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setCalendar(readStorage(STORAGE_KEY, {}))
  }, [])

  function update(activity, field, value) {
    setCalendar((current) => ({
      ...current,
      [activity]: { ...(current[activity] ?? {}), [field]: value },
    }))
  }

  function save() {
    writeStorage(STORAGE_KEY, calendar)
    setSaved(true)
  }

  return (
    <Card as="section" className="zone1-card">
      <Badge tone="info">Calendario</Badge>
      <h3>Calendario sanitario</h3>
      <div className="checklist-grid">
        {sanitaryActivities.map((activity) => (
          <div className="checklist-item" key={activity}>
            <strong>{activity}</strong>
            <input type="date" value={calendar[activity]?.date ?? ''} onChange={(event) => update(activity, 'date', event.target.value)} />
            <input type="text" placeholder="Responsable" value={calendar[activity]?.owner ?? ''} onChange={(event) => update(activity, 'owner', event.target.value)} />
          </div>
        ))}
      </div>
      <Button type="button" onClick={save}>Guardar calendario</Button>
      {saved ? <ChiguiBubble context="logro" message="Calendario sanitario guardado localmente." /> : null}
    </Card>
  )
}
