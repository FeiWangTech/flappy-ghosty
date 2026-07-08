import type { GameAssets, GameState } from '../types/types'
import {
  BG_COLOR_BOTTOM,
  BG_COLOR_TOP,
  GHOSTY_HEIGHT,
  GHOSTY_WIDTH,
  GHOSTY_X_FRACTION,
  GROUND_COLOR,
  GROUND_HEIGHT,
  GROUND_STRIPE_COLOR,
  SCORE_COLOR,
  SCORE_FONT,
  WALL_COLOR,
  WALL_STROKE_COLOR,
} from '../constants/config'

/**
 * Clear the entire canvas.
 */
export function clearCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
): void {
  ctx.clearRect(0, 0, width, height)
}

/**
 * Draw spooky dark gradient background.
 */
export function drawBackground(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
): void {
  const gradient = ctx.createLinearGradient(0, 0, 0, height)
  gradient.addColorStop(0, BG_COLOR_TOP)
  gradient.addColorStop(1, BG_COLOR_BOTTOM)
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, width, height)
}

/**
 * Draw the ground strip at the bottom of the canvas.
 */
export function drawGround(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
): void {
  const groundY = height - GROUND_HEIGHT
  ctx.fillStyle = GROUND_COLOR
  ctx.fillRect(0, groundY, width, GROUND_HEIGHT)
  // Top stripe accent
  ctx.fillStyle = GROUND_STRIPE_COLOR
  ctx.fillRect(0, groundY, width, 3)
}

/**
 * Draw all active wall pairs.
 */
export function drawWalls(ctx: CanvasRenderingContext2D, state: GameState): void {
  const { walls, canvasHeight } = state

  for (const wall of walls) {
    // Top wall segment
    ctx.fillStyle = WALL_COLOR
    ctx.fillRect(wall.x, 0, wall.width, wall.gapTop)
    ctx.strokeStyle = WALL_STROKE_COLOR
    ctx.lineWidth = 2
    ctx.strokeRect(wall.x, 0, wall.width, wall.gapTop)

    // Bottom wall segment
    const bottomHeight = canvasHeight - wall.gapBottom
    ctx.fillStyle = WALL_COLOR
    ctx.fillRect(wall.x, wall.gapBottom, wall.width, bottomHeight)
    ctx.strokeStyle = WALL_STROKE_COLOR
    ctx.lineWidth = 2
    ctx.strokeRect(wall.x, wall.gapBottom, wall.width, bottomHeight)
  }
}

/**
 * Draw Ghosty sprite (or fallback rectangle if image not loaded).
 */
export function drawGhosty(
  ctx: CanvasRenderingContext2D,
  state: GameState,
  assets: GameAssets,
): void {
  const ghostyX = state.canvasWidth * GHOSTY_X_FRACTION
  const { y } = state.ghosty

  if (assets.ghostyImage?.complete && assets.ghostyImage.naturalWidth > 0) {
    ctx.drawImage(assets.ghostyImage, ghostyX, y, GHOSTY_WIDTH, GHOSTY_HEIGHT)
  } else {
    // Fallback: draw a white rectangle if sprite not loaded
    ctx.fillStyle = '#e2d9f3'
    ctx.fillRect(ghostyX, y, GHOSTY_WIDTH, GHOSTY_HEIGHT)
  }
}

/**
 * Draw score HUD (current score + high score).
 */
export function drawHUD(
  ctx: CanvasRenderingContext2D,
  score: number,
  highScore: number,
  canvasWidth: number,
): void {
  ctx.fillStyle = SCORE_COLOR
  ctx.font = SCORE_FONT
  ctx.textAlign = 'center'
  ctx.fillText(`${score}`, canvasWidth / 2, 48)

  ctx.font = 'bold 16px "Courier New", monospace'
  ctx.fillText(`BEST: ${highScore}`, canvasWidth / 2, 70)
}

/**
 * Master render function — draws a complete frame.
 * Call once per rAF tick with the current game state.
 */
export function renderFrame(
  ctx: CanvasRenderingContext2D,
  state: GameState,
  assets: GameAssets,
): void {
  const { canvasWidth, canvasHeight, score, highScore } = state

  clearCanvas(ctx, canvasWidth, canvasHeight)
  drawBackground(ctx, canvasWidth, canvasHeight)
  drawWalls(ctx, state)
  drawGround(ctx, canvasWidth, canvasHeight)
  drawGhosty(ctx, state, assets)
  drawHUD(ctx, score, highScore, canvasWidth)
}
