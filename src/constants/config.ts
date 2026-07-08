/**
 * Game configuration constants.
 * All magic numbers live here — change values here to tune gameplay.
 */

// ─── Physics ─────────────────────────────────────────────────────────────────

/** Downward acceleration in pixels per second squared */
export const GRAVITY = 1800

/** Upward velocity applied when player presses Space (pixels/second) */
export const JUMP_IMPULSE = -550

/** Maximum delta time per frame in milliseconds.
 *  Prevents physics from jumping when the browser tab loses focus. */
export const MAX_DELTA_TIME_MS = 100

// ─── Ghosty ──────────────────────────────────────────────────────────────────

/** Ghosty's fixed horizontal position (fraction of canvas width) */
export const GHOSTY_X_FRACTION = 0.25

/** Ghosty sprite render width in pixels */
export const GHOSTY_WIDTH = 50

/** Ghosty sprite render height in pixels */
export const GHOSTY_HEIGHT = 40

/** Ghosty hitbox shrink factor (0–1). 0.8 = 80% of sprite size for forgiving collision */
export const GHOSTY_HITBOX_FACTOR = 0.8

// ─── Walls ───────────────────────────────────────────────────────────────────

/** Wall width in pixels */
export const WALL_WIDTH = 70

/** Horizontal spacing between wall pairs in pixels */
export const WALL_SPACING = 280

/** Minimum gap between top and bottom wall segments (pixels) */
export const MIN_GAP_SIZE = 110

/** Minimum vertical margin from canvas edge for gap placement (pixels) */
export const WALL_GAP_MARGIN = 60

// ─── Ground ──────────────────────────────────────────────────────────────────

/** Height of the ground strip at the bottom of the canvas (pixels) */
export const GROUND_HEIGHT = 60

// ─── Difficulty ──────────────────────────────────────────────────────────────

/** Initial scroll speed (pixels/second) */
export const INITIAL_SCROLL_SPEED = 220

/** Maximum scroll speed cap (pixels/second) */
export const MAX_SCROLL_SPEED = 480

/** Initial wall gap size (pixels) */
export const INITIAL_GAP_SIZE = 200

/** Score at which maximum difficulty is reached */
export const MAX_DIFFICULTY_SCORE = 30

// ─── Scoring ─────────────────────────────────────────────────────────────────

/** Points awarded per wall pair successfully passed */
export const POINTS_PER_WALL = 1

// ─── Game Loop ───────────────────────────────────────────────────────────────

/** Target frames per second */
export const TARGET_FPS = 60

// ─── Visual ──────────────────────────────────────────────────────────────────

/** Background gradient top colour */
export const BG_COLOR_TOP = '#0a0015'

/** Background gradient bottom colour */
export const BG_COLOR_BOTTOM = '#1a0035'

/** Wall fill colour */
export const WALL_COLOR = '#2d1b4e'

/** Wall border/stroke colour */
export const WALL_STROKE_COLOR = '#7c3aed'

/** Ground fill colour */
export const GROUND_COLOR = '#1e1040'

/** Ground top stripe colour */
export const GROUND_STRIPE_COLOR = '#7c3aed'

/** HUD score text colour */
export const SCORE_COLOR = '#e2d9f3'

/** HUD font */
export const SCORE_FONT = 'bold 28px "Courier New", monospace'
