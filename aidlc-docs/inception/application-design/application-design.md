# Flappy Kiro — Application Design

## Design Summary

Flappy Kiro uses a clean four-layer architecture:

```
+--------------------------------------------------+
|              React UI Layer                      |
|  App  |  StartScreen  |  GameCanvas  |  GameOverScreen  |
+--------------------------------------------------+
|             Custom Hooks Layer                   |
|  useGameState  |  useGameLoop  |  useAudio  |  useResponsiveCanvas  |
+--------------------------------------------------+
|            Game Engine Layer (pure TS)           |
|  physics  |  walls  |  collision  |  scoring  |  difficulty  |
+--------------------------------------------------+
|              Renderer Layer (pure TS)            |
|                   renderer.ts                    |
+--------------------------------------------------+
|            Shared Foundation                     |
|          types.ts  |  config.ts (constants)      |
+--------------------------------------------------+
```

**Key architectural decisions:**
- Game state: single `useReducer` in `useGameState` (one source of truth)
- Game loop: `useGameLoop` custom hook with `requestAnimationFrame`
- Canvas rendering: `renderer.ts` — pure functions, fully decoupled from React
- Audio: `useAudio` hook with browser autoplay compliance
- Screens: `App` conditional rendering (no router needed)

---

## Component Responsibilities

See `components.md` for full detail. Summary:

| Component/Module | Layer | Responsibility |
|---|---|---|
| `App` | React UI | Root orchestrator, keyboard listener, screen switching |
| `StartScreen` | React UI | Title screen, start prompt |
| `GameCanvas` | React UI | Canvas element host, score HUD |
| `GameOverScreen` | React UI | Game over overlay, restart button |
| `useGameState` | Hooks | All game state via useReducer + gameReducer |
| `useGameLoop` | Hooks | rAF lifecycle management |
| `useAudio` | Hooks | Audio loading and playback |
| `useResponsiveCanvas` | Hooks | Canvas resize handling |
| `physics.ts` | Engine | Gravity, jump impulse, position update, bounds clamping |
| `walls.ts` | Engine | Wall spawn, scroll, removal, pass detection |
| `collision.ts` | Engine | AABB collision detection |
| `scoring.ts` | Engine | Score increment, high score update |
| `difficulty.ts` | Engine | Speed and gap size scaling by score |
| `renderer.ts` | Renderer | All canvas draw calls |
| `types.ts` | Foundation | Shared TypeScript types |
| `config.ts` | Foundation | All magic numbers as named constants |

---

## Data Flow

```
User Input (Space key)
        |
        v
   handleKeyDown (App)
        |
        v
   dispatch(action)
        |
        v
   gameReducer (useGameState)
        |-- calls physics.ts
        |-- calls walls.ts
        |-- calls collision.ts
        |-- calls scoring.ts
        |-- calls difficulty.ts
        |
        v
   new GameState
        |
        v
   App re-renders (React)
        |
        +-- props --> GameCanvas
                          |
                          v
                    renderer.renderFrame(ctx, state)
                          |
                          v
                    Canvas pixels updated
```

---

## Game State Shape

```typescript
interface GameState {
  screen: 'IDLE' | 'PLAYING' | 'GAME_OVER';
  ghosty: GhostyState;       // { y: number, velocityY: number }
  walls: WallPair[];          // array of active wall pairs
  score: number;              // current run score
  highScore: number;          // session best (persists across restarts)
  difficulty: DifficultyState; // { scrollSpeed, gapSize }
  canvasWidth: number;
  canvasHeight: number;
}
```

---

## Security Design Notes (SECURITY extension)

| Rule | Design decision |
|---|---|
| SECURITY-04 (HTTP headers) | Meta tags for CSP in index.html; deployment pipeline adds server headers via GitHub Pages config or `_headers` file |
| SECURITY-10 (Supply chain) | Exact versions in package.json + committed package-lock.json; no CDN scripts |
| SECURITY-13 (SRI) | No external CDN scripts — all assets bundled by Vite; SRI N/A |
| SECURITY-15 (Error handling) | React ErrorBoundary wraps App; global unhandledrejection handler; no stack traces exposed to UI |

---

## Complete Artifact Index

| File | Location |
|---|---|
| Component definitions | `aidlc-docs/inception/application-design/components.md` |
| Method signatures | `aidlc-docs/inception/application-design/component-methods.md` |
| Service orchestration | `aidlc-docs/inception/application-design/services.md` |
| Dependencies & structure | `aidlc-docs/inception/application-design/component-dependency.md` |
| This document | `aidlc-docs/inception/application-design/application-design.md` |
