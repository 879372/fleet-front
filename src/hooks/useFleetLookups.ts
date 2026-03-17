import { useEffect, useState } from 'react'
import { companiesService } from '../services/companies'
import { driversService } from '../services/drivers'
import { vehiclesService } from '../services/vehicles'
import type { Company } from '../types/company'
import type { Driver } from '../types/driver'
import type { Vehicle } from '../types/vehicle'

export function useFleetLookups() {
  const [companies, setCompanies] = useState<Company[]>([])
  const [drivers, setDrivers] = useState<Driver[]>([])
  const [vehicles, setVehicles] = useState<Vehicle[]>([])

  useEffect(() => {
    async function loadLookups() {
      const [companiesResponse, driversResponse, vehiclesResponse] = await Promise.all([
        companiesService.list(),
        driversService.list(),
        vehiclesService.list(),
      ])

      setCompanies(companiesResponse)
      setDrivers(driversResponse)
      setVehicles(vehiclesResponse)
    }

    void loadLookups()
  }, [])

  return {
    companies,
    drivers,
    vehicles,
  }
}
