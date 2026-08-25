import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Form from '../../components/Form.jsx'
import Navbar from '../../components/Navbar.jsx'
import { loginUser } from '../../services/api.js'

const fields = [
  { name: 'username', label: 'Username', type: 'text', placeholder: 'Ingrese su usuario' },
  { name: 'password', label: 'Password', type: 'password', placeholder: '********' },
]

function Login() {
  const navigate = useNavigate()
  const [values, setValues] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
    if (error) setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setError('')

    try {
      const data = await loginUser({
        username: values.username,
        password: values.password,
      })

      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      navigate('/dashboard')
    } catch (submitError) {
      setError(submitError.message || 'No se pudo iniciar sesión')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-content">
        <section className="form-card">
          <div className="form-header">
            <span className="eyebrow">Acceso</span>
            <h2>Iniciar sesión</h2>
          </div>
          <Form
            fields={fields}
            values={values}
            onChange={handleChange}
            onSubmit={handleSubmit}
            submitLabel={isSubmitting ? 'Ingresando...' : 'Ingresar'}
          />
          {error && <p className="error-message">{error}</p>}
          <div className="auth-navigation">
            <Link to="/register">¿Aun no tienes cuenta? Registrate</Link>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Login