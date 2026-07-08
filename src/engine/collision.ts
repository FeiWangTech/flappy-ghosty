import type { GhostyState, Rect, WallPair } from '../types/types'

/**
 * Compute Ghosty's AABB hitbox, shrunk by hitboxFactor for forgiving gameplay.
 */
export function getGhostyBounds(
  ghosty: GhostyState,
  ghostyX: number,
  spriteWidth: number,
  spriteHeight: number,
  hitboxFactor: number,
): Rect {
  const hitboxW = spriteWidth * hitboxFactor
  const hitboxH = spriteHeight * hitboxFactor
  return {
    x: ghostyX + (spriteWidth - hitboxW) / 2,
    y: ghosty.y + (spriteHeight - hitboxH) / 2,
    width: hitboxW,
    height: hitboxH,
  }
}

/**
 * Compute bounding rects for the top and bottom segments of a wall pair.
 */
export function getWallBounds(
  wall: WallPair,
  canvasHeight: number,
): { top: Rect; bottom: Rect } {
  return {
    top: {
      x: wall.x,
      y: 0,
      width: wall.width,
      height: wall.gapTop,
    },
    bottom: {
      x: wall.x,
      y: wall.gapBottom,
      width: wall.width,
      height: canvasHeight - wall.gapBottom,
    },
  }
}

/**
 * Pure AABB overlap test.
 * Returns true if rect a and rect b overlap.
 */
export function rectsOverlap(a: Rect, b: Rect): boolean {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  )
}

/**
 * Check whether Ghosty has collided with any wall or the ground.
 * Returns true if a collision is detected.
 */
export function checkCollision(
  ghosty: GhostyState,
  walls: WallPair[],
  canvasHeight: number,
  groundHeight: number,
  ghostyX: number,
  spriteWidth: number,
  spriteHeight: number,
  hitboxFactor: number,
): boolean {
  const ghostyBounds = getGhostyBounds(ghosty, ghostyX, spriteWidth, spriteHeight, hitboxFactor)

  // Ground collision
  if (ghostyBounds.y + ghostyBounds.height >= canvasHeight - groundHeight) {
    return true
  }

  // Wall collision
  for (const wall of walls) {
    // Only test walls that are on screen
    if (wall.x + wall.width < 0) continue

    const { top, bottom } = getWallBounds(wall, canvasHeight)
    if (rectsOverlap(ghostyBounds, top) || rectsOverlap(ghostyBounds, bottom)) {
      return true
    }
  }

  return false
}
