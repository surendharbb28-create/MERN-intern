import { useState } from 'react'
import { Menu, PanelLeftClose, Sparkles } from 'lucide-react'
import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from '@/components/Sidebar'

const PAGE_TITLES = {
  '/dashboard': 'Dashboard',
  '/tasks': 'All Tasks',
  '/create-task': 'Create New Task',
  '/profile': 'Profile',
  '/settings': 'Settings',
}

export function DashboardLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const pageTitle = PAGE_TITLES[pathname] || 'Workspace'

  return (
    <div className="relative min-h-screen bg-[#fbf8f3] text-[#3b2a1e]">
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onNavigate={() => setMobileMenuOpen(false)}
      />

      <div className="min-w-0 lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#e7d9ca] bg-[#fbf8f3]/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#e7d9ca] bg-white text-[#493629] hover:bg-[#f4ede3] lg:hidden"
            >
              {mobileMenuOpen ? (
                <PanelLeftClose className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#38281f]">
                {pageTitle}
              </p>
              <p className="hidden text-xs text-[#9b8879] sm:block">
                Your PulseWorks-AI workspace
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#dfcbb5] bg-white px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#754a2a] sm:text-xs">
            <Sparkles className="h-3.5 w-3.5" />
            Frontend preview
          </span>
        </header>

        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
