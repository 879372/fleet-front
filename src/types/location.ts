import type { BaseEntity } from './common'

export interface Location extends BaseEntity {
  company: number
  name: string
  address: string
  city: string
  state: string
}

export type LocationPayload = Omit<Location, 'id'>
