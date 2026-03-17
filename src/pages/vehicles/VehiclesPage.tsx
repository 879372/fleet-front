import { z } from 'zod'
import { CrudPage } from '../../components/crud/CrudPage'
import { useFleetLookups } from '../../hooks/useFleetLookups'
import { vehiclesService } from '../../services/vehicles'
import type { Vehicle, VehiclePayload } from '../../types/vehicle'
import { formatBoolean } from '../../utils/formatters'

const schema = z.object({
  company: z.coerce.number().min(1, 'Informe a empresa.'),
  plate: z.string().min(7, 'Informe a placa.'),
  model: z.string().min(2, 'Informe o modelo.'),
  brand: z.string().min(2, 'Informe a marca.'),
  year: z.coerce.number().min(1900, 'Ano invalido.'),
  type: z.enum(['CARRO', 'MOTO', 'CAMINHAO', 'VAN', 'ONIBUS', 'OUTRO']),
  fuel_tank_capacity: z.string().min(1, 'Informe a capacidade do tanque.'),
  current_km: z.string().min(1, 'Informe a kilometragem atual.'),
  is_active: z.enum(['true', 'false']),
})

type FormValues = z.infer<typeof schema>

export function VehiclesPage() {
  const { companies } = useFleetLookups()

  function getCompanyLabel(companyId: number) {
    const company = companies.find((item) => item.id === companyId)
    return company?.trade_name || company?.name || `Empresa #${companyId}`
  }

  return (
    <CrudPage<Vehicle, VehiclePayload, FormValues>
      title="Veiculos"
      description="Controle o cadastro da frota com situacao operacional, empresa responsavel e odometro."
      service={vehiclesService}
      schema={schema}
      defaultValues={{
        company: 0,
        plate: '',
        model: '',
        brand: '',
        year: new Date().getFullYear(),
        type: 'CARRO',
        fuel_tank_capacity: '0.00',
        current_km: '0.00',
        is_active: 'true',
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
        { name: 'plate', label: 'Placa', placeholder: 'ABC1D23' },
        { name: 'model', label: 'Modelo', placeholder: 'Sprinter' },
        { name: 'brand', label: 'Marca', placeholder: 'Mercedes' },
        { name: 'year', label: 'Ano', type: 'number', placeholder: '2024' },
        {
          name: 'type',
          label: 'Tipo',
          type: 'select',
          options: [
            { label: 'Carro', value: 'CARRO' },
            { label: 'Moto', value: 'MOTO' },
            { label: 'Caminhao', value: 'CAMINHAO' },
            { label: 'Van', value: 'VAN' },
            { label: 'Onibus', value: 'ONIBUS' },
            { label: 'Outro', value: 'OUTRO' },
          ],
        },
        {
          name: 'fuel_tank_capacity',
          label: 'Capacidade do tanque',
          placeholder: '80.00',
        },
        { name: 'current_km', label: 'KM atual', placeholder: '45231.50' },
        {
          name: 'is_active',
          label: 'Status',
          type: 'select',
          options: [
            { label: 'Ativo', value: 'true' },
            { label: 'Inativo', value: 'false' },
          ],
        },
      ]}
      columns={[
        { key: 'company', header: 'Empresa', render: (item) => getCompanyLabel(item.company) },
        { key: 'plate', header: 'Placa', render: (item) => item.plate },
        { key: 'vehicle', header: 'Veiculo', render: (item) => `${item.brand} ${item.model}` },
        { key: 'year', header: 'Ano', render: (item) => String(item.year) },
        { key: 'status', header: 'Status', render: (item) => formatBoolean(item.is_active) },
      ]}
      mapItemToFormValues={(item) => ({
        company: item.company,
        plate: item.plate,
        model: item.model,
        brand: item.brand,
        year: item.year,
        type: item.type,
        fuel_tank_capacity: item.fuel_tank_capacity,
        current_km: item.current_km,
        is_active: item.is_active ? 'true' : 'false',
      })}
      mapFormValuesToPayload={(values) => ({
        ...values,
        is_active: values.is_active === 'true',
      })}
      emptyMessage="Nenhum veiculo cadastrado."
    />
  )
}
