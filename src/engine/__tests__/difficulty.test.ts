import { describe, it, expect } from 'vitest'
import fc from 'fast-check'
import { getDifficulty, lerp, clamp } from '../difficulty'
import {
  INITIAL_SCROLL_SPEED,
  MAX_SCROLL_SPEED,
  INITIAL_GAP_SIZE,
  MIN_GAP_SIZE,
  MAX_DIFFICULTY_SCORE,
} from '../../constants/config'

const difficultyArgs = [
  INITIAL_SCROLL_SPEED,
  MAX_SCROLL_SPEED,
  INITIAL_GAP_SIZE,
  MIN_GAP_SIZE,
  MAX_DIFFICULTY_SCORE,
] as const

describe('lerp', () => {
  it('returns start when t=0', () => expect(lerp(10, 20, 0)).toBe(10))
  it('returns end when t=1', () => expect(lerp(10, 20, 1)).toBe(20))
  it('returns midpoint when t=0.5', () => expect(lerp(0, 100, 0.5)).toBe(50))
})

describe('clamp', () => {
  it('clamps below min', () => expect(clamp(-5, 0, 10)).toBe(0))
  it('clamps above max', () => expect(clamp(15, 0, 10)).toBe(10))
  it('passes through values within range', () => expect(clamp(5, 0, 10)).toBe(5))
})

describe('getDifficulty', () => {
  it('returns initial values at score 0', () => {
    const result = getDifficulty(0, ...difficultyArgs)
    expect(result.scrollSpeed).toBe(INITIAL_SCROLL_SPEED)
    expect(result.gapSize).toBe(INITIAL_GAP_SIZE)
  })

  it('returns max difficulty at or above MAX_DIFFICULTY_SCORE', () => {
    const result = getDifficulty(MAX_DIFFICULTY_SCORE, ...difficultyArgs)
    expect(result.scrollSpeed).toBe(MAX_SCROLL_SPEED)
    expect(result.gapSize).toBe(MIN_GAP_SIZE)
  })

  it('caps at max difficulty beyond MAX_DIFFICULTY_SCORE', () => {
    const result = getDifficulty(MAX_DIFFICULTY_SCORE + 100, ...difficultyArgs)
    expect(result.scrollSpeed).toBe(MAX_SCROLL_SPEED)
    expect(result.gapSize).toBe(MIN_GAP_SIZE)
  })
})

// ─── Property-Based Tests ────────────────────────────────────────────────────

describe('difficulty PBT', () => {
  it('scrollSpeed is always within [INITIAL, MAX] bounds', () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: 1000 }), (score) => {
        const { scrollSpeed } = getDifficulty(score, ...difficultyArgs)
        return scrollSpeed >= INITIAL_SCROLL_SPEED && scrollSpeed <= MAX_SCROLL_SPEED
      }),
    )
  })

  it('gapSize is always within [MIN, INITIAL] bounds', () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: 1000 }), (score) => {
        const { gapSize } = getDifficulty(score, ...difficultyArgs)
        return gapSize >= MIN_GAP_SIZE && gapSize <= INITIAL_GAP_SIZE
      }),
    )
  })

  it('scrollSpeed is monotonically non-decreasing with score', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: 500 }),
        fc.integer({ min: 0, max: 500 }),
        (a, b) => {
          const low = Math.min(a, b)
          const high = Math.max(a, b)
          const r1 = getDifficulty(low, ...difficultyArgs)
          const r2 = getDifficulty(high, ...difficultyArgs)
          return r2.scrollSpeed >= r1.scrollSpeed
        },
      ),
    )
  })

  it('gapSize is monotonically non-increasing with score', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: 500 }),
        fc.integer({ min: 0, max: 500 }),
        (a, b) => {
          const low = Math.min(a, b)
          const high = Math.max(a, b)
          const r1 = getDifficulty(low, ...difficultyArgs)
          const r2 = getDifficulty(high, ...difficultyArgs)
          return r2.gapSize <= r1.gapSize
        },
      ),
    )
  })
})
