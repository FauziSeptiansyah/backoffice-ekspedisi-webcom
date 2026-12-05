import { Truck } from 'lucide-react'
import { Card, CardHeader, CardBody, Badge } from '@/components/ui'
import { fleet, fleetStatus } from '@/data/fleet'

export function FleetStatusList() {
  return (
    <Card>
      <CardHeader title="Status Armada" description="Ringkasan posisi kendaraan saat ini" />
      <CardBody className="space-y-3">
        {fleet.slice(0, 5).map((unit) => (
          <div key={unit.id} className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
              <Truck className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-slate-700">{unit.id} · {unit.type}</p>
              <p className="truncate text-xs text-slate-400">{unit.location}</p>
            </div>
            <Badge tone={fleetStatus[unit.status].tone}>{fleetStatus[unit.status].label}</Badge>
          </div>
        ))}
      </CardBody>
    </Card>
  )
}
