# Code Summary — Unit 3: Engineering Infrastructure

## Files Created

| File | Purpose |
|---|---|
| `package.json` | Exact-pinned dependencies, npm scripts |
| `tsconfig.json` | Project references root |
| `tsconfig.app.json` | Strict TypeScript config for src/ |
| `tsconfig.node.json` | TypeScript config for vite.config.ts |
| `vite.config.ts` | Vite build + Vitest config, GitHub Pages base path |
| `eslint.config.js` | ESLint flat config with typescript-eslint strict rules |
| `.prettierrc` | Prettier formatting config |
| `index.html` | App entry HTML with CSP meta tag |
| `src/index.css` | Global CSS reset |
| `src/main.tsx` | React entry point, mounts App into #root |
| `src/components/App.tsx` | App stub (full implementation in Unit 2) |
| `src/components/App.module.css` | App stub styles |
| `src/constants/config.ts` | All game constants (physics, visual, difficulty) |
| `src/types/types.ts` | All shared TypeScript interfaces and types |
| `src/test/setup.ts` | Vitest + React Testing Library global setup |
| `public/_headers` | HTTP security headers for GitHub Pages |
| `.github/workflows/ci.yml` | CI/CD: typecheck → test → build → deploy |
| `.gitignore` | Git ignore rules |
| `README.md` | Comprehensive project documentation |

## Security Compliance

| Rule | Status | Notes |
|---|---|---|
| SECURITY-04 | ✅ Compliant | CSP meta in index.html; HSTS/X-Frame/X-Content-Type in _headers |
| SECURITY-10 | ✅ Compliant | Exact versions in package.json; npm ci; GitHub Actions pinned to SHA |
| SECURITY-13 | ✅ N/A | No external CDN scripts; all assets bundled by Vite |
| SECURITY-15 | ✅ Compliant | Build fails on TS errors; CI fails on test failures |
| All others | N/A | No backend, auth, or cloud infra |

## Stories Implemented

| Story | Status |
|---|---|
| US-11: Project README | ✅ Complete |
| US-12: CI/CD Pipeline | ✅ Complete |
