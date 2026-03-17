import type { BaseEntity } from './common'

export type FuelType = 'GASOLINA' | 'ETANOL' | 'DIESEL' | 'GNV' | 'FLEX' | 'OUTRO'

export interface FuelRecord extends BaseEntity {
  company: number
  vehicle: number
  driver: number | null
  date: string
  fuel_type: FuelType
  quantity_liters: string
  total_value: string
  value_per_liter: string
  vehicle_km: string
  notes: string
}

export type FuelPayload = Omit<FuelRecord, 'id'>
