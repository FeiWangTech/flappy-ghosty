import type { WallPair } from '../types/types'

/**
 * Spawn a new wall pair at the right edge of the canvas.
 * Gap position is randomised within safe margins.
 */
export function spawnWall(
  canvasWidth: number,
  canvasHeight: number,
  gapSize: number,
  wallWidth: number,
  groundHeight: number,
  wallGapMargin: number,
): WallPair {
  const minGapTop = wallGapMargin
  const maxGapTop = canvasHeight - groundHeight - gapSize - wallGapMargin
  // Clamp to ensure valid range even at extreme canvas sizes
  const safeMax = Math.max(minGapTop + 1, maxGapTop)
  const gapTop = minGapTop + Math.random() * (safeMax - minGapTop)

  return {
    x: canvasWidth,
    gapTop,
    gapBottom: gapTop + gapSize,
    width: wallWidth,
    passed: false,
  }
}

/**
 * Move all walls leftward by scrollSpeed * deltaTime.
 */
export function updateWalls(
  walls: WallPair[],
  scrollSpeed: number,
  deltaTime: number,
): WallPair[] {
  return walls.map((wall) => ({
    ...wall,
    x: wall.x - scrollSpeed * deltaTime,
  }))
}

/**
 * Remove wall pairs that have fully exited the left edge of the canvas.
 */
export function removeOffscreenWalls(walls: WallPair[]): WallPair[] {
  return walls.filter((wall) => wall.x + wall.width >= 0)
}

/**
 * Return true when a new wall pair should be spawned.
 * Spawns when the rightmost wall has scrolled far enough left.
 */
export function shouldSpawnWall(
  walls: WallPair[],
  canvasWidth: number,
  wallSpacing: number,
): boolean {
  if (walls.length === 0) return true
  const rightmostX = Math.max(...walls.map((w) => w.x))
  return rightmostX < canvasWidth - wallSpacing
}

/**
 * Mark walls as passed when Ghosty's x position has cleared them.
 * Returns a new array with updated `passed` flags.
 */
export function markPassedWalls(walls: WallPair[], ghostyX: number): WallPair[] {
  return walls.map((wall) => {
    if (!wall.passed && ghostyX > wall.x + wall.width) {
      return { ...wall, passed: true }
    }
    return wall
  })
}
