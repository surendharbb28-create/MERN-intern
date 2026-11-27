import { useState } from 'react'
import { ArrowRight, CheckCircle2, Lock, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AuthLayout } from '@/components/AuthLayout'
import { FormField } from '@/components/FormField'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { validateLoginForm } from '@/utils/validation'

/**
 * Login page with frontend validation and shadcn/ui form components.
 */
export function LoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [statusMessage, setStatusMessage] = useState('')
  const [forgotMessage, setForgotMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    const nextData = { ...formData, [name]: value }
    setFormData(nextData)
    setStatusMessage('')
    setForgotMessage('')

    if (touched[name]) {
      const nextErrors = validateLoginForm(nextData)
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] || '' }))
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    const nextErrors = validateLoginForm(formData)
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] || '' }))
  }

  const handleForgotPassword = () => {
    setStatusMessage('')
    const trimmedEmail = formData.email.trim()
    if (trimmedEmail && !validateLoginForm({ ...formData, password: 'valid1' }).email) {
      setForgotMessage(
        `Frontend demo: Password reset instructions would be sent to ${trimmedEmail}.`,
      )
    } else {
      setForgotMessage(
        'Enter your email address above to receive password reset instructions (frontend preview).',
      )
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setForgotMessage('')
    setTouched({ email: true, password: true })

    const validationErrors = validateLoginForm(formData)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      setStatusMessage('')
      return
    }

    setStatusMessage(
      `Welcome back! Signed in as ${formData.email.trim()} (frontend validation passed).`,
    )
  }

  return (
    <AuthLayout>
      <Card className="border-slate-800/90 shadow-indigo-950/40">
        <CardHeader className="space-y-2 text-center">
          <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
          <CardDescription>
            Sign in to your PulseWorks-AI workspace
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <FormField
              id="login-email"
              name="email"
              label="Email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="you@company.com"
              autoComplete="email"
              icon={Mail}
              error={errors.email}
            />

            <FormField
              id="login-password"
              name="password"
              label="Password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your password"
              autoComplete="current-password"
              icon={Lock}
              error={errors.password}
              labelAction={
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-xs font-medium text-indigo-400 transition-colors hover:text-indigo-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded"
                >
                  Forgot Password?
                </button>
              }
            />

            {forgotMessage && (
              <div
                role="status"
                className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-2.5 text-xs text-indigo-200"
              >
                {forgotMessage}
              </div>
            )}

            {statusMessage && (
              <div
                role="status"
                className="flex items-start gap-2 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{statusMessage}</span>
              </div>
            )}

            <Button type="submit" size="lg" className="w-full">
              Login
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        </CardContent>

        <CardFooter className="justify-center border-t border-slate-800/80 pt-5">
          <p className="text-sm text-slate-400">
            Don&apos;t have an account?{' '}
            <Link
              to="/register"
              className="font-medium text-indigo-400 transition-colors hover:text-indigo-300 hover:underline"
            >
              Register
            </Link>
          </p>
        </CardFooter>
      </Card>
    </AuthLayout>
  )
}
