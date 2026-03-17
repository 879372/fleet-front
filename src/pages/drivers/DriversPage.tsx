import { z } from 'zod'
import { CrudPage } from '../../components/crud/CrudPage'
import { useFleetLookups } from '../../hooks/useFleetLookups'
import { driversService } from '../../services/drivers'
import type { Driver, DriverPayload } from '../../types/driver'
import { formatBoolean } from '../../utils/formatters'

const schema = z.object({
  company: z.coerce.number().min(1, 'Informe a empresa.'),
  name: z.string().min(2, 'Informe o nome.'),
  document: z.string().min(11, 'Informe o documento.'),
  phone: z.string().min(8, 'Informe o telefone.'),
  is_active: z.enum(['true', 'false']),
})

type FormValues = z.infer<typeof schema>

export function DriversPage() {
  const { companies } = useFleetLookups()

  function getCompanyLabel(companyId: number) {
    const company = companies.find((item) => item.id === companyId)
    return company?.trade_name || company?.name || `Empresa #${companyId}`
  }

  return (
    <CrudPage<Driver, DriverPayload, FormValues>
      title="Motoristas"
      description="Gerencie os condutores responsaveis pela operacao e acompanhe status de atividade."
      service={driversService}
      schema={schema}
      defaultValues={{
        company: 0,
        name: '',
        document: '',
        phone: '',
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
        { name: 'name', label: 'Nome completo', placeholder: 'Maria Silva' },
        { name: 'document', label: 'Documento', placeholder: '12345678900' },
        { name: 'phone', label: 'Telefone', placeholder: '84999999999' },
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
        { key: 'name', header: 'Motorista', render: (item) => item.name },
        { key: 'document', header: 'Documento', render: (item) => item.document },
        { key: 'status', header: 'Status', render: (item) => formatBoolean(item.is_active) },
      ]}
      mapItemToFormValues={(item) => ({
        company: item.company,
        name: item.name,
        document: item.document,
        phone: item.phone,
        is_active: item.is_active ? 'true' : 'false',
      })}
      mapFormValuesToPayload={(values) => ({
        ...values,
        is_active: values.is_active === 'true',
      })}
      emptyMessage="Nenhum motorista cadastrado."
    />
  )
}
