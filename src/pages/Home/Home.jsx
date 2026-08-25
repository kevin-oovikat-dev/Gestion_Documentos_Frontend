import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'

function Home() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-content">
        <section className="hero-card">
          <div className="hero-copy">
            <span className="eyebrow">Plataforma digital</span>
            <h1>Gestiona tus documentos con orden y seguridad.</h1>
            <p>
              Centraliza archivos, controla accesos y mejora la administración de tus
              procesos desde un único lugar.
            </p>
            <div className="hero-actions">
              <Link className="button-link" to="/register">
                Crear cuenta
              </Link>
              <Link className="button-link secondary" to="/login">
                Iniciar sesión
              </Link>
            </div>
          </div>
          <div className="hero-panel">
            <div className="mini-card">
              <span className="mini-label">Documentos</span>
              <strong>1,248</strong>
            </div>
            <div className="mini-card accent">
              <span className="mini-label">Usuarios activos</span>
              <strong>96</strong>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Home