import { useEffect, useMemo, useState } from 'react'
import {
  CalendarRange,
  Building2,
  CarFront,
  ChartPie,
  Fuel,
  MapPinned,
  Receipt,
  Users,
} from 'lucide-react'
import { dashboardService } from '../../services/dashboard'
import { companiesService } from '../../services/companies'
import { useAuth } from '../../hooks/useAuth'
import type { Company } from '../../types/company'
import type { DashboardResponse } from '../../types/common'
import { formatCurrency, formatDate } from '../../utils/formatters'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Select } from '../../components/ui/Select'
import { StatCard } from '../../components/ui/StatCard'

export function DashboardPage() {
  const { currentCompanyId, setCurrentCompanyId } = useAuth()
  const [dashboard, setDashboard] = useState<DashboardResponse | null>(null)
  const [companies, setCompanies] = useState<Company[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    company: currentCompanyId ? String(currentCompanyId) : '',
    start_date: '',
    end_date: '',
  })

  const activeCompanyLabel = useMemo(() => {
    const companyId = Number(filters.company || currentCompanyId || 0)
    const company = companies.find((item) => item.id === companyId)
    return company?.trade_name || company?.name || 'Todas as empresas'
  }, [companies, currentCompanyId, filters.company])

  useEffect(() => {
    async function loadDashboard() {
      try {
        setLoading(true)
        const [dashboardResponse, companiesResponse] = await Promise.all([
          dashboardService.summary({
            company: filters.company ? Number(filters.company) : undefined,
            start_date: filters.start_date || undefined,
            end_date: filters.end_date || undefined,
          }),
          companiesService.list(),
        ])

        setDashboard(dashboardResponse)
        setCompanies(companiesResponse)
      } finally {
        setLoading(false)
      }
    }

    void loadDashboard()
  }, [filters.company, filters.end_date, filters.start_date])

  useEffect(() => {
    if (currentCompanyId && !filters.company) {
      setFilters((current) => ({
        ...current,
        company: String(currentCompanyId),
      }))
    }
  }, [currentCompanyId, filters.company])

  if (loading || !dashboard) {
    return <div className="text-sm text-slate-500">Carregando dashboard...</div>
  }

  return (
    <div className="space-y-6">
      <section className="rounded-[32px] bg-gradient-to-br from-cyan-600 via-sky-700 to-slate-950 px-6 py-8 text-white shadow-2xl shadow-cyan-950/15">
        <p className="text-sm uppercase tracking-[0.24em] text-cyan-100">Resumo executivo</p>
        <h1 className="mt-3 text-4xl font-black tracking-tight">Visao geral da operacao</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-cyan-50/90">
          Acompanhe os indicadores agregados do endpoint `/api/dashboard/` com filtros por empresa
          e periodo.
        </p>
      </section>

      <Card>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-700">
              Filtros ativos
            </p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950">
              {activeCompanyLabel}
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-1 xl:grid-cols-1">
            <label className="block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Empresa
              </span>
              <Select
                value={filters.company}
                onChange={(event) => {
                  const companyId = event.target.value
                  setFilters((current) => ({ ...current, company: companyId }))
                  setCurrentCompanyId(companyId ? Number(companyId) : null)
                }}
              >
                <option value="">Todas</option>
                {companies.map((company) => (
                  <option key={company.id} value={company.id}>
                    {company.trade_name || company.name}
                  </option>
                ))}
              </Select>
            </label>
          </div>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <label className="block">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Data inicial
            </span>
            <input
              type="date"
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-cyan-500"
              value={filters.start_date}
              onChange={(event) =>
                setFilters((current) => ({ ...current, start_date: event.target.value }))
              }
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Data final
            </span>
            <input
              type="date"
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-cyan-500"
              value={filters.end_date}
              onChange={(event) =>
                setFilters((current) => ({ ...current, end_date: event.target.value }))
              }
            />
          </label>
          <div className="flex items-end">
            <Button
              variant="secondary"
              className="w-full"
              onClick={() =>
                setFilters({
                  company: currentCompanyId ? String(currentCompanyId) : '',
                  start_date: '',
                  end_date: '',
                })
              }
            >
              <CalendarRange className="size-4" />
              Limpar periodo
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Veiculos ativos"
          value={String(dashboard.summary.active_vehicles)}
          subtitle="Disponiveis na operacao"
          icon={CarFront}
        />
        <StatCard
          title="Motoristas ativos"
          value={String(dashboard.summary.active_drivers)}
          subtitle="Condutores habilitados"
          icon={Users}
        />
        <StatCard
          title="Abastecimentos"
          value={String(dashboard.summary.fuel_records_count)}
          subtitle={formatCurrency(dashboard.summary.fuel_total_value)}
          icon={Fuel}
        />
        <StatCard
          title="Custos"
          value={String(dashboard.summary.expenses_count)}
          subtitle={formatCurrency(dashboard.summary.expenses_total_value)}
          icon={Receipt}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Custo total"
          value={formatCurrency(dashboard.summary.fleet_total_cost)}
          subtitle="Abastecimentos + outros custos"
          icon={Building2}
        />
        <StatCard
          title="Empresa filtrada"
          value={filters.company || '-'}
          subtitle="ID enviado ao backend"
          icon={MapPinned}
        />
        <StatCard
          title="Inicio"
          value={dashboard.filters.start_date ?? '-'}
          subtitle="Filtro atual"
          icon={CalendarRange}
        />
        <StatCard
          title="Fim"
          value={dashboard.filters.end_date ?? '-'}
          subtitle="Filtro atual"
          icon={CalendarRange}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-cyan-100 p-3 text-cyan-700">
              <Fuel className="size-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-950">Abastecimentos</h2>
              <p className="text-sm text-slate-500">Monitoramento financeiro e operacional</p>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Total do periodo</p>
              <p className="mt-2 text-3xl font-black text-slate-950">
                {formatCurrency(dashboard.summary.fuel_total_value)}
              </p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Tipos registrados</p>
              <p className="mt-2 text-3xl font-black text-slate-950">
                {Object.keys(dashboard.charts.fuel_by_type).length}
              </p>
            </div>
          </div>
          <div className="mt-6 space-y-3">
            {Object.entries(dashboard.charts.fuel_by_type).map(([key, value]) => (
              <div
                key={key}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm"
              >
                <span className="font-semibold text-slate-700">{key}</span>
                <span className="text-slate-950">{formatCurrency(value)}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-amber-100 p-3 text-amber-700">
              <Receipt className="size-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-950">Outros custos</h2>
              <p className="text-sm text-slate-500">Despesas complementares da frota</p>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Total do periodo</p>
              <p className="mt-2 text-3xl font-black text-slate-950">
                {formatCurrency(dashboard.summary.expenses_total_value)}
              </p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Tipos registrados</p>
              <p className="mt-2 text-3xl font-black text-slate-950">
                {Object.keys(dashboard.charts.expenses_by_type).length}
              </p>
            </div>
          </div>
          <div className="mt-6 space-y-3">
            {Object.entries(dashboard.charts.expenses_by_type).map(([key, value]) => (
              <div
                key={key}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm"
              >
                <span className="font-semibold text-slate-700">{key}</span>
                <span className="text-slate-950">{formatCurrency(value)}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-sky-100 p-3 text-sky-700">
              <ChartPie className="size-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-950">Ultimos abastecimentos</h2>
              <p className="text-sm text-slate-500">Lista recente retornada pelo backend</p>
            </div>
          </div>
          <div className="mt-6 space-y-3">
            {dashboard.recent.fuel_records.length === 0 ? (
              <p className="text-sm text-slate-500">Nenhum abastecimento recente no periodo.</p>
            ) : (
              dashboard.recent.fuel_records.map((record) => (
                <div
                  key={record.id}
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-slate-900">{record.fuel_type}</p>
                    <p className="text-sm text-slate-500">{formatDate(record.date)}</p>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">
                    Veiculo #{record.vehicle} • Motorista {record.driver ?? '-'}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-cyan-700">
                    {formatCurrency(record.total_value)}
                  </p>
                </div>
              ))
            )}
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-amber-100 p-3 text-amber-700">
              <Receipt className="size-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-950">Ultimos custos</h2>
              <p className="text-sm text-slate-500">Lancamentos mais recentes do periodo</p>
            </div>
          </div>
          <div className="mt-6 space-y-3">
            {dashboard.recent.expenses.length === 0 ? (
              <p className="text-sm text-slate-500">Nenhum custo recente no periodo.</p>
            ) : (
              dashboard.recent.expenses.map((expense) => (
                <div
                  key={expense.id}
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-slate-900">{expense.type_cost}</p>
                    <p className="text-sm text-slate-500">{formatDate(expense.date)}</p>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">{expense.description}</p>
                  <p className="mt-2 text-sm font-semibold text-amber-700">
                    {formatCurrency(expense.value)}
                  </p>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
