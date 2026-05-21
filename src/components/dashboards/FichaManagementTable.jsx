import Badge from '../common/Badge.jsx'
import Button from '../common/Button.jsx'

export default function FichaManagementTable({ fichas, instructors, onUpdateFicha, onCreateFicha }) {
  return (
    <section className="admin-section">
      <div className="report-section__header">
        <div>
          <h2>Gestion de fichas</h2>
          <p>Edicion demo local de programa, estado e instructor asignado.</p>
        </div>
        <Button onClick={onCreateFicha}>Crear ficha demo</Button>
      </div>
      <div className="responsive-table">
        <table>
          <thead>
            <tr>
              <th>Codigo</th>
              <th>Nombre</th>
              <th>Programa</th>
              <th>Centro</th>
              <th>Instructor</th>
              <th>Aprendices</th>
              <th>Estado</th>
              <th>Progreso</th>
            </tr>
          </thead>
          <tbody>
            {fichas.map((ficha) => (
              <tr key={ficha.id}>
                <td>{ficha.code}</td>
                <td>
                  <input
                    value={ficha.name}
                    onChange={(event) => onUpdateFicha(ficha.id, { name: event.target.value })}
                  />
                </td>
                <td>
                  <input
                    value={ficha.program}
                    onChange={(event) => onUpdateFicha(ficha.id, { program: event.target.value })}
                  />
                </td>
                <td>{ficha.center}</td>
                <td>
                  <select
                    value={ficha.instructorId}
                    onChange={(event) => onUpdateFicha(ficha.id, { instructorId: event.target.value })}
                  >
                    {instructors.map((instructor) => (
                      <option value={instructor.id} key={instructor.id}>
                        {instructor.name}
                      </option>
                    ))}
                  </select>
                </td>
                <td>{ficha.apprenticesCount}</td>
                <td>
                  <button
                    className="plain-action"
                    type="button"
                    onClick={() =>
                      onUpdateFicha(ficha.id, { status: ficha.status === 'activa' ? 'inactiva' : 'activa' })
                    }
                  >
                    <Badge tone={ficha.status === 'activa' ? 'success' : 'warning'}>{ficha.status}</Badge>
                  </button>
                </td>
                <td>{ficha.averageProgress}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
