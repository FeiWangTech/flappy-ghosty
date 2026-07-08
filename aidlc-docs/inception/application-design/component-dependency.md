# Flappy Kiro — Component Dependencies

## Dependency Matrix

| Component | Depends On |
|---|---|
| `App` | `useGameState`, `useGameLoop`, `useAudio`, `useResponsiveCanvas`, `StartScreen`, `GameCanvas`, `GameOverScreen` |
| `StartScreen` | (none — purely presentational) |
| `GameCanvas` | `useResponsiveCanvas`, `renderer.ts`, `types.ts` |
| `GameOverScreen` | (none — purely presentational) |
| `useGameState` | `gameReducer`, `physics.ts`, `walls.ts`, `collision.ts`, `scoring.ts`, `difficulty.ts`, `types.ts` |
| `useGameLoop` | (Web API: `requestAnimationFrame`) |
| `useAudio` | (Web API: `HTMLAudioElement`) |
| `useResponsiveCanvas` | (Web API: `ResizeObserver`) |
| `renderer.ts` | `types.ts` |
| `physics.ts` | `types.ts` |
| `walls.ts` | `types.ts` |
| `collision.ts` | `types.ts` |
| `difficulty.ts` | `types.ts` |
| `scoring.ts` | `types.ts` |
| `types.ts` | (none — root type definitions) |

---

## Dependency Diagram

```
App
 |
 +-- useGameState
 |     +-- gameReducer
 |           +-- physics.ts ----+
 |           +-- walls.ts      |
 |           +-- collision.ts  +--> types.ts
 |           +-- scoring.ts    |
 |           +-- difficulty.ts-+
 |
 +-- useGameLoop  (Web API: rAF)
 |
 +-- useAudio  (Web API: HTMLAudioElement)
 |
 +-- useResponsiveCanvas  (Web API: ResizeObserver)
 |
 +-- StartScreen  (no deps)
 |
 +-- GameCanvas
 |     +-- renderer.ts --> types.ts
 |     +-- useResponsiveCanvas
 |
 +-- GameOverScreen  (no deps)
```

---

## Communication Patterns

### React Component → Hook (state read)
`App` reads `state` from `useGameState` and passes relevant slices as props to child components. Child components are purely presentational — they do not call hooks directly.

### Hook → Hook (orchestration in App)
`App` wires hooks together:
- `useGameLoop` receives the `tick` callback which calls `dispatch(TICK)`
- `useGameLoop` receives `active = state.screen === 'PLAYING'`
- `useAudio` is called by `App` in response to dispatched actions (via useEffect on state.screen)

### React → Game Engine (pure function calls)
`gameReducer` calls game engine pure functions directly (no React inside engine modules). This keeps the engine fully testable without React.

### Game Engine → Renderer (data flow, one-way)
`renderer.ts` receives `GameState` as input and draws to canvas. It never modifies state — pure draw side-effect only.

---

## Key Design Principles

| Principle | How it's applied |
|---|---|
| **Separation of concerns** | Game engine is pure TypeScript, no React imports |
| **Single source of truth** | One `useReducer` owns all game state |
| **Unidirectional data flow** | State flows down via props; events bubble up via dispatch |
| **Testability** | All game engine functions are pure — no DOM, no React needed to test them |
| **No prop drilling** | App passes state slices directly to immediate children; hooks encapsulate complexity |

---

## Folder Structure (Proposed)

```
src/
  components/
    App.tsx
    StartScreen.tsx
    GameCanvas.tsx
    GameOverScreen.tsx
  hooks/
    useGameState.ts
    useGameLoop.ts
    useAudio.ts
    useResponsiveCanvas.ts
  engine/
    physics.ts
    walls.ts
    collision.ts
    scoring.ts
    difficulty.ts
  renderer/
    renderer.ts
  types/
    types.ts
  constants/
    config.ts          # GRAVITY, JUMP_IMPULSE, WALL_SPACING, MAX_DELTA_TIME (100ms), MIN_GAP_SIZE, MAX_SCROLL_SPEED, etc.
  assets/
    ghosty.png         # (symlinked or copied from /assets)
    jump.wav
    game_over.wav
```
