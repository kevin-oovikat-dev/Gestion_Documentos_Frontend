import { useEffect, useState } from 'react'
import { getUsersWithDocumentCount } from '../../services/api.js'

function Personal() {
  const [users, setUsers] = useState([])
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    getUsersWithDocumentCount()
      .then(setUsers)
      .catch((requestError) => setError(requestError.message || 'No se pudo cargar el personal'))
      .finally(() => setIsLoading(false))
  }, [])

  if (isLoading) return <p className="documents-status">Cargando personal...</p>
  if (error) return <p className="error-message">{error}</p>

  return (
    <section className="personal-section">
      <div className="personal-heading">
        <div>
          <h2>Personal registrado</h2>
          <p>Usuarios y documentos registrados en el sistema.</p>
        </div>
        <span>{users.length} usuarios</span>
      </div>
      {users.length === 0 ? (
        <p className="documents-empty">No hay usuarios registrados.</p>
      ) : (
        <div className="personal-list">
          {users.map((user) => (
            <article className="personal-item" key={user.id}>
              <div>
                <h3>{user.username}</h3>
                <p>{user.email || 'Sin email'}</p>
              </div>
              <strong>{user.documentCount} documentos</strong>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Personal
