import { createCrudService } from './baseCrud'
import type { Vehicle, VehiclePayload } from '../types/vehicle'

export const vehiclesService = createCrudService<Vehicle, VehiclePayload>('/vehicles/')
