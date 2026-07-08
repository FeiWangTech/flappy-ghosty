# Flappy Kiro — Units of Work

## Deployment Model
Single deployable unit — a React SPA (Single Page Application) built with Vite, deployed to GitHub Pages. The three units of work represent logical development phases within the same monorepo, not separate services.

## Execution Order
```
Unit 3 (Engineering Infrastructure)
  └─> Unit 1 (Game Engine)
        └─> Unit 2 (React UI & Canvas Renderer)
```

Unit 3 must complete first to establish the project scaffold. Unit 1 builds the pure TypeScript engine with full test coverage. Unit 2 wires the React UI on top of the engine.

---

## Unit 3: Engineering Infrastructure

**Order**: 1st (must be done first)
**Scope**: Project scaffold, tooling, CI/CD, deployment, documentation

**Responsibilities**:
- Initialise Vite + React + TypeScript project at workspace root
- Configure `tsconfig.json` (strict mode)
- Configure `vite.config.ts` including `base` path for GitHub Pages
- Set up Vitest + React Testing Library + fast-check
- Configure ESLint + Prettier
- Create `src/constants/config.ts` with all game constants
- Create `src/types/types.ts` with all shared TypeScript interfaces
- Set up GitHub Actions CI workflow (typecheck → test → build → deploy)
- Configure GitHub Pages deployment
- Write comprehensive `README.md`

**Outputs**:
- Working `npm run dev`, `npm run build`, `npm run test`, `npm run typecheck` scripts
- Passing CI pipeline on first commit
- Live GitHub Pages URL
- Complete README

**Stories covered**: US-11 (README), US-12 (CI/CD)

**Key files**:
```
package.json
tsconfig.json
vite.config.ts
.github/workflows/ci.yml
src/constants/config.ts
src/types/types.ts
README.md
```

---

## Unit 1: Game Engine

**Order**: 2nd
**Scope**: Pure TypeScript game logic — no React, no DOM

**Responsibilities**:
- Implement `src/engine/physics.ts` — gravity, jump impulse, position, bounds clamping
- Implement `src/engine/walls.ts` — wall spawn, scroll, removal, pass detection
- Implement `src/engine/collision.ts` — AABB collision detection
- Implement `src/engine/scoring.ts` — score increment, high score update
- Implement `src/engine/difficulty.ts` — progressive speed/gap scaling
- Implement `src/renderer/renderer.ts` — pure canvas draw functions
- Write unit tests for all engine functions with Vitest
- Write property-based tests (fast-check) for physics and collision pure functions

**Outputs**:
- All engine modules fully implemented and tested
- 100% of engine logic covered by unit tests
- Property-based tests for physics boundary conditions and collision edge cases

**Stories covered**: US-02 (gravity), US-03 (jump), US-04 (walls), US-05 (collision), US-06 (scoring), US-07 (difficulty)

**Key files**:
```
src/engine/physics.ts
src/engine/walls.ts
src/engine/collision.ts
src/engine/scoring.ts
src/engine/difficulty.ts
src/renderer/renderer.ts
src/engine/__tests__/physics.test.ts
src/engine/__tests__/walls.test.ts
src/engine/__tests__/collision.test.ts
src/engine/__tests__/scoring.test.ts
src/engine/__tests__/difficulty.test.ts
```

---

## Unit 2: React UI & Canvas Renderer

**Order**: 3rd
**Scope**: React application layer — components, hooks, screens, audio

**Responsibilities**:
- Implement `src/hooks/useGameState.ts` — useReducer + gameReducer wiring all engine calls
- Implement `src/hooks/useGameLoop.ts` — rAF lifecycle with maxDeltaTime clamping
- Implement `src/hooks/useAudio.ts` — audio loading + playback
- Implement `src/hooks/useResponsiveCanvas.ts` — ResizeObserver canvas sizing
- Implement `src/components/App.tsx` — root orchestrator, keyboard listener, screen switching
- Implement `src/components/StartScreen.tsx` — title, Ghosty decoration, start prompt
- Implement `src/components/GameCanvas.tsx` — canvas element, score HUD
- Implement `src/components/GameOverScreen.tsx` — game over overlay, restart button
- Add CSS Modules for each component (spooky theme)
- Add React ErrorBoundary (SECURITY-15)
- Write component tests with React Testing Library

**Outputs**:
- Fully playable game in the browser
- All 3 screens working (start → gameplay → game over → restart)
- Audio feedback on jump and game over
- Responsive canvas
- Component tests passing

**Stories covered**: US-01 (start screen), US-06b (high score display), US-08 (game over screen), US-09 (audio), US-10 (responsive canvas)

**Key files**:
```
src/hooks/useGameState.ts
src/hooks/useGameLoop.ts
src/hooks/useAudio.ts
src/hooks/useResponsiveCanvas.ts
src/components/App.tsx
src/components/App.module.css
src/components/StartScreen.tsx
src/components/StartScreen.module.css
src/components/GameCanvas.tsx
src/components/GameCanvas.module.css
src/components/GameOverScreen.tsx
src/components/GameOverScreen.module.css
src/components/__tests__/App.test.tsx
src/components/__tests__/StartScreen.test.tsx
src/components/__tests__/GameOverScreen.test.tsx
```
