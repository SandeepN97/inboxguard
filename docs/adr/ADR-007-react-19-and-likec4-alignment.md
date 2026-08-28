# ADR-007: Align React 19 with the LikeC4 Runtime

**Status:** Accepted
**Date:** 2026-08-24
**Deciders:** Project author

---

## Context

ADR-006 introduced LikeC4 as InboxGuard's canonical structural model and embedded its
named views in React blog articles. The initial React 18 / LikeC4 1.56 combination
passed static builds but failed real development-browser verification. LikeC4's
shadow-root lifecycle could throw during React Strict Mode remounting, and its bundled
provider used context behavior implemented by React 19. The route became blank before
a local error boundary was added; with the boundary it remained readable but diagrams
could only show a fallback.

LikeC4 1.59.2 declares React 19.2 as its supported peer runtime and removes the
transitive esbuild advisory tracked as SEC-001.

## Decision

- Upgrade `react` and `react-dom` together to `19.2.0`.
- Upgrade their TypeScript declarations to the matching React 19 line.
- Upgrade LikeC4 to `1.59.2` without `--force` or legacy peer resolution.
- Restore React Strict Mode.
- Keep a local error boundary around each LikeC4 embed so a diagram renderer can never
  unmount an entire article.
- Verify the architecture route in a real browser in addition to lint, TypeScript,
  LikeC4 validation, and the production build.

## Consequences

- Interactive LikeC4 diagrams and the application use the same supported React runtime.
- The temporary SEC-001 exception is resolved and `npm audit` is clean.
- React 19 becomes the minimum frontend runtime, so future packages must support it.
- A renderer failure remains visible and contained instead of producing a blank page.
