import { ArrowRight, ListTodo, Sparkles, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const SHORTCUTS = [
  {
    title: 'Review your tasks',
    description: 'Open the task list to see what is currently in this preview.',
    to: '/tasks',
    label: 'View tasks',
    icon: ListTodo,
  },
  {
    title: 'Create a task',
    description: 'Draft a task with an owner, priority, due date, and status.',
    to: '/create-task',
    label: 'Create task',
    icon: Sparkles,
  },
  {
    title: 'Your profile',
    description: 'View the profile page and its available workspace options.',
    to: '/profile',
    label: 'View profile',
    icon: UserRound,
  },
]

export function DashboardPage() {
  return (
    <div className="space-y-7">
      <section className="relative overflow-hidden rounded-3xl border border-[#dfcbb5] bg-gradient-to-br from-white via-[#f7efe5] to-[#efe2d3] p-6 sm:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border border-[#c7a687]/30"
        />
        <div className="relative max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#dfcbb5] bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#754a2a]">
            <Sparkles className="h-3.5 w-3.5" />
            WORKSPACE OVERVIEW
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#38281f] sm:text-4xl">
            Welcome to your workspace.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#755f4e] sm:text-base">
            Explore task planning and workspace navigation. This is a frontend
            preview; no account or task data is persisted.
          </p>
          <Button asChild className="mt-6">
            <Link to="/create-task">
              Create a task
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      <section aria-labelledby="workspace-shortcuts">
        <h2
          id="workspace-shortcuts"
          className="mb-4 text-lg font-semibold text-[#38281f]"
        >
          Workspace shortcuts
        </h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {SHORTCUTS.map(({ title, description, to, label, icon: Icon }) => (
            <Card key={title} className="border-[#e7d9ca]">
              <CardHeader>
                <span className="mb-1 flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3e8da] text-[#754a2a]">
                  <Icon className="h-5 w-5" />
                </span>
                <CardTitle className="text-base">{title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-[#755f4e]">
                  {description}
                </p>
                <Link
                  to={to}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#754a2a] hover:text-[#38281f]"
                >
                  {label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
