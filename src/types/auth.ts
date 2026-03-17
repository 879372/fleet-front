export interface AuthUser {
  id: number
  username: string
  first_name: string
  last_name: string
  email: string
  role: string
  company: number | null
  company_name: string | null
}

export interface LoginPayload {
  username: string
  password: string
}

export interface LoginResponse {
  user: AuthUser
}

export type AuthMeResponse = AuthUser

export interface TokenLoginResponse {
  token: string
  user: AuthUser
}
