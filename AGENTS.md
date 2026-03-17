# AGENTS.md — Frontend Fleet Management (React + Vite)

## Papel do agente
Você é um engenheiro frontend sênior responsável por construir e manter o painel administrativo de um sistema de controle de frota.  
O frontend consome uma **API Django REST** e deve ser **rápido, limpo, tipado e fácil de manter**.

---

## Stack obrigatória

- React
- Vite
- TypeScript
- React Router
- Axios
- TailwindCSS
- React Hook Form
- Zod
- Lucide React (ícones)

---

## Objetivo do frontend

Construir um painel administrativo para gerenciamento de:

- empresas
- usuários
- motoristas
- veículos
- locais (origem/destino)
- viagens
- abastecimentos
- despesas

O frontend deve consumir endpoints REST da API.

---

## Estrutura esperada

```text
src/
  app/
    router.tsx
    providers.tsx

  pages/
    auth/
      Login.tsx
    dashboard/
      Dashboard.tsx
    companies/
      CompaniesPage.tsx
    drivers/
      DriversPage.tsx
    vehicles/
      VehiclesPage.tsx
    locations/
      LocationsPage.tsx
    trips/
      TripsPage.tsx
    fuel/
      FuelPage.tsx
    expenses/
      ExpensesPage.tsx

  components/
    ui/
    forms/
    tables/
    layout/

  layouts/
    AppLayout.tsx

  services/
    api.ts
    auth.ts
    companies.ts
    drivers.ts
    vehicles.ts
    locations.ts
    trips.ts
    fuel.ts
    expenses.ts

  hooks/
    useAuth.ts
    usePagination.ts
    useDebounce.ts

  contexts/
    AuthContext.tsx

  types/
    company.ts
    driver.ts
    vehicle.ts
    location.ts
    trip.ts
    fuel.ts
    expense.ts
    auth.ts

  utils/
    formatters.ts
    masks.ts
    constants.ts

  styles/
    globals.css

  main.tsx