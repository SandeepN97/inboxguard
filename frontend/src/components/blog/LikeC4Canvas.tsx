import { LikeC4View, type LikeC4ViewId } from 'likec4:react'

export default function LikeC4Canvas({ viewId }: { viewId: LikeC4ViewId }) {
  return (
    <LikeC4View
      viewId={viewId}
      className="h-full w-full"
      background="dots"
      controls
      pannable
      zoomable
      showNavigationButtons
      enableElementDetails
      enableRelationshipDetails
      browser={{
        enableFocusMode: true,
        enableSearch: true,
      }}
    />
  )
}
