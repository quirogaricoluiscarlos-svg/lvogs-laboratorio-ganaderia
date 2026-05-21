import { NavLink } from 'react-router-dom'
import InstallPwaButton from '../common/InstallPwaButton.jsx'
import { getCurrentUser } from '../../services/auth.demo.service.js'

const navItems = [
  { to: '/aprendiz', label: 'Aprendiz', roles: ['aprendiz'] },
  { to: '/zona/1', label: 'Zonas RAP', roles: ['aprendiz'] },
  { to: '/reporte', label: 'Reporte', roles: ['aprendiz'] },
  { to: '/instructor', label: 'Instructor', roles: ['instructor'] },
  { to: '/admin', label: 'Administrador', roles: ['administrador'] },
]

export default function AppLayout({ children }) {
  const currentUser = getCurrentUser()
  const visibleNavItems = currentUser
    ? navItems.filter((item) => item.roles.includes(currentUser.role))
    : navItems

  return (
    <div className="app-layout">
      <a className="skip-link" href="#main-content">
        Saltar al contenido
      </a>
      <header className="app-header">
        <div className="app-header__inner">
          <NavLink to="/login" className="brand" aria-label="Ir al inicio LVOGS">
            <span className="brand__name">LVOGS</span>
            <span className="brand__label">Laboratorio Virtual Ganadero</span>
          </NavLink>
          <nav aria-label="Navegacion principal">
            <ul className="nav-list">
              {visibleNavItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      ['nav-link', isActive ? 'is-active' : ''].filter(Boolean).join(' ')
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <InstallPwaButton />
        </div>
      </header>
      <main id="main-content" className="page-container">
        {children}
      </main>
    </div>
  )
}
