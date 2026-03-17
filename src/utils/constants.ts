import {
  Building2,
  CarFront,
  ChartColumnIncreasing,
  Fuel,
  LogOut,
  MapPinned,
  Truck,
  Users,
} from 'lucide-react'

export const STORAGE_KEYS = {
  user: 'fleet:user',
  authToken: 'fleet:auth-token',
} as const

export const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: ChartColumnIncreasing },
  { to: '/empresas', label: 'Empresas', icon: Building2 },
  { to: '/motoristas', label: 'Motoristas', icon: Users },
  { to: '/veiculos', label: 'Veiculos', icon: CarFront },
  { to: '/locais', label: 'Locais', icon: MapPinned },
  { to: '/abastecimentos', label: 'Abastecimentos', icon: Fuel },
  { to: '/custos', label: 'Outros custos', icon: Truck },
] as const

export const QUICK_ACTIONS = [
  { label: 'Novo veiculo', to: '/veiculos' },
  { label: 'Novo motorista', to: '/motoristas' },
  { label: 'Novo abastecimento', to: '/abastecimentos' },
  { label: 'Novo custo', to: '/custos' },
  { label: 'Sair', to: '/login', icon: LogOut },
] as const
