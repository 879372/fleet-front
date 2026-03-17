import { z } from 'zod'
import { CrudPage } from '../../components/crud/CrudPage'
import { useFleetLookups } from '../../hooks/useFleetLookups'
import { expensesService } from '../../services/expenses'
import type { Expense, ExpensePayload } from '../../types/expense'
import { formatCurrency, formatDate } from '../../utils/formatters'

const schema = z.object({
  company: z.string().min(1, 'Informe a empresa.'),
  type_cost: z.enum([
    'PEDAGIO',
    'MANUTENCAO',
    'DIARIA',
    'MULTA',
    'LAVAGEM',
    'ALIMENTACAO',
    'OUTROS',
  ]),
  value: z.string().min(1, 'Informe o valor.'),
  date: z.string().min(1, 'Informe a data.'),
  vehicle: z.string(),
  driver: z.string(),
  description: z.string().min(4, 'Informe a descricao.'),
})

type FormValues = {
  company: string
  type_cost: 'PEDAGIO' | 'MANUTENCAO' | 'DIARIA' | 'MULTA' | 'LAVAGEM' | 'ALIMENTACAO' | 'OUTROS'
  value: string
  date: string
  vehicle: string
  driver: string
  description: string
}

export function ExpensesPage() {
  const { companies, drivers, vehicles } = useFleetLookups()

  function getCompanyLabel(companyId: number) {
    const company = companies.find((item) => item.id === companyId)
    return company?.trade_name || company?.name || `Empresa #${companyId}`
  }

  function getVehicleLabel(vehicleId: number | null) {
    if (!vehicleId) {
      return '-'
    }

    const vehicle = vehicles.find((item) => item.id === vehicleId)
    return vehicle ? `${vehicle.plate} - ${vehicle.brand} ${vehicle.model}` : `Veiculo #${vehicleId}`
  }

  function getDriverLabel(driverId: number | null) {
    if (!driverId) {
      return '-'
    }

    const driver = drivers.find((item) => item.id === driverId)
    return driver?.name || `Motorista #${driverId}`
  }

  return (
    <CrudPage<Expense, ExpensePayload, FormValues>
      title="Outros custos"
      description="Acompanhe manutencoes, taxas, reparos e demais despesas da frota."
      service={expensesService}
      schema={schema}
      defaultValues={{
        company: '',
        type_cost: 'MANUTENCAO',
        value: '0.00',
        date: '',
        vehicle: '',
        driver: '',
        description: '',
      }}
      fields={[
        {
          name: 'company',
          label: 'Empresa',
          type: 'select',
          options: companies.map((company) => ({
            label: company.trade_name || company.name,
            value: String(company.id),
          })),
        },
        {
          name: 'type_cost',
          label: 'Tipo de custo',
          type: 'select',
          options: [
            { label: 'Pedagio', value: 'PEDAGIO' },
            { label: 'Manutencao', value: 'MANUTENCAO' },
            { label: 'Diaria', value: 'DIARIA' },
            { label: 'Multa', value: 'MULTA' },
            { label: 'Lavagem', value: 'LAVAGEM' },
            { label: 'Alimentacao', value: 'ALIMENTACAO' },
            { label: 'Outros', value: 'OUTROS' },
          ],
        },
        { name: 'value', label: 'Valor', placeholder: '850.00' },
        { name: 'date', label: 'Data', type: 'date' },
        {
          name: 'vehicle',
          label: 'Veiculo',
          type: 'select',
          options: vehicles.map((vehicle) => ({
            label: `${vehicle.plate} - ${vehicle.brand} ${vehicle.model}`,
            value: String(vehicle.id),
          })),
        },
        {
          name: 'driver',
          label: 'Motorista',
          type: 'select',
          options: drivers.map((driver) => ({
            label: driver.name,
            value: String(driver.id),
          })),
        },
        {
          name: 'description',
          label: 'Descricao',
          type: 'textarea',
          placeholder: 'Troca de oleo e filtros',
        },
      ]}
      columns={[
        { key: 'company', header: 'Empresa', render: (item) => getCompanyLabel(item.company) },
        { key: 'type_cost', header: 'Categoria', render: (item) => item.type_cost },
        { key: 'vehicle', header: 'Veiculo', render: (item) => getVehicleLabel(item.vehicle) },
        { key: 'driver', header: 'Motorista', render: (item) => getDriverLabel(item.driver) },
        { key: 'date', header: 'Data', render: (item) => formatDate(item.date) },
        { key: 'value', header: 'Valor', render: (item) => formatCurrency(item.value) },
      ]}
      mapItemToFormValues={(item) => ({
        company: String(item.company),
        type_cost: item.type_cost,
        value: item.value,
        date: item.date,
        vehicle: item.vehicle ? String(item.vehicle) : '',
        driver: item.driver ? String(item.driver) : '',
        description: item.description,
      })}
      mapFormValuesToPayload={(values) => ({
        ...values,
        company: Number(values.company),
        vehicle: values.vehicle ? Number(values.vehicle) : null,
        driver: values.driver ? Number(values.driver) : null,
      })}
      emptyMessage="Nenhum custo cadastrado."
    />
  )
}
