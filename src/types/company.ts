import type { BaseEntity } from './common'

export interface Company extends BaseEntity {
  name: string
  document: string
  trade_name: string
  is_active: boolean
}

export type CompanyPayload = Omit<Company, 'id'>
