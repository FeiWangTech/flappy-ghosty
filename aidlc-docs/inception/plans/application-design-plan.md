# Application Design Plan — Flappy Kiro

## Execution Checklist

- [x] Step 1: Answer design questions below
- [x] Step 2: Generate components.md
- [x] Step 3: Generate component-methods.md
- [x] Step 4: Generate services.md
- [x] Step 5: Generate component-dependency.md
- [x] Step 6: Generate consolidated application-design.md
- [x] Step 7: Validate completeness

---

## Design Questions

Please fill in the `[Answer]:` tag for each question below.

---

### Question 1: Game State Management
Where should the canonical game state (current screen, score, Ghosty position, walls, difficulty) live?

A) **Single React `useReducer` hook** — one central reducer manages all game state transitions (IDLE → PLAYING → GAME_OVER)

B) **Split hooks** — separate `useGameState` hook for game logic state, separate `useScore` hook for scoring concerns

C) **React Context + useReducer** — game state in a context provider so any component can subscribe without prop drilling

D) Other (please describe after [Answer]: tag below)

[Answer]: A

---

### Question 2: Game Loop Implementation
How should the main game loop (physics update + canvas draw, 60fps) be implemented in React?

A) **`useGameLoop` custom hook** using `requestAnimationFrame` — the hook manages the rAF lifecycle (start, stop, cleanup) and calls update/draw callbacks each frame

B) **Inside the Canvas component** — the canvas component owns its own rAF loop directly

C) Other (please describe after [Answer]: tag below)

[Answer]: A

---

### Question 3: Canvas Rendering Approach
How should the Canvas drawing logic be structured?

A) **Dedicated renderer module** (`renderer.ts`) — a pure set of functions that receive game state and draw to a canvas context; completely decoupled from React

B) **Inside the Canvas React component** — drawing logic lives as methods or effects within the Canvas component

C) Other (please describe after [Answer]: tag below)

[Answer]: A

---

### Question 4: Audio Management
How should the audio system be structured?

A) **`useAudio` custom hook** — encapsulates Web Audio API / HTMLAudioElement setup, exposes `playJump()` and `playGameOver()` functions

B) **Standalone `audioService.ts` module** — imperative module with `init()`, `playJump()`, `playGameOver()` functions, imported where needed

C) Other (please describe after [Answer]: tag below)

[Answer]: A

---

### Question 5: Screen/View Management
How should the three screens (Start, Gameplay, GameOver) be managed?

A) **Single `App` component with conditional rendering** — `App` reads game state and conditionally renders `StartScreen`, `GameCanvas`, or `GameOverScreen` components

B) **React Router** — each screen is a route (`/`, `/play`, `/game-over`)

C) Other (please describe after [Answer]: tag below)

[Answer]: A
