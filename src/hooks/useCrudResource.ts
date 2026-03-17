import { useCallback, useEffect, useState } from 'react'
import type { BaseEntity } from '../types/common'
import { normalizeApiError } from '../services/api'

interface CrudService<TItem extends BaseEntity, TPayload> {
  list: () => Promise<TItem[]>
  create: (payload: TPayload) => Promise<TItem>
  update: (id: number, payload: TPayload) => Promise<TItem>
  remove: (id: number) => Promise<void>
}

export function useCrudResource<TItem extends BaseEntity, TPayload>(
  service: CrudService<TItem, TPayload>,
) {
  const [items, setItems] = useState<TItem[]>([])
  const [selectedItem, setSelectedItem] = useState<TItem | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})

  const loadItems = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      setFieldErrors({})
      const response = await service.list()
      setItems(response)
    } catch (apiError) {
      setError(normalizeApiError(apiError).message)
    } finally {
      setIsLoading(false)
    }
  }, [service])

  useEffect(() => {
    void loadItems()
  }, [loadItems])

  async function saveItem(payload: TPayload) {
    try {
      setIsSaving(true)
      setError(null)
      setFieldErrors({})

      if (selectedItem) {
        const updated = await service.update(selectedItem.id, payload)
        setItems((current) =>
          current.map((item) => (item.id === updated.id ? updated : item)),
        )
      } else {
        const created = await service.create(payload)
        setItems((current) => [created, ...current])
      }

      setSelectedItem(null)
    } catch (apiError) {
      const normalizedError = normalizeApiError(apiError)
      setError(normalizedError.message)
      setFieldErrors(normalizedError.fieldErrors)
      throw apiError
    } finally {
      setIsSaving(false)
    }
  }

  async function removeItem(item: TItem) {
    try {
      setError(null)
      setFieldErrors({})
      await service.remove(item.id)
      setItems((current) => current.filter((currentItem) => currentItem.id !== item.id))
    } catch (apiError) {
      setError(normalizeApiError(apiError).message)
    }
  }

  return {
    items,
    selectedItem,
    isLoading,
    isSaving,
    error,
    fieldErrors,
    setSelectedItem,
    saveItem,
    removeItem,
    reload: loadItems,
  }
}
