import { API_BASE_URL, API_TIMEOUT_MS } from './api.config.js'

function buildUrl(endpoint) {
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
  return `${API_BASE_URL}${cleanEndpoint}`
}

async function request(endpoint, options = {}) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT_MS)

  try {
    const response = await fetch(buildUrl(endpoint), {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers ?? {}),
      },
      signal: controller.signal,
      ...options,
    })
    const payload = await response.json().catch(() => null)

    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        error: payload?.error ?? `Error HTTP ${response.status}`,
        data: null,
      }
    }

    return {
      ok: true,
      status: response.status,
      data: payload?.data ?? payload,
      error: null,
    }
  } catch (error) {
    return {
      ok: false,
      status: 0,
      data: null,
      error: error.name === 'AbortError' ? 'Tiempo de espera agotado' : 'Backend no disponible',
    }
  } finally {
    clearTimeout(timeoutId)
  }
}

export function get(endpoint) {
  return request(endpoint)
}

export function post(endpoint, data) {
  return request(endpoint, {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function put(endpoint, data) {
  return request(endpoint, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export function remove(endpoint) {
  return request(endpoint, { method: 'DELETE' })
}
