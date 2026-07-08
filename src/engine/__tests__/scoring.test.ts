import { describe, it, expect } from 'vitest'
import fc from 'fast-check'
import { countPassedWalls, updateHighScore } from '../scoring'
import type { WallPair } from '../../types/types'

const makeWall = (passed: boolean): WallPair => ({
  x: 0, gapTop: 100, gapBottom: 300, width: 70, passed,
})

describe('countPassedWalls', () => {
  it('returns 0 for empty array', () => {
    expect(countPassedWalls([])).toBe(0)
  })

  it('counts only passed walls', () => {
    const walls = [makeWall(true), makeWall(false), makeWall(true)]
    expect(countPassedWalls(walls)).toBe(2)
  })

  it('returns 0 when no walls are passed', () => {
    expect(countPassedWalls([makeWall(false), makeWall(false)])).toBe(0)
  })
})

describe('updateHighScore', () => {
  it('returns new score when it exceeds high score', () => {
    expect(updateHighScore(5, 10)).toBe(10)
  })

  it('returns current high score when new score is lower', () => {
    expect(updateHighScore(10, 5)).toBe(10)
  })

  it('returns score when equal', () => {
    expect(updateHighScore(7, 7)).toBe(7)
  })
})

describe('scoring PBT', () => {
  it('high score never decreases', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: 1000 }),
        fc.integer({ min: 0, max: 1000 }),
        (current, next) => updateHighScore(current, next) >= current,
      ),
    )
  })

  it('high score is always >= both inputs', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: 1000 }),
        fc.integer({ min: 0, max: 1000 }),
        (a, b) => {
          const result = updateHighScore(a, b)
          return result >= a && result >= b
        },
      ),
    )
  })
})
