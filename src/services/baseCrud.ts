import { api } from './api'
import type { ApiListResponse, BaseEntity } from '../types/common'

function extractItems<T>(data: ApiListResponse<T> | T[]): T[] {
  return Array.isArray(data) ? data : (data.results ?? [])
}

export function createCrudService<TItem extends BaseEntity, TPayload>(endpoint: string) {
  return {
    async list() {
      const { data } = await api.get<ApiListResponse<TItem> | TItem[]>(endpoint)
      return extractItems(data)
    },
    async create(payload: TPayload) {
      const { data } = await api.post<TItem>(endpoint, payload)
      return data
    },
    async update(id: number, payload: TPayload) {
      const { data } = await api.put<TItem>(`${endpoint}${id}/`, payload)
      return data
    },
    async remove(id: number) {
      await api.delete(`${endpoint}${id}/`)
    },
  }
}
