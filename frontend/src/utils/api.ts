import axios from 'axios'

export const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

// Interceptor: agregar token automáticamente
api.interceptors.request.use(config => {
  const token = localStorage.getItem('lvogs_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Interceptor: manejar errores globales
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('lvogs_token')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)
