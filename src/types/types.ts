/**
 * Shared TypeScript type definitions for Flappy Kiro.
 * These types are the contract between the game engine, renderer, and React UI.
 */

// ─── Game Screen ─────────────────────────────────────────────────────────────

/** The current screen / phase of the game */
export type GameScreen = 'IDLE' | 'PLAYING' | 'GAME_OVER'

// ─── Physics ─────────────────────────────────────────────────────────────────

/** Ghosty's vertical state (horizontal position is fixed as a fraction of canvas width) */
export interface GhostyState {
  /** Vertical position from top of canvas in pixels */
  y: number
  /** Vertical velocity in pixels per second. Negative = upward */
  velocityY: number
}

// ─── Obstacles ───────────────────────────────────────────────────────────────

/** A single wall pair (top segment + bottom segment with a gap between them) */
export interface WallPair {
  /** Horizontal position of the wall's left edge in pixels */
  x: number
  /** Y coordinate of the bottom of the top wall segment (= top of gap) */
  gapTop: number
  /** Y coordinate of the top of the bottom wall segment (= bottom of gap) */
  gapBottom: number
  /** Wall width in pixels */
  width: number
  /** Whether Ghosty has already passed this wall (used for scoring) */
  passed: boolean
}

// ─── Difficulty ──────────────────────────────────────────────────────────────

/** Current difficulty parameters, derived from score */
export interface DifficultyState {
  /** World scroll speed in pixels per second */
  scrollSpeed: number
  /** Gap between top and bottom wall segments in pixels */
  gapSize: number
}

// ─── Geometry ────────────────────────────────────────────────────────────────

/** Axis-aligned bounding box for collision detection */
export interface Rect {
  x: number
  y: number
  width: number
  height: number
}

// ─── Game State ──────────────────────────────────────────────────────────────

/** The complete game state. Owned by useGameState via useReducer. */
export interface GameState {
  /** Current screen */
  screen: GameScreen
  /** Ghosty's physics state */
  ghosty: GhostyState
  /** All active wall pairs */
  walls: WallPair[]
  /** Current run score */
  score: number
  /** Session best score (persists across restarts until page refresh) */
  highScore: number
  /** Current difficulty parameters */
  difficulty: DifficultyState
  /** Canvas width in pixels (updated by useResponsiveCanvas) */
  canvasWidth: number
  /** Canvas height in pixels (updated by useResponsiveCanvas) */
  canvasHeight: number
}

// ─── Actions ─────────────────────────────────────────────────────────────────

/** Discriminated union of all game reducer actions */
export type GameAction =
  | { type: 'START_GAME'; payload: { canvasWidth: number; canvasHeight: number } }
  | { type: 'JUMP' }
  | { type: 'TICK'; payload: { deltaTime: number } }
  | { type: 'GAME_OVER' }
  | { type: 'RESTART' }
  | { type: 'RESIZE'; payload: { canvasWidth: number; canvasHeight: number } }

// ─── Assets ──────────────────────────────────────────────────────────────────

/** Preloaded game assets passed to the renderer */
export interface GameAssets {
  /** Ghosty sprite image element */
  ghostyImage: HTMLImageElement | null
}

// ─── Config ──────────────────────────────────────────────────────────────────

/** Subset of config values needed by the game engine (avoids importing all constants) */
export interface GameConfig {
  gravity: number
  jumpImpulse: number
  ghostyXFraction: number
  ghostyWidth: number
  ghostyHeight: number
  ghostyHitboxFactor: number
  wallWidth: number
  wallSpacing: number
  minGapSize: number
  wallGapMargin: number
  groundHeight: number
  initialScrollSpeed: number
  maxScrollSpeed: number
  initialGapSize: number
  maxDifficultyScore: number
}
