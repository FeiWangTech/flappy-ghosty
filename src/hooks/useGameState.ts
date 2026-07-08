import { useReducer } from 'react'
import type { GameAction, GameState } from '../types/types'
import {
  GHOSTY_HEIGHT,
  GHOSTY_HITBOX_FACTOR,
  GHOSTY_WIDTH,
  GHOSTY_X_FRACTION,
  GROUND_HEIGHT,
  INITIAL_GAP_SIZE,
  INITIAL_SCROLL_SPEED,
  MAX_DELTA_TIME_MS,
  MAX_DIFFICULTY_SCORE,
  MAX_SCROLL_SPEED,
  MIN_GAP_SIZE,
  POINTS_PER_WALL,
  WALL_GAP_MARGIN,
  WALL_SPACING,
  WALL_WIDTH,
} from '../constants/config'
import { applyGravity, applyJump, clampToBounds, createInitialGhosty, updateGhostyPosition } from '../engine/physics'
import { markPassedWalls, removeOffscreenWalls, shouldSpawnWall, spawnWall, updateWalls } from '../engine/walls'
import { checkCollision } from '../engine/collision'
import { countPassedWalls, updateHighScore } from '../engine/scoring'
import { getDifficulty } from '../engine/difficulty'

// ─── Initial State ────────────────────────────────────────────────────────────

function createInitialState(canvasWidth: number, canvasHeight: number): GameState {
  return {
    screen: 'IDLE',
    ghosty: createInitialGhosty(canvasHeight),
    walls: [],
    score: 0,
    highScore: 0,
    difficulty: getDifficulty(0, INITIAL_SCROLL_SPEED, MAX_SCROLL_SPEED, INITIAL_GAP_SIZE, MIN_GAP_SIZE, MAX_DIFFICULTY_SCORE),
    canvasWidth,
    canvasHeight,
  }
}

// ─── Reducer ──────────────────────────────────────────────────────────────────

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_GAME': {
      const { canvasWidth, canvasHeight } = action.payload
      return {
        ...createInitialState(canvasWidth, canvasHeight),
        highScore: state.highScore,
        screen: 'PLAYING',
      }
    }

    case 'JUMP': {
      if (state.screen !== 'PLAYING') return state
      return { ...state, ghosty: applyJump(state.ghosty, -550) }
    }

    case 'TICK': {
      if (state.screen !== 'PLAYING') return state

      // Clamp delta time to prevent physics jumps on tab refocus
      const dt = Math.min(action.payload.deltaTime, MAX_DELTA_TIME_MS / 1000)

      const { canvasWidth, canvasHeight, difficulty, score } = state
      const ghostyX = canvasWidth * GHOSTY_X_FRACTION

      // 1. Physics
      let ghosty = applyGravity(state.ghosty, dt, 1800)
      ghosty = updateGhostyPosition(ghosty, dt)
      ghosty = clampToBounds(ghosty, canvasHeight)

      // 2. Walls: move, remove offscreen, spawn new
      let walls = updateWalls(state.walls, difficulty.scrollSpeed, dt)
      walls = removeOffscreenWalls(walls)
      if (shouldSpawnWall(walls, canvasWidth, WALL_SPACING)) {
        walls = [...walls, spawnWall(canvasWidth, canvasHeight, difficulty.gapSize, WALL_WIDTH, GROUND_HEIGHT, WALL_GAP_MARGIN)]
      }

      // 3. Mark passed walls and compute score
      const prevPassed = countPassedWalls(walls)
      walls = markPassedWalls(walls, ghostyX)
      const newPassed = countPassedWalls(walls)
      const newScore = score + (newPassed - prevPassed) * POINTS_PER_WALL

      // 4. Update difficulty
      const newDifficulty = getDifficulty(newScore, INITIAL_SCROLL_SPEED, MAX_SCROLL_SPEED, INITIAL_GAP_SIZE, MIN_GAP_SIZE, MAX_DIFFICULTY_SCORE)

      // 5. Collision check
      const collision = checkCollision(ghosty, walls, canvasHeight, GROUND_HEIGHT, ghostyX, GHOSTY_WIDTH, GHOSTY_HEIGHT, GHOSTY_HITBOX_FACTOR)
      if (collision) {
        return {
          ...state,
          ghosty,
          walls,
          score: newScore,
          highScore: updateHighScore(state.highScore, newScore),
          difficulty: newDifficulty,
          screen: 'GAME_OVER',
        }
      }

      return { ...state, ghosty, walls, score: newScore, difficulty: newDifficulty }
    }

    case 'GAME_OVER': {
      return {
        ...state,
        screen: 'GAME_OVER',
        highScore: updateHighScore(state.highScore, state.score),
      }
    }

    case 'RESTART': {
      return {
        ...createInitialState(state.canvasWidth, state.canvasHeight),
        highScore: state.highScore,
        screen: 'PLAYING',
      }
    }

    case 'RESIZE': {
      return {
        ...state,
        canvasWidth: action.payload.canvasWidth,
        canvasHeight: action.payload.canvasHeight,
      }
    }

    default:
      return state
  }
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

/**
 * useGameState — owns all game state via useReducer.
 * Initialised with placeholder canvas dimensions (updated on first resize).
 */
export function useGameState(): { state: GameState; dispatch: React.Dispatch<GameAction> } {
  const [state, dispatch] = useReducer(gameReducer, null, () =>
    createInitialState(window.innerWidth, window.innerHeight),
  )
  return { state, dispatch }
}
