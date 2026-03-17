import { z } from 'zod'
import { CrudPage } from '../../components/crud/CrudPage'
import { useFleetLookups } from '../../hooks/useFleetLookups'
import { fuelService } from '../../services/fuel'
import type { FuelPayload, FuelRecord } from '../../types/fuel'
import { formatCurrency, formatDate } from '../../utils/formatters'

const schema = z.object({
  company: z.string().min(1, 'Informe a empresa.'),
  vehicle: z.string().min(1, 'Informe o veiculo.'),
  driver: z.string(),
  date: z.string().min(1, 'Informe a data.'),
  fuel_type: z.enum(['GASOLINA', 'ETANOL', 'DIESEL', 'GNV', 'FLEX', 'OUTRO']),
  quantity_liters: z.string().min(1, 'Informe os litros.'),
  total_value: z.string().min(1, 'Informe o valor total.'),
  value_per_liter: z.string().min(1, 'Informe o valor por litro.'),
  vehicle_km: z.string().min(1, 'Informe o KM do veiculo.'),
  notes: z.string(),
})

type FormValues = {
  company: string
  vehicle: string
  driver: string
  date: string
  fuel_type: 'GASOLINA' | 'ETANOL' | 'DIESEL' | 'GNV' | 'FLEX' | 'OUTRO'
  quantity_liters: string
  total_value: string
  value_per_liter: string
  vehicle_km: string
  notes: string
}

export function FuelPage() {
  const { companies, drivers, vehicles } = useFleetLookups()

  function getCompanyLabel(companyId: number) {
    const company = companies.find((item) => item.id === companyId)
    return company?.trade_name || company?.name || `Empresa #${companyId}`
  }

  function getVehicleLabel(vehicleId: number) {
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
    <CrudPage<FuelRecord, FuelPayload, FormValues>
      title="Abastecimentos"
      description="Registre consumo, odometro, motorista e custo de cada abastecimento."
      service={fuelService}
      schema={schema}
      defaultValues={{
        company: '',
        vehicle: '',
        driver: '',
        date: '',
        fuel_type: 'DIESEL',
        quantity_liters: '0.00',
        total_value: '0.00',
        value_per_liter: '0.000',
        vehicle_km: '0.00',
        notes: '',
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
        { name: 'date', label: 'Data', type: 'date' },
        {
          name: 'fuel_type',
          label: 'Combustivel',
          type: 'select',
          options: [
            { label: 'Gasolina', value: 'GASOLINA' },
            { label: 'Etanol', value: 'ETANOL' },
            { label: 'Diesel', value: 'DIESEL' },
            { label: 'GNV', value: 'GNV' },
            { label: 'Flex', value: 'FLEX' },
            { label: 'Outro', value: 'OUTRO' },
          ],
        },
        { name: 'quantity_liters', label: 'Litros', placeholder: '45.50' },
        { name: 'total_value', label: 'Valor total', placeholder: '301.42' },
        { name: 'value_per_liter', label: 'Valor por litro', placeholder: '6.625' },
        { name: 'vehicle_km', label: 'KM do veiculo', placeholder: '45800.00' },
        {
          name: 'notes',
          label: 'Observacoes',
          type: 'textarea',
          placeholder: 'Abastecimento no posto central',
        },
      ]}
      columns={[
        { key: 'company', header: 'Empresa', render: (item) => getCompanyLabel(item.company) },
        { key: 'vehicle', header: 'Veiculo', render: (item) => getVehicleLabel(item.vehicle) },
        { key: 'driver', header: 'Motorista', render: (item) => getDriverLabel(item.driver) },
        { key: 'date', header: 'Data', render: (item) => formatDate(item.date) },
        {
          key: 'total_value',
          header: 'Valor',
          render: (item) => formatCurrency(item.total_value),
        },
      ]}
      mapItemToFormValues={(item) => ({
        company: String(item.company),
        vehicle: String(item.vehicle),
        driver: item.driver ? String(item.driver) : '',
        date: item.date,
        fuel_type: item.fuel_type,
        quantity_liters: item.quantity_liters,
        total_value: item.total_value,
        value_per_liter: item.value_per_liter,
        vehicle_km: item.vehicle_km,
        notes: item.notes,
      })}
      mapFormValuesToPayload={(values) => ({
        ...values,
        company: Number(values.company),
        vehicle: Number(values.vehicle),
        driver: values.driver ? Number(values.driver) : null,
      })}
      emptyMessage="Nenhum abastecimento cadastrado."
    />
  )
}
