# Flappy Kiro — Component Definitions

## Overview

The application is structured into four layers:
1. **React UI Layer** — screens and canvas component
2. **Custom Hooks Layer** — game loop, game state, audio
3. **Game Engine Layer** — pure TypeScript functions (physics, collision, scoring, difficulty)
4. **Renderer Layer** — pure canvas draw functions

---

## React Components

### `App`
- **Type**: React functional component (root)
- **Responsibility**: Top-level orchestrator. Reads game screen state (`IDLE | PLAYING | GAME_OVER`) and conditionally renders the correct screen. Mounts the game loop and keyboard listener.
- **Renders**: `StartScreen` | `GameCanvas` | `GameOverScreen`

---

### `StartScreen`
- **Type**: React functional component
- **Responsibility**: Display the game title, Ghosty sprite decoration, and "Press Space to Start" prompt. Purely presentational.
- **Props**: `onStart: () => void`

---

### `GameCanvas`
- **Type**: React functional component
- **Responsibility**: Render the HTML5 Canvas element. Pass the canvas ref to the renderer. Display the HUD (current score + session high score) as an overlay or drawn directly on canvas.
- **Props**: `gameState: GameState`, `score: number`, `highScore: number`

---

### `GameOverScreen`
- **Type**: React functional component
- **Responsibility**: Display the "Game Over" overlay with final score, session high score, and a Restart button.
- **Props**: `score: number`, `highScore: number`, `onRestart: () => void`

---

## Custom Hooks

### `useGameState`
- **Type**: Custom React hook
- **Responsibility**: Own the canonical game state via `useReducer`. Expose the current state and a `dispatch` function. Handle all state transitions: `START_GAME`, `TICK`, `SCORE_POINT`, `GAME_OVER`, `RESTART`.
- **Returns**: `{ state: GameState, dispatch: Dispatch<GameAction> }`

---

### `useGameLoop`
- **Type**: Custom React hook
- **Responsibility**: Manage the `requestAnimationFrame` lifecycle. Start the loop when game is PLAYING, stop and clean up on unmount or when game is not PLAYING. Call the provided `tick` callback each frame with the delta time.
- **Props**: `tick: (deltaTime: number) => void`, `active: boolean`

---

### `useAudio`
- **Type**: Custom React hook
- **Responsibility**: Load `jump.wav` and `game_over.wav` on first user interaction. Expose `playJump()` and `playGameOver()` functions. Handle browser autoplay policy (audio only initialised after first interaction).
- **Returns**: `{ playJump: () => void, playGameOver: () => void }`

---

### `useResponsiveCanvas`
- **Type**: Custom React hook
- **Responsibility**: Observe the browser window size via `ResizeObserver`. Update the canvas width and height to fill the viewport. Return the current canvas dimensions so the game engine can scale proportionally.
- **Returns**: `{ width: number, height: number, canvasRef: RefObject<HTMLCanvasElement> }`

---

## Game Engine Modules (Pure TypeScript — no React)

### `physics.ts`
- **Type**: Pure functions module
- **Responsibility**: Calculate Ghosty's position each frame based on current velocity, gravity constant, and delta time. Apply upward impulse on jump. Enforce ceiling and ground boundaries.

---

### `walls.ts`
- **Type**: Pure functions module
- **Responsibility**: Spawn new wall pairs with randomised gap positions. Move all wall pairs leftward each frame. Remove wall pairs that have exited the canvas. Detect when Ghosty has passed a wall (for scoring).

---

### `collision.ts`
- **Type**: Pure functions module
- **Responsibility**: AABB (axis-aligned bounding box) collision detection between Ghosty's bounding box and each wall segment, and between Ghosty and the ground.

---

### `difficulty.ts`
- **Type**: Pure functions module
- **Responsibility**: Calculate the current scroll speed and wall gap size based on the current score. Implements the progressive difficulty curve (smooth, incremental scaling with defined min/max bounds).

---

### `scoring.ts`
- **Type**: Pure functions module
- **Responsibility**: Determine if Ghosty has passed a wall pair this frame (crossing threshold logic). Return the new score. Track session high score update logic.

---

## Renderer Module

### `renderer.ts`
- **Type**: Pure functions module (no React, no state)
- **Responsibility**: Accept a `CanvasRenderingContext2D` and the current `GameState`, and draw all game elements: background, ground, walls, Ghosty sprite. Completely decoupled from React — can be called from anywhere with a canvas context.

---

## Type Definitions

### `types.ts`
- **Responsibility**: Central TypeScript type and interface definitions shared across the application.
- **Key types**:
  - `GameScreen`: `'IDLE' | 'PLAYING' | 'GAME_OVER'`
  - `GameState`: composite state object (screen, ghosty position/velocity, walls, score, highScore, difficulty)
  - `WallPair`: `{ x, gapTop, gapBottom, width, passed }`
  - `GhostyState`: `{ y, velocityY }`
  - `GameAction`: discriminated union of all reducer action types
  - `DifficultyState`: `{ scrollSpeed, gapSize }`
