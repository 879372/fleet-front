import { createCrudService } from './baseCrud'
import type { Driver, DriverPayload } from '../types/driver'

export const driversService = createCrudService<Driver, DriverPayload>('/drivers/')
