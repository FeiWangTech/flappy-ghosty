# Flappy Kiro — Execution Plan

## Detailed Analysis Summary

### Change Impact Assessment
- **User-facing changes**: Yes — entire application is user-facing (game UI, screens, interactions)
- **Structural changes**: Yes — new project, defining full React + Canvas architecture from scratch
- **Data model changes**: Yes — game state model (physics, scoring, difficulty, screen state)
- **API changes**: No — no external APIs; Web Audio API and Canvas 2D API are browser-native
- **NFR impact**: Yes — Security extension enabled (HTTP headers, CSP, error handling, dependency pinning)

### Risk Assessment
- **Risk Level**: Low-Medium
- **Rollback Complexity**: Easy — greenfield, no existing system to break
- **Testing Complexity**: Moderate — game loop physics testable as pure functions; canvas rendering requires manual/visual verification

---

## Workflow Visualization

### Mermaid Diagram

```mermaid
flowchart TD
    Start(["User Request"])

    subgraph INCEPTION["INCEPTION PHASE"]
        WD["Workspace Detection\nCOMPLETED"]
        RA["Requirements Analysis\nCOMPLETED"]
        US["User Stories\nCOMPLETED"]
        WP["Workflow Planning\nIN PROGRESS"]
        AD["Application Design\nEXECUTE"]
        UG["Units Generation\nEXECUTE"]
    end

    subgraph CONSTRUCTION["CONSTRUCTION PHASE"]
        FD["Functional Design\nEXECUTE per unit"]
        NFRA["NFR Requirements\nEXECUTE per unit"]
        NFRD["NFR Design\nEXECUTE per unit"]
        ID["Infrastructure Design\nSKIP"]
        CG["Code Generation\nEXECUTE per unit"]
        BT["Build and Test\nEXECUTE"]
    end

    subgraph OPERATIONS["OPERATIONS PHASE"]
        OPS["Operations\nPLACEHOLDER"]
    end

    Start --> WD
    WD --> RA
    RA --> US
    US --> WP
    WP --> AD
    AD --> UG
    UG --> FD
    FD --> NFRA
    NFRA --> NFRD
    NFRD --> ID
    ID --> CG
    CG -->|next unit| FD
    CG --> BT
    BT -.-> OPS
    BT --> End(["Complete"])

    style WD fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style RA fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style US fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style WP fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style AD fill:#FFA726,stroke:#E65100,stroke-width:3px,stroke-dasharray:5 5,color:#000
    style UG fill:#FFA726,stroke:#E65100,stroke-width:3px,stroke-dasharray:5 5,color:#000
    style FD fill:#FFA726,stroke:#E65100,stroke-width:3px,stroke-dasharray:5 5,color:#000
    style NFRA fill:#FFA726,stroke:#E65100,stroke-width:3px,stroke-dasharray:5 5,color:#000
    style NFRD fill:#FFA726,stroke:#E65100,stroke-width:3px,stroke-dasharray:5 5,color:#000
    style ID fill:#BDBDBD,stroke:#424242,stroke-width:2px,stroke-dasharray:5 5,color:#000
    style CG fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style BT fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style OPS fill:#BDBDBD,stroke:#424242,stroke-width:2px,stroke-dasharray:5 5,color:#000
    style Start fill:#CE93D8,stroke:#6A1B9A,stroke-width:3px,color:#000
    style End fill:#CE93D8,stroke:#6A1B9A,stroke-width:3px,color:#000
    style INCEPTION fill:#BBDEFB,stroke:#1565C0,stroke-width:3px,color:#000
    style CONSTRUCTION fill:#C8E6C9,stroke:#2E7D32,stroke-width:3px,color:#000
    style OPERATIONS fill:#FFF59D,stroke:#F57F17,stroke-width:3px,color:#000

    linkStyle default stroke:#333,stroke-width:2px
```

### Text Alternative

```
INCEPTION PHASE
  [x] Workspace Detection     — COMPLETED
  [x] Requirements Analysis   — COMPLETED
  [x] User Stories            — COMPLETED
  [x] Workflow Planning       — IN PROGRESS
  [ ] Application Design      — EXECUTE
  [ ] Units Generation        — EXECUTE

CONSTRUCTION PHASE (per-unit loop)
  [ ] Functional Design       — EXECUTE (per unit)
  [ ] NFR Requirements        — EXECUTE (per unit)
  [ ] NFR Design              — EXECUTE (per unit)
  [-] Infrastructure Design   — SKIP
  [ ] Code Generation         — EXECUTE (per unit, ALWAYS)
  [ ] Build and Test          — EXECUTE (ALWAYS)

OPERATIONS PHASE
  [-] Operations              — PLACEHOLDER
```

