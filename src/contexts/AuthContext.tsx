import { useEffect, useState, type PropsWithChildren } from 'react'
import type { AuthUser, LoginPayload } from '../types/auth'
import { STORAGE_KEYS } from '../utils/constants'
import { normalizeApiError } from '../services/api'
import { authService } from '../services/auth'
import { AuthContext } from './auth-context'

export function AuthProvider({ children }: PropsWithChildren) {
  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState<AuthUser | null>(() => {
    const storedUser = localStorage.getItem(STORAGE_KEYS.user)
    return storedUser ? (JSON.parse(storedUser) as AuthUser) : null
  })
  const [currentCompanyId, setCurrentCompanyId] = useState<number | null>(() => {
    const storedUser = localStorage.getItem(STORAGE_KEYS.user)

    if (!storedUser) {
      return null
    }

    const parsedUser = JSON.parse(storedUser) as AuthUser
    return parsedUser.company
  })

  useEffect(() => {
    async function bootstrapSession() {
      try {
        const authUser = await authService.me()
        localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(authUser))
        setUser(authUser)
        setCurrentCompanyId(authUser.company)
      } catch {
        localStorage.removeItem(STORAGE_KEYS.user)
        localStorage.removeItem(STORAGE_KEYS.authToken)
        setUser(null)
        setCurrentCompanyId(null)
      } finally {
        setIsLoading(false)
      }
    }

    void bootstrapSession()
  }, [])

  useEffect(() => {
    function handleUnauthorized() {
      localStorage.removeItem(STORAGE_KEYS.user)
      localStorage.removeItem(STORAGE_KEYS.authToken)
      setUser(null)
      setCurrentCompanyId(null)
    }

    window.addEventListener('auth:unauthorized', handleUnauthorized)

    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized)
  }, [])

  async function login(payload: LoginPayload) {
    try {
      const response = await authService.loginWithToken(payload)
      const authUser = response.user

      localStorage.setItem(STORAGE_KEYS.authToken, response.token)
      localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(authUser))
      setUser(authUser)
      setCurrentCompanyId(authUser.company)
    } catch {
      try {
        const authUser = await authService.login(payload)
        localStorage.removeItem(STORAGE_KEYS.authToken)
        localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(authUser))
        setUser(authUser)
        setCurrentCompanyId(authUser.company)
      } catch (sessionError) {
        throw new Error(normalizeApiError(sessionError).message)
      }
    }
  }

  async function logout() {
    try {
      await authService.logout()
    } catch {
      // Clean local state even if the backend session is already gone.
    }

    localStorage.removeItem(STORAGE_KEYS.user)
    localStorage.removeItem(STORAGE_KEYS.authToken)
    setUser(null)
    setCurrentCompanyId(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        currentCompanyId,
        isAuthenticated: Boolean(user),
        isLoading,
        login,
        logout,
        setCurrentCompanyId,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
