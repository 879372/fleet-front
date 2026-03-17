import { api } from './api'
import type { DashboardFilters, DashboardResponse } from '../types/common'

export const dashboardService = {
  async summary(filters: DashboardFilters = {}) {
    const { data } = await api.get<DashboardResponse>('/dashboard/', {
      params: filters,
    })

    return data
  },
}
