import Badge from '../common/Badge.jsx'
import Button from '../common/Button.jsx'

function splitName(name) {
  const parts = String(name).split(' ')
  return {
    firstName: parts.slice(0, -1).join(' ') || parts[0],
    lastName: parts.length > 1 ? parts.at(-1) : 'Demo',
  }
}

export default function UserManagementTable({ users, fichas, onToggleStatus, onChangeRole, onSelectUser }) {
  return (
    <div className="responsive-table">
      <table>
        <thead>
          <tr>
            <th>Nombres</th>
            <th>Apellidos</th>
            <th>Documento</th>
            <th>Correo</th>
            <th>Rol</th>
            <th>Ficha</th>
            <th>Estado</th>
            <th>Ultimo acceso</th>
            <th>Acciones demo</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => {
            const { firstName, lastName } = splitName(user.name)
            return (
              <tr key={user.id}>
                <td>{firstName}</td>
                <td>{lastName}</td>
                <td>{user.document}</td>
                <td>{user.email}</td>
                <td>
                  <select value={user.role} onChange={(event) => onChangeRole(user.id, event.target.value)}>
                    <option value="aprendiz">Aprendiz</option>
                    <option value="instructor">Instructor</option>
                    <option value="administrador">Administrador</option>
                  </select>
                </td>
                <td>{fichas.find((ficha) => ficha.id === user.fichaId)?.code ?? 'No aplica'}</td>
                <td>
                  <Badge tone={user.status === 'activo' ? 'success' : 'warning'}>{user.status}</Badge>
                </td>
                <td>{user.lastAccess ?? 'Sin registro'}</td>
                <td>
                  <div className="table-actions">
                    <Button variant="secondary" onClick={() => onSelectUser(user)}>
                      Ver detalle
                    </Button>
                    <Button variant="ghost" onClick={() => onToggleStatus(user.id)}>
                      {user.status === 'activo' ? 'Desactivar' : 'Activar'}
                    </Button>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
