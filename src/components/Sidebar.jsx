import { NavLink } from 'react-router-dom'

function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Navegación del panel">
      <span className="sidebar-label">Workspace</span>
      <nav className="sidebar-nav">
        <NavLink to="/dashboard" end>
          Resumen
        </NavLink>
        <NavLink to="/dashboard/documents">Documentos</NavLink>
        <NavLink to="/dashboard/settings">Configuración</NavLink>
      </nav>
    </aside>
  )
}

export default Sidebar