import {
  LayoutDashboard,
  ListTodo,
  LogOut,
  Settings,
  UserRound,
  WandSparkles,
} from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { Logo } from '@/components/Logo'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/tasks', label: 'All Tasks', icon: ListTodo },
  { to: '/create-task', label: 'Create New Task', icon: WandSparkles },
  { to: '/profile', label: 'Profile', icon: UserRound },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export function Sidebar({ mobileOpen, onNavigate }) {
  return (
    <aside
      className={cn(
        'absolute inset-x-0 top-16 z-40 border-b border-[#e7d9ca] bg-[#f7f3ed] px-4 py-4 shadow-lg shadow-[#5b3920]/5 lg:fixed lg:inset-y-0 lg:left-0 lg:right-auto lg:top-0 lg:z-20 lg:flex lg:w-64 lg:flex-col lg:border-b-0 lg:border-r lg:px-5 lg:py-6 lg:shadow-none',
        mobileOpen ? 'block' : 'hidden lg:flex',
      )}
    >
      <div className="hidden lg:block">
        <Logo className="mb-9" />
      </div>

      <nav aria-label="Workspace navigation" className="space-y-1.5">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-[#efe5d9] text-[#38281f] shadow-sm'
                  : 'text-[#755f4e] hover:bg-[#eee4d8] hover:text-[#38281f]',
              )
            }
          >
            <Icon className="h-4 w-4 shrink-0" />
            {label}
          </NavLink>
        ))}
        <Link
          to="/login"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#755f4e] transition-colors hover:bg-[#eee4d8] hover:text-[#38281f]"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          Logout
        </Link>
      </nav>

      <div className="mt-6 rounded-2xl border border-[#dfcbb5] bg-white/70 p-4 lg:mt-auto">
        <p className="text-xs font-semibold text-[#493629]">
          Frontend-only preview
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[#755f4e]">
          No account or task data is stored or sent to a backend.
        </p>
      </div>
    </aside>
  )
}
