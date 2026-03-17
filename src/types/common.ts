export interface ApiListResponse<T> {
  count?: number
  next?: string | null
  previous?: string | null
  results?: T[]
}

export interface SelectOption {
  label: string
  value: string
}

export interface BaseEntity {
  id: number
}

export interface DashboardSummary {
  active_vehicles: number
  active_drivers: number
  fuel_records_count: number
  fuel_total_value: string
  expenses_count: number
  expenses_total_value: string
  fleet_total_cost: string
}

export interface ApiErrorPayload {
  message: string
  fieldErrors: Record<string, string[]>
}

export interface DashboardFilters {
  company?: number
  start_date?: string
  end_date?: string
}

export interface DashboardResponse {
  filters: {
    company: number | null
    start_date: string | null
    end_date: string | null
  }
  summary: DashboardSummary
  charts: {
    expenses_by_type: Record<string, string>
    fuel_by_type: Record<string, string>
  }
  recent: {
    fuel_records: Array<{
      id: number
      company: number
      vehicle: number
      driver: number | null
      date: string
      fuel_type: string
      total_value: string
      notes: string
    }>
    expenses: Array<{
      id: number
      company: number
      type_cost: string
      value: string
      date: string
      vehicle: number | null
      driver: number | null
      description: string
    }>
  }
}
