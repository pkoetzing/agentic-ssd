# Tasks: Intraday Trading Timing Game

**Input**: Design documents from `/specs/005-simulate-trading-game/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Verification**: Follow the manual browser checklist defined in plan.md. Automated tests are out of scope unless the constitution is amended.

**Organization**: Tasks are grouped by user story to enable independent implementation and verification of each story.

## Format: `[ID] [P?] [Story] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions
- Single static web page: `public/`, `styles/`, `scripts/`, `assets/` at repository root

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create public/ directory structure with subdirectories styles/, scripts/, assets/
- [X] T002 Create public/index.html with basic HTML5 skeleton and placeholders for chart, controls, score
- [X] T003 Create styles/main.css with basic responsive layout and placeholder styles
- [X] T004 [P] Create scripts/app.js stub with empty functions for session management
- [X] T005 [P] Create scripts/chart.js stub with empty functions for canvas rendering

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T006 Implement GameSession state object in scripts/app.js with properties from data-model.md
- [X] T007 Implement price tick generation and simulation loop in scripts/app.js using setInterval
- [X] T008 Implement basic chart rendering on canvas in scripts/chart.js with placeholder data
- [X] T009 Add session timer countdown and status updates in scripts/app.js

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Execute profitable trades (Priority: P1) 🎯 MVP

**Goal**: Enable players to buy low and sell high within a session, tracking profit/loss.

**Independent Verification**: Start a session, click Buy at one price, click Sell at a different price, verify score updates with calculated profit/loss.

### Manual Verification for User Story 1 (REQUIRED)

- [ ] T010 [US1] Run the manual browser checklist in specs/005-simulate-trading-game/quickstart.md and record pass/fail notes in plan.md.

### Implementation for User Story 1

- [X] T011 [US1] Implement buy action in scripts/app.js to record position and lock further buys
- [X] T012 [US1] Implement sell action in scripts/app.js to calculate profit/loss and update score
- [X] T013 [US1] Update public/index.html to add Buy and Sell buttons with event handlers
- [X] T014 [US1] Update styles/main.css to style buttons and score display
- [X] T015 [US1] Add position status display in public/index.html and update in scripts/app.js

**Checkpoint**: At this point, User Story 1 should be fully functional and manually verifiable independently

---

## Phase 4: User Story 2 - React to evolving price trends (Priority: P2)

**Goal**: Display live-updating price chart for players to interpret volatility and timing.

**Independent Verification**: Observe chart updates every ~3 seconds with new price points, hover to see latest price.

### Manual Verification for User Story 2

- [ ] T016 [US2] Re-run checklist items for chart updates and record observations in plan.md.

### Implementation for User Story 2

- [X] T017 [US2] Integrate price ticks with chart updates in scripts/chart.js to redraw on each tick
- [X] T018 [US2] Add price history visualization in scripts/chart.js retaining last 60 seconds
- [X] T019 [US2] Update public/index.html to include canvas element for chart
- [X] T020 [US2] Add hover tooltips in scripts/chart.js to show latest price and change

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Review session performance (Priority: P3)

**Goal**: Provide post-session summary with trade ledger and final score.

**Independent Verification**: Complete a session, view summary listing all trades with timestamps and profit/loss.

### Manual Verification for User Story 3

- [ ] T021 [US3] Perform regression sweep of trading flow and summary display, log in plan.md.

### Implementation for User Story 3

- [X] T022 [US3] Implement session summary generation in scripts/app.js on timer end
- [X] T023 [US3] Add summary panel in public/index.html with trade ledger table
- [X] T024 [US3] Update styles/main.css for summary view styling
- [X] T025 [US3] Add auto-sell on timer expiration in scripts/app.js

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T026 [P] Add accessibility attributes to public/index.html (alt text, ARIA labels)
- [X] T027 Optimize canvas rendering performance in scripts/chart.js for smooth updates
- [X] T028 Add error handling for edge cases in scripts/app.js (rapid clicks, timer edge)
- [X] T029 [P] Validate against constitution constraints (JS/CSS size, no external deps)
- [X] T030 Update specs/005-simulate-trading-game/quickstart.md with final deployment notes

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Integrates with US1 but independently verifiable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but independently verifiable

### Within Each User Story

- Manual verification checklist MUST be drafted in the plan and executed before closing the story.
- Core implementation before UI updates
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- Manual verification tasks can be executed in parallel once implementation is code-complete
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Run manual verification steps for User Story 1:
Task: "Run the manual browser checklist in specs/005-simulate-trading-game/quickstart.md and record pass/fail notes in plan.md."

# Launch implementation tasks for User Story 1 together:
Task: "Implement buy action in scripts/app.js to record position and lock further buys"
Task: "Implement sell action in scripts/app.js to calculate profit/loss and update score"
Task: "Update public/index.html to add Buy and Sell buttons with event handlers"
Task: "Update styles/main.css to style buttons and score display"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Perform manual verification for User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Verify manually → Deploy/Demo (MVP!)
3. Add User Story 2 → Verify manually → Deploy/Demo
4. Add User Story 3 → Verify manually → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and verifiable
- Execute manual verification after implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence

