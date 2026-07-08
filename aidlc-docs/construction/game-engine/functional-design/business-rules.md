# Business Rules — Unit 1: Game Engine

## Physics Rules

| ID | Rule |
|---|---|
| BR-P01 | Delta time MUST be clamped to MAX_DELTA_TIME_MS (100ms) before any physics calculation |
| BR-P02 | Gravity is applied every frame regardless of input |
| BR-P03 | Jump sets velocityY to JUMP_IMPULSE unconditionally — does not add to current velocity |
| BR-P04 | Ghosty's y-position MUST NOT go below 0 (ceiling); clamp and zero velocity if hit |
| BR-P05 | Ghosty's horizontal position is fixed at GHOSTY_X_FRACTION * canvasWidth — never changes |

## Wall Rules

| ID | Rule |
|---|---|
| BR-W01 | Gap size MUST be >= MIN_GAP_SIZE at all difficulty levels |
| BR-W02 | Gap top MUST be >= WALL_GAP_MARGIN from canvas top |
| BR-W03 | Gap bottom MUST be <= canvasHeight - GROUND_HEIGHT - WALL_GAP_MARGIN |
| BR-W04 | A wall pair is spawned when the rightmost active wall's x < canvasWidth - WALL_SPACING |
| BR-W05 | Wall pairs are removed when x + width < 0 |
| BR-W06 | `passed` flag is set once and never unset within a game run |

## Collision Rules

| ID | Rule |
|---|---|
| BR-C01 | Collision detection uses AABB with hitbox shrunk by GHOSTY_HITBOX_FACTOR |
| BR-C02 | Any wall collision (top or bottom segment) immediately triggers GAME_OVER |
| BR-C03 | Ground collision (ghosty bottom >= ground top) immediately triggers GAME_OVER |
| BR-C04 | Collision check runs AFTER wall movement and position update in the same frame |
| BR-C05 | Ghosty can only collide with walls that are currently on screen (x + width >= 0) |

## Scoring Rules

| ID | Rule |
|---|---|
| BR-S01 | Score increments by exactly POINTS_PER_WALL (1) per wall pair passed |
| BR-S02 | A wall is scored the first frame Ghosty's x exceeds wall.x + wall.width |
| BR-S03 | High score updates to max(highScore, score) at GAME_OVER — not during play |
| BR-S04 | Score resets to 0 on RESTART; high score is preserved across restarts |

## Difficulty Rules

| ID | Rule |
|---|---|
| BR-D01 | Difficulty is derived purely from current score — no time component |
| BR-D02 | t = clamp(score / MAX_DIFFICULTY_SCORE, 0, 1) — difficulty never decreases |
| BR-D03 | scrollSpeed is interpolated between INITIAL_SCROLL_SPEED and MAX_SCROLL_SPEED |
| BR-D04 | gapSize is interpolated between INITIAL_GAP_SIZE and MIN_GAP_SIZE |
| BR-D05 | Difficulty resets to initial values on RESTART (score reset causes t = 0) |
