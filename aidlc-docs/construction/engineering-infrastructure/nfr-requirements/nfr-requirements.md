# NFR Requirements — Unit 3: Engineering Infrastructure

## Unit Context
Unit 3 establishes the project scaffold, tooling, CI/CD pipeline, and README. It has no runtime user traffic but directly determines the security posture and quality gates of the entire project.

---

## Performance Requirements

| Requirement | Target | Rationale |
|---|---|---|
| CI pipeline duration | < 3 minutes end-to-end | Fast feedback loop for a solo developer |
| Vite cold start (`npm run dev`) | < 5 seconds | Standard Vite expectation |
| Production build (`vite build`) | < 30 seconds | Reasonable for a small SPA |
| TypeScript check (`tsc --noEmit`) | < 10 seconds | Must not slow down CI |

---

## Security Requirements (SECURITY extension — enforced)

| Rule | Applicability | Requirement |
|---|---|---|
| SECURITY-04 (HTTP headers) | **Applicable** | `index.html` must include a `<meta http-equiv="Content-Security-Policy">` tag. A `_headers` file for GitHub Pages must set HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy |
| SECURITY-10 (Supply chain) | **Applicable** | All npm dependencies must use exact versions (no `^` or `~`). `package-lock.json` must be committed. No unused dependencies. All GitHub Actions must use pinned SHA or version tags (no `@latest`) |
| SECURITY-13 (SRI) | **N/A** | No external CDN scripts — all assets bundled by Vite |
| SECURITY-15 (Error handling) | **Applicable** | Vite build must fail on TypeScript errors. CI must fail on test failures. No silent error swallowing in build config |
| SECURITY-01,02,06,07,08,09,12,14 | **N/A** | No backend, no auth, no cloud infra, no network config |

---

## Reliability Requirements

| Requirement | Detail |
|---|---|
| CI must be deterministic | Same inputs always produce same outputs; no flaky tests |
| Build must be reproducible | `npm ci` (not `npm install`) used in CI to ensure lockfile fidelity |
| Deployment is atomic | GitHub Pages deploys the full build output; no partial deploys |

---

## Maintainability Requirements

| Requirement | Detail |
|---|---|
| TypeScript strict mode | `tsconfig.json` must enable `strict: true` |
| ESLint configured | Catches common React + TypeScript anti-patterns |
| All constants named | No magic numbers in `config.ts` |
| Scripts documented | All `npm run` scripts documented in README |

---

## Tech Stack Decisions

| Concern | Decision | Rationale |
|---|---|---|
| Build tool | Vite (latest stable) | Fast HMR, Rollup-based prod build, industry standard 2026 |
| Language | TypeScript 5.x | Type safety, better tooling, pairs with strict tsconfig |
| Package manager | npm | Default, universal, lockfile committed |
| Testing framework | Vitest | Native Vite integration, Jest-compatible API |
| Component testing | React Testing Library | Industry standard for React component tests |
| PBT library | fast-check | Best JS/TS PBT library, Vitest compatible |
| Linter | ESLint with typescript-eslint | Standard TypeScript linting |
| Formatter | Prettier | Consistent code style, zero config |
| CI/CD | GitHub Actions | Free for public repos, tight GitHub integration |
| Deployment | GitHub Pages | Free static hosting, works with Vite SPA |
| CSS | CSS Modules | Scoped styles, zero runtime, no extra deps |
| Node version | LTS (20.x pinned in CI) | Stable, supported |
