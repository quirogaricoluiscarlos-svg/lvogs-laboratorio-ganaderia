import { useState, FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate   = useNavigate()

  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [error,    setError]    = useState('')
  const [cargando, setCargando] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setCargando(true)
    try {
      await login(email, password)
      navigate('/')
    } catch {
      setError('Correo o contraseña incorrectos. Verifica tus datos.')
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="min-h-screen bg-lvogs-bg flex flex-col">

      {/* Header institucional */}
      <header className="bg-sena-verde text-white px-6 py-4 flex items-center gap-3">
        <span className="text-2xl">🐄</span>
        <div>
          <h1 className="font-semibold text-base leading-tight">LVOGS</h1>
          <p className="text-xs opacity-80">SENA · Centro Agroindustrial del Meta</p>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-sm">

          {/* Logo / título */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-sena-verde-claro rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">
              🌱
            </div>
            <h2 className="text-xl font-semibold text-gray-800">
              Laboratorio Virtual Ganadero
            </h2>
            <p className="text-sm text-lvogs-gris mt-1">
              Plataforma de Experiencia Formativa Inmersiva
            </p>
          </div>

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="card p-6 space-y-4">

            {error && (
              <div className="bg-lvogs-rojo-claro border border-red-200 text-lvogs-rojo
                              text-sm px-3 py-2.5 rounded-lg animate-in">
                ⚠️ {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Correo electrónico
              </label>
              <input
                type="email"
                className="input"
                placeholder="tu.correo@sena.edu.co"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Contraseña
              </label>
              <input
                type="password"
                className="input"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              disabled={cargando}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {cargando ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Iniciando...
                </>
              ) : 'Ingresar a LVOGS'}
            </button>
          </form>

          {/* Cuentas de demo para desarrollo */}
          {import.meta.env.DEV && (
            <div className="mt-4 card p-4">
              <p className="text-xs font-medium text-lvogs-gris mb-2">
                🔧 Cuentas de prueba (solo desarrollo)
              </p>
              {[
                { rol: 'Aprendiz',    email: 'aprendiz@demo.co',    pass: 'demo1234' },
                { rol: 'Instructor',  email: 'instructor@demo.co',  pass: 'demo1234' },
                { rol: 'Admin',       email: 'admin@demo.co',       pass: 'demo1234' },
              ].map(c => (
                <button
                  key={c.rol}
                  onClick={() => { setEmail(c.email); setPassword(c.pass) }}
                  className="block w-full text-left text-xs text-lvogs-azul hover:underline mb-1"
                >
                  {c.rol}: {c.email}
                </button>
              ))}
            </div>
          )}

        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-4 text-xs text-gray-400">
        LVOGS v1.0 · Competencia 220601070 · SENA 2025
      </footer>
    </div>
  )
}
