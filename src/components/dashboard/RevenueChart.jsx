import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'
import { Card, CardHeader, CardBody } from '@/components/ui'
import { revenueTrend } from '@/data/orders'

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg">
      <p className="mb-1 font-medium text-slate-700">{label}</p>
      {payload.map((item) => (
        <p key={item.dataKey} className="flex items-center gap-2 text-slate-500">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: item.color }}
          />
          {item.name}: <span className="font-medium text-slate-700">{item.value} jt</span>
        </p>
      ))}
    </div>
  )
}

export function RevenueChart() {
  return (
    <Card>
      <CardHeader
        title="Tren Pendapatan"
        description="Perbandingan pindahan vs ekspedisi, 7 bulan terakhir (dalam juta rupiah)"
      />
      <CardBody className="h-72 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueTrend} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="pindahan" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2c5aad" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#2c5aad" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="ekspedisi" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f2650c" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f2650c" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="#eef1f6" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} width={32} />
            <Tooltip content={<ChartTooltip />} />
            <Area
              type="monotone"
              dataKey="pindahan"
              name="Pindahan"
              stroke="#2c5aad"
              strokeWidth={2}
              fill="url(#pindahan)"
            />
            <Area
              type="monotone"
              dataKey="ekspedisi"
              name="Ekspedisi"
              stroke="#f2650c"
              strokeWidth={2}
              fill="url(#ekspedisi)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardBody>
    </Card>
  )
}
