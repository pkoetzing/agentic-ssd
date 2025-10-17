# Tasks: Neon-Lit Tetris Browser Game

**Input**: Design documents from `/specs/001-neon-tetris-game/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Verification**: Follow the manual browser checklist defined in plan.md. Automated tests are out of scope unless the constitution is amended.

**Organization**: Tasks are grouped by user story to enable independent implementation and verification of each story.

## Format: `[ID] [P?] [Story] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions
- **Single project**: `index.html` at repository root (single-file application)
- All tasks modify `index.html` (HTML structure, embedded CSS, embedded JavaScript)

<!-- 
  ============================================================================
  IMPORTANT: These are the actual tasks generated from the design documents.
  
  Tasks are organized by user story for independent implementation and verification.
  Each user story can be implemented and tested independently.
  ============================================================================
-->

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic HTML structure

- [x] T001 Create index.html with basic HTML5 structure (DOCTYPE, head, body) in index.html
- [x] T002 Add canvas element for game rendering in index.html
- [x] T003 Add UI containers for score/level/lines display in index.html
- [x] T004 Add containers for next piece and hold piece previews in index.html
- [x] T005 Add controls legend and game overlays (pause, game over) in index.html

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T006 [P] Add CSS reset and custom properties for neon colors in index.html
- [x] T007 [P] Implement basic layout (flexbox) for game container in index.html
- [x] T008 [P] Add JavaScript constants for tetromino shapes and colors in index.html
- [x] T009 [P] Implement GameState initialization function in index.html
- [x] T010 [P] Add canvas setup and basic rendering context in index.html
- [x] T011 [P] Implement requestAnimationFrame game loop structure in index.html
- [x] T012 [P] Add keyboard event listeners for input handling in index.html

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Core Tetris Gameplay (Priority: P1) 🎯 MVP

**Goal**: Implement falling tetromino blocks with movement, rotation, and line clearing

**Independent Verification**: Load the game and verify pieces fall, can be moved/rotated, and lines clear when complete

### Manual Verification for User Story 1 (REQUIRED)

- [x] T013 [US1] Run the manual browser checklist for gameplay mechanics and record pass/fail notes in plan.md
- [x] T014 [P] [US1] Capture gameplay screenshots showing falling pieces and line clears in specs/001-neon-tetris-game/qa/

### Implementation for User Story 1

- [x] T015 [US1] Implement tetromino generation and spawning logic in index.html
- [x] T016 [US1] Add piece movement functions (left, right, down) with collision detection in index.html
- [x] T017 [US1] Implement piece rotation with wall kick system in index.html
- [x] T018 [US1] Add piece locking when reaching bottom or landing on blocks in index.html
- [x] T019 [US1] Implement line detection and clearing algorithm in index.html
- [x] T020 [US1] Add grid rendering for locked blocks in index.html
- [x] T021 [US1] Implement current piece rendering with basic colors in index.html
- [x] T022 [US1] Add game over detection when grid fills to top in index.html

**Checkpoint**: At this point, User Story 1 should be fully functional and manually verifiable independently

---

## Phase 4: User Story 2 - Neon Visual Aesthetics (Priority: P2)

**Goal**: Add vibrant neon glow effects and visual styling to create retro-futuristic aesthetic

**Independent Verification**: Verify neon colors, glow effects, and visual feedback are present and aesthetically pleasing

### Manual Verification for User Story 2

- [x] T023 [US2] Run checklist items for visual aesthetics and update plan.md results
- [x] T024 [P] [US2] Collect visual feedback notes or screenshots showing neon effects

### Implementation for User Story 2

- [x] T025 [US2] Add neon color scheme to tetromino rendering in index.html
- [x] T026 [US2] Implement Canvas shadowBlur for block glow effects in index.html
- [x] T027 [US2] Add CSS box-shadow for UI element neon outlines in index.html
- [x] T028 [US2] Create line clear visual feedback animation in index.html
- [x] T029 [US2] Add grid background with subtle neon styling in index.html
- [x] T030 [US2] Implement ghost piece preview rendering in index.html

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Game Statistics and Scoring (Priority: P3)

