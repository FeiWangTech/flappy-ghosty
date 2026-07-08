import type { WallPair } from '../types/types'

/**
 * Count walls that have their `passed` flag set to true.
 * Call after markPassedWalls() to count newly passed walls this frame.
 * (Diff against previous count to find newly scored walls.)
 */
export function countPassedWalls(walls: WallPair[]): number {
  return walls.filter((w) => w.passed).length
}

/**
 * Return the updated high score.
 * High score is the maximum of the current high score and the new score.
 */
export function updateHighScore(currentHighScore: number, newScore: number): number {
  return Math.max(currentHighScore, newScore)
}
