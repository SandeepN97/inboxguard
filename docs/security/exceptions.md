# Security Exceptions

Exceptions are temporary, reviewed risk acceptances—not silent ignores. Resolved entries
remain here as an audit trail.

## Resolved

### SEC-001 — LikeC4 1.56 transitive esbuild development-server path read

- **Finding:** `GHSA-g7r4-m6w7-qqqr` affects `esbuild` 0.27.3–0.28.0. LikeC4 1.56.0
  pins esbuild 0.27.4. An attacker-controlled website can read arbitrary files through
  a vulnerable esbuild development server on Windows under specific conditions.
- **Severity:** Low (CVSS 2.5).
- **Scope:** Development tooling only. LikeC4 is a dev dependency; the esbuild server is
  not part of the deployed InboxGuard frontend. Project development and CI currently run
  on macOS/Linux, while the advisory is Windows-specific.
- **Justification:** LikeC4 1.59.2 contains the transitive fix but requires React 19.2.
  InboxGuard uses React 18.3, so upgrading LikeC4 would force an unrelated framework
  migration. `npm audit fix --force` is therefore rejected.
- **Mitigation:** Keep LikeC4 pinned to 1.56.0; do not expose its dev server to untrusted
  networks; retain loopback-only defaults; run `npm audit` in the dependency review flow.
- **Owner:** Project author.
- **Review date:** 2026-11-24, or during the React 19 migration, whichever comes first.
- **Removal condition:** Upgrade to a React-18-compatible LikeC4 release with esbuild
  0.28.1+, or complete the separately approved React 19 migration and upgrade LikeC4.
- **Resolution:** Closed 2026-08-24 by ADR-007. InboxGuard moved to React 19.2 and
  LikeC4 1.59.2; `npm audit` now reports zero vulnerabilities.
