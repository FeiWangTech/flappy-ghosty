# Code Summary — Unit 1: Game Engine

## Files Created

| File | Purpose |
|---|---|
| `src/engine/physics.ts` | Gravity, jump impulse, position update, bounds clamping |
| `src/engine/walls.ts` | Wall spawn, scroll, removal, pass detection |
| `src/engine/collision.ts` | AABB collision detection (Ghosty vs walls, ground) |
| `src/engine/scoring.ts` | Score counting, high score update |
| `src/engine/difficulty.ts` | Progressive difficulty scaling via lerp |
| `src/renderer/renderer.ts` | Pure canvas draw functions (background, walls, Ghosty, HUD) |
| `src/engine/__tests__/physics.test.ts` | Unit tests + 4 PBT properties |
| `src/engine/__tests__/collision.test.ts` | Unit tests + 2 PBT properties (symmetry, self-overlap) |
| `src/engine/__tests__/difficulty.test.ts` | Unit tests + 4 PBT properties (bounds, monotonicity) |
| `src/engine/__tests__/scoring.test.ts` | Unit tests + 2 PBT properties |
| `src/engine/__tests__/walls.test.ts` | Unit tests (spawn bounds, movement, removal, scoring) |

## Test Coverage

| Module | Unit Tests | PBT Properties |
|---|---|---|
| physics.ts | 7 | 4 |
| collision.ts | 5 | 2 |
| difficulty.ts | 5 | 4 |
| scoring.ts | 4 | 2 |
| walls.ts | 11 | 0 |
| **Total** | **32** | **12** |

## Security Compliance

| Rule | Status |
|---|---|
| SECURITY-10 | ✅ N/A — no new dependencies |
| SECURITY-15 | ✅ All functions handle edge cases; no throws on valid inputs |
| All others | N/A — pure functions, no I/O |

## Stories Implemented

| Story | Status |
|---|---|
| US-02: Ghosty Gravity | ✅ `physics.ts` |
| US-03: Spacebar Jump | ✅ `physics.ts` (applyJump) |
| US-04: Wall Scrolling & Spawning | ✅ `walls.ts` |
| US-05: Collision Detection | ✅ `collision.ts` |
| US-06: Score Tracking | ✅ `scoring.ts` |
| US-06b: Session High Score | ✅ `scoring.ts` (updateHighScore) |
| US-07: Progressive Difficulty | ✅ `difficulty.ts` |
