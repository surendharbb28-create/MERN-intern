import { useEffect } from 'react'
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  LogIn,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  Zap,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const FEATURES = [
  {
    title: 'AI-Powered Workflow',
    description:
      'Automate multi-step operational pipelines with intelligent task routing, smart triggers, and zero-friction approvals.',
    highlights: [
      'Visual pipeline orchestration',
      'Context-aware task automation',
      'Instant handoffs across tools',
    ],
    icon: Workflow,
    accent: 'from-indigo-500 to-violet-500',
  },
  {
    title: 'Smart Analytics',
    description:
      'Turn live workspace telemetry into predictive insights, bottleneck alerts, and executive-ready performance dashboards.',
    highlights: [
      'Real-time velocity tracking',
      'AI anomaly & delay forecasting',
      'Custom KPI metric snapshots',
    ],
    icon: BarChart3,
    accent: 'from-violet-500 to-blue-500',
  },
  {
    title: 'Team Collaboration',
    description:
      'Unite engineering, product, and operations in shared AI workspaces built for transparent alignment at any scale.',
    highlights: [
      'Shared threads & live summaries',
      'Role-based workspace spaces',
      'Unified decision audit trails',
    ],
    icon: Users,
    accent: 'from-blue-500 to-cyan-400',
  },
]

const TRUST_SIGNALS = [
  { icon: Zap, label: 'Sub-second AI orchestration' },
  { icon: ShieldCheck, label: 'Enterprise-grade privacy' },
  { icon: CheckCircle2, label: 'Built for modern SaaS teams' },
]

/**
 * Modern SaaS landing page for PulseWorks-AI.
 */
export function LandingPage() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash === '#features') {
      const el = document.getElementById('features')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [location.hash])

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#060918] text-slate-100">
      {/* Background grid and purple/blue ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-1/2 h-[28rem] w-[48rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-600/25 via-violet-600/20 to-blue-500/20 blur-3xl"
      />

      <Navbar />

      <main className="relative z-10 flex-1">
        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-300 backdrop-blur-sm sm:text-sm">
              <Sparkles className="h-3.5 w-3.5 text-violet-400" />
              <span>Next-Generation AI Operations Platform</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Accelerate Every Workflow with{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-blue-400 bg-clip-text text-transparent">
                Intelligent AI
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              PulseWorks-AI brings automated pipelines, predictive analytics,
              and seamless team collaboration together in one unified workspace—so
              your team ships faster with complete clarity.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link to="/register">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Link to="/login">
                  <LogIn className="h-4 w-4" />
                  Login
                </Link>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-slate-800/80 pt-8 text-xs text-slate-400 sm:text-sm">
              {TRUST_SIGNALS.map(({ icon: Icon, label }) => (
                <div key={label} className="inline-flex items-center gap-2">
                  <Icon className="h-4 w-4 text-indigo-400" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section
          id="features"
          className="scroll-mt-20 border-t border-slate-800/80 bg-[#080d22]/60 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400 sm:text-sm">
                Core Capabilities
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Built to Keep Your Team in Sync
              </h2>
              <p className="mt-4 text-sm text-slate-400 sm:text-base">
                Three foundational pillars engineered to eliminate manual busywork
                and give every team real-time momentum.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {FEATURES.map(
                ({ title, description, highlights, icon: Icon, accent }) => (
                  <Card
                    key={title}
                    className="group relative flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/50 hover:shadow-indigo-500/15"
                  >
                    <div
                      aria-hidden="true"
                      className={`h-1 w-full bg-gradient-to-r ${accent} opacity-75 transition-opacity group-hover:opacity-100`}
                    />
                    <CardHeader>
                      <div
                        className={`mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${accent} p-0.5 shadow-lg shadow-indigo-500/20`}
                      >
                        <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950/85">
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                      </div>
                      <CardTitle className="text-lg sm:text-xl">
                        {title}
                      </CardTitle>
                      <CardDescription className="leading-relaxed text-slate-400">
                        {description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="mt-auto">
                      <ul className="space-y-2 border-t border-slate-800/80 pt-4 text-xs text-slate-300 sm:text-sm">
                        {highlights.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ),
              )}
            </div>
          </div>
        </section>

        {/* Bottom CTA Section */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-indigo-500/25 bg-gradient-to-br from-slate-900/90 via-[#0d1330]/90 to-slate-900/90 p-8 text-center shadow-2xl sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-violet-600/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl"
            />

            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Ready to transform how your team works?
              </h2>
              <p className="mt-3 text-sm text-slate-300 sm:text-base">
                Create your PulseWorks-AI workspace in seconds or sign in to
                continue where you left off.
              </p>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <Link to="/register">
                    Get Started Free
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <Link to="/login">Sign In</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
