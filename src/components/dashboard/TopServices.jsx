import { Card, CardHeader, CardBody } from '@/components/ui'
import { services } from '@/data/services'

export function TopServices() {
  const top = [...services].sort((a, b) => b.orders - a.orders).slice(0, 5)
  const max = top[0]?.orders ?? 1

  return (
    <Card>
      <CardHeader title="Layanan Terpopuler" description="Berdasarkan jumlah pesanan bulan ini" />
      <CardBody className="space-y-4">
        {top.map((service) => (
          <div key={service.id}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-medium text-slate-700">{service.name}</span>
              <span className="text-slate-400">{service.orders}</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-primary-500"
                style={{ width: `${(service.orders / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </CardBody>
    </Card>
  )
}
