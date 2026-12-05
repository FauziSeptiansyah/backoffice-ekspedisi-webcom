import { NavLink } from 'react-router-dom'
import { Truck, X } from 'lucide-react'
import { navItems } from '@/data/nav'
import { cn } from '@/lib/cn'

export function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-primary-950 text-white transition-transform lg:static lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex items-center justify-between gap-2 px-5 py-5">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-500">
              <Truck className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="font-display text-sm font-semibold leading-tight">Nusa Ekspedisi</p>
              <p className="text-[11px] text-primary-300">Backoffice CMS</p>
            </div>
          </div>
          <button onClick={onClose} className="text-primary-300 hover:text-white lg:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="scrollbar-thin flex-1 overflow-y-auto px-3 py-2">
          <p className="px-3 pb-2 pt-4 text-[11px] font-semibold uppercase tracking-wider text-primary-400">
            Menu Utama
          </p>
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-accent-500 text-white shadow-sm'
                        : 'text-primary-200 hover:bg-primary-900 hover:text-white',
                    )
                  }
                >
                  <item.icon className="h-[18px] w-[18px]" />
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mx-3 mb-4 rounded-xl bg-primary-900 px-4 py-3 text-xs text-primary-300">
          <p className="font-semibold text-white">Mode Demo</p>
          <p className="mt-1">Tampilan frontend saja, data belum tersambung backend.</p>
        </div>
      </aside>
    </>
  )
}
