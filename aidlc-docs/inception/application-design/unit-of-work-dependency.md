# Flappy Kiro — Unit of Work Dependencies

## Dependency Matrix

| Unit | Depends On | Blocks |
|---|---|---|
| Unit 3: Engineering Infrastructure | (none) | Unit 1, Unit 2 |
| Unit 1: Game Engine | Unit 3 (scaffold, types.ts, config.ts) | Unit 2 |
| Unit 2: React UI & Canvas Renderer | Unit 3 (scaffold) + Unit 1 (engine types + functions) | (none — final unit) |

## Dependency Graph

```
Unit 3: Engineering Infrastructure
  |
  +---> Unit 1: Game Engine
  |           |
  +---------->+---> Unit 2: React UI & Canvas Renderer
```

## Shared Artifacts (produced by Unit 3, consumed by Units 1 & 2)

| Artifact | Produced by | Consumed by |
|---|---|---|
| `src/types/types.ts` | Unit 3 | Unit 1, Unit 2 |
| `src/constants/config.ts` | Unit 3 | Unit 1, Unit 2 |
| `package.json` / `tsconfig.json` / `vite.config.ts` | Unit 3 | Unit 1, Unit 2 |
| Vitest + fast-check setup | Unit 3 | Unit 1 (tests) |
| React Testing Library setup | Unit 3 | Unit 2 (tests) |

## Inter-Unit Interfaces (produced by Unit 1, consumed by Unit 2)

| Interface / Export | Produced by | Consumed by |
|---|---|---|
| `GameState`, `GameAction`, `WallPair`, `GhostyState` (from `types.ts`) | Unit 3 | Unit 1 + Unit 2 |
| `applyGravity`, `applyJump`, `updateGhostyPosition`, `clampToBounds` | Unit 1 `physics.ts` | Unit 2 `useGameState.ts` (via gameReducer) |
| `spawnWall`, `updateWalls`, `removeOffscreenWalls`, `shouldSpawnWall`, `markPassedWalls` | Unit 1 `walls.ts` | Unit 2 `useGameState.ts` |
| `checkCollision` | Unit 1 `collision.ts` | Unit 2 `useGameState.ts` |
| `countNewlyPassedWalls`, `updateHighScore` | Unit 1 `scoring.ts` | Unit 2 `useGameState.ts` |
| `getDifficulty` | Unit 1 `difficulty.ts` | Unit 2 `useGameState.ts` |
| `renderFrame` | Unit 1 `renderer.ts` | Unit 2 `GameCanvas.tsx` |

## Coupling Analysis

| Concern | Assessment |
|---|---|
| Unit 1 → Unit 3 coupling | Low — only depends on `types.ts` and `config.ts` (stable interfaces) |
| Unit 2 → Unit 1 coupling | Medium — imports engine functions directly; interface defined in `types.ts` which is stable |
| Unit 2 → Unit 3 coupling | Low — scaffold and config only |
| Overall coupling | Low — game engine has zero React imports; clear unidirectional dependency flow |

## Risk Assessment

| Risk | Mitigation |
|---|---|
| `types.ts` changes in Unit 3 breaking Unit 1/2 | Define types comprehensively in Unit 3 before starting Unit 1; treat `types.ts` as a stable contract |
| `config.ts` constant tuning needed mid-development | Constants are named and centralised — easy to adjust without touching engine logic |
| Unit 2 blocked waiting for Unit 1 | Unit 3 provides the full TypeScript scaffold; placeholder engine stubs can be written to unblock Unit 2 if needed |
