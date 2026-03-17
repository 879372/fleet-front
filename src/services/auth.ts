import { api } from './api'
import type {
  AuthMeResponse,
  LoginPayload,
  LoginResponse,
  TokenLoginResponse,
} from '../types/auth'

export const authService = {
  async login(payload: LoginPayload) {
    const { data } = await api.post<LoginResponse>('/auth/login/', payload)
    return data.user
  },

  async loginWithToken(payload: LoginPayload) {
    const { data } = await api.post<TokenLoginResponse>('/auth/token/', payload)
    return data
  },

  async me() {
    const { data } = await api.get<AuthMeResponse>('/auth/me/')
    return data
  },

  async logout() {
    await api.post('/auth/logout/')
  },
}
