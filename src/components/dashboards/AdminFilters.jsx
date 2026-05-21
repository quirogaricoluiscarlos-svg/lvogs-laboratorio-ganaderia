export default function AdminFilters({ filters, fichas, onChange }) {
  function updateFilter(key, value) {
    onChange({ ...filters, [key]: value })
  }

  return (
    <section className="instructor-filters" aria-label="Filtros administrativos">
      <label>
        Rol
        <select value={filters.role} onChange={(event) => updateFilter('role', event.target.value)}>
          <option value="all">Todos</option>
          <option value="aprendiz">Aprendiz</option>
          <option value="instructor">Instructor</option>
          <option value="administrador">Administrador</option>
        </select>
      </label>
      <label>
        Estado
        <select value={filters.status} onChange={(event) => updateFilter('status', event.target.value)}>
          <option value="all">Todos</option>
          <option value="activo">Activo</option>
          <option value="inactivo">Inactivo</option>
        </select>
      </label>
      <label>
        Ficha
        <select value={filters.fichaId} onChange={(event) => updateFilter('fichaId', event.target.value)}>
          <option value="all">Todas</option>
          {fichas.map((ficha) => (
            <option value={ficha.id} key={ficha.id}>
              {ficha.code}
            </option>
          ))}
        </select>
      </label>
    </section>
  )
}
