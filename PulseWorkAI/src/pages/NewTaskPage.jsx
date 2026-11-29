import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Sparkles,
  UserRound,
} from 'lucide-react'
import { useForm, useWatch } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const EMPLOYEES = [
  { id: 'maya-chen', name: 'Maya Chen' },
  { id: 'james-rodriguez', name: 'James Rodriguez' },
  { id: 'aisha-patel', name: 'Aisha Patel' },
  { id: 'noah-williams', name: 'Noah Williams' },
]

const PRIORITIES = ['Low', 'Medium', 'High']
const TASK_STATUSES = ['Pending', 'In Progress', 'Completed']

function getLocalDateString(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Task title must be at least 3 characters long.'),
  description: z.string().trim().min(1, 'Please enter a task description.'),
  assignedEmployee: z
    .string()
    .min(1, 'Please select an employee.')
    .refine(
      (employeeId) => EMPLOYEES.some((employee) => employee.id === employeeId),
      'Please select a valid employee.',
    ),
  priority: z.enum(PRIORITIES, {
    error: 'Please select a priority.',
  }),
  dueDate: z
    .string()
    .min(1, 'Please select a due date.')
    .refine((value) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
      const [year, month, day] = value.split('-').map(Number)
      const date = new Date(Date.UTC(year, month - 1, day))
      return (
        date.getUTCFullYear() === year &&
        date.getUTCMonth() === month - 1 &&
        date.getUTCDate() === day
      )
    }, 'Please enter a valid due date.')
    .refine(
      (value) => value >= getLocalDateString(),
      'Due date cannot be in the past.',
    ),
  status: z.enum(TASK_STATUSES, {
    error: 'Please select a task status.',
  }),
})

const controlClassName =
  'w-full rounded-lg border border-[#decdbb] bg-[#fffdf9] px-3 py-2.5 text-sm text-[#3b2a1e] transition-colors focus-visible:border-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/30'

function FieldError({ id, message }) {
  if (!message) return null

  return (
    <p id={id} role="alert" className="text-xs text-[#a12f37]">
      {message}
    </p>
  )
}

/**
 * Responsive task creation form with client-side Zod validation.
 */