**Goal**: Display current score, level, and lines cleared with proper scoring mechanics

**Independent Verification**: Verify score updates correctly on line clears and level progression works

### Manual Verification for User Story 3

- [x] T031 [US3] Perform regression sweep of scoring mechanics and log observations in plan.md
- [x] T032 [P] [US3] Update launch notes with scoring behavior

### Implementation for User Story 3

- [x] T033 [US3] Implement scoring calculation (100/300/500/800 points) in index.html
- [x] T034 [US3] Add level progression logic (every 5 lines) in index.html
- [x] T035 [US3] Implement drop speed adjustment based on level in index.html
- [x] T036 [US3] Add real-time UI updates for score/level/lines in index.html
- [x] T037 [US3] Integrate scoring with line clearing function in index.html

**Checkpoint**: All core user stories should now be independently functional

---

## Phase 6: User Story 4 - Preview and Hold System (Priority: P4)

**Goal**: Show next piece preview and allow holding one piece for strategic play

**Independent Verification**: Verify next piece displays correctly and hold functionality works as specified

### Manual Verification for User Story 4

- [x] T038 [US4] Test preview and hold mechanics and record results in plan.md
- [x] T039 [P] [US4] Document hold system behavior for user testing

### Implementation for User Story 4

- [x] T040 [US4] Implement next piece preview rendering in index.html
- [x] T041 [US4] Add hold piece functionality (C/Shift keys) in index.html
- [x] T042 [US4] Implement hold piece preview display in index.html
- [x] T043 [US4] Add hold restriction (once per piece until lands) in index.html

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final improvements, controls, and constitution compliance

- [x] T044 [P] Implement pause/resume functionality (Space/P keys) in index.html
- [x] T045 [P] Add game restart mechanism (Enter/R keys) in index.html
- [x] T046 [P] Implement auto-pause on window blur in index.html
- [x] T047 [P] Add controls legend display in index.html
- [x] T048 [P] Create pause and game over overlay screens in index.html
- [x] T049 [P] Optimize payload size (remove comments, minify if needed) in index.html
- [x] T050 [P] Execute final manual browser checklist and constitution compliance check
- [x] T051 [P] Update quickstart.md with final implementation notes

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-6)**: All depend on Foundational phase completion
  - User stories can proceed sequentially in priority order (P1 → P2 → P3 → P4)
- **Polish (Phase 7)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Depends on US1 completion - Builds on core gameplay with visual enhancements
- **User Story 3 (P3)**: Depends on US1 completion - Adds scoring to existing gameplay
- **User Story 4 (P4)**: Depends on US1 completion - Adds preview system to existing gameplay

### Within Each User Story

- Manual verification checklist MUST be executed before closing the story
- Core game logic before visual enhancements
- Basic functionality before advanced features
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel (different HTML sections)
- All Foundational tasks marked [P] can run in parallel (CSS and JS sections are independent)
- Manual verification tasks can be executed in parallel once implementation is code-complete
- Within visual aesthetics (US2), CSS and Canvas rendering can be parallel
- Polish tasks are mostly independent and can run in parallel

---

## Parallel Example: Foundational Phase

```bash
# Run foundational setup tasks in parallel:
Task: "Add CSS reset and custom properties for neon colors in index.html"
Task: "Add JavaScript constants for tetromino shapes and colors in index.html"
Task: "Implement GameState initialization function in index.html"
Task: "Add canvas setup and basic rendering context in index.html"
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
5. Add User Story 4 → Verify manually → Deploy/Demo
6. Add Polish → Final verification → Production ready

### Single Developer Strategy

1. Complete Setup + Foundational together
2. Implement User Story 1 (core gameplay)
3. Test and verify US1 works independently
4. Add User Story 2 (visuals) on top of US1
5. Test and verify US2 works with US1
6. Continue with US3, US4, and Polish

---

## Notes

- [P] tasks = different sections of index.html, no file conflicts
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and verifiable
- Execute manual verification after implementing each story
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- All tasks target single index.html file (constitution requirement)
- Payload budget: Monitor file size during implementation (target <40KB unminified)