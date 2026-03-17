import type { BaseEntity } from './common'

export type ExpenseType =
  | 'PEDAGIO'
  | 'MANUTENCAO'
  | 'DIARIA'
  | 'MULTA'
  | 'LAVAGEM'
  | 'ALIMENTACAO'
  | 'OUTROS'

export interface Expense extends BaseEntity {
  company: number
  type_cost: ExpenseType
  value: string
  date: string
  vehicle: number | null
  driver: number | null
  description: string
}

export type ExpensePayload = Omit<Expense, 'id'>
