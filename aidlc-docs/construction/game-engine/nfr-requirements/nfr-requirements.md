# NFR Requirements — Unit 1: Game Engine

## Performance Requirements

| Requirement | Target | Rationale |
|---|---|---|
| Physics update time per frame | < 1ms | Must complete well within the 16.7ms frame budget |
| All engine functions combined | < 2ms per frame | Leave rendering budget for Unit 2 |
| No heap allocations in hot path | Zero GC pressure | Avoid GC pauses that cause frame drops |

**Hot path**: `applyGravity` + `updateGhostyPosition` + `updateWalls` + `checkCollision` called 60x/second.

## Testability Requirements (PBT Extension — Partial)

All engine modules MUST be pure functions to enable property-based testing:
- No global state, no side effects
- Same inputs always produce same outputs

**Property-based tests (fast-check) MUST cover:**

| Module | Properties to test |
|---|---|
| `physics.ts` | Gravity always increases velocityY; jump always sets negative velocityY; y never goes below 0 after clamp; position advances proportionally to deltaTime |
| `collision.ts` | Non-overlapping rects never return true; fully overlapping rects always return true; AABB symmetry |
| `difficulty.ts` | scrollSpeed monotonically non-decreasing with score; gapSize monotonically non-increasing; both stay within bounds for all valid scores |
| `scoring.ts` | High score never decreases; score never goes below 0 |

**Unit tests MUST cover:**

| Module | Scenarios |
|---|---|
| `walls.ts` | Spawn with valid gap bounds; removal of offscreen walls; pass detection timing |
| All modules | Edge cases: score=0, score=MAX, deltaTime=0, deltaTime=MAX_DELTA |

## Security Requirements

| Rule | Assessment |
|---|---|
| SECURITY-10 | N/A — no additional dependencies beyond Unit 3 scaffold |
| SECURITY-15 | Engine functions must not throw on valid inputs; edge cases handled gracefully |
| All others | N/A — pure functions, no I/O, no network, no DOM |
