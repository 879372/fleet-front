import type { DefaultValues, FieldValues } from 'react-hook-form'
import type { ZodType } from 'zod'
import { AlertTriangle, Plus } from 'lucide-react'
import { useCrudResource } from '../../hooks/useCrudResource'
import type { BaseEntity } from '../../types/common'
import { Button } from '../ui/Button'
import { CrudForm, type CrudField } from '../forms/CrudForm'
import { DataTable, type DataColumn } from '../tables/DataTable'

interface CrudService<TItem extends BaseEntity, TPayload> {
  list: () => Promise<TItem[]>
  create: (payload: TPayload) => Promise<TItem>
  update: (id: number, payload: TPayload) => Promise<TItem>
  remove: (id: number) => Promise<void>
}

interface CrudPageProps<TItem extends BaseEntity, TPayload, TFormValues extends FieldValues> {
  title: string
  description: string
  service: CrudService<TItem, TPayload>
  schema: ZodType<TFormValues>
  fields: CrudField<TFormValues>[]
  defaultValues: DefaultValues<TFormValues>
  columns: DataColumn<TItem>[]
  mapItemToFormValues: (item: TItem) => TFormValues
  mapFormValuesToPayload: (values: TFormValues) => TPayload
  emptyMessage: string
}

export function CrudPage<TItem extends BaseEntity, TPayload, TFormValues extends FieldValues>({
  title,
  description,
  service,
  schema,
  fields,
  defaultValues,
  columns,
  mapItemToFormValues,
  mapFormValuesToPayload,
  emptyMessage,
}: CrudPageProps<TItem, TPayload, TFormValues>) {
  const {
    items,
    selectedItem,
    isLoading,
    isSaving,
    error,
    fieldErrors,
    setSelectedItem,
    saveItem,
    removeItem,
  } = useCrudResource(service)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-[32px] bg-slate-950 px-6 py-8 text-white shadow-2xl shadow-slate-950/10 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-cyan-300">
            Modulo operacional
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">{title}</h1>
          <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
        </div>
        <Button
          variant="secondary"
          className="bg-white text-slate-950 hover:bg-cyan-50"
          onClick={() => setSelectedItem(null)}
        >
          <Plus className="size-4" />
          Novo registro
        </Button>
      </div>

      {error ? (
        <div className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <AlertTriangle className="size-4 shrink-0" />
          {error}
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[380px,minmax(0,1fr)]">
        <CrudForm
          title={selectedItem ? 'Editar registro' : 'Novo registro'}
          subtitle="Preencha os campos e envie para criar ou atualizar o cadastro."
          schema={schema}
          fields={fields}
          defaultValues={defaultValues}
          selectedItem={selectedItem ? mapItemToFormValues(selectedItem) : null}
          isSaving={isSaving}
          externalErrors={fieldErrors}
          onSubmit={async (values) => {
            await saveItem(mapFormValuesToPayload(values))
          }}
          onCancelEdit={() => setSelectedItem(null)}
        />

        <DataTable
          title={`${title} cadastrados`}
          items={items}
          columns={columns}
          isLoading={isLoading}
          emptyMessage={emptyMessage}
          onEdit={(item) => setSelectedItem(item)}
          onDelete={(item) => void removeItem(item)}
        />
      </div>
    </div>
  )
}
