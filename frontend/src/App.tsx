import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from '@/context/AuthContext'
import { ProgresoProvider } from '@/context/ProgresoContext'

// Páginas
import LoginPage     from '@/pages/LoginPage'
import RutaAprendiz  from '@/pages/aprendiz/RutaAprendiz'
import PanelInstructor from '@/pages/instructor/PanelInstructor'
import PanelAdmin    from '@/pages/admin/PanelAdmin'
import NotFoundPage  from '@/pages/NotFoundPage'

// Componente de ruta protegida por rol
function RutaProtegida({
  children,
  rol,
}: {
  children: React.ReactNode
  rol: 'aprendiz' | 'instructor' | 'admin'
}) {
  const { usuario, cargando } = useAuth()

  if (cargando) return (
    <div className="min-h-screen flex items-center justify-center bg-lvogs-bg">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-4 border-sena-verde border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-lvogs-gris">Cargando LVOGS...</p>
      </div>
    </div>
  )

  if (!usuario) return <Navigate to="/login" replace />
  if (usuario.rol !== rol) return <Navigate to={`/${usuario.rol}`} replace />

  return <>{children}</>
}

function AppRoutes() {
  const { usuario } = useAuth()

  return (
    <Routes>
      {/* Redirigir raíz según rol */}
      <Route
        path="/"
        element={
          usuario
            ? <Navigate to={`/${usuario.rol}`} replace />
            : <Navigate to="/login" replace />
        }
      />

      {/* Login */}
      <Route path="/login" element={<LoginPage />} />

      {/* Aprendiz — experiencia inmersiva */}
      <Route
        path="/aprendiz/*"
        element={
          <RutaProtegida rol="aprendiz">
            <ProgresoProvider>
              <RutaAprendiz />
            </ProgresoProvider>
          </RutaProtegida>
        }
      />

      {/* Instructor — panel pedagógico */}
      <Route
        path="/instructor/*"
        element={
          <RutaProtegida rol="instructor">
            <PanelInstructor />
          </RutaProtegida>
        }
      />

      {/* Admin — panel técnico */}
      <Route
        path="/admin/*"
        element={
          <RutaProtegida rol="admin">
            <PanelAdmin />
          </RutaProtegida>
        }
      />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}
