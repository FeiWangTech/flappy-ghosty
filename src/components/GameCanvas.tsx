import React, { useEffect } from 'react'
import type { GameAssets, GameState } from '../types/types'
import { renderFrame } from '../renderer/renderer'
import styles from './GameCanvas.module.css'

interface GameCanvasProps {
  state: GameState
  canvasRef: React.RefObject<HTMLCanvasElement>
  assets: GameAssets
}

/**
 * GameCanvas — hosts the HTML5 Canvas element and drives rendering.
 *
 * Calls renderFrame on every state change while the game is playing.
 * The canvas fills the full viewport (responsive).
 */
export const GameCanvas: React.FC<GameCanvasProps> = ({ state, canvasRef, assets }) => {
  // Render a frame whenever state changes
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    renderFrame(ctx, state, assets)
  }, [state, canvasRef, assets])

  return (
    <canvas
      ref={canvasRef}
      width={state.canvasWidth}
      height={state.canvasHeight}
      className={styles.canvas}
      data-testid="game-canvas"
      aria-label="Flappy Kiro game canvas"
    />
  )
}
