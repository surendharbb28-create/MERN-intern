import { useState } from 'react'
import { ArrowRight, CheckCircle2, Lock, Mail, User } from 'lucide-react'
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
import { validateRegisterForm } from '@/utils/validation'

/**
 * Registration page matching Login styling with password confirmation validation.
 */
export function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [statusMessage, setStatusMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    const nextData = { ...formData, [name]: value }
    setFormData(nextData)
    setStatusMessage('')

    if (touched[name] || (name === 'password' && touched.confirmPassword)) {
      const nextErrors = validateRegisterForm(nextData)
      setErrors((prev) => ({
        ...prev,
        [name]: nextErrors[name] || '',
        ...(name === 'password' && touched.confirmPassword
          ? { confirmPassword: nextErrors.confirmPassword || '' }
          : {}),
      }))
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    const nextErrors = validateRegisterForm(formData)
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] || '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setTouched({
      fullName: true,
      email: true,
      password: true,
      confirmPassword: true,
    })

    const validationErrors = validateRegisterForm(formData)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      setStatusMessage('')
      return
    }

    setStatusMessage(
      `Account ready for ${formData.fullName.trim()} (${formData.email.trim()})! You can now sign in.`,
    )
  }

  return (
    <AuthLayout>
      <Card className="border-slate-800/90 shadow-indigo-950/40">
        <CardHeader className="space-y-2 text-center">
          <CardTitle className="text-2xl font-bold">
            Create your account
          </CardTitle>
          <CardDescription>
            Start automating workflows with PulseWorks-AI
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <FormField
              id="register-full-name"
              name="fullName"
              label="Full Name"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Alex Morgan"
              autoComplete="name"
              icon={User}
              error={errors.fullName}
            />

            <FormField
              id="register-email"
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
              id="register-password"
              name="password"
              label="Password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="At least 6 characters"
              autoComplete="new-password"
              icon={Lock}
              error={errors.password}
            />

            <FormField
              id="register-confirm-password"
              name="confirmPassword"
              label="Confirm Password"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              icon={Lock}
              error={errors.confirmPassword}
            />

            {statusMessage && (
              <div
                role="status"
                className="flex items-start gap-2 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {statusMessage}{' '}
                  <Link
                    to="/login"
                    className="font-semibold text-emerald-200 underline underline-offset-2 hover:text-white"
                  >
                    Go to Login
                  </Link>
                </span>
              </div>
            )}

            <Button type="submit" size="lg" className="mt-2 w-full">
              Create Account
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        </CardContent>

        <CardFooter className="justify-center border-t border-slate-800/80 pt-5">
          <p className="text-sm text-slate-400">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-medium text-indigo-400 transition-colors hover:text-indigo-300 hover:underline"
            >
              Login
            </Link>
          </p>
        </CardFooter>
      </Card>
    </AuthLayout>
  )
}
