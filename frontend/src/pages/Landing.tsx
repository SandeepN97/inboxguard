import { useEffect, useRef, useState, type MouseEventHandler } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  Shield,
  Loader2,
  ArrowRight,
  CheckCircle2,
  Lock,
  Zap,
  FlaskConical,
  SlidersHorizontal,
  History,
  ShieldCheck,
} from 'lucide-react'
import { InboxDemo } from '@/components/landing/InboxDemo'
import { OAuthSetupGuide } from '@/components/landing/OAuthSetupGuide'
import { useAuthStatus } from '@/hooks/useAuthStatus'

// ─── Google sign-in button ───────────────────────────────────────────────────

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  )
}

function GoogleButton({
  size = 'lg',
  loading = false,
  disabled = false,
  opensDialog = false,
  label = 'Continue with Google',
  onClick,
}: {
  size?: 'sm' | 'lg'
  loading?: boolean
  disabled?: boolean
  opensDialog?: boolean
  label?: string
  onClick: MouseEventHandler<HTMLButtonElement>
}) {
  const base =
    'flex items-center justify-center gap-3 rounded-xl border border-[#dadce0] bg-white font-medium text-[#3c4043] shadow-sm transition-all hover:border-[#c6c9cc] hover:bg-[#f8faff] hover:shadow-md active:shadow-sm disabled:cursor-not-allowed disabled:opacity-60'
  const sizes = { lg: 'h-14 px-8 text-base', sm: 'h-10 px-5 text-sm' }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading || disabled}
      aria-haspopup={opensDialog ? 'dialog' : undefined}
      className={`${base} ${sizes[size]}`}
    >
      {loading ? <Loader2 className="h-5 w-5 animate-spin text-[#4285F4]" /> : <GoogleIcon />}
      {loading ? 'Connecting…' : label}
    </button>
  )
}

// ─── sections ────────────────────────────────────────────────────────────────

const TRUST = [
  'No email content is stored',
  'AES-256 encrypted tokens',
  'Dry run before you archive anything',
]

const STEPS = [
  {
    n: '01',
    title: 'Connect your Gmail',
    body: 'One-click OAuth2. InboxGuard gets read + modify access — nothing is archived until you explicitly run a cleanup.',
    icon: Lock,
  },
  {
    n: '02',
    title: 'Add sender rules',
    body: 'Pick the senders you want gone: newsletters, notifications, marketing. Add them by address or domain.',
    icon: SlidersHorizontal,
  },
  {
    n: '03',
    title: 'Run a cleanup',
    body: "Start with dry run to see what would be removed. Flip to live mode when you're ready. Done in seconds.",
    icon: Zap,
  },
]

const FEATURES = [
  {
    icon: FlaskConical,
    title: 'Dry Run Mode',
    body: 'Preview exactly which emails would be archived before touching a single one. Safe by default.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Granular Rules',
    body: 'Target by exact address or entire domain. Toggle rules on/off at any time without losing them.',
  },
  {
    icon: History,
    title: 'Full Audit Trail',
    body: 'Every run is logged: mode, timestamp, how many emails were processed and deleted.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure by Design',
    body: 'Your OAuth2 refresh token is AES-256-GCM encrypted at rest. No passwords. No email content stored.',
  },
]

const STATS = [
  { value: '5 min', label: 'setup time' },
  { value: '100%', label: 'dry-run safe' },
  { value: '0', label: 'emails stored' },
]

// ─── main ────────────────────────────────────────────────────────────────────

