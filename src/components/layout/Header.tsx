import { Bell, LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { Button } from '../ui/Button'

export function Header() {
  const { user, currentCompanyId, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/login')
  }

  return (
    <header className="flex flex-col gap-4 border-b border-slate-200/70 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-cyan-700">
          Gestao de frota
        </p>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950">
          Painel administrativo
        </h2>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden rounded-2xl border border-slate-200 bg-white px-4 py-3 sm:flex sm:items-center sm:gap-3">
          <div className="rounded-xl bg-slate-950 p-2 text-white">
            <Bell className="size-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">
              {user?.username ?? 'Administrador'}
            </p>
            <p className="text-xs text-slate-500">
              {user?.company_name ?? `Empresa atual ${currentCompanyId ?? '-'}`}
            </p>
          </div>
        </div>

        <Button variant="secondary" onClick={handleLogout}>
          <LogOut className="size-4" />
          Sair
        </Button>
      </div>
    </header>
  )
}
