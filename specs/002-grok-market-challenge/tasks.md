# Tasks: Spot Market Challenge

**Input**: Design documents from `/specs/002-grok-market-challenge/`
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
- [x] T002 Add canvas element for price chart rendering in index.html
- [x] T003 Add UI containers for trading controls and statistics display in index.html
- [x] T004 Add containers for capital, P&L, and trade count displays in index.html
- [x] T005 Add timer display and game state overlays in index.html

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T006 [P] Add CSS reset and custom properties for trading colors in index.html
- [x] T007 [P] Implement basic layout (flexbox) for game container in index.html
- [x] T008 [P] Add JavaScript constants for market simulation parameters in index.html
- [x] T009 [P] Implement GameState initialization function in index.html
- [x] T010 [P] Add canvas setup and basic chart rendering context in index.html

---

## Phase 3: User Story 1 - Core Trading Mechanics (Priority: P1)

**Goal**: Enable buying and selling assets with accurate profit calculations

**Independent Verification**: Verify buy/sell buttons work correctly with proper capital/asset validation

### Manual Verification for User Story 1

- [ ] T011 [US1] Test buy/sell mechanics with various capital amounts and log observations in plan.md
- [ ] T012 [P] [US1] Update launch notes with trading behavior

### Implementation for User Story 1

- [x] T013 [US1] Implement buy button functionality with capital validation in index.html
- [x] T014 [US1] Implement sell button functionality with asset validation in index.html
- [x] T015 [US1] Add profit/loss calculation for sell trades in index.html
- [x] T016 [US1] Implement transaction fee calculation (0.1%) in index.html
- [x] T017 [US1] Add trade history recording and statistics tracking in index.html

---

## Phase 4: User Story 2 - Price Chart Visualization (Priority: P2)

**Goal**: Display real-time price chart that updates every 3 seconds with market data

**Independent Verification**: Verify chart renders correctly and updates at proper intervals

### Manual Verification for User Story 2

- [ ] T018 [US2] Test chart rendering and price updates and record results in plan.md
- [ ] T019 [P] [US2] Document chart performance and visual quality

### Implementation for User Story 2

- [ ] T020 [US2] Implement price history data structure in index.html
- [ ] T021 [US2] Add line chart drawing function with proper scaling in index.html
- [ ] T022 [US2] Implement chart axis labels and grid lines in index.html
- [ ] T023 [US2] Add smooth chart updates every 3 seconds in index.html
- [ ] T024 [US2] Implement chart scrolling for historical data in index.html

---

## Phase 5: User Story 3 - Score and Performance Tracking (Priority: P3)

**Goal**: Display capital, profit/loss, and trading statistics in real-time

**Independent Verification**: Verify all statistics update correctly after trades and show accurate performance

### Manual Verification for User Story 3

- [ ] T025 [US3] Perform regression sweep of statistics calculations and log observations in plan.md
- [ ] T026 [P] [US3] Update launch notes with statistics behavior

### Implementation for User Story 3

- [ ] T027 [US3] Implement real-time capital display updates in index.html
- [ ] T028 [US3] Add profit/loss calculation and display in index.html
- [ ] T029 [US3] Implement trade count and win rate statistics in index.html
- [ ] T030 [US3] Add best/worst trade tracking in index.html
- [ ] T031 [US3] Create final results summary screen in index.html

---

## Phase 6: User Story 4 - Market Volatility Education (Priority: P4)

**Goal**: Demonstrate realistic market volatility patterns through price movements

**Independent Verification**: Verify price simulation creates educational volatility patterns

### Manual Verification for User Story 4

- [ ] T032 [US4] Test market simulation patterns and record volatility behavior in plan.md
- [ ] T033 [P] [US4] Document educational value of volatility patterns

### Implementation for User Story 4

- [ ] T034 [US4] Implement random walk with mean reversion algorithm in index.html
- [ ] T035 [US4] Add volatility clustering for realistic market behavior in index.html
- [ ] T036 [US4] Implement configurable market parameters in index.html
- [ ] T037 [US4] Add price movement pattern recognition in index.html

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final improvements, controls, and constitution compliance

- [ ] T038 [P] Implement game timer (2-minute sessions) in index.html
- [ ] T039 [P] Add game start and restart functionality in index.html
- [ ] T040 [P] Implement auto-pause on window blur in index.html
- [ ] T041 [P] Add trading instructions and controls display in index.html
- [ ] T042 [P] Create game over and results overlay screens in index.html
- [ ] T043 [P] Optimize payload size (remove comments, minify if needed) in index.html
- [ ] T044 [P] Execute final manual browser checklist and constitution compliance check
- [ ] T045 [P] Update quickstart.md with final implementation notes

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
- **User Story 2 (P2)**: Depends on US1 completion - Adds visualization to existing trading mechanics
- **User Story 3 (P3)**: Depends on US1 completion - Adds statistics to existing trading
- **User Story 4 (P4)**: Depends on US2 completion - Enhances market simulation for educational value

### Within Each User Story

- Manual verification checklist MUST be executed before closing the story
- Core functionality before visual enhancements
- Basic calculations before advanced statistics
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel (different HTML sections)
- All Foundational tasks marked [P] can run in parallel (CSS and JS sections are independent)
- Manual verification tasks can be executed in parallel once implementation is code-complete
- Within chart visualization (US2), data structure and rendering can be parallel
- Polish tasks are mostly independent and can run in parallel

---

## Parallel Example: Foundational Phase

