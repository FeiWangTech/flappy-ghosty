# Flappy Kiro — User Stories

**Breakdown approach**: Hybrid — Epics by feature area, stories at medium granularity (one per distinct interaction/screen)
**Acceptance criteria format**: Given/When/Then (BDD)
**Personas**: Casey (Casual Player), Riley (Returning Player), Morgan (Developer/Reviewer)

---

## Epic 1: Game Screens & Flow

### US-01: Start Screen
**As a** casual player (Casey),
**I want to** see a welcoming start screen when I open the game,
**So that** I know what the game is and how to begin.

**Acceptance Criteria**:

*Scenario 1: Page loads*
- **Given** I open Flappy Kiro in a browser
- **When** the page finishes loading
- **Then** I see a start screen with the game title "Flappy Kiro"
- **And** I see a prompt instructing me to press Spacebar to start
- **And** the Ghosty sprite is visible on the screen
- **And** no game physics are running yet

*Scenario 2: Starting the game*
- **Given** I am on the start screen
- **When** I press the Spacebar
- **Then** the start screen disappears
- **And** the gameplay screen begins immediately

**INVEST**: Independent ✓ | Negotiable ✓ | Valuable ✓ | Estimable ✓ | Small ✓ | Testable ✓

---

### US-08: Game Over Screen
**As a** casual player (Casey),
**I want to** see a clear game over screen when I collide,
**So that** I know my run has ended and can choose to play again.

**Acceptance Criteria**:

*Scenario 1: Collision triggers game over*
- **Given** I am playing the game
- **When** Ghosty collides with a wall or the ground
- **Then** gameplay stops immediately
- **And** the game over sound effect plays once
- **And** a game over screen is displayed as an overlay or new view

*Scenario 2: Game over screen contents*
- **Given** the game over screen is displayed
- **Then** I see "Game Over" text prominently
- **And** I see my final score for that run
- **And** I see the session high score
- **And** I see a visible "Restart" button

*Scenario 3: Restarting*
- **Given** the game over screen is displayed
- **When** I click the Restart button
- **Then** a new game begins from the start
- **And** the score resets to 0
- **And** the difficulty resets to the initial level
- **And** the session high score is retained

**INVEST**: Independent ✓ | Negotiable ✓ | Valuable ✓ | Estimable ✓ | Small ✓ | Testable ✓

---

## Epic 2: Player Controls & Physics

### US-02: Ghosty Gravity
**As a** casual player (Casey),
**I want** Ghosty to fall naturally when I don't press anything,
**So that** the game presents a challenge that requires my continuous attention.

**Acceptance Criteria**:

*Scenario 1: Natural descent*
- **Given** the game is in the playing state
- **When** I do not press any key
- **Then** Ghosty moves downward at an accelerating rate (simulated gravity)
- **And** Ghosty's horizontal position remains constant on screen

*Scenario 2: Ground boundary*
- **Given** Ghosty is descending
- **When** Ghosty reaches the ground level
- **Then** a collision is triggered and gameplay ends

*Scenario 3: Ceiling boundary*
- **Given** Ghosty is ascending
- **When** Ghosty reaches the top of the canvas
- **Then** Ghosty stops ascending and begins to fall (no exit through the top)

**INVEST**: Independent ✓ | Negotiable ✓ | Valuable ✓ | Estimable ✓ | Small ✓ | Testable ✓

---

### US-03: Spacebar Jump
**As a** casual player (Casey),
**I want** Ghosty to fly upward when I press Spacebar,
**So that** I can control Ghosty and navigate through the gaps.

**Acceptance Criteria**:

*Scenario 1: Jump on keypress*
- **Given** the game is in the playing state
- **When** I press the Spacebar
- **Then** Ghosty receives an upward velocity impulse immediately
- **And** the jump sound effect plays once
- **And** gravity continues to apply after the impulse (Ghosty will descend again)

*Scenario 2: Rapid keypresses*
- **Given** the game is in the playing state
- **When** I press Spacebar multiple times in quick succession
- **Then** each press applies a fresh upward impulse
- **And** the jump sound plays for each press

*Scenario 3: No input outside playing state*
- **Given** the game is on the start screen or game over screen
- **When** I press Spacebar (except to start/restart as defined in US-01)
- **Then** no jump physics are applied

**INVEST**: Independent ✓ | Negotiable ✓ | Valuable ✓ | Estimable ✓ | Small ✓ | Testable ✓

---

## Epic 3: Obstacles & Collision

### US-04: Wall Scrolling & Spawning
**As a** casual player (Casey),
**I want** walls to scroll toward me at a steady pace with gaps I can fly through,
**So that** the game presents a continuous navigational challenge.

**Acceptance Criteria**:

