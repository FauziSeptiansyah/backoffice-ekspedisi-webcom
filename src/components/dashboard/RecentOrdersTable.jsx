import { Card, CardHeader, Badge, Button } from '@/components/ui'
import { orders, orderStatus } from '@/data/orders'

const formatCurrency = (value) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value)

export function RecentOrdersTable() {
  return (
    <Card>
      <CardHeader
        title="Pesanan Terbaru"
        description="7 transaksi terakhir dari seluruh layanan"
        action={<Button variant="secondary" size="sm">Lihat Semua</Button>}
      />
      <div className="scrollbar-thin overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400">
              <th className="px-5 py-3 font-medium">ID Pesanan</th>
              <th className="px-5 py-3 font-medium">Pelanggan</th>
              <th className="px-5 py-3 font-medium">Layanan</th>
              <th className="px-5 py-3 font-medium">Rute</th>
              <th className="px-5 py-3 font-medium">Nominal</th>
              <th className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50/70">
                <td className="px-5 py-3 font-medium text-slate-700">{order.id}</td>
                <td className="px-5 py-3 text-slate-600">{order.customer}</td>
                <td className="px-5 py-3 text-slate-600">{order.service}</td>
                <td className="px-5 py-3 text-slate-500">{order.route}</td>
                <td className="px-5 py-3 text-slate-600">{formatCurrency(order.amount)}</td>
                <td className="px-5 py-3">
                  <Badge tone={orderStatus[order.status].tone}>{orderStatus[order.status].label}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
