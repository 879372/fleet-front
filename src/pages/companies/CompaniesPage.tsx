import { z } from 'zod'
import { CrudPage } from '../../components/crud/CrudPage'
import { companiesService } from '../../services/companies'
import type { Company, CompanyPayload } from '../../types/company'
import { formatBoolean } from '../../utils/formatters'

const schema = z.object({
  name: z.string().min(2, 'Informe a razao social.'),
  document: z.string().min(11, 'Informe o CNPJ.'),
  trade_name: z.string().min(2, 'Informe o nome fantasia.'),
  is_active: z.enum(['true', 'false']),
})

type FormValues = z.infer<typeof schema>

export function CompaniesPage() {
  return (
    <CrudPage<Company, CompanyPayload, FormValues>
      title="Empresas"
      description="Centralize o cadastro das empresas vinculadas a operacao da frota."
      service={companiesService}
      schema={schema}
      defaultValues={{
        name: '',
        document: '',
        trade_name: '',
        is_active: 'true',
      }}
      fields={[
        { name: 'name', label: 'Razao social', placeholder: 'Cascudo Logistica' },
        { name: 'document', label: 'CNPJ', placeholder: '12345678000199' },
        { name: 'trade_name', label: 'Nome fantasia', placeholder: 'Cascudo' },
        {
          name: 'is_active',
          label: 'Status',
          type: 'select',
          options: [
            { label: 'Ativa', value: 'true' },
            { label: 'Inativa', value: 'false' },
          ],
        },
      ]}
      columns={[
        { key: 'name', header: 'Empresa', render: (item) => item.name },
        { key: 'document', header: 'CNPJ', render: (item) => item.document },
        { key: 'trade_name', header: 'Fantasia', render: (item) => item.trade_name },
        { key: 'is_active', header: 'Status', render: (item) => formatBoolean(item.is_active) },
      ]}
      mapItemToFormValues={(item) => ({
        name: item.name,
        document: item.document,
        trade_name: item.trade_name,
        is_active: item.is_active ? 'true' : 'false',
      })}
      mapFormValuesToPayload={(values) => ({
        ...values,
        is_active: values.is_active === 'true',
      })}
      emptyMessage="Nenhuma empresa cadastrada."
    />
  )
}
