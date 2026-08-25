import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Form from '../../components/Form.jsx'
import Navbar from '../../components/Navbar.jsx'
import { registerUser } from '../../services/api.js'

const fields = [
  { name: 'username', label: 'Username', type: 'text', placeholder: 'Ingrese su usuario' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'correo@ejemplo.com' },
  { name: 'password', label: 'Password', type: 'password', placeholder: '********' },
]

function Register() {
  const navigate = useNavigate()
  const [values, setValues] = useState({ username: '', email: '', password: '' })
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
      await registerUser({
        username: values.username,
        email: values.email,
        password: values.password,
      })
      navigate('/login')
    } catch (submitError) {
      setError(submitError.message || 'No se pudo registrar al usuario')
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
            <span className="eyebrow">Registro</span>
            <h2>Crear nueva cuenta</h2>
          </div>
          <Form
            fields={fields}
            values={values}
            onChange={handleChange}
            onSubmit={handleSubmit}
            submitLabel={isSubmitting ? 'Registrando...' : 'Registrarse'}
          />
          {error && <p className="error-message">{error}</p>}
          <div className="auth-navigation">
            <Link to="/login">¿Ya tienes cuenta? Iniciar sesión</Link>
            <Link className="secondary" to="/">Volver al Inicio</Link>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Register