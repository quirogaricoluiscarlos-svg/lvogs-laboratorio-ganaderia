import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import type { Usuario, Rol } from '@/types'
import { api } from '@/utils/api'

interface AuthState {
  usuario: Usuario | null
  token: string | null
  cargando: boolean
}

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  esRol: (rol: Rol) => boolean
}

const AuthContext = createContext<AuthContextType | null>(null)

// ---- Usuarios demo (solo en DEV, sin backend) ----
const DEMO_TOKEN_PREFIX = 'demo__'

const DEMO_USUARIOS: Record<string, { pass: string; usuario: Usuario }> = {
  'aprendiz@demo.co': {
    pass: 'demo1234',
    usuario: {
      id: 'demo-aprendiz-1',
      nombres: 'Ana',
      apellidos: 'García',
      email: 'aprendiz@demo.co',
      documento: '10000001',
      codigoFicha: 'DEMO-2025',
      rol: 'aprendiz',
      creadoEn: '2025-01-01T00:00:00Z',
    },
  },
  'instructor@demo.co': {
    pass: 'demo1234',
    usuario: {
      id: 'demo-instructor-1',
      nombres: 'Carlos',
      apellidos: 'Mendoza',
      email: 'instructor@demo.co',
      documento: '10000002',
      codigoFicha: 'DEMO-2025',
      rol: 'instructor',
      creadoEn: '2025-01-01T00:00:00Z',
    },
  },
  'admin@demo.co': {
    pass: 'demo1234',
    usuario: {
      id: 'demo-admin-1',
      nombres: 'Laura',
      apellidos: 'Torres',
      email: 'admin@demo.co',
      documento: '10000003',
      codigoFicha: 'DEMO-2025',
      rol: 'admin',
      creadoEn: '2025-01-01T00:00:00Z',
    },
  },
}

function tryDemoLogin(email: string, password: string): { token: string; usuario: Usuario } | null {
  if (!import.meta.env.DEV) return null
  const entry = DEMO_USUARIOS[email]
  if (!entry || entry.pass !== password) return null
  const token = `${DEMO_TOKEN_PREFIX}${btoa(email)}`
  return { token, usuario: entry.usuario }
}

function restoreDemoSession(token: string): Usuario | null {
  if (!token.startsWith(DEMO_TOKEN_PREFIX)) return null
  try {
    const email = atob(token.slice(DEMO_TOKEN_PREFIX.length))
    return DEMO_USUARIOS[email]?.usuario ?? null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    usuario: null,
    token: localStorage.getItem('lvogs_token'),
    cargando: true,
  })

  // Al iniciar, verificar token guardado
  useEffect(() => {
    const token = localStorage.getItem('lvogs_token')
    if (!token) { setState(s => ({ ...s, cargando: false })); return }

    // Sesión demo — restaurar sin llamada a API
    const demoUsuario = restoreDemoSession(token)
    if (demoUsuario) {
      setState({ usuario: demoUsuario, token, cargando: false })
      return
    }

    api.get('/auth/me', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setState({ usuario: res.data, token, cargando: false }))
      .catch(() => {
        localStorage.removeItem('lvogs_token')
        setState({ usuario: null, token: null, cargando: false })
      })
  }, [])

  const login = async (email: string, password: string) => {
    // Intentar login demo primero (solo DEV)
    const demo = tryDemoLogin(email, password)
    if (demo) {
      localStorage.setItem('lvogs_token', demo.token)
      setState({ usuario: demo.usuario, token: demo.token, cargando: false })
      return
    }

    const form = new URLSearchParams()
    form.append('username', email)
    form.append('password', password)
    const res = await api.post('/auth/login', form, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    })
    const { access_token, usuario } = res.data
    localStorage.setItem('lvogs_token', access_token)
    setState({ usuario, token: access_token, cargando: false })
  }

  const logout = () => {
    localStorage.removeItem('lvogs_token')
    setState({ usuario: null, token: null, cargando: false })
  }

  const esRol = (rol: Rol) => state.usuario?.rol === rol

  return (
    <AuthContext.Provider value={{ ...state, login, logout, esRol }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}
