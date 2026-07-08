# Flappy Kiro — Requirements Document

## Intent Analysis Summary

| Field | Value |
|---|---|
| **User Request** | Build a Flappy Bird clone called Flappy Kiro — browser-based arcade game with a ghost character (Ghosty), persistent rightward movement, spacebar-controlled ascent, random-height wall gaps, score tracking, and collision-based game over |
| **Request Type** | New Project (Greenfield) |
| **Scope Estimate** | Multiple Components (game engine, rendering, input, audio, scoring, UI screens) |
| **Complexity Estimate** | Moderate |
| **Requirements Depth** | Standard |

---

## Functional Requirements

### FR-01: Game Platform
- The game MUST run in a web browser with no installation required
- The game MUST be built using the following technology stack:
  - **Language**: TypeScript
  - **Framework**: React 18+
  - **Build Tool**: Vite (latest stable)
  - **Rendering**: HTML5 Canvas 2D API
  - **Testing**: Vitest + React Testing Library
  - **Property-Based Testing**: fast-check (partial — pure functions and serialization)
  - **Styling**: CSS Modules

### FR-02: Player Character (Ghosty)
- The player controls a ghost character named Ghosty, rendered using the provided `assets/ghosty.png` sprite
- Ghosty moves persistently to the right at a constant horizontal speed (the world scrolls, not Ghosty's horizontal position)
- Ghosty is subject to simulated gravity and continuously descends when no input is given
- Pressing the **Spacebar** causes Ghosty to ascend (apply an upward velocity impulse)
- Ghosty must not be able to fly above the top of the canvas

### FR-03: Walls (Obstacles)
- Walls appear as pairs (top wall + bottom wall) with an equally-sized gap between them
- The gap height MUST be equal and consistent for each wall pair
- Gap vertical position is placed at a random height for each new wall pair
- Walls scroll leftward at the same speed as the world scroll speed
- Wall pairs are spawned at regular horizontal intervals off the right edge of the canvas
- Wall pairs that pass fully off the left edge of the canvas are removed

### FR-04: Ground
- A ground element is rendered at the bottom of the canvas
- Ghosty colliding with the ground ends gameplay immediately

### FR-05: Collision Detection
- Collision with any wall (top or bottom segment of any pair) ends gameplay
- Collision with the ground ends gameplay
- Collision detection uses bounding-box (AABB) logic

### FR-06: Scoring
- The player earns **1 point** for each wall pair successfully passed through
- The current score is displayed on-screen during gameplay
- A **session high score** is tracked for the duration of the browser session
- The high score resets when the browser tab is refreshed or closed (no localStorage persistence)

### FR-07: Progressive Difficulty
- The game starts at a fixed base speed and gap size
- As the score increases, the scroll speed gradually increases and/or the gap size gradually decreases
- Difficulty scaling is smooth and incremental — no sudden jumps

### FR-08: Audio
- A jump sound effect plays each time the player presses Spacebar (uses `assets/jump.wav`)
- A game-over sound effect plays when a collision ends gameplay (uses `assets/game_over.wav`)
- Background music: the provided assets do not include a background music file; background music is **omitted** in this implementation
- Audio playback must be triggered only after user interaction (browser autoplay policy compliance)

### FR-09: Visual Style
- Background: dark/spooky themed (e.g., dark gradient or night sky)
- Walls: styled to match the spooky theme (e.g., dark stone or grunge appearance)
- Ghosty sprite: rendered using `assets/ghosty.png` as-is
- UI elements (score, screens) use a font and style consistent with the ghost/spooky theme

### FR-10: Game Screens

#### FR-10a: Start Screen
- Displayed when the game first loads
- Shows the game title ("Flappy Kiro") and a prompt to press Spacebar to begin
- Ghosty sprite may be displayed decoratively

#### FR-10b: Gameplay Screen
- Displays the active game canvas with Ghosty, walls, ground, and background
- Current score displayed prominently (top-center or top-left of canvas)
- Session high score displayed alongside the current score

#### FR-10c: Game Over Screen
- Displayed as an overlay or separate view when gameplay ends
- Shows "Game Over" text
- Shows the final score and session high score
- Provides a **Restart** button to begin a new game

### FR-11: Responsive Canvas
- The game canvas fills the available browser viewport (fully responsive)
- Game logic scales proportionally to canvas dimensions
- The game must remain playable at a range of browser window sizes

---

## Non-Functional Requirements

### NFR-01: Performance
- The game loop MUST run at a consistent 60 frames per second on modern desktop browsers
- Frame rendering MUST complete within the frame budget (~16.7ms) to avoid jank
- Canvas draw calls MUST be minimized (clear and redraw only what is necessary)

### NFR-02: Browser Compatibility
- MUST work in current versions of Chrome, Firefox, Edge, and Safari
- MUST use only standard Web APIs (Canvas 2D, Web Audio API, requestAnimationFrame)

### NFR-03: Code Quality
- Code MUST be organized into logical React components and custom hooks
- Game logic MUST be separated from rendering and UI concerns
- Code MUST include JSDoc comments for key functions and components

### NFR-04: Accessibility
- The game MUST provide a keyboard-accessible control (Spacebar) — already satisfied by design
- UI text must have sufficient color contrast (WCAG AA minimum)
- Game over and start screens must be legible at all supported viewport sizes

### NFR-05: Security (Enabled — SECURITY extension enforced)
- HTTP security headers MUST be set (see SECURITY-04): Content-Security-Policy, HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy
- Error handling MUST NOT expose internal details to the user (see SECURITY-15)
- No hardcoded credentials or secrets in source code (see SECURITY-12)
- External scripts loaded from CDNs MUST use SRI hashes (see SECURITY-13)
- All dependencies MUST use exact versions with a committed lock file (see SECURITY-10)
- A global error handler MUST be configured in the React application (see SECURITY-15)
- Application MUST fail safely — on any unexpected error, display a generic user-facing message (see SECURITY-15)
- CSP policy MUST avoid `unsafe-inline` and `unsafe-eval` (see SECURITY-04)

*Note: Rules SECURITY-01 (encryption at rest/transit), SECURITY-02 (network logging), SECURITY-06 (IAM), SECURITY-07 (network config), SECURITY-08 (access control), SECURITY-09 (cloud storage), SECURITY-12 (auth/credential mgmt), SECURITY-14 (alerting/monitoring) are N/A for a client-side browser game with no backend, authentication system, or cloud infrastructure.*

### NFR-06: Testability
- Core game logic (physics, collision, scoring, difficulty) MUST be implemented as pure functions to enable unit testing
- Property-based testing MUST be applied to pure functions and any serialization round-trips (Partial PBT — extension enabled)
- React components MUST be testable with React Testing Library

### NFR-07: Maintainability
- The codebase MUST follow a clear folder structure separating game engine, components, hooks, and assets
- Magic numbers (gravity, speed, gap size, etc.) MUST be defined as named constants

---

## Assets

| Asset | Path | Usage |
|---|---|---|
| Ghosty sprite | `assets/ghosty.png` | Player character rendering |
| Jump SFX | `assets/jump.wav` | Played on spacebar press |
| Game Over SFX | `assets/game_over.wav` | Played on collision/game over |

---

## Extension Configuration

| Extension | Enabled | Decision |
|---|---|---|
| security/baseline | Yes | User selected A — enforce all security rules |
| resiliency/baseline | No | User selected B — skip (PoC/prototype) |
| testing/property-based | Partial | User selected B — pure functions and serialization only |

---

## Engineering & Deployment Requirements

### EDR-01: CI/CD Pipeline (GitHub Actions)
- A GitHub Actions workflow MUST be created at `.github/workflows/ci.yml`
- The CI pipeline MUST run on every push and pull request to `main`
- Pipeline steps MUST include (in order):
  1. **Type check**: `tsc --noEmit` — fail the build on any TypeScript error
  2. **Unit tests**: `vitest run` — fail the build if any test fails
  3. **Production build**: `vite build` — fail the build if the bundle fails
- The pipeline MUST use pinned versions for all actions (no `@latest` tags — see SECURITY-10)

### EDR-02: Automated Deployment (GitHub Pages)
- The game MUST be automatically deployed to **GitHub Pages** on every successful push to `main`
- Deployment MUST be triggered only after all CI steps pass (type check → tests → build)
- Deployment uses `peaceiris/actions-gh-pages` or native `actions/deploy-pages` action (pinned version)
- The deployed URL MUST be publicly accessible with no authentication required
- The `vite.config.ts` MUST set the correct `base` path for GitHub Pages deployment

### EDR-03: Project README
- A comprehensive `README.md` MUST be created at the workspace root containing:
  - **Project title and description** — what Flappy Kiro is, with a screenshot or animated GIF
  - **Live Demo link** — direct link to the GitHub Pages deployment
  - **Tech stack** — list of key technologies with brief rationale for each choice (ADR-style notes)
  - **Architecture overview** — description of game loop structure, key components, and separation of physics/rendering/input
  - **Local development** — step-by-step instructions to clone, install, and run (`npm install`, `npm run dev`)
  - **Running tests** — instructions to run unit tests and type checks (`npm run test`, `npm run typecheck`)
  - **CI/CD** — brief description of the automated pipeline
  - **Known limitations** — honest list (e.g., no background music, AABB collision only, session-only high score)
  - **Future improvements** — ideas for extending the project

---

## Out of Scope

- Backend / server-side components
- User accounts or authentication
- Persistent leaderboard (cross-session)
- Mobile touch controls
- Background music (no BGM asset provided)
- Multiplayer
