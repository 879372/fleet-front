import { createCrudService } from './baseCrud'
import type { Company, CompanyPayload } from '../types/company'

export const companiesService = createCrudService<Company, CompanyPayload>('/companies/')
