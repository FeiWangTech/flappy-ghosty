import { describe, it, expect } from 'vitest'
import fc from 'fast-check'
import { rectsOverlap, getGhostyBounds, checkCollision } from '../collision'
import { GHOSTY_HEIGHT, GHOSTY_HITBOX_FACTOR, GHOSTY_WIDTH, GROUND_HEIGHT } from '../../constants/config'

// ─── Unit Tests ───────────────────────────────────────────────────────────────

describe('rectsOverlap', () => {
  it('returns true for overlapping rects', () => {
    const a = { x: 0, y: 0, width: 50, height: 50 }
    const b = { x: 25, y: 25, width: 50, height: 50 }
    expect(rectsOverlap(a, b)).toBe(true)
  })

  it('returns false for non-overlapping rects (side by side)', () => {
    const a = { x: 0, y: 0, width: 50, height: 50 }
    const b = { x: 51, y: 0, width: 50, height: 50 }
    expect(rectsOverlap(a, b)).toBe(false)
  })

  it('returns false for rects touching only at edge (no overlap)', () => {
    const a = { x: 0, y: 0, width: 50, height: 50 }
    const b = { x: 50, y: 0, width: 50, height: 50 }
    expect(rectsOverlap(a, b)).toBe(false)
  })

  it('returns true when one rect is fully inside another', () => {
    const outer = { x: 0, y: 0, width: 100, height: 100 }
    const inner = { x: 25, y: 25, width: 10, height: 10 }
    expect(rectsOverlap(outer, inner)).toBe(true)
  })
})

describe('getGhostyBounds', () => {
  it('shrinks hitbox by hitbox factor', () => {
    const ghosty = { y: 100, velocityY: 0 }
    const bounds = getGhostyBounds(ghosty, 100, GHOSTY_WIDTH, GHOSTY_HEIGHT, GHOSTY_HITBOX_FACTOR)
    expect(bounds.width).toBeCloseTo(GHOSTY_WIDTH * GHOSTY_HITBOX_FACTOR)
    expect(bounds.height).toBeCloseTo(GHOSTY_HEIGHT * GHOSTY_HITBOX_FACTOR)
  })

  it('centers the hitbox within the sprite', () => {
    const ghosty = { y: 0, velocityY: 0 }
    const bounds = getGhostyBounds(ghosty, 0, 50, 40, 0.8)
    expect(bounds.x).toBeCloseTo((50 - 50 * 0.8) / 2)
    expect(bounds.y).toBeCloseTo((40 - 40 * 0.8) / 2)
  })
})

describe('checkCollision', () => {
  it('detects ground collision', () => {
    const ghosty = { y: 600 - GROUND_HEIGHT - GHOSTY_HEIGHT, velocityY: 0 }
    const result = checkCollision(ghosty, [], 600, GROUND_HEIGHT, 100, GHOSTY_WIDTH, GHOSTY_HEIGHT, GHOSTY_HITBOX_FACTOR)
    expect(result).toBe(true)
  })

  it('no collision when Ghosty is in the gap', () => {
    const wall = { x: 80, gapTop: 100, gapBottom: 300, width: 70, passed: false }
    const ghosty = { y: 180, velocityY: 0 } // inside the gap
    const result = checkCollision(ghosty, [wall], 600, GROUND_HEIGHT, 100, GHOSTY_WIDTH, GHOSTY_HEIGHT, GHOSTY_HITBOX_FACTOR)
    expect(result).toBe(false)
  })

  it('detects collision with top wall', () => {
    const wall = { x: 80, gapTop: 200, gapBottom: 400, width: 70, passed: false }
    const ghosty = { y: 10, velocityY: 0 } // well inside top wall
    const result = checkCollision(ghosty, [wall], 600, GROUND_HEIGHT, 100, GHOSTY_WIDTH, GHOSTY_HEIGHT, GHOSTY_HITBOX_FACTOR)
    expect(result).toBe(true)
  })
})

// ─── Property-Based Tests ────────────────────────────────────────────────────

describe('collision PBT', () => {
  it('rectsOverlap is symmetric', () => {
    fc.assert(
      fc.property(
        fc.record({ x: fc.float({ min: 0, max: 500 }), y: fc.float({ min: 0, max: 500 }), width: fc.float({ min: 1, max: 200 }), height: fc.float({ min: 1, max: 200 }) }),
        fc.record({ x: fc.float({ min: 0, max: 500 }), y: fc.float({ min: 0, max: 500 }), width: fc.float({ min: 1, max: 200 }), height: fc.float({ min: 1, max: 200 }) }),
        (a, b) => rectsOverlap(a, b) === rectsOverlap(b, a),
      ),
    )
  })

  it('rect always overlaps with itself', () => {
    fc.assert(
      fc.property(
        fc.record({ x: fc.float({ min: 0, max: 500 }), y: fc.float({ min: 0, max: 500 }), width: fc.float({ min: 1, max: 200 }), height: fc.float({ min: 1, max: 200 }) }),
        (rect) => rectsOverlap(rect, rect),
      ),
    )
  })
})
