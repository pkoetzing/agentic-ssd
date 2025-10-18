---
description: "Task list for GPT41 Market Challenge feature implementation"
---

# Tasks: GPT41 Market Challenge

**Input**: Design documents from `/specs/004-gpt41-market-challenge/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Verification**: Follow the manual browser checklist defined in plan.md. Automated tests are out of scope unless the constitution is amended.

**Organization**: Tasks are grouped by user story to enable independent implementation and verification of each story.

## Format: `[ID] [P?] [Story] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create base static scaffold in index.html
- [X] T002 Lay out initial HTML structure and placeholder UI in index.html
- [X] T003 [P] Add base CSS styles inline in index.html
- [X] T004 [P] Add base JS script tag in index.html

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [X] T005 Implement data model (Player, Order, Market, Game State) in index.html
- [X] T006 Implement simulation engine (mean-reverting stochastic process) in index.html
- [X] T007 [P] Implement localStorage best score persistence in index.html
- [X] T008 [P] Implement basic UI event wiring (button click handlers) in index.html

---

## Phase 3: User Story 1 - Trade and Score (P1)

**Goal**: Timed trading round, buy/sell, score maximization, improved chart rendering
**Independent Test**: Complete a round, verify trades, P&L, scores, and chart improvements (fixed x-axis, y-axis price labels, position status) are tracked and displayed

- [ ] T009 [US1] Implement round timer and state transitions in index.html
- [ ] T010 [US1] Implement buy/sell/close logic and trade history table in index.html
- [ ] T011 [US1] Implement live price chart with open position price line, fixed x-axis, y-axis price labels, and position status display in index.html
- [ ] T012 [US1] Implement score calculation and display (realized/unrealized P&L, best score) in index.html
- [ ] T013 [US1] Handle round end, update best score, and reset state in index.html

---

## Phase 4: User Story 2 - Adjust Simulation (P2)

**Goal**: Adjust volatility and tick speed before/during round
**Independent Test**: Change volatility/tick speed, observe effect on price movement

- [ ] T014 [US2] Implement volatility and tick speed controls in index.html
- [ ] T015 [US2] Wire controls to simulation engine and update chart in index.html
- [ ] T016 [US2] Validate input and handle edge cases for controls in index.html

---

## Phase 5: User Story 3 - Game Controls & Shortcuts (P3)

**Goal**: Use buttons and keyboard shortcuts for all game actions
**Independent Test**: Use all controls/shortcuts, verify correct game behavior

- [ ] T017 [US3] Implement start, pause, reset, buy, sell, close buttons in index.html
- [ ] T018 [US3] Implement keyboard shortcuts for all major actions in index.html
- [ ] T019 [US3] Provide clear UI feedback for all actions in index.html
- [ ] T020 [US3] Ensure all controls are keyboard accessible in index.html

---

## Final Phase: Polish & Cross-Cutting Concerns

- [ ] T021 Review and polish UI/UX for accessibility and responsiveness in index.html
- [ ] T022 [P] Test on all target browsers and devices (manual checklist)
- [ ] T023 [P] Validate CSS and JS size budgets in index.html
- [ ] T024 [P] Review edge case handling (invalid input, rapid actions, browser close) in index.html

---

## Dependencies

- Phase 1 → Phase 2 → US1 (Phase 3) → US2 (Phase 4) → US3 (Phase 5) → Polish
- US2 and US3 can begin after foundational tasks, but are independent of each other

## Parallel Execution Examples

- T003, T004 can be done in parallel after T002
- T007, T008 can be done in parallel after T006
- T022, T023, T024 can be done in parallel during polish

## MVP Scope

- Complete all tasks in Phase 1, Phase 2, and Phase 3 (User Story 1)
- This delivers a playable trading round with scoring and history

## Format Validation

- All tasks follow strict checklist format: `- [ ] T### [P?] [US?] Description with file path`
- Each user story has independent test criteria and is independently deliverable
- All file paths are explicit (index.html)

---

*End of tasks.md for GPT41 Market Challenge*
