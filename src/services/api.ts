import axios, { AxiosError } from 'axios'
import { STORAGE_KEYS } from '../utils/constants'
import type { ApiErrorPayload } from '../types/common'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000/api',
  withCredentials: true,
})

api.interceptors.request.use((config) => {
  const authToken = localStorage.getItem(STORAGE_KEYS.authToken)

  if (authToken) {
    config.headers.Authorization = `Token ${authToken}`
  }

  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(STORAGE_KEYS.user)
      localStorage.removeItem(STORAGE_KEYS.authToken)
      window.dispatchEvent(new Event('auth:unauthorized'))
    }

    return Promise.reject(error)
  },
)

// This is the Django CSRF cookie used on session-based requests.
// It is not an authentication token.
export function getCsrfCookieValue(name = 'csrftoken') {
  const value = `; ${document.cookie}`
  const parts = value.split(`; ${name}=`)

  if (parts.length === 2) {
    return parts.pop()?.split(';').shift()
  }

  return undefined
}

api.interceptors.request.use((config) => {
  const method = config.method?.toLowerCase()
  const csrfCookieValue = getCsrfCookieValue()

  if (csrfCookieValue && method && ['post', 'put', 'patch', 'delete'].includes(method)) {
    config.headers['X-CSRFToken'] = csrfCookieValue
  }

  return config
})

export function normalizeApiError(error: unknown): ApiErrorPayload {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<unknown>
    const data = axiosError.response?.data

    if (typeof data === 'string') {
      return { message: data, fieldErrors: {} }
    }

    if (data && typeof data === 'object') {
      const entries = Object.entries(data as Record<string, unknown>)
      const fieldErrors = entries.reduce<Record<string, string[]>>((acc, [key, value]) => {
        if (Array.isArray(value)) {
          acc[key] = value.map((item) => String(item))
        } else if (typeof value === 'string') {
          acc[key] = [value]
        }

        return acc
      }, {})

      const detail = typeof (data as { detail?: unknown }).detail === 'string'
        ? String((data as { detail?: unknown }).detail)
        : null

      const message =
        detail ??
        Object.values(fieldErrors)
          .flat()
          .join(' ') ??
        `Erro HTTP ${axiosError.response?.status ?? 500}`

      return {
        message: message || `Erro HTTP ${axiosError.response?.status ?? 500}`,
        fieldErrors,
      }
    }

    return {
      message: axiosError.message || 'Nao foi possivel concluir a requisicao.',
      fieldErrors: {},
    }
  }

  if (error instanceof Error) {
    return { message: error.message, fieldErrors: {} }
  }

  return { message: 'Erro inesperado.', fieldErrors: {} }
}
