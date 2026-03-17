import { z } from 'zod'
import { CrudPage } from '../../components/crud/CrudPage'
import { useFleetLookups } from '../../hooks/useFleetLookups'
import { locationsService } from '../../services/locations'
import type { Location, LocationPayload } from '../../types/location'

const schema = z.object({
  company: z.coerce.number().min(1, 'Informe a empresa.'),
  name: z.string().min(2, 'Informe o nome do local.'),
  address: z.string().min(5, 'Informe o endereco.'),
  city: z.string().min(2, 'Informe a cidade.'),
  state: z.string().min(2, 'Informe o estado.'),
})

type FormValues = z.infer<typeof schema>

export function LocationsPage() {
  const { companies } = useFleetLookups()

  function getCompanyLabel(companyId: number) {
    const company = companies.find((item) => item.id === companyId)
    return company?.trade_name || company?.name || `Empresa #${companyId}`
  }

  return (
    <CrudPage<Location, LocationPayload, FormValues>
      title="Locais"
      description="Cadastre garagens, pontos de origem, destino e postos para rastrear a operacao."
      service={locationsService}
      schema={schema}
      defaultValues={{
        company: 0,
        name: '',
        address: '',
        city: '',
        state: '',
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
        { name: 'name', label: 'Nome', placeholder: 'Garagem Central' },
        { name: 'address', label: 'Endereco', placeholder: 'Av. Principal, 100' },
        { name: 'city', label: 'Cidade', placeholder: 'Fortaleza' },
        { name: 'state', label: 'UF', placeholder: 'CE' },
      ]}
      columns={[
        { key: 'company', header: 'Empresa', render: (item) => getCompanyLabel(item.company) },
        { key: 'name', header: 'Local', render: (item) => item.name },
        { key: 'city', header: 'Cidade', render: (item) => item.city },
        { key: 'state', header: 'UF', render: (item) => item.state },
      ]}
      mapItemToFormValues={(item) => ({
        company: item.company,
        name: item.name,
        address: item.address,
        city: item.city,
        state: item.state,
      })}
      mapFormValuesToPayload={(values) => values}
      emptyMessage="Nenhum local cadastrado."
    />
  )
}
