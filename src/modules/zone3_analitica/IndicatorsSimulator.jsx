import { useState } from 'react'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { writeStorage } from '../../services/storage.service.js'
import { demoMetrics, indicatorTargets } from './zone3.data.js'

const STORAGE_KEY = 'lvogs.zone3.indicators'

function getStatus(value, target, mode = 'higher') {
  if (mode === 'lower') {
    if (value <= target.green) return 'verde'
    if (value <= target.yellow) return 'amarillo'
    return 'rojo'
  }
  if (value >= target.green) return 'verde'
  if (value >= target.yellow) return 'amarillo'
  return 'rojo'
}

function statusTone(status) {
  if (status === 'verde') return 'success'
  if (status === 'amarillo') return 'warning'
  return 'warning'
}

export function calculateIndicators(data = demoMetrics) {
  const natality = (data.liveBirths / data.cows) * 100
  const mortality = (data.deaths / data.initialInventory) * 100
  const calfMortality = (data.calfDeaths / data.calves) * 100
  const dailyGain = (data.finalWeight - data.initialWeight) / data.days
  const costPerKilo = data.totalCosts / data.kilosProduced
  const margin = data.income - data.totalCosts

  return [
    {
      id: 'natality',
      name: 'Tasa de natalidad',
      value: natality,
      unit: '%',
      status: getStatus(natality, indicatorTargets.natality),
    },
    {
      id: 'mortality',
      name: 'Tasa de mortalidad',
      value: mortality,
      unit: '%',
      status: getStatus(mortality, indicatorTargets.mortality, 'lower'),
    },
    {
      id: 'calfMortality',
      name: 'Mortalidad de terneros',
      value: calfMortality,
      unit: '%',
      status: getStatus(calfMortality, { green: 5, yellow: 9 }, 'lower'),
    },
    {
      id: 'dailyGain',
      name: 'Ganancia diaria de peso',
      value: dailyGain,
      unit: 'kg/dia',
      status: getStatus(dailyGain, indicatorTargets.dailyGain),
    },
    {
      id: 'costPerKilo',
      name: 'Costo por kilo producido',
      value: costPerKilo,
      unit: '$/kg',
      status: getStatus(costPerKilo, indicatorTargets.costPerKilo, 'lower'),
    },
    {
      id: 'margin',
      name: 'Margen basico',
      value: margin,
      unit: '$',
      status: getStatus(margin, indicatorTargets.margin),
    },
  ]
}

export default function IndicatorsSimulator() {
  const [results, setResults] = useState([])
  const [saved, setSaved] = useState(false)

  function calculate() {
    const nextResults = calculateIndicators()
    setResults(nextResults)
    writeStorage(STORAGE_KEY, nextResults)
    setSaved(true)
  }

  return (
    <Card as="section" className="zone1-card">
      <Badge tone="success">Simulador</Badge>
      <h3>Indicadores de El Porvenir</h3>
      <p>Calcula indicadores productivos, reproductivos y financieros con datos demo.</p>
      <div className="responsive-table" role="region" aria-label="Datos demo de indicadores">
        <table>
          <tbody>
            {Object.entries(demoMetrics).map(([key, value]) => (
              <tr key={key}>
                <td>{key}</td>
                <td>{typeof value === 'number' ? value.toLocaleString('es-CO') : value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Button type="button" onClick={calculate}>Calcular indicadores</Button>
      {results.length ? (
        <div className="indicator-grid">
          {results.map((result) => (
            <Card key={result.id}>
              <Badge tone={statusTone(result.status)}>{result.status}</Badge>
              <h3>{result.name}</h3>
              <p>
                <strong>
                  {result.unit === '$'
                    ? `$${Math.round(result.value).toLocaleString('es-CO')}`
                    : `${result.value.toFixed(2)} ${result.unit}`}
                </strong>
              </p>
            </Card>
          ))}
        </div>
      ) : null}
      {saved ? <ChiguiBubble context="logro" message="Indicadores calculados y guardados localmente." /> : null}
    </Card>
  )
}
