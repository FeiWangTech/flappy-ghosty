import type { GhostyState } from '../types/types'

/**
 * Apply gravity for one frame.
 * Increases downward velocity by gravity * deltaTime.
 */
export function applyGravity(
  ghosty: GhostyState,
  deltaTime: number,
  gravity: number,
): GhostyState {
  return {
    ...ghosty,
    velocityY: ghosty.velocityY + gravity * deltaTime,
  }
}

/**
 * Apply an upward jump impulse.
 * Sets velocityY to jumpImpulse unconditionally (negative = upward).
 */
export function applyJump(ghosty: GhostyState, jumpImpulse: number): GhostyState {
  return { ...ghosty, velocityY: jumpImpulse }
}

/**
 * Move Ghosty vertically by current velocity * deltaTime.
 */
export function updateGhostyPosition(ghosty: GhostyState, deltaTime: number): GhostyState {
  return {
    ...ghosty,
    y: ghosty.y + ghosty.velocityY * deltaTime,
  }
}

/**
 * Clamp Ghosty to stay within canvas vertical bounds.
 * - Top boundary (y < 0): clamp to 0 and zero velocity.
 * - Bottom boundary: NOT handled here — ground collision triggers GAME_OVER.
 */
export function clampToBounds(ghosty: GhostyState, _canvasHeight: number): GhostyState {
  if (ghosty.y < 0) {
    return { y: 0, velocityY: 0 }
  }
  return ghosty
}

/**
 * Compute the initial Ghosty state for a new game.
 */
export function createInitialGhosty(canvasHeight: number): GhostyState {
  return {
    y: canvasHeight * 0.4,
    velocityY: 0,
  }
}
