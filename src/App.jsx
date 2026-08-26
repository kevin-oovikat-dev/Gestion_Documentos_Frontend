import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard/Dashboard.jsx'
import Documents from './pages/Documents/Documents.jsx'
import Home from './pages/Home/Home.jsx'
import Login from './pages/Login/Login.jsx'
import Personal from './pages/Personal/Personal.jsx'
import Register from './pages/Register/Register.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard/*" element={<Dashboard />} />
      <Route path="/dashboard/documents" element={<Dashboard />}>
        <Route index element={<Documents />} />
      </Route>
      <Route path="/dashboard/personal" element={<Dashboard />}>
        <Route index element={<Personal />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
