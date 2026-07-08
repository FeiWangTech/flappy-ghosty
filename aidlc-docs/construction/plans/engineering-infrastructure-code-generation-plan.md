# Code Generation Plan — Unit 3: Engineering Infrastructure

## Unit Context
- **Stories**: US-11 (README), US-12 (CI/CD)
- **Output**: Fully working Vite + React + TypeScript scaffold with CI/CD, GitHub Pages deployment, and README
- **Workspace root**: `/aidlc-workshop`
- **All code goes to workspace root** (never aidlc-docs/)

## Steps

- [x] Step 1: Create `package.json` with exact pinned dependency versions
- [x] Step 2: Create `tsconfig.json` (strict mode) and `tsconfig.node.json`
- [x] Step 3: Create `vite.config.ts` with Vitest config and GitHub Pages base path
- [x] Step 4: Create `eslint.config.js` and `.prettierrc`
- [x] Step 5: Create `index.html` with CSP meta tag and app mount point
- [x] Step 6: Create `src/constants/config.ts` with all game constants
- [x] Step 7: Create `src/types/types.ts` with all shared TypeScript interfaces
- [x] Step 8: Create `src/main.tsx` (React entry point) and `src/App.tsx` (stub)
- [x] Step 9: Create `src/test/setup.ts` (Vitest + React Testing Library global setup)
- [x] Step 10: Create `public/_headers` (security headers for GitHub Pages)
- [x] Step 11: Create `.github/workflows/ci.yml` (CI/CD pipeline with pinned action SHAs)
- [x] Step 12: Create `.gitignore`
- [x] Step 13: Create `README.md` (comprehensive — US-11)
- [x] Step 14: Create `aidlc-docs/construction/engineering-infrastructure/code/code-summary.md`
