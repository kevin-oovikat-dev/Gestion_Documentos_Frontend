import { useEffect, useState } from 'react'
import { Link, Navigate, Outlet, useLocation } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Sidebar from '../../components/Sidebar.jsx'
import { getDashboardSummary, hasValidToken } from '../../services/api.js'

function Dashboard() {
  const location = useLocation()
  const isDocuments = location.pathname.includes('/documents')
  const isPersonal = location.pathname.includes('/personal')
  const isSummary = location.pathname === '/dashboard'
  const title = isDocuments ? 'Documentos' : isPersonal ? 'Personal' : 'Resumen'
  const [summary, setSummary] = useState(null)
  const [summaryError, setSummaryError] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(hasValidToken)

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setIsAuthenticated(false)
  }

  useEffect(() => {
    if (!isSummary || !isAuthenticated) return

    getDashboardSummary()
      .then(setSummary)
      .catch((error) => {
        if (error.status === 401 || error.status === 403) {
          setIsAuthenticated(false)
          return
        }
        setSummaryError(error.message || 'No se pudo cargar el resumen')
      })
  }, [isAuthenticated, isSummary])

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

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
            <Link className="button-link secondary" to="/" onClick={handleLogout}>
              Cerrar sesión
            </Link>
          </div>
          {isSummary && summaryError && <p className="error-message">{summaryError}</p>}
          {isSummary && !summaryError && (
            <div className="dashboard-grid">
              <div className="dashboard-card">
                <span className="mini-label">Documentos registrados</span>
                <strong>{summary ? summary.privateDocuments : '...'}</strong>
              </div>
              <div className="dashboard-card accent">
                <span className="mini-label">Documentos públicos</span>
                <strong>{summary ? summary.publicDocuments : '...'}</strong>
              </div>
              <div className="dashboard-card">
                <span className="mini-label">Usuarios registrados</span>
                <strong>{summary ? summary.registeredUsers : '...'}</strong>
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