import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

/**
 * Shared authentication page wrapper with dark navy gradient atmosphere.
 */
export function AuthLayout({ children }) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#060918] text-slate-100">
      {/* Ambient purple/blue gradient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[36rem] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-violet-600/15 blur-3xl"
      />

      <Navbar />

      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-10 sm:px-6 sm:py-16">
        <div className="w-full max-w-md">{children}</div>
      </main>

      <Footer />
    </div>
  )
}
