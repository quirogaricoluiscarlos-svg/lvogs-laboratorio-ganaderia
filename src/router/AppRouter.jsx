import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import LoginPage from '../pages/LoginPage.jsx'
import ApprenticeDashboard from '../pages/ApprenticeDashboard.jsx'
import InstructorDashboard from '../pages/InstructorDashboard.jsx'
import AdminDashboard from '../pages/AdminDashboard.jsx'
import ZonePage from '../pages/ZonePage.jsx'
import ReportPage from '../pages/ReportPage.jsx'
import { getCurrentUser, getRoleRoute } from '../services/auth.demo.service.js'

function RequireRole({ role, children }) {
  const user = getCurrentUser()

  if (!user) return <Navigate to="/login" replace />
  if (user.role !== role) return <Navigate to={getRoleRoute(user.role)} replace />
  return children
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/aprendiz"
          element={
            <RequireRole role="aprendiz">
              <ApprenticeDashboard />
            </RequireRole>
          }
        />
        <Route
          path="/instructor"
          element={
            <RequireRole role="instructor">
              <InstructorDashboard />
            </RequireRole>
          }
        />
        <Route
          path="/admin"
          element={
            <RequireRole role="administrador">
              <AdminDashboard />
            </RequireRole>
          }
        />
        <Route
          path="/zona/:zoneId"
          element={
            <RequireRole role="aprendiz">
              <ZonePage />
            </RequireRole>
          }
        />
        <Route
          path="/reporte"
          element={
            <RequireRole role="aprendiz">
              <ReportPage />
            </RequireRole>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
