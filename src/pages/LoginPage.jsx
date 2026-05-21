import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Badge from '../components/common/Badge.jsx'
import Button from '../components/common/Button.jsx'
import Card from '../components/common/Card.jsx'
import AuthLayout from '../components/layout/AuthLayout.jsx'
import ChiguiBubble from '../components/chigui/ChiguiBubble.jsx'
import { getDemoUsers, getDemoUsersHybrid, loginDemo } from '../services/auth.demo.service.js'

export default function LoginPage() {
  const navigate = useNavigate()
  const demoUsers = useMemo(() => getDemoUsers(), [])
  const [availableUsers, setAvailableUsers] = useState(demoUsers)
  const [selectedUserId, setSelectedUserId] = useState(demoUsers[0]?.id ?? '')
  const [password, setPassword] = useState('Aprendiz123')
  const [accepted, setAccepted] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    getDemoUsersHybrid().then((users) => {
      if (!active) return
      setAvailableUsers(users)
      setSelectedUserId((currentId) => users.find((user) => user.id === currentId)?.id ?? users[0]?.id ?? '')
    })
    return () => {
      active = false
    }
  }, [])

  const selectedUser = availableUsers.find((user) => user.id === selectedUserId) ?? availableUsers[0]

  function handleUserChange(event) {
    const nextUser = availableUsers.find((user) => user.id === event.target.value)
    setSelectedUserId(event.target.value)

    if (nextUser?.role === 'aprendiz') setPassword('Aprendiz123')
    if (nextUser?.role === 'instructor') setPassword('Instructor123')
    if (nextUser?.role === 'administrador') setPassword('Admin123')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const result = await loginDemo({
      email: selectedUser.email,
      password,
      role: selectedUser.role,
      acceptDataTreatment: accepted,
    })

    if (!result.ok) {
      setError(result.error)
      return
    }

    navigate(result.redirectTo)
  }

  return (
    <AuthLayout
      intro={
        <ChiguiBubble
          context="bienvenida"
          message="Selecciona un usuario demo. LVOGS redirecciona segun el rol y guarda la sesion localmente."
        />
      }
    >
      <Card as="section">
        <Badge tone="info">Acceso demo</Badge>
        <h2>Ingreso por rol</h2>
        <p>
          Usa los usuarios demo para validar aprendiz, instructor y administrador.
        </p>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="demoUser">Usuario demo</label>
            <select id="demoUser" name="demoUser" value={selectedUserId} onChange={handleUserChange}>
              {availableUsers.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} - {user.role} - {user.email}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="password">Clave demo</label>
            <input
              id="password"
              name="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>
          <label className="check-field">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(event) => setAccepted(event.target.checked)}
            />
            <span>
              Acepto el tratamiento de mis datos academicos, de acceso, progreso,
              evidencias y resultados dentro del entorno LVOGS con fines formativos.
            </span>
          </label>
          {error ? (
            <ChiguiBubble context="error-suave" message={error} />
          ) : null}
          <div className="demo-credentials">
            <strong>Credenciales actuales:</strong>
            <span>{selectedUser.email}</span>
            <span>{password}</span>
          </div>
          <Button type="submit">Ingresar a LVOGS</Button>
        </form>
      </Card>
    </AuthLayout>
  )
}
