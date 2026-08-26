import { useEffect, useState } from 'react'
import { createDocument, getDocumentTypes, getDocuments } from '../../services/api.js'

function DocumentList({ title, documents, emptyMessage }) {
  return (
    <section className="documents-section">
      <div className="documents-section-heading">
        <h2>{title}</h2>
        <span>{documents.length}</span>
      </div>
      {documents.length === 0 ? (
        <p className="documents-empty">{emptyMessage}</p>
      ) : (
        <div className="documents-list">
          {documents.map((document) => (
            <article className="document-item" key={document.id}>
              <div>
                <h3>{document.title}</h3>
                <p>{document.description || 'Sin descripción'}</p>
              </div>
              <span className="document-type">{document.documentTypeName}</span>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

function Documents() {
  const [documents, setDocuments] = useState([])
  const [documentTypes, setDocumentTypes] = useState([])
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [formValues, setFormValues] = useState({ title: '', description: '', documentTypeId: '', isPublic: false })
  const [error, setError] = useState('')
  const [formError, setFormError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    let isMounted = true

    Promise.all([getDocuments(), getDocumentTypes()])
      .then(([documentsData, typesData]) => {
        if (isMounted) {
          setDocuments(documentsData)
          setDocumentTypes(typesData)
        }
      })
      .catch((requestError) => {
        if (isMounted) setError(requestError.message || 'No se pudieron cargar los documentos')
      })
      .finally(() => {
        if (isMounted) setIsLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [])

  if (isLoading) return <p className="documents-status">Cargando documentos...</p>
  if (error) return <p className="error-message">{error}</p>

  const privateDocuments = documents.filter((document) => !document.isPublic)
  const publicDocuments = documents.filter((document) => document.isPublic)

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    setFormValues((previous) => ({ ...previous, [name]: type === 'checkbox' ? checked : value }))
    setFormError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setFormError('')

    try {
      const user = JSON.parse(localStorage.getItem('user') || 'null')
      const createdDocument = await createDocument({
        title: formValues.title,
        description: formValues.description,
        document_type_id: Number(formValues.documentTypeId),
        is_public: formValues.isPublic,
        user_id: user?.id,
      })
      setDocuments((previous) => [createdDocument, ...previous])
      setFormValues({ title: '', description: '', documentTypeId: '', isPublic: false })
      setIsFormOpen(false)
    } catch (submitError) {
      setFormError(submitError.message || 'No se pudo crear el documento')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="documents-page">
      <div className="documents-toolbar">
        <p>Administra tus documentos y consulta los documentos públicos.</p>
        <button type="button" onClick={() => setIsFormOpen((previous) => !previous)}>
          {isFormOpen ? 'Cancelar' : 'Nuevo documento'}
        </button>
      </div>
      {isFormOpen && (
        <form className="document-form" onSubmit={handleSubmit}>
          <label>
            Título
            <input name="title" value={formValues.title} onChange={handleChange} maxLength="255" required />
          </label>
          <label>
            Descripción
            <textarea name="description" value={formValues.description} onChange={handleChange} rows="4" />
          </label>
          <label>
            Tipo de documento
            <select name="documentTypeId" value={formValues.documentTypeId} onChange={handleChange} required>
              <option value="">Selecciona un tipo</option>
              {documentTypes.map((type) => <option key={type.id} value={type.id}>{type.name}</option>)}
            </select>
          </label>
          <label className="document-visibility">
            <input name="isPublic" type="checkbox" checked={formValues.isPublic} onChange={handleChange} />
            Documento público
          </label>
          {formError && <p className="error-message">{formError}</p>}
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Guardando...' : 'Guardar documento'}
          </button>
        </form>
      )}
      <DocumentList
        title="Documentos Privados"
        documents={privateDocuments}
        emptyMessage="No tienes documentos privados."
      />
      <DocumentList
        title="Documentos Públicos"
        documents={publicDocuments}
        emptyMessage="No hay documentos públicos disponibles."
      />
    </div>
  )
}

export default Documents
