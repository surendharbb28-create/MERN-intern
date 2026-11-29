import { Settings } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function SettingsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <p className="text-sm text-[#755f4e]">Workspace / Settings</p>
        <h1 className="mt-1 text-2xl font-bold text-[#38281f]">Settings</h1>
      </div>
      <Card className="border-[#e7d9ca]">
        <CardHeader className="flex-row items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f3e8da] text-[#754a2a]">
            <Settings className="h-5 w-5" />
          </span>
          <CardTitle className="text-base">Workspace preferences</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed text-[#755f4e]">
            Settings are not saved because this frontend preview is not
            connected to a backend.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
