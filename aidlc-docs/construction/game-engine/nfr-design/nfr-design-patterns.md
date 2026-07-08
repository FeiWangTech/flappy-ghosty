# NFR Design — Unit 1: Game Engine

## Pure Function Pattern

All engine modules follow this pattern — no exceptions:

```typescript
// CORRECT: pure function
export function applyGravity(ghosty: GhostyState, dt: number, gravity: number): GhostyState {
  return { ...ghosty, velocityY: ghosty.velocityY + gravity * dt }
}

// WRONG: mutation
export function applyGravity(ghosty: GhostyState, dt: number): void {
  ghosty.velocityY += GRAVITY * dt  // ❌ mutates input
}
```

Return new objects; never mutate inputs. This enables:
- Easy unit testing (no setup/teardown)
- Property-based testing with arbitrary inputs
- Predictable state transitions in the reducer

## Performance Pattern: Avoid Allocation in Hot Path

Wall array operations use `filter` and `map` — these allocate. For a small wall array (~3–5 items), this is acceptable. If profiling shows GC pressure, replace with object pooling (future optimization).

## Property-Based Test Patterns (fast-check)

### Physics invariants
```typescript
import fc from 'fast-check'

// Property: gravity always increases downward velocity
fc.assert(fc.property(
  fc.record({ y: fc.float(), velocityY: fc.float() }),
  fc.float({ min: 0.001, max: 0.1 }),  // deltaTime
  (ghosty, dt) => {
    const result = applyGravity(ghosty, dt, GRAVITY)
    return result.velocityY > ghosty.velocityY
  }
))

// Property: position after clamp never below 0
fc.assert(fc.property(
  fc.record({ y: fc.float({ min: -1000, max: 1000 }), velocityY: fc.float() }),
  fc.float({ min: 100, max: 800 }),  // canvasHeight
  (ghosty, canvasHeight) => {
    const result = clampToBounds(ghosty, canvasHeight)
    return result.y >= 0
  }
))
```

### Collision symmetry
```typescript
// Property: AABB overlap is symmetric
fc.assert(fc.property(
  fc.record({ x: fc.float(), y: fc.float(), width: fc.float({min:1}), height: fc.float({min:1}) }),
  fc.record({ x: fc.float(), y: fc.float(), width: fc.float({min:1}), height: fc.float({min:1}) }),
  (a, b) => rectsOverlap(a, b) === rectsOverlap(b, a)
))
```

### Difficulty bounds
```typescript
// Property: scroll speed always within [INITIAL, MAX]
fc.assert(fc.property(
  fc.integer({ min: 0, max: 1000 }),  // score
  (score) => {
    const { scrollSpeed, gapSize } = getDifficulty(score, config)
    return scrollSpeed >= INITIAL_SCROLL_SPEED &&
           scrollSpeed <= MAX_SCROLL_SPEED &&
           gapSize >= MIN_GAP_SIZE &&
           gapSize <= INITIAL_GAP_SIZE
  }
))
```

## Error Handling Design

Engine functions assume valid inputs (enforced by TypeScript types). For defensive safety:
- `deltaTime` is clamped before entering engine (in `useGameLoop`, not engine)
- `canvasWidth`/`canvasHeight` must be > 0 (enforced by `useResponsiveCanvas`)
- Wall array may be empty — all functions handle empty arrays gracefully
