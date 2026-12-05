import { PackageSearch, Wallet, Users, Truck } from 'lucide-react'

export const dashboardStats = [
  {
    label: 'Total Pesanan',
    value: '1.284',
    delta: '+12.4%',
    trend: 'up',
    icon: PackageSearch,
  },
  {
    label: 'Pendapatan Bulan Ini',
    value: 'Rp 118,4 jt',
    delta: '+8.1%',
    trend: 'up',
    icon: Wallet,
  },
  {
    label: 'Pelanggan Aktif',
    value: '342',
    delta: '+4.6%',
    trend: 'up',
    icon: Users,
  },
  {
    label: 'Armada Beroperasi',
    value: '18 / 22',
    delta: '-2 unit',
    trend: 'down',
    icon: Truck,
  },
]