export function Landing({ isSigningIn = false }: { isSigningIn?: boolean }) {
  const [setupOpen, setSetupOpen] = useState(false)
  const setupTriggerRef = useRef<HTMLButtonElement | null>(null)
  const {
    data: authStatus,
    isLoading: isCheckingStatus,
    isError: isStatusUnavailable,
    isFetching: isRefreshingStatus,
    refetch: refetchStatus,
  } = useAuthStatus()
  const googleReady = authStatus?.googleConfigured === true
  const needsSetup = !isCheckingStatus && !googleReady
  const primaryLabel = isCheckingStatus
    ? 'Checking Google setup…'
    : googleReady
      ? 'Continue with Google'
      : 'Set up Google'

  useEffect(() => {
    if (googleReady) setSetupOpen(false)
  }, [googleReady])

  const signIn: MouseEventHandler<HTMLButtonElement> = (event) => {
    if (!googleReady) {
      setupTriggerRef.current = event.currentTarget
      setSetupOpen(true)
      return
    }
    window.location.href = '/api/auth/google'
  }

  function restoreSetupFocus(event: Event) {
    event.preventDefault()
    setupTriggerRef.current?.focus()
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ── Nav ── */}
      <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            <span className="font-bold tracking-tight">InboxGuard</span>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-muted-foreground sm:flex">
            <a href="#how-it-works" className="hover:text-foreground">
              How it works
            </a>
            <a href="#features" className="hover:text-foreground">
              Features
            </a>
            <Link to="/blog" className="hover:text-foreground">
              Blog
            </Link>
          </nav>

          <GoogleButton
            size="sm"
            loading={isSigningIn}
            disabled={isCheckingStatus}
            opensDialog={needsSetup}
            label={googleReady ? 'Sign in' : isCheckingStatus ? 'Checking…' : 'Set up'}
            onClick={signIn}
          />
        </div>
      </header>

      <OAuthSetupGuide
        open={setupOpen}
        onOpenChange={setSetupOpen}
        onCloseAutoFocus={restoreSetupFocus}
        backendUnavailable={isStatusUnavailable}
        checking={isRefreshingStatus}
        onRetry={() => void refetchStatus()}
      />

      {/* ── Hero ── */}
      <section className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col gap-7"
          >
            <div className="inline-flex w-fit items-center gap-1.5 rounded-full border bg-muted/60 px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Gmail cleanup — no code required
            </div>

            <h1 className="text-5xl font-extrabold leading-[1.08] tracking-tight lg:text-6xl">
              Stop drowning
              <br />
              <span className="text-primary/70">in email noise.</span>
            </h1>

            <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
              InboxGuard archives bulk email from the senders you choose — newsletters,
              notifications, marketing blasts. Set rules once. Run cleanup whenever you want.
              Preview before you archive.
            </p>

            {/* CTA */}
            <div className="flex flex-col gap-3">
              <GoogleButton
                loading={isSigningIn}
                disabled={isCheckingStatus}
                opensDialog={needsSetup}
                label={primaryLabel}
                onClick={signIn}
              />
              <ul className="flex flex-col gap-1.5">
                {TRUST.map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* stats */}
            <div className="flex gap-10 border-t pt-6">
              {STATS.map((s) => (
                <div key={s.label}>
                  <p className="text-3xl font-bold">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* demo */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease: 'easeOut' }}
          >
            <InboxDemo />
          </motion.div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section id="how-it-works" className="scroll-mt-14 border-t bg-muted/20 py-24">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-16 text-center"
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-primary/60">
              How it works
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">Clean inbox in three steps</h2>
          </motion.div>

          <div className="relative grid gap-10 md:grid-cols-3">
            <div className="absolute left-0 right-0 top-8 hidden h-px bg-border md:block" />
            {STEPS.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="relative flex flex-col gap-4"
              >
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border-2 bg-background shadow-sm">
                  <step.icon className="h-6 w-6 text-primary" />
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="scroll-mt-14 py-24">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-16 text-center"
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-primary/60">
              Features
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              Built for control, not complexity
            </h2>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.07 }}
                className="bg-card rounded-2xl border p-6 transition-shadow hover:shadow-md"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <f.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="border-t bg-muted/20 py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mx-auto flex max-w-lg flex-col items-center gap-6 px-6 text-center"
        >
          <Shield className="h-10 w-10 text-primary/60" />
          <h2 className="text-3xl font-bold tracking-tight">Ready to clean up?</h2>
          <p className="text-muted-foreground">
            Connect in under a minute. Run a dry-run first — zero risk.
          </p>
          <GoogleButton
            loading={isSigningIn}
            disabled={isCheckingStatus}
            opensDialog={needsSetup}
            label={primaryLabel}
            onClick={signIn}
          />
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Lock className="h-3 w-3" />
            OAuth2 only — we never see your password
          </p>
        </motion.div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 sm:flex-row">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="h-4 w-4" />
            <span>InboxGuard</span>
          </div>
          <nav className="flex items-center gap-4 text-xs text-muted-foreground">
            <Link to="/blog" className="hover:text-foreground">
              Blog
            </Link>
            <a href="#how-it-works" className="hover:text-foreground">
              How it works
            </a>
            <a href="#features" className="hover:text-foreground">
              Features
            </a>
          </nav>
          <p className="text-xs text-muted-foreground">
            <ArrowRight className="mr-1 inline h-3 w-3" />
            Built as a learning project
          </p>
        </div>
      </footer>
    </div>
  )
}
