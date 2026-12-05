import { Plus, MapPin } from 'lucide-react'
import { Card, Badge, Button } from '@/components/ui'
import { fleet, fleetStatus } from '@/data/fleet'

export default function Fleet() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{fleet.length} unit armada terdaftar</p>
        <Button size="sm">
          <Plus className="h-4 w-4" /> Tambah Armada
        </Button>
      </div>

      <Card>
        <div className="scrollbar-thin overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400">
                <th className="px-5 py-3 font-medium">No. Polisi</th>
                <th className="px-5 py-3 font-medium">Tipe</th>
                <th className="px-5 py-3 font-medium">Sopir</th>
                <th className="px-5 py-3 font-medium">Lokasi Terakhir</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {fleet.map((unit) => (
                <tr key={unit.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3 font-medium text-slate-700">{unit.id}</td>
                  <td className="px-5 py-3 text-slate-600">{unit.type}</td>
                  <td className="px-5 py-3 text-slate-600">{unit.driver}</td>
                  <td className="px-5 py-3 text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {unit.location}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <Badge tone={fleetStatus[unit.status].tone}>{fleetStatus[unit.status].label}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
