import { Component, lazy, Suspense, type ReactNode } from 'react'
import type { LikeC4ViewId } from 'likec4:react'

const LikeC4Canvas = lazy(() => import('./LikeC4Canvas'))

type Props = {
  viewId: LikeC4ViewId
  caption: string
}

type BoundaryProps = { children: ReactNode }
type BoundaryState = { failed: boolean }

class DiagramErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { failed: false }

  static getDerivedStateFromError(): BoundaryState {
    return { failed: true }
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="flex h-full flex-col items-center justify-center gap-2 px-6 text-center">
          <p className="text-sm font-semibold text-foreground">Interactive diagram unavailable</p>
          <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
            The article is still available. The canonical model is in
            docs/architecture/inboxguard.c4.
          </p>
        </div>
      )
    }

    return this.props.children
  }
}

export function LikeC4Diagram({ viewId, caption }: Props) {
  return (
    <figure className="not-prose my-8">
      <div className="h-[28rem] overflow-hidden rounded-xl border bg-muted/20 sm:h-[34rem]">
        <DiagramErrorBoundary>
          <Suspense
            fallback={
              <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                Loading architecture model…
              </div>
            }
          >
            <LikeC4Canvas viewId={viewId} />
          </Suspense>
        </DiagramErrorBoundary>
      </div>
      <figcaption className="mt-2 text-center text-xs text-muted-foreground">
        {caption} Click a node to explore the model.
      </figcaption>
    </figure>
  )
}
