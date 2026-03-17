import { createCrudService } from './baseCrud'
import type { Expense, ExpensePayload } from '../types/expense'

export const expensesService = createCrudService<Expense, ExpensePayload>('/expenses/')
