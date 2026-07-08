import { describe, it, expect } from 'vitest'
import {
  spawnWall,
  updateWalls,
  removeOffscreenWalls,
  shouldSpawnWall,
  markPassedWalls,
} from '../walls'
import {
  GROUND_HEIGHT,
  MIN_GAP_SIZE,
  WALL_GAP_MARGIN,
  WALL_SPACING,
  WALL_WIDTH,
} from '../../constants/config'

const CANVAS_W = 480
const CANVAS_H = 640
const GAP = 180

describe('spawnWall', () => {
  it('spawns at right edge of canvas', () => {
    const wall = spawnWall(CANVAS_W, CANVAS_H, GAP, WALL_WIDTH, GROUND_HEIGHT, WALL_GAP_MARGIN)
    expect(wall.x).toBe(CANVAS_W)
  })

  it('gap is the correct size', () => {
    const wall = spawnWall(CANVAS_W, CANVAS_H, GAP, WALL_WIDTH, GROUND_HEIGHT, WALL_GAP_MARGIN)
    expect(wall.gapBottom - wall.gapTop).toBeCloseTo(GAP)
  })

  it('gapTop respects top margin', () => {
    for (let i = 0; i < 20; i++) {
      const wall = spawnWall(CANVAS_W, CANVAS_H, GAP, WALL_WIDTH, GROUND_HEIGHT, WALL_GAP_MARGIN)
      expect(wall.gapTop).toBeGreaterThanOrEqual(WALL_GAP_MARGIN)
    }
  })

  it('gapBottom respects bottom margin above ground', () => {
    for (let i = 0; i < 20; i++) {
      const wall = spawnWall(CANVAS_W, CANVAS_H, MIN_GAP_SIZE, WALL_WIDTH, GROUND_HEIGHT, WALL_GAP_MARGIN)
      expect(wall.gapBottom).toBeLessThanOrEqual(CANVAS_H - GROUND_HEIGHT - WALL_GAP_MARGIN)
    }
  })

  it('wall starts as not passed', () => {
    const wall = spawnWall(CANVAS_W, CANVAS_H, GAP, WALL_WIDTH, GROUND_HEIGHT, WALL_GAP_MARGIN)
    expect(wall.passed).toBe(false)
  })
})

describe('updateWalls', () => {
  it('moves walls left by scrollSpeed * deltaTime', () => {
    const walls = [{ x: 400, gapTop: 100, gapBottom: 300, width: 70, passed: false }]
    const result = updateWalls(walls, 200, 0.5)
    expect(result[0]?.x).toBeCloseTo(400 - 200 * 0.5)
  })

  it('does not mutate original walls', () => {
    const walls = [{ x: 400, gapTop: 100, gapBottom: 300, width: 70, passed: false }]
    updateWalls(walls, 200, 0.5)
    expect(walls[0]?.x).toBe(400)
  })

  it('handles empty array', () => {
    expect(updateWalls([], 200, 0.5)).toEqual([])
  })
})

describe('removeOffscreenWalls', () => {
  it('removes walls fully off-screen left', () => {
    const walls = [
      { x: -100, gapTop: 100, gapBottom: 300, width: 70, passed: false },
      { x: 200, gapTop: 100, gapBottom: 300, width: 70, passed: false },
    ]
    const result = removeOffscreenWalls(walls)
    expect(result).toHaveLength(1)
    expect(result[0]?.x).toBe(200)
  })

  it('keeps walls partially on screen', () => {
    const walls = [{ x: -30, gapTop: 100, gapBottom: 300, width: 70, passed: false }]
    expect(removeOffscreenWalls(walls)).toHaveLength(1)
  })

  it('handles empty array', () => {
    expect(removeOffscreenWalls([])).toEqual([])
  })
})

describe('shouldSpawnWall', () => {
  it('returns true when no walls exist', () => {
    expect(shouldSpawnWall([], CANVAS_W, WALL_SPACING)).toBe(true)
  })

  it('returns false when rightmost wall is close to right edge', () => {
    const walls = [{ x: CANVAS_W - 100, gapTop: 100, gapBottom: 300, width: 70, passed: false }]
    expect(shouldSpawnWall(walls, CANVAS_W, WALL_SPACING)).toBe(false)
  })

  it('returns true when rightmost wall has scrolled far enough', () => {
    const walls = [{ x: 50, gapTop: 100, gapBottom: 300, width: 70, passed: false }]
    expect(shouldSpawnWall(walls, CANVAS_W, WALL_SPACING)).toBe(true)
  })
})

describe('markPassedWalls', () => {
  it('marks wall as passed when ghosty x clears wall', () => {
    const walls = [{ x: 50, gapTop: 100, gapBottom: 300, width: 70, passed: false }]
    const result = markPassedWalls(walls, 50 + 70 + 1)
    expect(result[0]?.passed).toBe(true)
  })

  it('does not mark wall when ghosty has not cleared it', () => {
    const walls = [{ x: 200, gapTop: 100, gapBottom: 300, width: 70, passed: false }]
    const result = markPassedWalls(walls, 100)
    expect(result[0]?.passed).toBe(false)
  })

  it('does not re-mark already passed walls', () => {
    const walls = [{ x: 50, gapTop: 100, gapBottom: 300, width: 70, passed: true }]
    const result = markPassedWalls(walls, 200)
    expect(result[0]?.passed).toBe(true)
  })

  it('handles empty array', () => {
    expect(markPassedWalls([], 100)).toEqual([])
  })
})