**Can be implemented simultaneously**:
- CSS reset and properties (T006) - Pure CSS, no JS dependencies
- Layout implementation (T007) - Pure CSS, no JS dependencies
- Market constants (T008) - Pure JS constants, no DOM dependencies
- Game state initialization (T009) - Pure JS, no DOM dependencies
- Canvas setup (T010) - Requires HTML canvas element from T002

**Execution**: Start all 5 tasks simultaneously, complete in ~30 minutes total

---

## Task Completion Criteria

### Setup Phase (T001-T005)
- [ ] HTML file exists with proper DOCTYPE and structure
- [ ] Canvas element present with proper ID
- [ ] UI containers exist for all required displays
- [ ] Basic semantic HTML structure complete
- [ ] No JavaScript or CSS required yet

### Foundational Phase (T006-T010)
- [ ] CSS reset applied and custom properties defined
- [ ] Layout renders properly on desktop and mobile
- [ ] JavaScript constants defined and accessible
- [ ] GameState object initializes without errors
- [ ] Canvas context created and basic drawing works

### User Story 1 (T011-T017)
- [ ] Buy button executes trades with capital validation
- [ ] Sell button executes trades with asset validation
- [ ] Profit calculations are mathematically correct
- [ ] Transaction fees applied consistently (0.1%)
- [ ] Trade history records all transactions properly

### User Story 2 (T018-T024)
- [ ] Chart renders visible line with price data
- [ ] Price updates occur exactly every 3 seconds
- [ ] Chart scales properly with price range
- [ ] Axis labels are readable and accurate
- [ ] Historical data scrolls correctly

### User Story 3 (T025-T031)
- [ ] Capital display updates immediately after trades
- [ ] P&L calculations match trade results
- [ ] Trade statistics are accurate and complete
- [ ] Best/worst trade tracking works
- [ ] Results screen shows comprehensive summary

### User Story 4 (T032-T037)
- [ ] Price simulation generates realistic patterns
- [ ] Mean reversion behavior is observable
- [ ] Volatility creates trading opportunities
- [ ] Market parameters are configurable
- [ ] Educational patterns are demonstrable

### Polish Phase (T038-T045)
- [ ] Timer counts down accurately from 2 minutes
- [ ] Game starts and restarts properly
- [ ] Auto-pause works on window blur
- [ ] Instructions are clear and helpful
- [ ] Final payload size within 80KB limit
- [ ] All browser checklist items pass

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
- **User Story 2 (P2)**: Depends on US1 completion - Adds visualization to existing trading mechanics
- **User Story 3 (P3)**: Depends on US1 completion - Adds statistics to existing trading
- **User Story 4 (P4)**: Depends on US2 completion - Enhances market simulation for educational value

### Within Each User Story

- Manual verification checklist MUST be executed before closing the story
- Core functionality before visual enhancements
- Basic calculations before advanced statistics
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel (different HTML sections)
- All Foundational tasks marked [P] can run in parallel (CSS and JS sections are independent)
- Manual verification tasks can be executed in parallel once implementation is code-complete
- Within chart visualization (US2), data structure and rendering can be parallel
- Polish tasks are mostly independent and can run in parallel

### Parallel Example: Foundational Phase

**Can be implemented simultaneously**:
- CSS reset and properties (T006) - Pure CSS, no JS dependencies
- Layout implementation (T007) - Pure CSS, no JS dependencies
- Market constants (T008) - Pure JS constants, no DOM dependencies
- Game state initialization (T009) - Pure JS, no DOM dependencies
- Canvas setup (T010) - Requires HTML canvas element from T002

**Execution**: Start all 5 tasks simultaneously, complete in ~30 minutes total

---

## Task Completion Criteria

### Setup Phase (T001-T005)
- [ ] HTML file exists with proper DOCTYPE and structure
- [ ] Canvas element present with proper ID
- [ ] UI containers exist for all required displays
- [ ] Basic semantic HTML structure complete
- [ ] No JavaScript or CSS required yet

### Foundational Phase (T006-T010)
- [ ] CSS reset applied and custom properties defined
- [ ] Layout renders properly on desktop and mobile
- [ ] JavaScript constants defined and accessible
- [ ] GameState object initializes without errors
- [ ] Canvas context created and basic drawing works

### User Story 1 (T011-T017)
- [ ] Buy button executes trades with capital validation
- [ ] Sell button executes trades with asset validation
- [ ] Profit calculations are mathematically correct
- [ ] Transaction fees applied consistently (0.1%)
- [ ] Trade history records all transactions properly

### User Story 2 (T018-T024)
- [ ] Chart renders visible line with price data
- [ ] Price updates occur exactly every 3 seconds
- [ ] Chart scales properly with price range
- [ ] Axis labels are readable and accurate
- [ ] Historical data scrolls correctly

### User Story 3 (T025-T031)
- [ ] Capital display updates immediately after trades
- [ ] P&L calculations match trade results
- [ ] Trade statistics are accurate and complete
- [ ] Best/worst trade tracking works
- [ ] Results screen shows comprehensive summary

### User Story 4 (T032-T037)
- [ ] Price simulation generates realistic patterns
- [ ] Mean reversion behavior is observable
- [ ] Volatility creates trading opportunities
- [ ] Market parameters are configurable
- [ ] Educational patterns are demonstrable

### Polish Phase (T038-T045)
- [ ] Timer counts down accurately from 2 minutes
- [ ] Game starts and restarts properly
- [ ] Auto-pause works on window blur
- [ ] Instructions are clear and helpful
- [ ] Final payload size within 80KB limit
- [ ] All browser checklist items pass