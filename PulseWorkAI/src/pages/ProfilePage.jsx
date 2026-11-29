import { UserRound } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function ProfilePage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <p className="text-sm text-[#755f4e]">Workspace / Profile</p>
        <h1 className="mt-1 text-2xl font-bold text-[#38281f]">Profile</h1>
      </div>
      <Card className="border-[#e7d9ca]">
        <CardHeader className="flex-row items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f3e8da] text-[#754a2a]">
            <UserRound className="h-5 w-5" />
          </span>
          <div>
            <CardTitle className="text-base">Workspace profile</CardTitle>
            <p className="mt-1 text-sm text-[#755f4e]">Frontend preview</p>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed text-[#755f4e]">
            Profile details are not connected to an account service. Sign-in
            forms in this application demonstrate client-side validation only.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
