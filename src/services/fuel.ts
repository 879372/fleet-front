import { createCrudService } from './baseCrud'
import type { FuelPayload, FuelRecord } from '../types/fuel'

export const fuelService = createCrudService<FuelRecord, FuelPayload>('/fuel-records/')
