import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppLayout } from '../layouts/AppLayout'
import { ProtectedRoute } from '../components/layout/ProtectedRoute'
import { LoginPage } from '../pages/auth/Login'
import { DashboardPage } from '../pages/dashboard/Dashboard'
import { CompaniesPage } from '../pages/companies/CompaniesPage'
import { DriversPage } from '../pages/drivers/DriversPage'
import { VehiclesPage } from '../pages/vehicles/VehiclesPage'
import { LocationsPage } from '../pages/locations/LocationsPage'
import { FuelPage } from '../pages/fuel/FuelPage'
import { ExpensesPage } from '../pages/expenses/ExpensesPage'

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'empresas', element: <CompaniesPage /> },
      { path: 'motoristas', element: <DriversPage /> },
      { path: 'veiculos', element: <VehiclesPage /> },
      { path: 'locais', element: <LocationsPage /> },
      { path: 'abastecimentos', element: <FuelPage /> },
      { path: 'custos', element: <ExpensesPage /> },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/dashboard" replace />,
  },
])