export function NewTaskPage() {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(taskSchema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
    defaultValues: {
      title: '',
      description: '',
      assignedEmployee: '',
      priority: '',
      dueDate: '',
      status: '',
    },
  })
  const draft = useWatch({ control })
  const assignedEmployee = EMPLOYEES.find(
    (employee) => employee.id === draft.assignedEmployee,
  )
  const completedFields = [
    draft.title,
    draft.description,
    draft.assignedEmployee,
    draft.priority,
    draft.dueDate,
    draft.status,
  ].filter(Boolean).length
  const completion = Math.round((completedFields / 6) * 100)

  const formattedDueDate = draft.dueDate
    ? new Date(`${draft.dueDate}T00:00:00`).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Not set'

  const onSubmit = (values) => {
    const employee = EMPLOYEES.find(
      (option) => option.id === values.assignedEmployee,
    )
    const task = {
      ...values,
      assignedEmployee: employee.name,
    }

    console.log('Task created:', task)
    setSubmitted(true)
  }

  return (
    <div className="relative text-[#3b2a1e]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[36rem] -translate-x-1/2 rounded-full bg-[#a16d45]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 rounded-md text-sm text-[#755f4e] transition-colors hover:text-[#38281f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#754a2a]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to workspace
          </Link>
          <span className="hidden text-xs font-medium uppercase tracking-[0.18em] text-[#9b8879] sm:block">
            Workspace / Tasks / New
          </span>
        </div>

        <section className="relative mb-8 overflow-hidden rounded-3xl border border-[#dfcbb5] bg-gradient-to-br from-white via-[#f7efe5] to-[#efe2d3] p-6 shadow-xl shadow-[#5b3920]/5 sm:p-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border border-[#c7a687]/30"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-1 top-0 h-44 w-44 rounded-full border border-[#c7a687]/20"
          />
          <div className="relative max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#dfcbb5] bg-white/80 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#754a2a] shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
              PULSEWORKS AI TASK STUDIO
              <span className="h-1.5 w-1.5 rounded-full bg-[#8a5a35]" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-[#38281f] sm:text-4xl">
              Turn ideas into{' '}
              <span className="bg-gradient-to-r from-[#5b3920] via-[#a16d45] to-[#754a2a] bg-clip-text text-transparent">
                meaningful work.
              </span>
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#755f4e] sm:text-base">
              Shape a clear task, choose an owner, and give your team everything
              they need to move forward.
            </p>
          </div>
          <div className="absolute bottom-7 right-9 hidden items-center gap-2 rounded-2xl border border-white/80 bg-white/75 px-4 py-3 text-xs font-medium text-[#755f4e] shadow-lg shadow-[#5b3920]/5 backdrop-blur sm:flex">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f3e8da] text-[#754a2a]">
              <Sparkles className="h-4 w-4" />
            </span>
            A clearer plan starts here
          </div>
        </section>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <Card className="overflow-hidden border-[#e7d9ca] shadow-xl shadow-[#5b3920]/5">
            <CardHeader className="flex-row items-center justify-between gap-4 border-b border-[#eee4d8] p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f3e8da] text-[#754a2a]">
                  <ClipboardList className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-lg">Task details</CardTitle>
                  <CardDescription className="mt-1">
                    Add the essentials to get your team moving.
                  </CardDescription>
                </div>
              </div>
              <span className="shrink-0 rounded-full border border-[#e7d9ca] bg-[#fbf8f3] px-3 py-1 text-xs font-medium text-[#755f4e]">
                {completedFields} / 6 complete
              </span>
            </CardHeader>

            <CardContent className="p-5 sm:p-7">
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-6"
              >
                <div className="space-y-2">
                  <Label htmlFor="task-title">Task Title</Label>
                  <Input
                    id="task-title"
                    placeholder="e.g. Prepare the launch brief"
                    aria-invalid={Boolean(errors.title)}
                    aria-describedby={errors.title ? 'task-title-error' : undefined}
                    className={
                      errors.title
                        ? 'border-rose-500/80 focus-visible:border-rose-400 focus-visible:ring-rose-500/30'
                        : ''
                    }
                    {...register('title')}
                  />
                  <FieldError id="task-title-error" message={errors.title?.message} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="task-description">Description</Label>
                  <textarea
                    id="task-description"
                    rows={4}
                    placeholder="Describe the work, expected outcome, or any helpful context..."
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={
                      errors.description ? 'task-description-error' : undefined
                    }
                    className={`${controlClassName} min-h-28 resize-y placeholder:text-[#9b8879] ${
                      errors.description
                        ? 'border-rose-500/80 focus-visible:border-rose-400 focus-visible:ring-rose-500/30'
                        : ''
                    }`}
                    {...register('description')}
                  />
                  <FieldError
                    id="task-description-error"
                    message={errors.description?.message}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="assigned-employee">Assigned Employee</Label>
                    <select
                      id="assigned-employee"
                      aria-invalid={Boolean(errors.assignedEmployee)}
                      aria-describedby={
                        errors.assignedEmployee
                          ? 'assigned-employee-error'
                          : undefined
                      }
                      className={`${controlClassName} ${
                        errors.assignedEmployee
                          ? 'border-rose-500/80 focus-visible:border-rose-400 focus-visible:ring-rose-500/30'
                          : ''
                      }`}
                      {...register('assignedEmployee')}
                    >
                      <option value="">Select an employee</option>
                      {EMPLOYEES.map((employee) => (
                        <option key={employee.id} value={employee.id}>
                          {employee.name}
                        </option>
                      ))}
                    </select>
                    <FieldError
                      id="assigned-employee-error"
                      message={errors.assignedEmployee?.message}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="task-priority">Priority</Label>
                    <select
                      id="task-priority"
                      aria-invalid={Boolean(errors.priority)}
                      aria-describedby={
                        errors.priority ? 'task-priority-error' : undefined
                      }
                      className={`${controlClassName} ${
                        errors.priority
                          ? 'border-rose-500/80 focus-visible:border-rose-400 focus-visible:ring-rose-500/30'
                          : ''
                      }`}
                      {...register('priority')}
                    >
                      <option value="">Select a priority</option>
                      {PRIORITIES.map((priority) => (
                        <option key={priority} value={priority}>
                          {priority}
                        </option>
                      ))}
                    </select>
                    <FieldError
                      id="task-priority-error"
                      message={errors.priority?.message}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="task-due-date">Due Date</Label>
                    <Input
                      id="task-due-date"
                      type="date"
                      min={getLocalDateString()}
                      aria-invalid={Boolean(errors.dueDate)}
                      aria-describedby={
                        errors.dueDate ? 'task-due-date-error' : undefined
                      }
                      className={
                        errors.dueDate
                          ? 'border-rose-500/80 focus-visible:border-rose-400 focus-visible:ring-rose-500/30'
                          : ''
                      }
                      {...register('dueDate')}
                    />
                    <FieldError
                      id="task-due-date-error"
                      message={errors.dueDate?.message}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="task-status">Task Status</Label>
                    <select
                      id="task-status"
                      aria-invalid={Boolean(errors.status)}
                      aria-describedby={
                        errors.status ? 'task-status-error' : undefined
                      }
                      className={`${controlClassName} ${
                        errors.status
                          ? 'border-rose-500/80 focus-visible:border-rose-400 focus-visible:ring-rose-500/30'
                          : ''
                      }`}
                      {...register('status')}
                    >
                      <option value="">Select a status</option>
                      {TASK_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                    <FieldError
                      id="task-status-error"
                      message={errors.status?.message}
                    />
                  </div>
                </div>

                {submitted && (
                  <div
                    role="status"
                    className="flex items-start gap-2 rounded-lg border border-[#d8e8d8] bg-[#f0f7ef] px-3.5 py-3 text-sm text-[#345b3e]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      Task details are ready. The submitted task was logged to the
                      browser console.
                    </span>
                  </div>
                )}

                <div className="flex flex-col-reverse gap-3 border-t border-[#eee4d8] pt-5 sm:flex-row sm:justify-end">
                  <Button asChild type="button" variant="outline">
                    <Link to="/tasks">Cancel</Link>
                  </Button>
                  <Button type="submit" disabled={isSubmitting}>
                    <Sparkles className="h-4 w-4" />
                    Create Task
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <aside className="space-y-5 lg:sticky lg:top-24">
            <Card className="overflow-hidden border-[#e7d9ca] shadow-xl shadow-[#5b3920]/5">
              <div className="h-1.5 bg-gradient-to-r from-[#5b3920] via-[#a16d45] to-[#d0ad87]" />
              <figure className="group relative h-36 overflow-hidden">
                <img
                  src="/images/task-planning.jpg"
                  alt="A team planning tasks together at a meeting table"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#28190f]/75 via-transparent to-transparent" />
                <figcaption className="absolute bottom-3 left-4 text-xs font-medium tracking-wide text-white">
                  PLAN WITH PURPOSE
                </figcaption>
              </figure>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9b8879]">
                      Preview
                    </p>
                    <CardTitle className="mt-1 text-lg">Your task card</CardTitle>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3e8da] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#754a2a]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#8a5a35]" />
                    Live
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="rounded-xl border border-[#eee4d8] bg-[#fffdf9] p-4">
                  <div className="mb-3 flex items-center gap-2 text-xs text-[#9b8879]">
                    <ClipboardList className="h-3.5 w-3.5" />
                    TASK-{String(completedFields).padStart(3, '0')}
                  </div>
                  <h2 className="break-words text-base font-semibold text-[#38281f]">
                    {draft.title || 'Your task title'}
                  </h2>
                  <p className="mt-2 min-h-10 whitespace-pre-wrap break-words text-sm leading-relaxed text-[#755f4e]">
                    {draft.description || 'A short description will appear here.'}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full border border-[#e7d9ca] bg-white px-2.5 py-1 text-xs text-[#5b4636]">
                      {draft.priority || 'Priority'}
                    </span>
                    <span className="rounded-full border border-[#e7d9ca] bg-white px-2.5 py-1 text-xs text-[#5b4636]">
                      {draft.status || 'Status'}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f3e8da] text-[#754a2a]">
                      <UserRound className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-[#9b8879]">
                        Assigned to
                      </p>
                      <p className="truncate text-sm font-medium text-[#493629]">
                        {assignedEmployee?.name || 'Choose a teammate'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f3e8da] text-[#754a2a]">
                      <CalendarDays className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#9b8879]">
                        Due date
                      </p>
                      <p className="text-sm font-medium text-[#493629]">
                        {formattedDueDate}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#eee4d8] pt-4">
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="font-medium text-[#5b4636]">
                      Task setup
                    </span>
                    <span className="text-[#9b8879]">{completion}%</span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label="Task setup progress"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={completion}
                    className="h-1.5 overflow-hidden rounded-full bg-[#eee4d8]"
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#5b3920] to-[#b07b50] transition-all duration-300"
                      style={{ width: `${completion}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="rounded-2xl border border-[#dfcbb5] bg-gradient-to-br from-[#f7efe5] to-white p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#754a2a] shadow-sm">
                  <Clock3 className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-[#493629]">
                    A little clarity goes a long way
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#755f4e]">
                    A specific outcome and a clear owner help every task get off
                    to a strong start.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
