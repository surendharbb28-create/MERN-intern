import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Logo } from '@/components/Logo'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/**
 * Responsive navigation bar shared across Landing, Login, and Register pages.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const handleFeaturesClick = (e) => {
    e.preventDefault()
    setMobileOpen(false)

    if (location.pathname === '/') {
      const featuresEl = document.getElementById('features')
      if (featuresEl) {
        featuresEl.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    navigate('/#features')
  }

  const isHomeActive = location.pathname === '/' && location.hash !== '#features'
  const isFeaturesActive =
    location.pathname === '/' && location.hash === '#features'

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#060918]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          <Link
            to="/"
            className={cn(
              'rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
              isHomeActive
                ? 'bg-slate-800/80 text-white'
                : 'text-slate-300 hover:bg-slate-800/50 hover:text-white',
            )}
          >
            Home
          </Link>
          <a
            href="/#features"
            onClick={handleFeaturesClick}
            className={cn(
              'rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
              isFeaturesActive
                ? 'bg-slate-800/80 text-white'
                : 'text-slate-300 hover:bg-slate-800/50 hover:text-white',
            )}
          >
            Features
          </a>
          <Link
            to="/tasks/new"
            className={cn(
              'rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
              location.pathname === '/tasks/new'
                ? 'bg-slate-800/80 text-white'
                : 'text-slate-300 hover:bg-slate-800/50 hover:text-white',
            )}
          >
            Create Task
          </Link>
        </nav>

        {/* Desktop auth actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Button
            asChild
            variant={location.pathname === '/login' ? 'secondary' : 'ghost'}
            size="sm"
          >
            <Link to="/login">Login</Link>
          </Button>
          <Button asChild size="sm">
            <Link to="/register">Register</Link>
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-200 transition-colors hover:border-slate-700 hover:text-white md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800/80 bg-[#080d24]/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col space-y-1.5"
          >
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className={cn(
                'rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                location.pathname === '/'
                  ? 'bg-slate-800/80 text-white'
                  : 'text-slate-300 hover:bg-slate-800/60 hover:text-white',
              )}
            >
              Home
            </Link>
            <a
              href="/#features"
              onClick={handleFeaturesClick}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/60 hover:text-white"
            >
              Features
            </a>
            <Link
              to="/tasks/new"
              onClick={() => setMobileOpen(false)}
              className={cn(
                'rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                location.pathname === '/tasks/new'
                  ? 'bg-slate-800/80 text-white'
                  : 'text-slate-300 hover:bg-slate-800/60 hover:text-white',
              )}
            >
              Create Task
            </Link>
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <Button asChild variant="outline" className="w-full">
                <Link to="/login" onClick={() => setMobileOpen(false)}>
                  Login
                </Link>
              </Button>
              <Button asChild className="w-full">
                <Link to="/register" onClick={() => setMobileOpen(false)}>
                  Register
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
