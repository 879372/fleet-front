import type { BaseEntity } from './common'

export type VehicleType = 'CARRO' | 'MOTO' | 'CAMINHAO' | 'VAN' | 'ONIBUS' | 'OUTRO'

export interface Vehicle extends BaseEntity {
  company: number
  plate: string
  model: string
  brand: string
  year: number
  type: VehicleType
  fuel_tank_capacity: string
  current_km: string
  is_active: boolean
}

export type VehiclePayload = Omit<Vehicle, 'id'>
