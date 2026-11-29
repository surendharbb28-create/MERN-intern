import { useState } from 'react'
import { ArrowRight, Lock, Mail } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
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
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [forgotMessage, setForgotMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    const nextData = { ...formData, [name]: value }
    setFormData(nextData)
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
      return
    }

    navigate('/dashboard')
  }

  return (
    <AuthLayout
      imageSrc="/images/login-workspace.jpg"
      imageAlt="A bright, welcoming team workspace"
      imageTitle="Make room for focused work."
      imageDescription="Bring your priorities together and keep your team moving with clarity."
    >
      <Card className="border-[#e7d9ca] shadow-[#5b3920]/10">
        <CardHeader className="space-y-2 text-center">
          <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
          <CardDescription>
            Frontend-only preview; no real authentication is performed.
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
                  className="text-xs font-medium text-[#754a2a] transition-colors hover:text-[#4a2d1d] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
                >
                  Forgot Password?
                </button>
              }
            />

            {forgotMessage && (
              <div
                role="status"
                className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-xs text-[#754a2a]"
              >
                {forgotMessage}
              </div>
            )}

            <Button type="submit" size="lg" className="w-full">
              Login
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        </CardContent>

        <CardFooter className="justify-center border-t border-[#e7d9ca] pt-5">
          <p className="text-sm text-[#755f4e]">
            Don&apos;t have an account?{' '}
            <Link
              to="/register"
              className="font-medium text-[#754a2a] transition-colors hover:text-[#4a2d1d] hover:underline"
            >
              Register
            </Link>
            <span className="mx-2 text-[#b8a797]">·</span>
            <Link
              to="/"
              className="font-medium text-[#754a2a] transition-colors hover:text-[#4a2d1d] hover:underline"
            >
              Return home
            </Link>
          </p>
        </CardFooter>
      </Card>
    </AuthLayout>
  )
}
