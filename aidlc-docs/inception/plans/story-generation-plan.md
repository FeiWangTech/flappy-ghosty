# Story Generation Plan — Flappy Kiro

## Execution Checklist

- [x] Step 1: Confirm story breakdown approach (answers collected below)
- [x] Step 2: Define personas
- [x] Step 3: Generate user stories with acceptance criteria
- [x] Step 4: Map personas to stories
- [x] Step 5: Validate INVEST criteria for all stories
- [x] Step 6: Write stories.md
- [x] Step 7: Write personas.md

---

## Planning Questions

Please fill in the `[Answer]:` tag for each question below.

---

### Question 1: Story Breakdown Approach
How should the user stories be organised?

A) **Feature-Based** — stories grouped by game feature (physics, scoring, audio, screens)

B) **User Journey-Based** — stories follow the player's journey from landing on the page to restarting after game over

C) **Hybrid** — epic-level stories by feature, with sub-stories following the player journey within each epic

D) Other (please describe after [Answer]: tag below)

[Answer]: C

---

### Question 2: Story Granularity
How detailed should each story be?

A) **Coarse** — one story per major feature (e.g., "As a player I can navigate Ghosty through walls")

B) **Medium** — one story per distinct interaction or screen (e.g., separate stories for start screen, jump mechanic, collision, game over)

C) **Fine** — one story per individual behaviour (e.g., separate stories for gravity, upward impulse, ground collision, wall collision)

D) Other (please describe after [Answer]: tag below)

[Answer]: B

---

### Question 3: Acceptance Criteria Format
What format should acceptance criteria use?

A) **Given/When/Then** (BDD-style) — structured and directly translatable to tests

B) **Bullet checklist** — plain English bullet points per story

C) Other (please describe after [Answer]: tag below)

[Answer]: A

---

### Question 4: Personas
Which player personas should be defined?

A) **Single persona** — "The Casual Player" (someone playing for fun in a browser)

B) **Two personas** — "The Casual Player" + "The Returning Player" (someone who has played before and is chasing a high score)

C) **Three personas** — add a "Developer/Reviewer" persona (someone evaluating the project technically, e.g., a recruiter or interviewer)

D) Other (please describe after [Answer]: tag below)

[Answer]: C

---

## Methodology

**Story format**:
```
As a [persona],
I want to [action],
So that [goal/value].

Acceptance Criteria:
[Based on answer to Question 3]
```

**INVEST compliance checklist** (applied to each story):
- Independent: story can be developed without depending on another story being complete
- Negotiable: story describes a goal, not an implementation
- Valuable: story delivers value to a persona
- Estimable: story is specific enough to estimate effort
- Small: story fits within a single development session or unit of work
- Testable: acceptance criteria are verifiable

**Story areas to cover** (derived from requirements FR-02 to FR-11):
1. Start screen experience
2. Ghosty movement (gravity + spacebar ascent)
3. Wall scrolling and spawning
4. Collision detection and game over trigger
5. Scoring (point award + display)
6. Session high score tracking
7. Progressive difficulty
8. Audio feedback (jump SFX, game over SFX)
9. Game over screen and restart
10. Responsive canvas / layout
