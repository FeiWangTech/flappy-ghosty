# Flappy Kiro - Requirements Verification Questions

Please answer each question by filling in the letter choice after the `[Answer]:` tag.
If none of the options match your needs, choose the last option (Other/X) and describe your preference.
Let me know when you're done.

---

## Question 1: Target Platform
Where should Flappy Kiro run?

A) Browser-based web game (HTML/CSS/JavaScript — no install required)

B) Desktop application (Electron or native app)

C) Mobile app (iOS / Android)

D) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 2: Technology Stack
What technology should be used to build the game?

A) Vanilla JavaScript + HTML5 Canvas (no framework, lightweight)

B) A JavaScript game framework (e.g., Phaser.js)

C) TypeScript + HTML5 Canvas

D) React or another UI framework with Canvas/WebGL

E) Other (please describe after [Answer]: tag below)

[Answer]: can i use React

---

## Question 3: Visual Style
What visual style should the game use?

A) Use the provided `ghosty.png` sprite as-is, with simple colored rectangles for walls and background

B) Use the provided `ghosty.png` sprite, with styled walls and a themed background (e.g., dark/spooky)

C) Pixel art style matching a ghost/haunted theme throughout

D) Other (please describe after [Answer]: tag below)

[Answer]: B

---

## Question 4: Difficulty & Gameplay Progression
How should the game difficulty behave over time?

A) Fixed difficulty — wall gap size and scroll speed stay constant throughout

B) Progressive difficulty — game gradually speeds up and/or gap size shrinks as score increases

C) Level-based difficulty — distinct difficulty tiers unlocked at score milestones

D) Other (please describe after [Answer]: tag below)

[Answer]: B

---

## Question 5: Scoring & High Score
How should scoring and high scores be handled?

A) Display current score only; no persistence between sessions

B) Display current score and track a high score for the current session only (resets on page refresh)

C) Display current score and persist high score across sessions (localStorage)

D) Other (please describe after [Answer]: tag below)

[Answer]: B

---

## Question 6: Audio
How should the game audio work?

A) Use the provided audio files (`jump.wav`, `game_over.wav`) as-is for sound effects

B) Use the provided audio files and add background music (not provided — would need to be sourced or omitted)

C) No audio

D) Other (please describe after [Answer]: tag below)

[Answer]: B

---

## Question 7: Game Start & Restart
How should the game start and restart work?

A) Game starts immediately on page load; pressing spacebar restarts after game over

B) Show a start screen first; then press spacebar to begin; spacebar to restart after game over

C) Show a start screen and a separate game-over screen with restart button

D) Other (please describe after [Answer]: tag below)

[Answer]: C

---

## Question 8: Responsive Layout
How should the game canvas size behave?

A) Fixed canvas size (e.g., 480x640 or similar portrait resolution)

B) Scales to fill the browser window while maintaining aspect ratio

C) Fully responsive — fills available viewport

D) Other (please describe after [Answer]: tag below)

[Answer]: C

---

## Question 9: Security Extensions
Should security extension rules be enforced for this project?

A) Yes — enforce all SECURITY rules as blocking constraints (recommended for production-grade applications)

B) No — skip all SECURITY rules (suitable for PoCs, prototypes, and experimental projects)

X) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 10: Resiliency Extensions
Should the resiliency baseline be applied to this project?

**What this extension is.** Enabling it applies a set of **directional, design-time best practices** for building resilient systems, derived from the **AWS Well-Architected Framework (Reliability Pillar)**. It steers requirements, design, and code toward fault tolerance, high availability, observability, and recoverability.

**What this extension is NOT.** It does **not** make your workload production-ready, nor does it certify any availability, RTO, or RPO target. It is a starting point — not a substitute for a formal AWS Well-Architected Review.

A) Yes — apply the resiliency baseline as directional best practices and design-time guidance

B) No — skip the resiliency baseline (suitable for PoCs, prototypes, and experimental projects)

X) Other (please describe after [Answer]: tag below)

[Answer]: B

---

## Question 11: Property-Based Testing Extension
Should property-based testing (PBT) rules be enforced for this project?

A) Yes — enforce all PBT rules as blocking constraints (recommended for projects with business logic, data transformations, or stateful components)

B) Partial — enforce PBT rules only for pure functions and serialization round-trips

C) No — skip all PBT rules (suitable for simple projects or UI-only work with no significant business logic)

X) Other (please describe after [Answer]: tag below)

[Answer]: B
