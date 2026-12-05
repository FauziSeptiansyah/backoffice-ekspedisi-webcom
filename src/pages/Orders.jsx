import { Search, Filter, Plus } from 'lucide-react'
import { Card, Badge, Button, Input } from '@/components/ui'
import { orders, orderStatus } from '@/data/orders'

const formatCurrency = (value) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value)

const formatDate = (value) =>
  new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value))

export default function Orders() {
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input placeholder="Cari ID pesanan atau pelanggan..." className="pl-9" />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm">
            <Filter className="h-4 w-4" /> Filter
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4" /> Pesanan Baru
          </Button>
        </div>
      </div>

      <Card>
        <div className="scrollbar-thin overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400">
                <th className="px-5 py-3 font-medium">ID Pesanan</th>
                <th className="px-5 py-3 font-medium">Pelanggan</th>
                <th className="px-5 py-3 font-medium">Layanan</th>
                <th className="px-5 py-3 font-medium">Rute</th>
                <th className="px-5 py-3 font-medium">Tanggal</th>
                <th className="px-5 py-3 font-medium">Nominal</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3 font-medium text-slate-700">{order.id}</td>
                  <td className="px-5 py-3 text-slate-600">{order.customer}</td>
                  <td className="px-5 py-3 text-slate-600">{order.service}</td>
                  <td className="px-5 py-3 text-slate-500">{order.route}</td>
                  <td className="px-5 py-3 text-slate-500">{formatDate(order.date)}</td>
                  <td className="px-5 py-3 text-slate-600">{formatCurrency(order.amount)}</td>
                  <td className="px-5 py-3">
                    <Badge tone={orderStatus[order.status].tone}>{orderStatus[order.status].label}</Badge>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button className="text-xs font-medium text-primary-600 hover:underline">Detail</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 text-xs text-slate-400">
          <span>Menampilkan 7 dari 1.284 pesanan</span>
          <div className="flex gap-1">
            <button className="rounded-md px-2.5 py-1 hover:bg-slate-100">Sebelumnya</button>
            <button className="rounded-md bg-primary-50 px-2.5 py-1 font-medium text-primary-600">1</button>
            <button className="rounded-md px-2.5 py-1 hover:bg-slate-100">2</button>
            <button className="rounded-md px-2.5 py-1 hover:bg-slate-100">Selanjutnya</button>
          </div>
        </div>
      </Card>
    </div>
  )
}
