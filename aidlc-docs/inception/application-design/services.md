# Flappy Kiro — Services

## Overview

Flappy Kiro is a client-side browser game with no backend services or external APIs. The "service layer" consists of two coordination concerns: the **Game Orchestration Service** (the App component + hooks working together) and the **Asset Loading Service**.

---

## Service 1: Game Orchestration

**Implemented by**: `App` component + `useGameState` + `useGameLoop` + `useAudio`

**Responsibility**: Coordinate the game lifecycle — wiring together state management, the physics loop, rendering, input handling, and audio into a coherent runtime.

**Orchestration flow:**

```
App mounts
  └─> useGameState initialises → state = { screen: IDLE, ... }
  └─> useAudio loads audio files (deferred until first interaction)
  └─> useResponsiveCanvas sets canvas dimensions
  └─> App renders StartScreen

Player presses Space
  └─> handleKeyDown dispatches START_GAME
  └─> state.screen → PLAYING
  └─> App renders GameCanvas
  └─> useGameLoop starts rAF loop

Each frame (rAF tick)
  └─> dispatch TICK(deltaTime)
  └─> gameReducer calls:
        physics.updateGhostyPosition()
        physics.applyGravity()
        walls.updateWalls()
        walls.removeOffscreenWalls()
        walls.shouldSpawnWall() → spawnWall() if true
        walls.markPassedWalls()
        scoring.countNewlyPassedWalls() → score++
        difficulty.getDifficulty(score) → update speed/gap
        collision.checkCollision() → if true dispatch GAME_OVER
  └─> renderer.renderFrame(ctx, state, assets, config)

GAME_OVER dispatched
  └─> scoring.updateHighScore()
  └─> state.screen → GAME_OVER
  └─> useAudio.playGameOver()
  └─> useGameLoop stops rAF
  └─> App renders GameOverScreen

Player clicks Restart
  └─> dispatch RESTART
  └─> state resets (score=0, difficulty=initial, walls=[])
  └─> state.screen → PLAYING
  └─> useGameLoop resumes
```

---

## Service 2: Asset Loading

**Implemented by**: `useAudio` hook + image preloading in `App`

**Responsibility**: Load game assets (Ghosty sprite image, jump.wav, game_over.wav) before they are needed. Handle browser autoplay restrictions for audio.

**Loading strategy:**
- **Ghosty sprite**: Loaded as an `HTMLImageElement` in `App` via `useEffect` on mount. Passed to renderer as part of `GameAssets`.
- **Audio files**: Loaded in `useAudio` hook. Audio context/elements created on first user interaction to comply with browser autoplay policy.

**Error handling:**
- If sprite fails to load: log error, render a fallback coloured rectangle for Ghosty
- If audio fails to load: log error, continue silently (audio is non-critical)

---

## No External Services

The following are explicitly **out of scope** (no backend, no APIs):
- No user authentication
- No score persistence API
- No analytics service
- No CDN for assets (assets are bundled with the application via Vite)