*Scenario 1: Wall pair structure*
- **Given** the game is in the playing state
- **When** a wall pair spawns
- **Then** it consists of a top wall segment and a bottom wall segment
- **And** the gap between them is of equal, fixed size for that pair
- **And** the gap is positioned at a random height within the playable area

*Scenario 2: Wall movement*
- **Given** a wall pair exists on the canvas
- **When** each frame is rendered
- **Then** the wall pair moves leftward at the current scroll speed
- **And** when the wall pair fully exits the left edge, it is removed

*Scenario 3: Continuous spawning*
- **Given** the game is in the playing state
- **When** sufficient horizontal distance has passed since the last wall pair
- **Then** a new wall pair spawns off the right edge of the canvas

**INVEST**: Independent ✓ | Negotiable ✓ | Valuable ✓ | Estimable ✓ | Small ✓ | Testable ✓

---

### US-05: Collision Detection
**As a** casual player (Casey),
**I want** the game to end immediately when Ghosty hits a wall or the ground,
**So that** I understand the consequence of my actions and the game rules are enforced fairly.

**Acceptance Criteria**:

*Scenario 1: Wall collision*
- **Given** the game is in the playing state
- **When** Ghosty's bounding box overlaps with any wall segment (top or bottom)
- **Then** gameplay stops immediately
- **And** the game over sequence is triggered (see US-08)

*Scenario 2: Ground collision*
- **Given** the game is in the playing state
- **When** Ghosty's bounding box reaches the ground level
- **Then** gameplay stops immediately
- **And** the game over sequence is triggered

*Scenario 3: Successful gap passage*
- **Given** the game is in the playing state
- **When** Ghosty passes through a wall gap without touching either wall segment
- **Then** no collision is detected
- **And** gameplay continues normally

**INVEST**: Independent ✓ | Negotiable ✓ | Valuable ✓ | Estimable ✓ | Small ✓ | Testable ✓

---

## Epic 4: Scoring & Progression

### US-06: Score Tracking
**As a** casual player (Casey),
**I want** to see my score increase as I pass through walls,
**So that** I have a clear measure of how well I am doing.

**Acceptance Criteria**:

*Scenario 1: Score increment*
- **Given** the game is in the playing state
- **When** Ghosty fully passes the right edge of a wall pair
- **Then** the score increments by exactly 1

*Scenario 2: Score display*
- **Given** the game is in the playing state
- **Then** the current score is visible on the canvas at all times during play

*Scenario 3: Score resets*
- **Given** a game over has occurred and the player restarts
- **When** the new game begins
- **Then** the current score resets to 0

**INVEST**: Independent ✓ | Negotiable ✓ | Valuable ✓ | Estimable ✓ | Small ✓ | Testable ✓

---

### US-06b: Session High Score
**As a** returning player (Riley),
**I want** to see my best score for the current session,
**So that** I have a personal target to beat each run.

**Acceptance Criteria**:

*Scenario 1: High score initialisation*
- **Given** I open the game for the first time in this session
- **Then** the session high score starts at 0

*Scenario 2: High score update*
- **Given** a game over has occurred
- **When** my final score is greater than the current session high score
- **Then** the session high score updates to my final score

*Scenario 3: High score persistence within session*
- **Given** I restart the game after achieving a high score
- **When** the new game starts
- **Then** the session high score is retained from my previous best run

*Scenario 4: High score display*
- **Given** the game is in the playing state or on the game over screen
- **Then** the session high score is visible on screen alongside the current score

**INVEST**: Independent ✓ | Negotiable ✓ | Valuable ✓ | Estimable ✓ | Small ✓ | Testable ✓

---

### US-07: Progressive Difficulty
**As a** returning player (Riley),
**I want** the game to become harder as my score increases,
**So that** I am continually challenged and have a reason to keep improving.

**Acceptance Criteria**:

*Scenario 1: Difficulty increases with score*
- **Given** the game is in the playing state
- **When** my score reaches defined thresholds
- **Then** the wall scroll speed gradually increases
- **And** the gap size gradually decreases (within a minimum safe gap size)

*Scenario 2: Smooth progression*
- **Given** the difficulty is scaling
- **Then** the change is incremental and smooth — no sudden jumps in speed or gap size

*Scenario 3: Difficulty resets on restart*
- **Given** a game over has occurred and the player restarts
- **When** the new game begins
- **Then** scroll speed and gap size reset to their initial values

**INVEST**: Independent ✓ | Negotiable ✓ | Valuable ✓ | Estimable ✓ | Small ✓ | Testable ✓

---

## Epic 5: Audio

### US-09: Audio Feedback
**As a** casual player (Casey),
**I want** to hear sound effects when I jump and when I crash,
**So that** the game feels responsive and satisfying.

