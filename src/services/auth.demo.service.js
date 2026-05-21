import users from '../data/users.demo.json'
import fichas from '../data/fichas.demo.json'
import { get } from './api.client.js'
import { getProgressForUser } from './progress.service.js'
import { clearActiveUser, getActiveUser, setActiveUser } from './storage.service.js'

const ROLE_ROUTES = {
  aprendiz: '/aprendiz',
  instructor: '/instructor',
  administrador: '/admin',
}

function sanitizeUser(user) {
  const { password, ...publicUser } = user
  const ficha = user.fichaId ? fichas.find((item) => item.id === user.fichaId) : null

  return {
    ...publicUser,
    ficha,
  }
}

function sanitizeServerUser(user) {
  const ficha = user.fichaId ? fichas.find((item) => item.id === user.fichaId) : null
  return { ...user, ficha }
}

export function getDemoUsers() {
  return users.map(sanitizeUser)
}

export async function getDemoUsersHybrid() {
  const response = await get('/users')
  if (!response.ok || !Array.isArray(response.data)) return getDemoUsers()
  const serverUsers = response.data.map((user) => {
    const localUser = users.find((item) => item.email === user.email)
    return sanitizeServerUser({
      ...localUser,
      ...user,
      password: localUser?.password,
    })
  })
  return serverUsers.length ? serverUsers : getDemoUsers()
}

export function getDemoUserByRole(role) {
  const user = users.find((item) => item.role === role)
  return user ? sanitizeUser(user) : null
}

export async function loginDemo({ email, password, role, acceptDataTreatment }) {
  if (!acceptDataTreatment) {
    return {
      ok: false,
      error: 'Debes aceptar el tratamiento academico de datos para ingresar.',
    }
  }

  const hybridUsers = await getDemoUsersHybrid()
  const user = hybridUsers.find(
    (item) =>
      item.email.toLowerCase() === email.toLowerCase() &&
      item.password === password &&
      item.role === role,
  )

  if (!user) {
    return {
      ok: false,
      error: 'Usuario demo no encontrado. Verifica correo, clave y rol.',
    }
  }

  const activeUser = sanitizeUser(user)
  setActiveUser(activeUser)
  getProgressForUser(activeUser.id)

  return {
    ok: true,
    user: activeUser,
    redirectTo: ROLE_ROUTES[activeUser.role],
  }
}

export function logoutDemo() {
  clearActiveUser()
}

export function getCurrentUser() {
  return getActiveUser()
}

export function getRoleRoute(role) {
  return ROLE_ROUTES[role] ?? '/login'
}
