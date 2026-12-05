import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Card } from '@/components/ui'
import { cn } from '@/lib/cn'

export function StatCard({ label, value, delta, trend, icon: Icon }) {
  const isUp = trend === 'up'

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-2 font-display text-2xl font-semibold text-slate-900">{value}</p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div
        className={cn(
          'mt-3 inline-flex items-center gap-1 text-xs font-medium',
          isUp ? 'text-emerald-600' : 'text-red-500',
        )}
      >
        {isUp ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
        {delta}
        <span className="font-normal text-slate-400">vs bulan lalu</span>
      </div>
    </Card>
  )
}
