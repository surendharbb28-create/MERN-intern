import { Activity } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

/**
 * Brand logo for PulseWorks-AI with gradient badge and wordmark.
 */
export function Logo({ className, to = '/' }) {
  return (
    <Link
      to={to}
      className={cn(
        'group inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-lg',
        className,
      )}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-blue-500 shadow-lg shadow-indigo-500/30 transition-transform duration-200 group-hover:scale-105">
        <Activity className="h-5 w-5 text-white" strokeWidth={2.4} />
      </span>
      <span className="text-lg font-bold tracking-tight text-white">
        PulseWorks-
        <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-blue-400 bg-clip-text text-transparent">
          AI
        </span>
      </span>
    </Link>
  )
}
