# Business Logic Model — Unit 1: Game Engine

## Domain Overview

The game engine is a pure TypeScript subsystem with zero React dependencies. Every function is a pure transformation: given inputs, return outputs. No side effects, no DOM access, no React state.

---

## Physics Model (`physics.ts`)

### Gravity & Velocity
The game uses discrete-time Euler integration per frame:

```
velocityY += GRAVITY * deltaTime          // accelerate downward
y          += velocityY * deltaTime       // move by current velocity
```

- `deltaTime` is clamped to `MAX_DELTA_TIME_MS / 1000` seconds before entering physics
- Positive `y` = downward (canvas coordinate system, origin top-left)
- Positive `velocityY` = moving downward

### Jump
On spacebar press, velocity is immediately set (not added) to `JUMP_IMPULSE` (negative = upward):
```
velocityY = JUMP_IMPULSE   // e.g. -550 px/s
```
This gives a consistent, predictable arc regardless of current velocity.

### Boundary Clamping
- **Ceiling**: `y < 0` → clamp `y = 0`, `velocityY = 0`
- **Ground**: handled by collision detection (ground hit = game over), not clamping

---

## Wall Model (`walls.ts`)

### Wall Pair Structure
Each wall pair stores:
- `x`: left edge in pixels (moves left each frame)
- `gapTop`: y-coordinate of the bottom of the top wall (= top of the gap)
- `gapBottom`: y-coordinate of the top of the bottom wall (= bottom of the gap)
- `passed`: boolean flag, set when Ghosty's x exceeds wall's x + width

### Spawning
New wall spawned when distance from last wall exceeds `WALL_SPACING`:
```
gapTop = random(WALL_GAP_MARGIN, canvasHeight - GROUND_HEIGHT - gapSize - WALL_GAP_MARGIN)
gapBottom = gapTop + gapSize
```

### Scrolling
Each frame: `wall.x -= scrollSpeed * deltaTime`

### Removal
Walls with `x + width < 0` are filtered out.

### Pass Detection
Wall marked `passed = true` when `ghostyX > wall.x + wall.width` and `passed === false`.

---

## Collision Model (`collision.ts`)

### AABB (Axis-Aligned Bounding Box)
Ghosty's hitbox is shrunk by `GHOSTY_HITBOX_FACTOR` for forgiving gameplay:
```
hitboxW = GHOSTY_WIDTH  * GHOSTY_HITBOX_FACTOR
hitboxH = GHOSTY_HEIGHT * GHOSTY_HITBOX_FACTOR
hitboxX = ghostyX + (GHOSTY_WIDTH  - hitboxW) / 2
hitboxY = ghosty.y + (GHOSTY_HEIGHT - hitboxH) / 2
```

### Wall Collision
For each wall, check overlap between Ghosty's hitbox and:
- Top wall rect: `{ x: wall.x, y: 0, width: wall.width, height: wall.gapTop }`
- Bottom wall rect: `{ x: wall.x, y: wall.gapBottom, width: wall.width, height: canvasHeight - wall.gapBottom }`

### Ground Collision
```
ghosty.y + GHOSTY_HEIGHT >= canvasHeight - GROUND_HEIGHT
```

### Overlap Test
Two rects overlap if:
```
a.x < b.x + b.width  &&
a.x + a.width > b.x  &&
a.y < b.y + b.height &&
a.y + a.height > b.y
```

---

## Difficulty Model (`difficulty.ts`)

### Scaling Function
Linear interpolation between initial and max values based on score:
```
t = clamp(score / MAX_DIFFICULTY_SCORE, 0, 1)
scrollSpeed = lerp(INITIAL_SCROLL_SPEED, MAX_SCROLL_SPEED, t)
gapSize     = lerp(INITIAL_GAP_SIZE, MIN_GAP_SIZE, t)
```

- At score 0: `scrollSpeed = 220 px/s`, `gapSize = 200 px`
- At score 30+: `scrollSpeed = 480 px/s`, `gapSize = 110 px`
- Smooth, no sudden jumps

---

## Scoring Model (`scoring.ts`)

### Score Increment
Count walls whose `passed` flag transitions from `false` to `true` this frame:
```
newPoints = walls.filter(w => w.passed).length - prevPassedCount
score += newPoints * POINTS_PER_WALL
```

In practice `walls.markPassedWalls()` is called first, then `countNewlyPassedWalls()` counts the newly marked ones.

### High Score
```
highScore = Math.max(highScore, score)
```
Updated at GAME_OVER, not during play.

---

## Game Reducer Integration

The `gameReducer` in `useGameState` calls engine functions on each `TICK` action in this order:

```
1. physics.applyGravity(ghosty, dt)
2. physics.updateGhostyPosition(ghosty, dt)
3. physics.clampToBounds(ghosty, canvasHeight)
4. walls.updateWalls(walls, scrollSpeed, dt)
5. walls.removeOffscreenWalls(walls)
6. walls.shouldSpawnWall(walls, canvasWidth, WALL_SPACING) → spawnWall() if true
7. walls.markPassedWalls(walls, ghostyX)
8. scoring.countNewlyPassedWalls(walls) → score++
9. difficulty.getDifficulty(score) → update difficulty
10. collision.checkCollision(ghosty, walls, canvasHeight, config) → if true: dispatch GAME_OVER
```