---

## Phases to Execute

### INCEPTION PHASE
- [x] Workspace Detection — COMPLETED
- [x] Requirements Analysis — COMPLETED
- [x] User Stories — COMPLETED
- [x] Workflow Planning — IN PROGRESS
- [ ] **Application Design — EXECUTE**
  - **Rationale**: New project requiring full React component tree design, Canvas game engine architecture, custom hooks, and state management strategy. Component boundaries and responsibilities must be defined before coding begins.
- [ ] **Units Generation — EXECUTE**
  - **Rationale**: Project decomposes naturally into multiple independent units (game engine, UI, engineering). Parallel development is possible across units with clear interfaces.

### CONSTRUCTION PHASE
- [ ] **Functional Design — EXECUTE (per unit)**
  - **Rationale**: Game physics (gravity, velocity, collision), difficulty curve, and scoring logic all require detailed algorithmic design before implementation.
- [ ] **NFR Requirements — EXECUTE (per unit)**
  - **Rationale**: Security extension is enabled. Each unit must be evaluated for applicable security rules (SECURITY-04, SECURITY-10, SECURITY-15 etc.) and performance requirements.
- [ ] **NFR Design — EXECUTE (per unit)**
  - **Rationale**: Security headers (CSP, HSTS, X-Frame-Options), error boundary design, and dependency pinning patterns need to be incorporated into the design before code is written.
- [ ] **Infrastructure Design — SKIP**
  - **Rationale**: Pure client-side browser game with no cloud infrastructure, no backend, no databases, and no managed services. GitHub Pages deployment is handled within the CI/CD unit's code generation. SECURITY-01, SECURITY-02, SECURITY-06, SECURITY-07 are N/A.
- [ ] **Code Generation — EXECUTE (per unit, ALWAYS)**
  - **Rationale**: Implementation of all units.
- [ ] **Build and Test — EXECUTE (ALWAYS)**
  - **Rationale**: Build instructions, unit test execution, integration verification, and deployment validation required.

### OPERATIONS PHASE
- [ ] Operations — PLACEHOLDER (future deployment/monitoring workflows)

---

## Proposed Units of Work

| Unit | Description | Key Stories |
|---|---|---|
| **Unit 1: Game Engine** | Core game loop, physics (gravity, velocity, collision detection), wall spawning, difficulty scaling, scoring logic — all as pure TypeScript functions | US-02, US-03, US-04, US-05, US-06, US-07 |
| **Unit 2: React UI & Canvas Renderer** | React component tree, Canvas rendering layer, game screens (start, gameplay, game over), responsive canvas, audio integration, session high score | US-01, US-06b, US-08, US-09, US-10 |
| **Unit 3: Engineering Infrastructure** | Vite project scaffold, TypeScript config, Vitest + fast-check test setup, GitHub Actions CI/CD, GitHub Pages deployment, README | US-11, US-12 |

**Execution order**: Unit 3 (scaffold) → Unit 1 (engine) → Unit 2 (UI) — or Unit 1 and Unit 2 in parallel after Unit 3.

---

## Success Criteria
- **Primary Goal**: A fully playable Flappy Kiro game running in the browser at stable 60fps
- **Key Deliverables**:
  - Working React + TypeScript + Vite application
  - Game engine with pure function physics, testable with Vitest + fast-check
  - Spooky-themed UI with start screen, gameplay, and game over screen
  - Audio feedback (jump + game over SFX)
  - Progressive difficulty
  - Session high score
  - GitHub Actions CI/CD pipeline (typecheck → test → build → deploy)
  - Live demo on GitHub Pages
  - Comprehensive README
- **Quality Gates**:
  - TypeScript: zero `tsc --noEmit` errors
  - Tests: all Vitest tests pass
  - Security: SECURITY-04, SECURITY-10, SECURITY-15 compliant
  - Performance: stable 60fps on modern desktop browsers
  - Accessibility: WCAG AA contrast on all UI text
