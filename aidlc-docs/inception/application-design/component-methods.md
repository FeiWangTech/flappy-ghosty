# Flappy Kiro — Component Methods

## React Components

### `App`
| Method / Hook | Signature | Purpose |
|---|---|---|
| (render) | `() => JSX.Element` | Reads `state.screen` and renders the correct screen component |
| `handleKeyDown` | `(e: KeyboardEvent) => void` | Global keydown listener — dispatches `START_GAME` or jump action on Space |

---

### `StartScreen`
| Method / Hook | Signature | Purpose |
|---|---|---|
| (render) | `({ onStart }: StartScreenProps) => JSX.Element` | Renders title, Ghosty decoration, start prompt |

---

### `GameCanvas`
| Method / Hook | Signature | Purpose |
|---|---|---|
| (render) | `({ gameState, score, highScore }: GameCanvasProps) => JSX.Element` | Renders canvas element and score HUD |

---

### `GameOverScreen`
| Method / Hook | Signature | Purpose |
|---|---|---|
| (render) | `({ score, highScore, onRestart }: GameOverScreenProps) => JSX.Element` | Renders game over overlay with scores and restart button |

---

## Custom Hooks

### `useGameState`
| Method | Signature | Purpose |
|---|---|---|
| (hook) | `() => { state: GameState; dispatch: Dispatch<GameAction> }` | Initialises useReducer with initial game state |
| `gameReducer` | `(state: GameState, action: GameAction) => GameState` | Pure reducer handling all state transitions |

**Actions handled by reducer:**
| Action | Payload | Transition |
|---|---|---|
| `START_GAME` | — | `IDLE → PLAYING`, resets all game state |
| `TICK` | `{ deltaTime: number }` | Updates physics, walls, collision, scoring each frame |
| `GAME_OVER` | — | `PLAYING → GAME_OVER`, updates high score |
| `RESTART` | — | `GAME_OVER → PLAYING`, resets game state, keeps high score |

---

### `useGameLoop`
| Method | Signature | Purpose |
|---|---|---|
| (hook) | `(tick: (dt: number) => void, active: boolean) => void` | Manages rAF lifecycle; calls tick each frame with delta time in seconds |
| (internal) `loop` | `(timestamp: DOMHighResTimeStamp) => void` | rAF callback; computes delta time, clamps to MAX_DELTA_TIME (100ms), and calls tick |

**Note**: Delta time is clamped to a maximum of 100ms (`MAX_DELTA_TIME` constant in `config.ts`). This prevents physics from calculating large jumps when the browser tab loses focus and rAF is throttled, which would otherwise cause Ghosty to teleport through walls on tab refocus.

---

### `useAudio`
| Method | Signature | Purpose |
|---|---|---|
| (hook) | `() => { playJump: () => void; playGameOver: () => void }` | Loads audio files, returns play functions |
| `playJump` | `() => void` | Plays jump.wav (resets and plays from start for rapid keypresses) |
| `playGameOver` | `() => void` | Plays game_over.wav once |

---

### `useResponsiveCanvas`
| Method | Signature | Purpose |
|---|---|---|
| (hook) | `() => { width: number; height: number; canvasRef: RefObject<HTMLCanvasElement> }` | Attaches ResizeObserver to window; updates canvas dimensions on resize |

---

## Game Engine — `physics.ts`
| Function | Signature | Purpose |
|---|---|---|
| `applyGravity` | `(ghosty: GhostyState, dt: number, gravity: number) => GhostyState` | Increases downward velocity by gravity × dt |
| `applyJump` | `(ghosty: GhostyState, jumpImpulse: number) => GhostyState` | Sets upward velocity to jumpImpulse |
| `updateGhostyPosition` | `(ghosty: GhostyState, dt: number) => GhostyState` | Moves ghosty.y by velocityY × dt |
| `clampToBounds` | `(ghosty: GhostyState, canvasHeight: number) => GhostyState` | Prevents ghosty from going above 0 or below canvas |

---

## Game Engine — `walls.ts`
| Function | Signature | Purpose |
|---|---|---|
| `spawnWall` | `(canvasWidth: number, canvasHeight: number, gapSize: number) => WallPair` | Creates a new WallPair with random gap position at right edge |
| `updateWalls` | `(walls: WallPair[], scrollSpeed: number, dt: number) => WallPair[]` | Moves all walls left by scrollSpeed × dt |
| `removeOffscreenWalls` | `(walls: WallPair[]) => WallPair[]` | Filters out walls that have fully exited the left edge |
| `shouldSpawnWall` | `(walls: WallPair[], canvasWidth: number, spacing: number) => boolean` | Returns true when it's time to spawn the next wall pair |
| `markPassedWalls` | `(walls: WallPair[], ghostyX: number) => WallPair[]` | Marks walls as passed when ghosty x exceeds wall x |

---

## Game Engine — `collision.ts`
| Function | Signature | Purpose |
|---|---|---|
| `getGhostyBounds` | `(ghosty: GhostyState, ghostyX: number, spriteW: number, spriteH: number) => Rect` | Returns AABB rect for Ghosty |
| `getWallBounds` | `(wall: WallPair, canvasHeight: number, wallWidth: number) => { top: Rect; bottom: Rect }` | Returns AABB rects for top and bottom wall segments |
| `rectsOverlap` | `(a: Rect, b: Rect) => boolean` | Pure AABB overlap check |
| `checkCollision` | `(ghosty: GhostyState, walls: WallPair[], canvasHeight: number, config: GameConfig) => boolean` | Returns true if Ghosty collides with any wall or the ground |

---

## Game Engine — `difficulty.ts`
| Function | Signature | Purpose |
|---|---|---|
| `getDifficulty` | `(score: number, config: DifficultyConfig) => DifficultyState` | Returns current scrollSpeed and gapSize for a given score |
| `interpolate` | `(start: number, end: number, t: number) => number` | Linear interpolation helper for smooth scaling |

---

## Game Engine — `scoring.ts`
| Function | Signature | Purpose |
|---|---|---|
| `countNewlyPassedWalls` | `(walls: WallPair[]) => number` | Counts walls whose `passed` flag just became true this frame |
| `updateHighScore` | `(currentHigh: number, newScore: number) => number` | Returns the greater of the two values |

---

## Renderer — `renderer.ts`
| Function | Signature | Purpose |
|---|---|---|
| `drawBackground` | `(ctx: CanvasRenderingContext2D, width: number, height: number) => void` | Draws spooky dark gradient background |
| `drawGround` | `(ctx: CanvasRenderingContext2D, width: number, height: number, groundHeight: number) => void` | Draws ground strip at bottom of canvas |
| `drawWalls` | `(ctx: CanvasRenderingContext2D, walls: WallPair[], canvasHeight: number, wallWidth: number) => void` | Draws all wall pairs |
| `drawGhosty` | `(ctx: CanvasRenderingContext2D, ghostyImg: HTMLImageElement, ghosty: GhostyState, ghostyX: number) => void` | Draws Ghosty sprite at current position |
| `clearCanvas` | `(ctx: CanvasRenderingContext2D, width: number, height: number) => void` | Clears the canvas each frame |
| `renderFrame` | `(ctx: CanvasRenderingContext2D, state: GameState, assets: GameAssets, config: GameConfig) => void` | Master render function — calls all draw functions in correct order |
