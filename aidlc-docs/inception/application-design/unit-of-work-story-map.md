# Flappy Kiro — Unit of Work Story Map

## Story-to-Unit Mapping

| Story ID | Story Title | Unit | Rationale |
|---|---|---|---|
| US-01 | Start Screen | Unit 2: React UI | React component — `StartScreen.tsx` |
| US-02 | Ghosty Gravity | Unit 1: Game Engine | Pure physics functions — `physics.ts` |
| US-03 | Spacebar Jump | Unit 1: Game Engine | Jump impulse in `physics.ts`; keydown wiring in Unit 2's `App.tsx` |
| US-04 | Wall Scrolling & Spawning | Unit 1: Game Engine | `walls.ts` pure functions |
| US-05 | Collision Detection | Unit 1: Game Engine | `collision.ts` AABB logic |
| US-06 | Score Tracking | Unit 1: Game Engine | `scoring.ts` pure functions; display in Unit 2's HUD |
| US-06b | Session High Score | Unit 1 + Unit 2 | Logic in `scoring.ts` (Unit 1); display in `GameCanvas` + `GameOverScreen` (Unit 2) |
| US-07 | Progressive Difficulty | Unit 1: Game Engine | `difficulty.ts` scaling functions |
| US-08 | Game Over Screen | Unit 2: React UI | `GameOverScreen.tsx` component + restart wiring |
| US-09 | Audio Feedback | Unit 2: React UI | `useAudio.ts` hook |
| US-10 | Responsive Canvas | Unit 2: React UI | `useResponsiveCanvas.ts` hook |
| US-11 | Project README | Unit 3: Engineering Infrastructure | `README.md` at workspace root |
| US-12 | CI/CD Pipeline | Unit 3: Engineering Infrastructure | `.github/workflows/ci.yml` |

## Coverage Validation

- **Unit 3**: US-11, US-12 (2 stories) ✅
- **Unit 1**: US-02, US-03 (partial), US-04, US-05, US-06, US-06b (partial), US-07 (6.5 stories) ✅
- **Unit 2**: US-01, US-03 (partial), US-06b (partial), US-08, US-09, US-10 (5.5 stories) ✅
- **Total**: 13 stories — all assigned ✅

## Acceptance Criteria Traceability

| Unit | Key Acceptance Criteria to verify at unit completion |
|---|---|
| Unit 3 | CI pipeline passes (typecheck + test + build); GitHub Pages live; README complete with demo link |
| Unit 1 | All engine unit tests pass; PBT tests for physics/collision pass; `tsc --noEmit` clean |
| Unit 2 | Game playable end-to-end in browser; all 3 screens work; audio plays; canvas is responsive |
