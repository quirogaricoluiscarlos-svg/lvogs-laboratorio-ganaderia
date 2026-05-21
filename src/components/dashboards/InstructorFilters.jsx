export default function InstructorFilters({ filters, fichas, onChange }) {
  function updateFilter(key, value) {
    onChange({ ...filters, [key]: value })
  }

  return (
    <section className="instructor-filters" aria-label="Filtros del panel instructor">
      <label>
        Ficha
        <select value={filters.fichaId} onChange={(event) => updateFilter('fichaId', event.target.value)}>
          <option value="all">Todas</option>
          {fichas.map((ficha) => (
            <option value={ficha.id} key={ficha.id}>
              {ficha.code} - {ficha.program}
            </option>
          ))}
        </select>
      </label>
      <label>
        Zona
        <select value={filters.zone} onChange={(event) => updateFilter('zone', event.target.value)}>
          <option value="all">Todas</option>
          <option value="sin iniciar">Sin iniciar</option>
          <option value="Zona 1">Zona 1</option>
          <option value="Zona 2">Zona 2</option>
          <option value="Zona 3">Zona 3</option>
          <option value="Zona 4">Zona 4</option>
          <option value="Completado">Completado</option>
        </select>
      </label>
      <label>
        Estado
        <select value={filters.status} onChange={(event) => updateFilter('status', event.target.value)}>
          <option value="all">Todos</option>
          <option value="sin iniciar">Sin iniciar</option>
          <option value="en progreso">En progreso</option>
          <option value="completado">Completado</option>
        </select>
      </label>
      <label>
        Riesgo
        <select value={filters.risk} onChange={(event) => updateFilter('risk', event.target.value)}>
          <option value="all">Todos</option>
          <option value="verde">Verde</option>
          <option value="amarillo">Amarillo</option>
          <option value="rojo">Rojo</option>
        </select>
      </label>
      <label>
        XP
        <select value={filters.xpRange} onChange={(event) => updateFilter('xpRange', event.target.value)}>
          <option value="all">Todos</option>
          <option value="0-199">0 a 199</option>
          <option value="200-599">200 a 599</option>
          <option value="600-999">600 a 999</option>
          <option value="1000+">1000+</option>
        </select>
      </label>
    </section>
  )
}
