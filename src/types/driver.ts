import type { BaseEntity } from './common'

export interface Driver extends BaseEntity {
  company: number
  name: string
  document: string
  phone: string
  is_active: boolean
}

export type DriverPayload = Omit<Driver, 'id'>
