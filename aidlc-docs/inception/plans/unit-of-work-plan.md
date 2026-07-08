# Unit of Work Plan — Flappy Kiro

## Execution Checklist

- [x] Step 1: Answer decomposition question below
- [x] Step 2: Generate unit-of-work.md
- [x] Step 3: Generate unit-of-work-dependency.md
- [x] Step 4: Generate unit-of-work-story-map.md
- [x] Step 5: Validate all stories are assigned

---

## Context

The 3 units of work were identified during Application Design and Workflow Planning:

| Unit | Description |
|---|---|
| **Unit 1: Game Engine** | Pure TypeScript physics, collision, scoring, difficulty — all pure functions |
| **Unit 2: React UI & Canvas Renderer** | React components, hooks, canvas renderer, screens, audio |
| **Unit 3: Engineering Infrastructure** | Vite scaffold, TypeScript config, Vitest, CI/CD, GitHub Pages, README |

Unit 3 must come first (project scaffold). The only open question is Unit 1 vs Unit 2 execution order.

---

## Planning Question

### Question 1: Unit 1 & Unit 2 Execution Order
Unit 3 (Engineering Infrastructure) must be completed first to provide the Vite + TypeScript scaffold that Units 1 and 2 build upon.

For Units 1 and 2, what order should they be developed in?

A) **Unit 1 first, then Unit 2** — Build the game engine (pure TS functions) first, then wire the React UI on top. The engine is fully testable without the UI and establishes the core data types that the UI depends on.

B) **Unit 2 first, then Unit 1** — Build the React UI shell and canvas renderer first, then fill in the engine logic. Lets you see the game visually early even with placeholder physics.

C) Other (please describe after [Answer]: tag below)

[Answer]: A — Unit 1 first (technical priority: engine types and pure functions established before UI)
