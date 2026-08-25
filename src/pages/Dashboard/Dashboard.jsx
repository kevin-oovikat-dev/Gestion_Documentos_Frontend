import { Link, Outlet, useLocation } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Sidebar from '../../components/Sidebar.jsx'

function Dashboard() {
  const location = useLocation()
  const isDocuments = location.pathname.includes('/documents')
  const isSettings = location.pathname.includes('/settings')
  const title = isDocuments ? 'Documentos' : isSettings ? 'Configuración' : 'Resumen'

  return (
    <div className="app-shell">
      <Navbar />
      <div className="dashboard-shell">
        <Sidebar />
        <main className="dashboard-content">
          <div className="dashboard-heading">
            <div>
              <span className="eyebrow">Panel de control</span>
              <h1>{title}</h1>
            </div>
            <Link className="button-link secondary" to="/">
              Cerrar sesión
            </Link>
          </div>
          {location.pathname === '/dashboard' && (
            <div className="dashboard-grid">
              <div className="dashboard-card">
                <span className="mini-label">Documentos registrados</span>
                <strong>1,248</strong>
              </div>
              <div className="dashboard-card accent">
                <span className="mini-label">Usuarios activos</span>
                <strong>96</strong>
              </div>
            </div>
          )}
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Dashboard