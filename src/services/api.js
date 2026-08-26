const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080/api'

export async function request(endpoint, options = {}) {
  const token = localStorage.getItem('token')
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {}),
    },
    ...options,
  })

  if (!response.ok) {
    const responseText = await response.text()
    if (response.status === 401 || response.status === 403) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
    const error = new Error(responseText ? responseText : `API request failed with status ${response.status}`)
    error.status = response.status
    throw error
  }

  if (response.status === 204) {
    return null
  }

  const contentType = response.headers.get('content-type') ?? ''
  return contentType.includes('application/json') ? response.json() : null
}

export function loginUser(payload) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function registerUser(payload) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function getDocuments() {
  return request('/documents')
}

export function getDocumentTypes() {
  return request('/documents/types')
}

export function createDocument(payload) {
  return request('/documents', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function getDashboardSummary() {
  return request('/dashboard/summary')
}

export function getUsersWithDocumentCount() {
  return request('/dashboard/users')
}