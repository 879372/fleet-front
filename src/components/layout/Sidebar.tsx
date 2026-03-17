import { NavLink } from 'react-router-dom'
import { Truck } from 'lucide-react'
import { NAV_ITEMS } from '../../utils/constants'
import { cn } from '../../utils/cn'

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col border-r border-white/70 bg-slate-950 px-6 py-8 text-slate-100 lg:flex">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-cyan-500 p-3 text-slate-950">
          <Truck className="size-5" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Frota</p>
          <h1 className="text-xl font-extrabold text-white">Control Center</h1>
        </div>
      </div>

      <nav className="mt-10 space-y-2">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition',
                isActive
                  ? 'bg-white text-slate-950 shadow-lg shadow-cyan-950/10'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white',
              )
            }
          >
            <Icon className="size-4" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto rounded-[28px] border border-white/10 bg-white/5 p-5">
        <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Status</p>
        <p className="mt-3 text-lg font-bold text-white">API Django integrada</p>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Cliente Axios centralizado, rotas protegidas e formularios tipados prontos para
          evolucao.
        </p>
      </div>
    </aside>
  )
}
