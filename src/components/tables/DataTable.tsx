import { Pencil, Trash2 } from 'lucide-react'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'

export interface DataColumn<TItem> {
  key: string
  header: string
  render: (item: TItem) => string
}

interface DataTableProps<TItem> {
  title: string
  items: TItem[]
  columns: DataColumn<TItem>[]
  isLoading?: boolean
  onEdit: (item: TItem) => void
  onDelete: (item: TItem) => void
  emptyMessage: string
}

export function DataTable<TItem>({
  title,
  items,
  columns,
  isLoading,
  onEdit,
  onDelete,
  emptyMessage,
}: DataTableProps<TItem>) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
        <div>
          <h3 className="text-lg font-bold text-slate-950">{title}</h3>
          <p className="text-sm text-slate-500">{items.length} registro(s)</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left">
          <thead className="bg-slate-50/80">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500"
                >
                  {column.header}
                </th>
              ))}
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Acoes
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {isLoading ? (
              <tr>
                <td
                  colSpan={columns.length + 1}
                  className="px-6 py-10 text-center text-sm text-slate-500"
                >
                  Carregando registros...
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + 1}
                  className="px-6 py-10 text-center text-sm text-slate-500"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              items.map((item, index) => (
                <tr key={index} className="hover:bg-slate-50/70">
                  {columns.map((column) => (
                    <td key={column.key} className="px-6 py-4 text-sm text-slate-700">
                      {column.render(item)}
                    </td>
                  ))}
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <Button variant="ghost" onClick={() => onEdit(item)}>
                        <Pencil className="size-4" />
                      </Button>
                      <Button variant="ghost" onClick={() => onDelete(item)}>
                        <Trash2 className="size-4 text-rose-500" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
