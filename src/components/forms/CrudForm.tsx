import { useEffect } from 'react'
import {
  useForm,
  type DefaultValues,
  type FieldValues,
  type Path,
  type UseFormRegister,
} from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { ZodType } from 'zod'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { TextArea } from '../ui/TextArea'
import type { SelectOption } from '../../types/common'

type FieldType = 'text' | 'email' | 'number' | 'date' | 'textarea' | 'select'

export interface CrudField<TFormValues extends FieldValues> {
  name: Path<TFormValues>
  label: string
  type?: FieldType
  placeholder?: string
  options?: SelectOption[]
}

interface CrudFormProps<TFormValues extends FieldValues> {
  title: string
  subtitle: string
  schema: ZodType<TFormValues>
  fields: CrudField<TFormValues>[]
  defaultValues: DefaultValues<TFormValues>
  selectedItem: TFormValues | null
  isSaving?: boolean
  externalErrors?: Record<string, string[]>
  onSubmit: (values: TFormValues) => Promise<void>
  onCancelEdit: () => void
}

interface InputRendererProps<TFormValues extends FieldValues> {
  field: CrudField<TFormValues>
  error?: string
  register: UseFormRegister<TFormValues>
}

function InputRenderer<TFormValues extends FieldValues>({
  field,
  error,
  register,
}: InputRendererProps<TFormValues>) {
  if (field.type === 'textarea') {
    return (
      <TextArea
        id={field.name}
        placeholder={field.placeholder}
        error={error}
        {...register(field.name)}
      />
    )
  }

  if (field.type === 'select') {
    return (
      <Select id={field.name} error={error} {...register(field.name)}>
        <option value="">Selecione</option>
        {field.options?.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
    )
  }

  return (
    <Input
      id={field.name}
      type={field.type ?? 'text'}
      placeholder={field.placeholder}
      error={error}
      {...register(field.name)}
    />
  )
}

export function CrudForm<TFormValues extends FieldValues>({
  title,
  subtitle,
  schema,
  fields,
  defaultValues,
  selectedItem,
  isSaving,
  externalErrors,
  onSubmit,
  onCancelEdit,
}: CrudFormProps<TFormValues>) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<TFormValues>({
    resolver: zodResolver(schema as never) as never,
    defaultValues,
  })

  useEffect(() => {
    reset(selectedItem ?? defaultValues)
  }, [defaultValues, reset, selectedItem])

  useEffect(() => {
    clearErrors()

    Object.entries(externalErrors ?? {}).forEach(([field, messages]) => {
      setError(field as Path<TFormValues>, {
        type: 'server',
        message: messages.join(' '),
      })
    })
  }, [clearErrors, externalErrors, setError])

  return (
    <Card>
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-950">{title}</h3>
        <p className="mt-1 text-sm leading-6 text-slate-500">{subtitle}</p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit as never)}>
        {fields.map((field) => (
          <label key={field.name} className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-700">{field.label}</span>
            <InputRenderer
              field={field}
              error={errors[field.name]?.message as string | undefined}
              register={register}
            />
            {errors[field.name]?.message ? (
              <span className="mt-2 block text-xs font-medium text-rose-500">
                {errors[field.name]?.message as string}
              </span>
            ) : null}
          </label>
        ))}

        <div className="flex flex-wrap gap-3 pt-2">
          <Button type="submit" loading={isSaving}>
            {selectedItem ? 'Salvar alteracoes' : 'Cadastrar'}
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              onCancelEdit()
              reset(defaultValues)
            }}
          >
            Limpar
          </Button>
        </div>
      </form>
    </Card>
  )
}
