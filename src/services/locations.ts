import { createCrudService } from './baseCrud'
import type { Location, LocationPayload } from '../types/location'

export const locationsService = createCrudService<Location, LocationPayload>('/locations/')
