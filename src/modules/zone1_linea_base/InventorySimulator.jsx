import { useMemo, useState } from 'react'
import Badge from '../../components/common/Badge.jsx'
import Button from '../../components/common/Button.jsx'
import Card from '../../components/common/Card.jsx'
import ChiguiBubble from '../../components/chigui/ChiguiBubble.jsx'
import { animalCategories, inventoryAnimals } from './zone1.data.js'

export default function InventorySimulator() {
  const [answers, setAnswers] = useState({})
  const [idList, setIdList] = useState(inventoryAnimals.map((animal) => animal.id).join(', '))
  const [result, setResult] = useState(null)

  const duplicateIds = useMemo(() => {
    const ids = idList
      .split(',')
      .map((value) => value.trim())
      .filter(Boolean)
    return ids.filter((id, index) => ids.indexOf(id) !== index)
  }, [idList])

  function evaluate() {
    const hits = inventoryAnimals.filter((animal) => answers[animal.id] === animal.category).length
    setResult({
      hits,
      total: inventoryAnimals.length,
      hasDuplicates: duplicateIds.length > 0,
    })
  }

  return (
    <Card as="section" className="zone1-card">
      <Badge tone="success">Simulador</Badge>
      <h3>Inventario ganadero</h3>
      <p>Clasifica los animales por categoria y verifica si existen IDs duplicados.</p>
      <div className="responsive-table" role="region" aria-label="Inventario demo">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Potrero</th>
              <th>Categoria</th>
            </tr>
          </thead>
          <tbody>
            {inventoryAnimals.map((animal) => (
              <tr key={animal.id}>
                <td>{animal.id}</td>
                <td>{animal.paddock}</td>
                <td>
                  <select
                    value={answers[animal.id] ?? ''}
                    onChange={(event) =>
                      setAnswers((current) => ({ ...current, [animal.id]: event.target.value }))
                    }
                  >
                    <option value="">Selecciona</option>
                    {animalCategories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="field">
        <label htmlFor="inventoryIds">IDs registrados para validar duplicados</label>
        <textarea
          id="inventoryIds"
          value={idList}
          rows="3"
          onChange={(event) => setIdList(event.target.value)}
        />
      </div>
      <Button type="button" onClick={evaluate}>
        Evaluar inventario
      </Button>
      {result ? (
        <ChiguiBubble
          context={result.hits === result.total && !result.hasDuplicates ? 'logro' : 'avance'}
          message={`Aciertos: ${result.hits}/${result.total}. ${
            result.hasDuplicates
              ? `Hay IDs duplicados: ${[...new Set(duplicateIds)].join(', ')}.`
              : 'No se detectaron IDs duplicados.'
          }`}
        />
      ) : null}
    </Card>
  )
}
