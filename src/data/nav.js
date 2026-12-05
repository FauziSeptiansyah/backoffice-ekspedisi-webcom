import {
  LayoutDashboard,
  PackageSearch,
  Truck,
  Wrench,
  Users,
  Images,
  Settings,
} from 'lucide-react'

export const navItems = [
  { label: 'Dashboard', to: '/', icon: LayoutDashboard },
  { label: 'Pesanan', to: '/pesanan', icon: PackageSearch },
  { label: 'Layanan', to: '/layanan', icon: Wrench },
  { label: 'Armada', to: '/armada', icon: Truck },
  { label: 'Pelanggan', to: '/pelanggan', icon: Users },
  { label: 'Galeri', to: '/galeri', icon: Images },
  { label: 'Pengaturan', to: '/pengaturan', icon: Settings },
]
