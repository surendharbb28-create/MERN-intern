import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, CheckCircle2, ClipboardList, Sparkles } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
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
  'w-full rounded-lg border border-slate-700/80 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 transition-colors focus-visible:border-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/30'

function FieldError({ id, message }) {
  if (!message) return null

  return (
    <p id={id} role="alert" className="text-xs text-rose-400">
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
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#060918] text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[36rem] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-3xl"
      />

      <Navbar />

      <main className="relative z-10 mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-md text-sm text-slate-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
        </div>

        <Card className="border-slate-800/90 shadow-indigo-950/40">
          <CardHeader className="border-b border-slate-800/80 p-5 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-300">
                <ClipboardList className="h-5 w-5" />
              </div>
              <div>
                <p className="mb-1 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-indigo-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Task management
                </p>
                <CardTitle className="text-2xl font-bold sm:text-3xl">
                  Create a new task
                </CardTitle>
                <CardDescription className="mt-2 leading-relaxed">
                  Add the details below to organize and assign work to your team.
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-5 sm:p-8">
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
                  className={`${controlClassName} min-h-28 resize-y placeholder:text-slate-500 ${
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
                  className="flex items-start gap-2 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-3 text-sm text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Task details are ready. The submitted task was logged to the
                    browser console.
                  </span>
                </div>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-slate-800/80 pt-5 sm:flex-row sm:justify-end">
                <Button asChild type="button" variant="outline">
                  <Link to="/">Cancel</Link>
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  Create Task
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  )
}