**Acceptance Criteria**:

*Scenario 1: Jump sound*
- **Given** the game is in the playing state
- **When** I press Spacebar
- **Then** the jump sound effect (`jump.wav`) plays immediately

*Scenario 2: Game over sound*
- **Given** the game is in the playing state
- **When** a collision triggers game over
- **Then** the game over sound effect (`game_over.wav`) plays once

*Scenario 3: Autoplay policy compliance*
- **Given** I have not yet interacted with the page
- **When** the page loads
- **Then** no audio plays automatically (audio is only triggered by user interaction)

**INVEST**: Independent ✓ | Negotiable ✓ | Valuable ✓ | Estimable ✓ | Small ✓ | Testable ✓

---

## Epic 6: Layout & Presentation

### US-10: Responsive Canvas
**As a** casual player (Casey),
**I want** the game to fill my browser window regardless of its size,
**So that** I can play comfortably on any screen without horizontal scrolling or dead space.

**Acceptance Criteria**:

*Scenario 1: Canvas fills viewport*
- **Given** I open the game on any desktop browser window
- **When** the page loads
- **Then** the game canvas fills the available viewport
- **And** there is no horizontal scrollbar

*Scenario 2: Window resize*
- **Given** the game is running
- **When** I resize the browser window
- **Then** the canvas adjusts to fill the new viewport dimensions
- **And** game elements scale proportionally

**INVEST**: Independent ✓ | Negotiable ✓ | Valuable ✓ | Estimable ✓ | Small ✓ | Testable ✓

---

## Epic 7: Engineering Quality

### US-11: Project README
**As a** developer/reviewer (Morgan),
**I want** to find a comprehensive README when I open the repository,
**So that** I can immediately understand the project, run it locally, and evaluate the engineering quality.

**Acceptance Criteria**:

*Scenario 1: README exists and is discoverable*
- **Given** I visit the GitHub repository
- **Then** a README.md is present at the root
- **And** it renders correctly on GitHub

*Scenario 2: README contents*
- **Given** I read the README
- **Then** I can find the live demo link and click through to a working deployment
- **And** I can find the tech stack with brief rationale for each choice
- **And** I can find architecture overview explaining game loop structure
- **And** I can find step-by-step local development instructions that work
- **And** I can find instructions for running tests and type checks
- **And** I can find a known limitations section

**INVEST**: Independent ✓ | Negotiable ✓ | Valuable ✓ | Estimable ✓ | Small ✓ | Testable ✓

---

### US-12: CI/CD Pipeline
**As a** developer/reviewer (Morgan),
**I want** the repository to have an automated CI/CD pipeline,
**So that** I can see the project follows professional engineering practices and the code is always in a deployable state.

**Acceptance Criteria**:

*Scenario 1: CI runs on push*
- **Given** a commit is pushed to the `main` branch
- **When** GitHub Actions is triggered
- **Then** the pipeline runs TypeScript type checking (`tsc --noEmit`)
- **And** runs all Vitest unit tests
- **And** runs a production build (`vite build`)
- **And** any failure in these steps marks the pipeline as failed

*Scenario 2: Automatic deployment*
- **Given** all CI steps pass on `main`
- **Then** the production build is automatically deployed to GitHub Pages
- **And** the live demo URL is accessible and up to date

*Scenario 3: Pipeline uses pinned versions*
- **Given** I inspect the GitHub Actions workflow file
- **Then** all actions use pinned versions (no `@latest` tags)

**INVEST**: Independent ✓ | Negotiable ✓ | Valuable ✓ | Estimable ✓ | Small ✓ | Testable ✓

---

## Story Summary

| Story ID | Title | Persona | Epic |
|---|---|---|---|
| US-01 | Start Screen | Casey | Game Screens & Flow |
| US-02 | Ghosty Gravity | Casey | Player Controls & Physics |
| US-03 | Spacebar Jump | Casey | Player Controls & Physics |
| US-04 | Wall Scrolling & Spawning | Casey | Obstacles & Collision |
| US-05 | Collision Detection | Casey | Obstacles & Collision |
| US-06 | Score Tracking | Casey | Scoring & Progression |
| US-06b | Session High Score | Riley | Scoring & Progression |
| US-07 | Progressive Difficulty | Riley | Scoring & Progression |
| US-08 | Game Over Screen | Casey | Game Screens & Flow |
| US-09 | Audio Feedback | Casey | Audio |
| US-10 | Responsive Canvas | Casey | Layout & Presentation |
| US-11 | Project README | Morgan | Engineering Quality |
| US-12 | CI/CD Pipeline | Morgan | Engineering Quality |

**Total**: 13 stories across 7 epics, 3 personas
