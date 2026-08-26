const configuredApiUrl = import.meta.env.VITE_API_URL ?? '/api'
const API_URL = configuredApiUrl.replace(/\/+$/, '')

function decodeJwtPart(part) {
  const base64 = part.replace(/-/g, '+').replace(/_/g, '/')
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=')
  const bytes = Uint8Array.from(atob(padded), (character) => character.charCodeAt(0))
  return JSON.parse(new TextDecoder().decode(bytes))
}

function isUsableJwt(token) {
  const parts = token.split('.')
  if (parts.length !== 3 || parts.some((part) => part.length === 0)) {
    return false
  }

  try {
    const header = decodeJwtPart(parts[0])
    const payload = decodeJwtPart(parts[1])
    const currentTime = Math.floor(Date.now() / 1000)

    return (
      ['HS256', 'HS384', 'HS512'].includes(header.alg) &&
      typeof payload.sub === 'string' &&
      payload.sub.trim().length > 0 &&
      Number.isFinite(payload.exp) &&
      payload.exp > currentTime
    )
  } catch {
    return false
  }
}

function getCleanToken() {
  try {
    const token = localStorage.getItem('token')
    if (!token || token === 'undefined' || token === 'null') {
      return null
    }
    const clean = token.trim().replace(/^["']|["']$/g, '')
    if (isUsableJwt(clean)) {
      return clean
    }
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    return null
  } catch {
    return null
  }
}

export function hasValidToken() {
  return getCleanToken() !== null
}

export async function request(endpoint, options = {}) {
  const token = getCleanToken()
  const { headers: customHeaders = {}, ...restOptions } = options
  const fetchHeaders = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }

  // Merge customHeaders while filtering out null/undefined values
  if (customHeaders && typeof customHeaders === 'object') {
    Object.entries(customHeaders).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        fetchHeaders[key] = String(value)
      } else {
        delete fetchHeaders[key]
      }
    })
  }

  const url = `${API_URL}${endpoint}`
  const init = { ...restOptions, headers: fetchHeaders }
  const response = await fetch(url, init)

  // Leer Content-Type antes de procesar
  const contentType = response.headers.get('content-type') || ''
  const isJson = contentType.includes('application/json')

  // Si la respuesta es un error (4xx o 5xx)
  if (!response.ok) {
    const responseText = await response.text()
    if (response.status === 401 || response.status === 403) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
    if (responseText.includes('<!doctype') || responseText.includes('<html')) {
      throw new Error('El servidor no devolvió una respuesta JSON válida. El backend podría no estar accesible o la configuración podría ser incorrecta.')
    }
    const error = new Error(responseText || `API request failed with status ${response.status}`)
    error.status = response.status
    throw error
  }

  // Si no hay contenido (204 No Content)
  if (response.status === 204) {
    return null
  }

  if (!isJson) {
    throw new Error('El servidor no devolvió una respuesta JSON válida. El backend podría no estar accesible.')
  }

  return await response.json()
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