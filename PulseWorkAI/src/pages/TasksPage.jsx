import { ClipboardList, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const COLUMNS = [
  'Task Title',
  'Assigned Employee',
  'Priority',
  'Due Date',
  'Status',
]

export function TasksPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm text-[#755f4e]">Workspace / Tasks</p>
          <h1 className="mt-1 text-2xl font-bold text-[#38281f]">All Tasks</h1>
          <p className="mt-2 text-sm text-[#755f4e]">
            Task submissions are not persisted in this frontend preview.
          </p>
        </div>
        <Button asChild>
          <Link to="/create-task">
            <Plus className="h-4 w-4" />
            Create New Task
          </Link>
        </Button>
      </div>

      <Card className="overflow-hidden border-[#e7d9ca]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead className="bg-[#f4ede3] text-xs font-semibold uppercase tracking-wide text-[#755f4e]">
              <tr>
                {COLUMNS.map((column) => (
                  <th key={column} scope="col" className="px-5 py-4">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={COLUMNS.length} className="px-5 py-14">
                  <CardContent className="flex flex-col items-center p-0 text-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f3e8da] text-[#754a2a]">
                      <ClipboardList className="h-6 w-6" />
                    </span>
                    <p className="mt-4 font-semibold text-[#493629]">
                      No tasks to display
                    </p>
                    <p className="mt-1 max-w-sm text-sm text-[#755f4e]">
                      Create a task to preview its details. Since there is no
                      backend, submitted tasks are not added to this list.
                    </p>
                    <Button asChild variant="outline" className="mt-4">
                      <Link to="/create-task">Create your first task</Link>
                    </Button>
                  </CardContent>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
