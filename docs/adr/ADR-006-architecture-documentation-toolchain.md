# ADR-006: Architecture Documentation Toolchain

**Status:** Accepted
**Date:** 2026-08-24
**Deciders:** Project author

---

## Context

InboxGuard needs architecture documentation that serves four different audiences:

- engineers changing structural boundaries,
- reviewers reading a pull request on GitHub,
- people exploring the model interactively, and
- participants sketching alternatives before a decision exists.

The repository already contained hand-authored Mermaid, D2, and Structurizr documents.
An experimental custom React architecture diagram duplicated those sources and had no
machine-readable connection to the documented C4 model.

No single renderer is equally good at structural modeling, time-ordered behavior,
interactive exploration, and early-stage workshops.

## Decision

Use a layered diagrams-as-code toolchain with explicit ownership:

1. **C4 is the modeling vocabulary.** Structural documentation uses system context,
   container, and component views.
2. **LikeC4 is the canonical structural model.** The source is
   `docs/architecture/inboxguard.c4`; its named views are embedded in the React/MDX blog
   through the LikeC4 Vite plugin.
3. **Mermaid remains a core format.** Runtime sequences, state machines, flows, and
   GitHub-native review diagrams live in `docs/architecture/system.md` and MDX posts.
4. **Excalidraw is the workshop format.** Editable `.excalidraw` source lives under
   `docs/workshops/` and is explicitly non-canonical.
5. **Structurizr and D2 remain compatibility formats.** They may be maintained or
   generated when a consumer needs them, but do not supersede the LikeC4 model.

The promotion path for architecture work is:

```text
Excalidraw sketch
  → accepted decision and ADR
  → LikeC4 structure and/or Mermaid behavior
  → implementation and blog post
```

LikeC4 is installed as a development dependency and aligned with the frontend's React
runtime. The frontend toolchain requires Node `22.22` or newer. CI validates the LikeC4
model before type-checking and building the frontend. ADR-007 records the later React 19
and LikeC4 runtime alignment.

Every change set must create or update a corresponding MDX blog post. Danger JS enforces
that policy at pull-request time.

## Alternatives Considered

### Mermaid as the only source

Mermaid renders directly in GitHub and remains ideal for behavior. It does not provide a
single reusable structural model with stable element identities and interactive
cross-view exploration.

### Structurizr as the only source

Structurizr expresses C4 formally, but its local Docker workflow and embedded blog story
are heavier than LikeC4's direct Vite integration.

### Custom React diagrams

A bespoke component offers complete visual control but duplicates architecture data,
requires custom interaction and accessibility work, and drifts independently from the
documentation model.

### Embed the Excalidraw editor in the product

InboxGuard is not an architecture editor. Shipping the editor would add a large runtime
dependency without a user-facing inbox-cleanup use case. Committed open-format scenes
provide the workshop value without affecting the production bundle.

## Consequences

### Positive

- Structural views are generated from one model.
- Runtime flows stay visible in GitHub without a build step.
- Interactive diagrams can be embedded directly in blog posts.
- Workshops have an intentionally low-friction, human-readable artifact.
- Tool responsibilities and promotion rules are explicit and enforceable.

### Negative

- Contributors need Node 22.22 or newer for frontend and architecture work.
- Mermaid projections and compatibility formats can still drift if changed without the
  canonical model; review and CI reduce but do not eliminate that risk.
- The architecture toolchain adds development dependencies and build time.

## Follow-up

- Evaluate dependency-cruiser separately to compare the intended frontend boundaries
  against actual TypeScript imports.
- Consider generated Mermaid structural projections once their output is reviewable
  enough to replace the hand-maintained structural sections.
