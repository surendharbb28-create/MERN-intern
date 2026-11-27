import { Link } from 'react-router-dom'
import { Logo } from '@/components/Logo'

/**
 * Minimal SaaS footer for PulseWorks-AI.
 */
export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#050816]/90">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <Logo />
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
          <Link to="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <Link to="/#features" className="transition-colors hover:text-white">
            Features
          </Link>
          <Link to="/login" className="transition-colors hover:text-white">
            Login
          </Link>
          <Link to="/register" className="transition-colors hover:text-white">
            Register
          </Link>
        </div>
        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} PulseWorks-AI. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
