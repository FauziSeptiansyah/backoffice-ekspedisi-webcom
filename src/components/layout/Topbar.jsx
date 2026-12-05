import { useState } from 'react'
import { Menu, Search, Bell, ChevronDown } from 'lucide-react'
import { Avatar } from '@/components/ui'
import { cn } from '@/lib/cn'

export function Topbar({ title, onMenuClick }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur sm:px-6">
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      <h1 className="font-display text-lg font-semibold text-slate-900">{title}</h1>

      <div className="ml-auto flex items-center gap-3">
        <div className="relative hidden sm:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Cari pesanan, pelanggan..."
            className="w-56 rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-600 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
          />
        </div>

        <button className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent-500" />
        </button>

        <div className="relative">
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="flex items-center gap-2 rounded-lg py-1 pl-1 pr-2 hover:bg-slate-100"
          >
            <Avatar name="Fauzi Admin" size="sm" />
            <div className="hidden text-left sm:block">
              <p className="text-sm font-medium leading-tight text-slate-700">Fauzi Admin</p>
              <p className="text-xs leading-tight text-slate-400">Super Admin</p>
            </div>
            <ChevronDown className="h-4 w-4 text-slate-400" />
          </button>

          <div
            className={cn(
              'absolute right-0 mt-2 w-44 rounded-xl border border-slate-200 bg-white py-1.5 shadow-lg transition-all',
              menuOpen ? 'visible opacity-100' : 'invisible opacity-0',
            )}
          >
            <a href="#" className="block px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">Profil Saya</a>
            <a href="#" className="block px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">Pengaturan</a>
            <a href="#" className="block px-3 py-2 text-sm text-red-500 hover:bg-red-50">Keluar</a>
          </div>
        </div>
      </div>
    </header>
  )
}
