import type { DifficultyState } from '../types/types'

/**
 * Linear interpolation between two values.
 */
export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t
}

/**
 * Clamp a value between min and max (inclusive).
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

/**
 * Compute current difficulty parameters based on score.
 *
 * t = clamp(score / maxDifficultyScore, 0, 1)
 * - scrollSpeed: lerp from initialScrollSpeed to maxScrollSpeed
 * - gapSize: lerp from initialGapSize down to minGapSize
 */
export function getDifficulty(
  score: number,
  initialScrollSpeed: number,
  maxScrollSpeed: number,
  initialGapSize: number,
  minGapSize: number,
  maxDifficultyScore: number,
): DifficultyState {
  const t = clamp(score / maxDifficultyScore, 0, 1)
  return {
    scrollSpeed: lerp(initialScrollSpeed, maxScrollSpeed, t),
    gapSize: lerp(initialGapSize, minGapSize, t),
  }
}
