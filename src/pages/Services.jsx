import { Plus, Pencil, Trash2 } from 'lucide-react'
import { Card, Badge, Button } from '@/components/ui'
import { services } from '@/data/services'

export default function Services() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{services.length} layanan terdaftar</p>
        <Button size="sm">
          <Plus className="h-4 w-4" /> Tambah Layanan
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Card key={service.id} className="flex flex-col justify-between p-5">
            <div>
              <div className="flex items-start justify-between gap-2">
                <Badge tone={service.category === 'Pindahan' ? 'blue' : 'violet'}>{service.category}</Badge>
                <Badge tone={service.active ? 'green' : 'slate'}>
                  {service.active ? 'Aktif' : 'Nonaktif'}
                </Badge>
              </div>
              <h3 className="mt-3 font-display text-base font-semibold text-slate-900">{service.name}</h3>
              <p className="mt-1 text-sm text-slate-500">{service.price}</p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
              <span className="text-xs text-slate-400">{service.orders} pesanan bulan ini</span>
              <div className="flex items-center gap-1">
                <button className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-primary-600">
                  <Pencil className="h-4 w-4" />
                </button>
                <button className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
