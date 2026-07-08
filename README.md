# Flappy Kiro 👻

A browser-based arcade game where you guide **Ghosty** the ghost through an endless series of haunted walls. Built with React, TypeScript, and HTML5 Canvas.

![Flappy Kiro UI](img/example-ui.png)

**🎮 [Play the Live Demo](https://your-username.github.io/flappy-kiro/)**
*(Replace with your GitHub Pages URL after first deployment)*

[![CI](https://github.com/your-username/flappy-kiro/actions/workflows/ci.yml/badge.svg)](https://github.com/your-username/flappy-kiro/actions/workflows/ci.yml)

---

## How to Play

- **Press Space** to make Ghosty fly upward
- Navigate through the gaps in the walls
- Each wall pair you pass = 1 point
- Hit a wall or the ground = Game Over
- The game speeds up as your score increases — good luck!

---

## Tech Stack

| Technology | Version | Why |
|---|---|---|
| **React** | 18.3.1 | Component model for UI screens; hooks for game state and loop |
| **TypeScript** | 5.5.3 | Type safety across game engine, renderer, and UI; strict mode enabled |
| **Vite** | 5.4.0 | Sub-second HMR, fast production builds via Rollup |
| **HTML5 Canvas** | Web API | Hardware-accelerated 2D rendering at 60fps; no framework overhead |
| **Vitest** | 2.0.5 | Native Vite test runner; Jest-compatible API |
| **fast-check** | 3.22.0 | Property-based testing for physics and collision pure functions |
| **CSS Modules** | — | Scoped styles with zero runtime cost |
| **GitHub Actions** | — | CI/CD: typecheck → test → build → deploy on every push to `main` |
| **GitHub Pages** | — | Free static hosting with custom domain support |

---

## Architecture

Flappy Kiro uses a **four-layer architecture** that keeps game logic completely separate from React:

```
┌─────────────────────────────────────────┐
│           React UI Layer                │
│  App │ StartScreen │ GameCanvas │ GameOverScreen  │
├─────────────────────────────────────────┤
│          Custom Hooks Layer             │
│  useGameState │ useGameLoop │ useAudio  │
│         useResponsiveCanvas             │
├─────────────────────────────────────────┤
│      Game Engine Layer  (pure TS)       │
│  physics │ walls │ collision │ scoring  │
│              difficulty                 │
├─────────────────────────────────────────┤
│         Renderer Layer  (pure TS)       │
│              renderer.ts               │
└─────────────────────────────────────────┘
```

**Key design decisions:**

- **Pure game engine** — `src/engine/` contains zero React imports. All physics, collision, and scoring are pure TypeScript functions. This makes them trivially testable and portable.
- **Single `useReducer`** — all game state lives in one reducer (`useGameState`). State transitions are explicit and predictable.
- **`requestAnimationFrame` hook** — `useGameLoop` manages the rAF lifecycle cleanly, with a `maxDeltaTime` cap (100ms) to prevent physics from jumping when the browser tab loses focus.
- **Decoupled renderer** — `renderer.ts` receives game state and draws to canvas. It has no knowledge of React and can be tested or replaced independently.
- **Named constants** — every physics parameter, colour, and size lives in `src/constants/config.ts`. Tune gameplay by changing one file.

---

## Project Structure

```
flappy-kiro/
├── src/
│   ├── components/         # React UI components
│   │   ├── App.tsx
│   │   ├── StartScreen.tsx
│   │   ├── GameCanvas.tsx
│   │   └── GameOverScreen.tsx
│   ├── hooks/              # Custom React hooks
│   │   ├── useGameState.ts
│   │   ├── useGameLoop.ts
│   │   ├── useAudio.ts
│   │   └── useResponsiveCanvas.ts
│   ├── engine/             # Pure TS game logic (no React)
│   │   ├── physics.ts
│   │   ├── walls.ts
│   │   ├── collision.ts
│   │   ├── scoring.ts
│   │   └── difficulty.ts
│   ├── renderer/
│   │   └── renderer.ts     # Pure canvas draw functions
│   ├── constants/
│   │   └── config.ts       # All game constants
│   ├── types/
│   │   └── types.ts        # Shared TypeScript interfaces
│   └── test/
│       └── setup.ts        # Vitest global setup
├── public/
│   └── _headers            # Security headers for GitHub Pages
├── assets/                 # Game assets (sprite + audio)
│   ├── ghosty.png
│   ├── jump.wav
│   └── game_over.wav
├── .github/workflows/
│   └── ci.yml              # CI/CD pipeline
├── index.html
├── vite.config.ts
├── tsconfig.app.json
└── package.json
```

---

## Local Development

**Prerequisites**: Node.js 20 LTS, npm

```bash
# Clone the repository
git clone https://github.com/your-username/flappy-kiro.git
cd flappy-kiro

# Install dependencies (uses lockfile — exact versions)
npm ci

# Start development server
npm run dev
# → http://localhost:5173/flappy-kiro/
```

---

## Running Tests

```bash
# Run all tests once
npm test

# Run tests in watch mode
npm run test:watch

# TypeScript type check
npm run typecheck

# Lint
npm run lint
```

The test suite includes:
- **Unit tests** for all game engine functions (physics, collision, scoring, difficulty)
- **Property-based tests** (fast-check) verifying physics invariants and collision edge cases
- **Component tests** (React Testing Library) for UI screens

---

## Building for Production

```bash
npm run build
# Output in dist/

# Preview production build locally
npm run preview
```

---

## CI/CD

Every push to `main` triggers the GitHub Actions pipeline:

```
TypeScript typecheck  →  Vitest tests  →  Vite build  →  Deploy to GitHub Pages
```

Pull requests run typecheck + tests + build (no deploy).

All GitHub Actions are pinned to commit SHAs for supply chain security.

---

## Known Limitations

- **No background music** — only jump and game-over sound effects (no BGM asset provided)
- **Session-only high score** — best score resets on page refresh (no localStorage persistence)
- **AABB collision** — bounding-box collision detection with an 80% hitbox factor; not pixel-perfect
- **No touch/mobile controls** — keyboard only (Spacebar); mobile play not supported
- **No pause** — once started, the game runs until collision

---

## Future Improvements

- Add touch support for mobile play (tap to jump)
- Persist high score to `localStorage`
- Add background music and volume control
- Pixel-perfect collision detection
- Particle effects on collision
- Additional difficulty tiers with visual indicators
- Leaderboard (would require a backend)
