import { Search } from 'lucide-react'
import { Card, Avatar, Input } from '@/components/ui'
import { customers } from '@/data/customers'

const formatCurrency = (value) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value)

const formatDate = (value) =>
  new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value))

export default function Customers() {
  return (
    <div className="space-y-5">
      <div className="relative w-full max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input placeholder="Cari pelanggan..." className="pl-9" />
      </div>

      <Card>
        <div className="scrollbar-thin overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400">
                <th className="px-5 py-3 font-medium">Pelanggan</th>
                <th className="px-5 py-3 font-medium">No. Telepon</th>
                <th className="px-5 py-3 font-medium">Total Pesanan</th>
                <th className="px-5 py-3 font-medium">Total Belanja</th>
                <th className="px-5 py-3 font-medium">Bergabung</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {customers.map((customer) => (
                <tr key={customer.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={customer.name} size="sm" />
                      <span className="font-medium text-slate-700">{customer.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-slate-500">{customer.phone}</td>
                  <td className="px-5 py-3 text-slate-600">{customer.totalOrders}</td>
                  <td className="px-5 py-3 text-slate-600">{formatCurrency(customer.totalSpend)}</td>
                  <td className="px-5 py-3 text-slate-500">{formatDate(customer.joined)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
