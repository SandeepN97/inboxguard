import { useRef } from 'react'
import { AlertTriangle, CheckCircle2, Cloud, ExternalLink, KeyRound, RotateCw } from 'lucide-react'
import { Mermaid } from '@/components/blog/Mermaid'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

const steps = [
  {
    title: 'Enable Gmail API',
    body: 'Create or select a Google Cloud project, then enable the Gmail API.',
  },
  {
    title: 'Configure consent',
    body: 'Use Testing mode and add the Google account that will authorize InboxGuard as a test user.',
  },
  {
    title: 'Create a Web client',
    body: 'Choose Web application and register the exact localhost callback shown below.',
  },
  {
    title: 'Restart the backend',
    body: 'Export the server-only credentials and restart Spring from the same terminal.',
  },
]

const horizontalSetupFlow = `
flowchart LR
  api["1 · Enable Gmail API"] --> consent["2 · Consent + test user"]
  consent --> client["3 · Web OAuth client"]
  client --> secrets["4 · Server credentials"]
  secrets --> ready["5 · Sign-in enabled"]

  classDef step fill:#f8fafc,stroke:#94a3b8,color:#0f172a,stroke-width:1px
  classDef ready fill:#ecfdf5,stroke:#10b981,color:#064e3b,stroke-width:2px
  class api,consent,client,secrets step
  class ready ready
`

const verticalSetupFlow = horizontalSetupFlow.replace('flowchart LR', 'flowchart TB')

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onCloseAutoFocus: (event: Event) => void
  backendUnavailable: boolean
  checking: boolean
  onRetry: () => void
}

export function OAuthSetupGuide({
  open,
  onOpenChange,
  onCloseAutoFocus,
  backendUnavailable,
  checking,
  onRetry,
}: Props) {
  const titleRef = useRef<HTMLHeadingElement>(null)

  function focusDialogTitle(event: Event) {
    event.preventDefault()
    titleRef.current?.focus()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        id="oauth-setup"
        onOpenAutoFocus={focusDialogTitle}
        onCloseAutoFocus={onCloseAutoFocus}
        className="max-h-[92vh] max-w-[min(72rem,calc(100vw-2rem))] overflow-y-auto overflow-x-hidden border-amber-200 bg-amber-50 p-0"
      >
        <div className="min-w-0 max-w-full rounded-2xl bg-white p-5 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex min-w-0 gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                {backendUnavailable ? (
                  <AlertTriangle className="h-5 w-5" />
                ) : (
                  <Cloud className="h-5 w-5" />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
                  Google connection setup
                </p>
                <DialogHeader className="mt-1 text-left">
                  <DialogTitle ref={titleRef} tabIndex={-1} className="text-2xl leading-tight">
                    Connect InboxGuard to Google Cloud
                  </DialogTitle>
                  <DialogDescription className="max-w-2xl pt-1 leading-relaxed text-slate-600">
                    {backendUnavailable
                      ? 'The frontend cannot reach the authentication status endpoint. Start or restart the Spring backend, then check again.'
                      : 'Google OAuth still uses local placeholder credentials. Complete these four steps before Continue with Google is enabled.'}
                  </DialogDescription>
                </DialogHeader>
              </div>
            </div>

            <a
              href="https://console.cloud.google.com/auth/clients"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 w-full max-w-full shrink-0 items-center justify-center gap-2 rounded-lg border border-amber-300 bg-amber-100 px-4 text-sm font-semibold text-amber-950 transition-colors hover:bg-amber-200 sm:w-auto"
            >
              Open Google Cloud
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="hidden min-w-0 max-w-full md:block">
            <Mermaid
              caption="The green box is the final result—not the current status."
              chart={horizontalSetupFlow}
            />
          </div>
          <div className="min-w-0 max-w-full md:hidden">
            <Mermaid
              caption="Follow the setup from top to bottom. The green box is the final result—not the current status."
              chart={verticalSetupFlow}
            />
          </div>

          <ol className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-xl border bg-slate-50 p-4">
                <div className="mb-3 flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                  {index + 1}
                </div>
                <h3 className="text-sm font-semibold text-slate-950">{step.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{step.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-4 flex gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-950">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-700" />
            <div>
              <p className="text-sm font-semibold">A Desktop OAuth client will not work here</p>
              <p className="mt-1 text-xs leading-relaxed text-rose-800">
                InboxGuard is a server-side web application. If Google Cloud shows “Client ID for
                Desktop,” create a new OAuth client with type “Web application.” Do not reuse or
                commit that Desktop client, and create a new secret if the original secret is no
                longer available.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Authorized redirect URI
              </div>
              <code className="mt-3 block overflow-x-auto rounded-lg bg-slate-950 px-4 py-3 font-mono text-xs leading-5 text-slate-100">
                http://localhost:8080/login/oauth2/code/google
              </code>
            </div>

            <div className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
                <KeyRound className="h-4 w-4 text-emerald-600" />
                Start real-auth mode
              </div>
              <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-950 px-4 py-3 text-left font-mono text-xs leading-5 text-slate-100">
                <code>{`export GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
export GOOGLE_CLIENT_SECRET=your-google-client-secret
export GMAIL_TOKEN_ENCRYPTION_KEY="$(openssl rand -base64 32)"
export APP_DEV_AUTH=false

cd backend
mvn spring-boot:run -Dspring-boot.run.profiles=dev`}</code>
              </pre>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 border-t border-amber-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-600">
              Keep the client secret in the backend environment—never put it in Vite or commit it.
            </p>
            <button
              type="button"
              onClick={onRetry}
              disabled={checking}
              className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RotateCw className={`h-4 w-4 ${checking ? 'animate-spin' : ''}`} />
              {checking ? 'Checking…' : 'Check configuration again'}
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
