# NFR Design — Unit 3: Engineering Infrastructure

## Security Patterns Applied

### SECURITY-04: HTTP Security Headers

**Pattern**: Meta-tag CSP in `index.html` + static `_headers` file for GitHub Pages

`index.html` meta tag (build-time CSP):
```html
<meta http-equiv="Content-Security-Policy"
  content="default-src 'self'; img-src 'self' data:; media-src 'self'; style-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'">
```

`public/_headers` (GitHub Pages / Netlify compatible):
```
/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  X-XSS-Protection: 0
```

**CSP rationale**: `script-src 'self'` only — no inline scripts, no eval. Vite bundles all JS. `img-src data:` needed for canvas `toDataURL()` if used. `media-src 'self'` for audio assets.

---

### SECURITY-10: Supply Chain Security

**Pattern**: Exact version pinning + lockfile + pinned CI actions

`package.json` convention:
```json
{
  "dependencies": {
    "react": "18.3.1",
    "react-dom": "18.3.1"
  },
  "devDependencies": {
    "vite": "5.4.0",
    "typescript": "5.5.3",
    "vitest": "2.0.5"
  }
}
```
- No `^` or `~` prefixes on any dependency
- `package-lock.json` committed to git
- `npm ci` used in CI (not `npm install`)

GitHub Actions pinned to commit SHA:
```yaml
- uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683  # v4.2.2
- uses: actions/setup-node@49933ea5288caeca8642d1e84afbd3f7d6820020  # v4.4.0
- uses: actions/upload-pages-artifact@56afc609e74202658d3ffba0e8f6dda462b719fa  # v3.0.1
- uses: actions/deploy-pages@d6db90164ac5ed86f2b6aed7e0febac5b3c0c03e  # v4.0.5
```

---

### SECURITY-15: Fail-Safe Build Pipeline

**Pattern**: CI fails fast on any quality gate violation

```
typecheck → test → build → deploy
```

Each step is a separate CI job step that exits non-zero on failure. The deploy step only runs if all prior steps pass (`needs: [ci]`).

Vite build config: `build.rollupOptions` with `output.manualChunks` to keep bundle auditable.

---

## CI/CD Pipeline Design

### Workflow: `.github/workflows/ci.yml`

```
Trigger: push or pull_request on main

Jobs:
  ci:
    runs-on: ubuntu-latest
    steps:
      1. Checkout (pinned SHA)
      2. Setup Node 20.x LTS (pinned SHA)
      3. npm ci (uses lockfile, reproducible)
      4. tsc --noEmit (type check)
      5. vitest run (unit + PBT tests)
      6. vite build (production bundle)
      7. Upload pages artifact

  deploy:
    needs: ci
    runs-on: ubuntu-latest
    permissions: { pages: write, id-token: write }
    environment: github-pages
    steps:
      1. Deploy pages artifact
```

### Vite Config Design

```typescript
// vite.config.ts
export default defineConfig({
  base: '/flappy-kiro/',  // GitHub Pages repo name
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
  },
  build: {
    outDir: 'dist',
    sourcemap: false,  // no source maps in prod (security)
    minify: 'esbuild',
  },
})
```

### TypeScript Config Design

```json
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "lib": ["ES2020", "DOM", "DOM.Iterable"]
  }
}
```

**`noUncheckedIndexedAccess`**: Forces explicit handling of potentially undefined array/object accesses — important for wall array operations in the game engine.

---

## Logical Components

| Component | Purpose |
|---|---|
| `vite.config.ts` | Build tool config, Vitest config, base path |
| `tsconfig.json` | TypeScript strict config |
| `tsconfig.node.json` | Node-side TS config for vite.config.ts |
| `eslint.config.js` | ESLint flat config with typescript-eslint |
| `.prettierrc` | Prettier config (single quotes, 2 spaces) |
| `.github/workflows/ci.yml` | CI/CD pipeline definition |
| `public/_headers` | Static security headers for GitHub Pages |
| `src/constants/config.ts` | All game constants (single source of truth) |
| `src/types/types.ts` | All shared TypeScript types |
| `src/test/setup.ts` | Vitest global setup (React Testing Library) |
| `README.md` | Project documentation |
