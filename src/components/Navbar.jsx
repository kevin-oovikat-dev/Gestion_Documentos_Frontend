import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header className="topbar">
      <Link className="brand" to="/">
        Gestion Documentos
      </Link>
    </header>
  )
}

export default Navbar