import { describe, it, expect } from 'vitest'
import fc from 'fast-check'
import {
  applyGravity,
  applyJump,
  updateGhostyPosition,
  clampToBounds,
  createInitialGhosty,
} from '../physics'
import { GRAVITY, JUMP_IMPULSE } from '../../constants/config'

// ─── Unit Tests ───────────────────────────────────────────────────────────────

describe('applyGravity', () => {
  it('increases velocityY by gravity * deltaTime', () => {
    const ghosty = { y: 100, velocityY: 0 }
    const result = applyGravity(ghosty, 1 / 60, GRAVITY)
    expect(result.velocityY).toBeCloseTo(GRAVITY / 60)
  })

  it('does not mutate the input', () => {
    const ghosty = { y: 100, velocityY: 0 }
    applyGravity(ghosty, 0.016, GRAVITY)
    expect(ghosty.velocityY).toBe(0)
  })
})

describe('applyJump', () => {
  it('sets velocityY to jumpImpulse regardless of current velocity', () => {
    const ghosty = { y: 100, velocityY: 500 }
    const result = applyJump(ghosty, JUMP_IMPULSE)
    expect(result.velocityY).toBe(JUMP_IMPULSE)
  })

  it('does not change y position', () => {
    const ghosty = { y: 200, velocityY: 0 }
    const result = applyJump(ghosty, JUMP_IMPULSE)
    expect(result.y).toBe(200)
  })
})

describe('updateGhostyPosition', () => {
  it('moves y by velocityY * deltaTime', () => {
    const ghosty = { y: 100, velocityY: 300 }
    const result = updateGhostyPosition(ghosty, 0.5)
    expect(result.y).toBeCloseTo(100 + 300 * 0.5)
  })

  it('moves upward when velocityY is negative', () => {
    const ghosty = { y: 200, velocityY: -400 }
    const result = updateGhostyPosition(ghosty, 0.1)
    expect(result.y).toBeLessThan(200)
  })
})

describe('clampToBounds', () => {
  it('clamps y to 0 and zeros velocity when above canvas', () => {
    const ghosty = { y: -20, velocityY: -300 }
    const result = clampToBounds(ghosty, 600)
    expect(result.y).toBe(0)
    expect(result.velocityY).toBe(0)
  })

  it('does not change y when within bounds', () => {
    const ghosty = { y: 100, velocityY: 200 }
    const result = clampToBounds(ghosty, 600)
    expect(result.y).toBe(100)
  })
})

describe('createInitialGhosty', () => {
  it('places Ghosty at 40% of canvas height', () => {
    const result = createInitialGhosty(600)
    expect(result.y).toBe(240)
    expect(result.velocityY).toBe(0)
  })
})

// ─── Property-Based Tests ────────────────────────────────────────────────────

describe('physics PBT', () => {
  it('gravity always increases velocityY', () => {
    fc.assert(
      fc.property(
        fc.record({ y: fc.float({ min: 0, max: 1000 }), velocityY: fc.float({ min: -1000, max: 1000 }) }),
        fc.float({ min: 0.001, max: 0.1 }),
        (ghosty, dt) => {
          const result = applyGravity(ghosty, dt, GRAVITY)
          return result.velocityY > ghosty.velocityY
        },
      ),
    )
  })

  it('jump always sets negative velocityY (upward)', () => {
    fc.assert(
      fc.property(
        fc.record({ y: fc.float({ min: 0, max: 1000 }), velocityY: fc.float({ min: -1000, max: 1000 }) }),
        (ghosty) => {
          const result = applyJump(ghosty, JUMP_IMPULSE)
          return result.velocityY < 0
        },
      ),
    )
  })

  it('clampToBounds always returns y >= 0', () => {
    fc.assert(
      fc.property(
        fc.record({ y: fc.float({ min: -500, max: 1000 }), velocityY: fc.float({ min: -1000, max: 1000 }) }),
        fc.float({ min: 100, max: 1200 }),
        (ghosty, canvasHeight) => {
          const result = clampToBounds(ghosty, canvasHeight)
          return result.y >= 0
        },
      ),
    )
  })

  it('position advances proportionally to deltaTime', () => {
    fc.assert(
      fc.property(
        fc.float({ min: 0, max: 1000 }), // y
        fc.float({ min: -500, max: 500 }), // velocityY
        fc.float({ min: 0.001, max: 0.1 }), // dt
        (y, velocityY, dt) => {
          const ghosty = { y, velocityY }
          const result = updateGhostyPosition(ghosty, dt)
          return Math.abs(result.y - (y + velocityY * dt)) < 0.001
        },
      ),
    )
  })
})
