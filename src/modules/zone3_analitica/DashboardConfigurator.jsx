import { useEffect, useState } from 'react'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { readStorage, writeStorage } from '../../services/storage.service.js'
import { dashboardIndicatorOptions } from './zone3.data.js'

const STORAGE_KEY = 'lvogs.zone3.dashboard'

export default function DashboardConfigurator() {
  const [config, setConfig] = useState({})
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setConfig(readStorage(STORAGE_KEY, {}))
  }, [])

  function toggle(indicator) {
    setConfig((current) => ({
      ...current,
      [indicator]: {
        ...(current[indicator] ?? { target: '' }),
        selected: !current[indicator]?.selected,
      },
    }))
  }

  function updateTarget(indicator, value) {
    setConfig((current) => ({
      ...current,
      [indicator]: {
        ...(current[indicator] ?? {}),
        target: value,
      },
    }))
  }

  const selectedIndicators = dashboardIndicatorOptions.filter((indicator) => config[indicator]?.selected)

  function save() {
    writeStorage(STORAGE_KEY, config)
    setSaved(true)
  }

  return (
    <Card as="section" className="zone1-card">
      <Badge tone="info">Dashboard</Badge>
      <h3>Configurador de indicadores</h3>
      <p>Selecciona minimo 4 indicadores y define metas de seguimiento.</p>
      <div className="checklist-grid">
        {dashboardIndicatorOptions.map((indicator) => (
          <label className="checklist-item" key={indicator}>
            <span>
              <input
                type="checkbox"
                checked={Boolean(config[indicator]?.selected)}
                onChange={() => toggle(indicator)}
              />{' '}
              <strong>{indicator}</strong>
            </span>
            <input
              type="text"
              placeholder="Meta"
              value={config[indicator]?.target ?? ''}
              onChange={(event) => updateTarget(indicator, event.target.value)}
            />
          </label>
        ))}
      </div>
      <div className="indicator-grid">
        {selectedIndicators.map((indicator) => (
          <Card key={indicator}>
            <Badge tone="success">Personal</Badge>
            <h3>{indicator}</h3>
            <p>Meta: {config[indicator]?.target || 'sin definir'}</p>
          </Card>
        ))}
      </div>
      <Button type="button" onClick={save} disabled={selectedIndicators.length < 4}>
        Guardar dashboard
      </Button>
      {saved ? (
        <ChiguiBubble context="logro" message="Dashboard personal guardado en localStorage." />
      ) : selectedIndicators.length < 4 ? (
        <ChiguiBubble context="avance" message="Selecciona al menos 4 indicadores para guardar." />
      ) : null}
    </Card>
  )
}
