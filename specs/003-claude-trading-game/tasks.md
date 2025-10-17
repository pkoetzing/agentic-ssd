# Tasks: Spot Trading Simulation Game

**Input**: Design documents from `/specs/003-claude-trading-game/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/game-api.md

**Verification**: Follow the manual browser checklist defined in quickstart.md. Automated tests are out of scope per constitution.

**Organization**: Tasks are grouped by user story to enable independent implementation and verification of each story.

## Format: `[ID] [P?] [Story] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions
- **Single-file application**: All code in `specs/003-claude-trading-game/index.html`
- **Testing artifacts**: Manual checklist results documented in quickstart.md

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Create the single-page application scaffold with HTML structure

- [ ] T001 Create specs/003-claude-trading-game/index.html with basic HTML5 boilerplate structure
- [ ] T002 Add semantic HTML structure for game UI (header, chart container, controls, stats panel, footer)
- [ ] T003 Create inline CSS section with CSS custom properties for neon theme (colors, shadows, fonts)
- [ ] T004 Add canvas element with id="priceChart" for chart rendering in specs/003-claude-trading-game/index.html
- [ ] T005 Add inline script section with global gameState object initialization in specs/003-claude-trading-game/index.html

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T006 Implement initializeGame() function for DOMContentLoaded setup in specs/003-claude-trading-game/index.html
- [ ] T007 Implement sessionStorage persistence functions (persistState, loadState) in specs/003-claude-trading-game/index.html
- [ ] T008 Implement generateNextPrice() function with Brownian motion algorithm in specs/003-claude-trading-game/index.html
- [ ] T009 Implement circuit breaker logic ($50-$150 bounds with reset to $100) in specs/003-claude-trading-game/index.html
- [ ] T010 Implement dual-loop architecture (setInterval for 1-second price updates) in specs/003-claude-trading-game/index.html
- [ ] T011 Implement requestAnimationFrame loop for 60fps chart rendering in specs/003-claude-trading-game/index.html
- [ ] T012 Implement renderChart() function with Canvas API line drawing in specs/003-claude-trading-game/index.html
- [ ] T013 Apply neon glow effects to chart line using canvas shadowBlur in specs/003-claude-trading-game/index.html
- [ ] T014 Optimize CSS to stay within 50KB budget (target: 3-5KB) in specs/003-claude-trading-game/index.html
- [ ] T015 Optimize JavaScript to stay within 30KB budget (target: 15-20KB) in specs/003-claude-trading-game/index.html

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Start Game and View Live Prices (Priority: P1) 🎯 MVP

**Goal**: Users can launch the game and see a dynamic price chart updating every second with simulated market data

**Independent Verification**: Launch index.html in browser, observe chart renders with price starting at $100, prices update every second for 120 seconds, chart shows smooth animation at 60fps

### Implementation for User Story 1

- [ ] T016 [US1] Implement startGame() function to initialize 120-second game session in specs/003-claude-trading-game/index.html
- [ ] T017 [US1] Add Start/Play button with click event listener in specs/003-claude-trading-game/index.html
- [ ] T018 [US1] Implement timer countdown display (timeRemaining from 120 to 0) in specs/003-claude-trading-game/index.html
- [ ] T019 [US1] Implement currentPrice display with real-time updates in specs/003-claude-trading-game/index.html
- [ ] T020 [US1] Add visual indicators for price movement direction (up/down arrows or color changes) in specs/003-claude-trading-game/index.html
- [ ] T021 [US1] Implement price history array (max 120 data points) in specs/003-claude-trading-game/index.html
- [ ] T022 [US1] Implement chart time axis rendering (0-120 seconds, fixed scale) in specs/003-claude-trading-game/index.html
- [ ] T023 [US1] Implement chart price axis rendering ($50-$150 range) in specs/003-claude-trading-game/index.html
- [ ] T024 [US1] Add grid lines to chart for readability in specs/003-claude-trading-game/index.html
- [ ] T025 [US1] Implement endGame() function for session completion at timeRemaining=0 in specs/003-claude-trading-game/index.html

### Manual Verification for User Story 1

- [ ] T026 [US1] Run manual browser checklist items 1-4 from quickstart.md (game start, price display, chart rendering, timer) across Chrome/Firefox/Safari/Edge
- [ ] T027 [US1] Verify 60fps chart animation using browser DevTools Performance panel
- [ ] T028 [US1] Verify 1-second price update intervals using console.log timestamps
- [ ] T029 [US1] Verify circuit breakers trigger at $50 and $150 with reset to $100

**Checkpoint**: At this point, User Story 1 should be fully functional - users can watch live price simulation for 120 seconds

---

## Phase 4: User Story 2 - Execute Buy Transaction (Priority: P2)

**Goal**: Users can click "Buy" button to open a position at current market price, with confirmation and position tracking

**Independent Verification**: Start game, wait for any price point, click Buy, verify button disables, position recorded with correct entry price and timestamp, Sell button enables

### Implementation for User Story 2

- [ ] T030 [US2] Add Buy button HTML element with id="buyButton" in specs/003-claude-trading-game/index.html
- [ ] T031 [US2] Implement executeBuy() function to create Position object in specs/003-claude-trading-game/index.html
- [ ] T032 [US2] Add price locking logic to capture price at exact click moment in specs/003-claude-trading-game/index.html
- [ ] T033 [US2] Implement button disable during transaction processing in specs/003-claude-trading-game/index.html
- [ ] T034 [US2] Add position status display showing "Position: HOLDING" in specs/003-claude-trading-game/index.html
- [ ] T035 [US2] Add entry price display showing "Entry: $XX.XX" in specs/003-claude-trading-game/index.html
- [ ] T036 [US2] Implement unrealizedPnL calculation (currentPrice - position.entryPrice) in specs/003-claude-trading-game/index.html
- [ ] T037 [US2] Add live unrealized P&L display with color coding (green=profit, red=loss) in specs/003-claude-trading-game/index.html
- [ ] T038 [US2] Add visual feedback for Buy transaction (flash, confirmation message) in specs/003-claude-trading-game/index.html
- [ ] T039 [US2] Implement Buy button state management (disable when position held, enable when no position) in specs/003-claude-trading-game/index.html
- [ ] T040 [US2] Integrate Buy action with sessionStorage persistence in specs/003-claude-trading-game/index.html

### Manual Verification for User Story 2

- [ ] T041 [US2] Run manual browser checklist items 5-6 from quickstart.md (Buy button, position tracking)
- [ ] T042 [US2] Verify Buy button disabled during processing (<200ms response time)
- [ ] T043 [US2] Verify price lock prevents slippage during transaction
- [ ] T044 [US2] Verify unrealized P&L updates correctly as price changes after Buy
- [ ] T045 [US2] Verify sessionStorage persists position across page refresh

**Checkpoint**: At this point, User Story 2 should be fully functional - users can buy and track positions independently

---

## Phase 5: User Story 3 - Execute Sell Transaction and Calculate Profit (Priority: P2)

**Goal**: Users can close positions by clicking "Sell" to realize profit/loss, with automatic score calculation and transaction history

**Independent Verification**: Start game, execute Buy, wait for price change, click Sell, verify profit calculated correctly, score updates, transaction recorded, position cleared

### Implementation for User Story 3

- [ ] T046 [US3] Add Sell button HTML element with id="sellButton" in specs/003-claude-trading-game/index.html
- [ ] T047 [US3] Implement executeSell() function to close position and create Transaction in specs/003-claude-trading-game/index.html
- [ ] T048 [US3] Implement profit calculation logic (sellPrice - buyPrice) in specs/003-claude-trading-game/index.html
- [ ] T049 [US3] Implement score update logic (cumulative profit/loss) in specs/003-claude-trading-game/index.html
- [ ] T050 [US3] Implement transaction ID generation ("tx_001", "tx_002", etc.) in specs/003-claude-trading-game/index.html
- [ ] T051 [US3] Add Transaction object to transactions array with all required fields in specs/003-claude-trading-game/index.html
- [ ] T052 [US3] Add current score display with "Score: $XX.XX" in specs/003-claude-trading-game/index.html
- [ ] T053 [US3] Implement Sell button state management (disable when no position, enable when position held) in specs/003-claude-trading-game/index.html
- [ ] T054 [US3] Add visual feedback for Sell transaction (flash, profit/loss message) in specs/003-claude-trading-game/index.html
- [ ] T055 [US3] Clear position display after Sell completes in specs/003-claude-trading-game/index.html
- [ ] T056 [US3] Integrate Sell action with sessionStorage persistence in specs/003-claude-trading-game/index.html
- [ ] T057 [US3] Implement forced sell on game end if position still open in specs/003-claude-trading-game/index.html

### Manual Verification for User Story 3

- [ ] T058 [US3] Run manual browser checklist items 7-8 from quickstart.md (Sell button, score calculation)
- [ ] T059 [US3] Verify profit/loss calculation accuracy (2 decimal places, no rounding errors)
- [ ] T060 [US3] Verify score accumulates correctly across multiple buy-sell cycles
- [ ] T061 [US3] Verify Sell button disabled when no position held
- [ ] T062 [US3] Verify forced sell at game end captures current price correctly

**Checkpoint**: At this point, User Stories 1, 2, AND 3 should all work - complete buy-sell trading cycle functional

---

## Phase 6: User Story 4 - View Game Statistics and Performance (Priority: P3)

**Goal**: Users can view detailed performance metrics including win rate, best/worst trades, and transaction history

**Independent Verification**: Complete multiple trades (some profitable, some losing), verify all statistics calculate correctly, transaction history displays all trades

### Implementation for User Story 4

- [ ] T063 [US4] Add statistics panel HTML structure (collapsible or always-visible) in specs/003-claude-trading-game/index.html
- [ ] T064 [US4] Implement calculateStatistics() function for derived state in specs/003-claude-trading-game/index.html
- [ ] T065 [US4] Add total trades count display in specs/003-claude-trading-game/index.html
- [ ] T066 [US4] Add win count and loss count displays in specs/003-claude-trading-game/index.html
- [ ] T067 [US4] Implement win rate calculation ((winCount / totalTrades) * 100) in specs/003-claude-trading-game/index.html
- [ ] T068 [US4] Add win rate percentage display in specs/003-claude-trading-game/index.html
- [ ] T069 [US4] Implement best trade identification (max profit) in specs/003-claude-trading-game/index.html
- [ ] T070 [US4] Implement worst trade identification (min profit/max loss) in specs/003-claude-trading-game/index.html
- [ ] T071 [US4] Add best/worst trade displays with values in specs/003-claude-trading-game/index.html
- [ ] T072 [US4] Implement average profit per trade calculation in specs/003-claude-trading-game/index.html
- [ ] T073 [US4] Add transaction history table/list rendering in specs/003-claude-trading-game/index.html
- [ ] T074 [US4] Add per-transaction details (ID, buy price, sell price, profit, timestamp) in specs/003-claude-trading-game/index.html
- [ ] T075 [US4] Style profitable trades in green, losing trades in red in specs/003-claude-trading-game/index.html
- [ ] T076 [US4] Update statistics display after each Sell transaction in specs/003-claude-trading-game/index.html

### Manual Verification for User Story 4

- [ ] T077 [US4] Run manual browser checklist item 9 from quickstart.md (statistics display)
- [ ] T078 [US4] Verify win rate calculation with test data (3 wins, 2 losses = 60%)
- [ ] T079 [US4] Verify best/worst trade identification across 5+ transactions
- [ ] T080 [US4] Verify transaction history shows all trades in chronological order
- [ ] T081 [US4] Verify statistics update in real-time after each Sell

**Checkpoint**: At this point, all core user stories are complete - full game functionality with analytics

---

## Phase 7: User Story 5 - Reset Game and Start New Session (Priority: P3)

**Goal**: Users can reset game to fresh state, clearing all progress and starting new session with different price patterns

**Independent Verification**: Complete a game session, click Reset, confirm dialog appears, accept reset, verify all state cleared (score=0, position=null, transactions=[], new price pattern)

### Implementation for User Story 5

- [ ] T082 [US5] Add Reset button HTML element with id="resetButton" in specs/003-claude-trading-game/index.html
- [ ] T083 [US5] Implement resetGame() function to clear all state in specs/003-claude-trading-game/index.html
- [ ] T084 [US5] Add confirmation dialog for reset action in specs/003-claude-trading-game/index.html
- [ ] T085 [US5] Implement state reset logic (score=0, position=null, transactions=[], priceHistory=[100]) in specs/003-claude-trading-game/index.html
- [ ] T086 [US5] Clear sessionStorage on reset in specs/003-claude-trading-game/index.html
- [ ] T087 [US5] Reset all UI displays to initial state in specs/003-claude-trading-game/index.html
- [ ] T088 [US5] Re-enable Start button after reset in specs/003-claude-trading-game/index.html
- [ ] T089 [US5] Generate new random price seed for fresh volatility pattern in specs/003-claude-trading-game/index.html
- [ ] T090 [US5] Stop any running timers/animations before reset in specs/003-claude-trading-game/index.html

### Manual Verification for User Story 5

- [ ] T091 [US5] Run manual browser checklist item 10 from quickstart.md (reset functionality)
- [ ] T092 [US5] Verify confirmation dialog prevents accidental reset
- [ ] T093 [US5] Verify all state completely cleared after reset
- [ ] T094 [US5] Verify new session generates different price pattern than previous
- [ ] T095 [US5] Verify sessionStorage cleared after reset

**Checkpoint**: All user stories complete - full game lifecycle functional

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories and final quality checks

- [ ] T096 [P] Add responsive CSS for mobile/tablet viewports in specs/003-claude-trading-game/index.html
- [ ] T097 [P] Implement keyboard shortcuts (Space=Start, B=Buy, S=Sell, R=Reset) in specs/003-claude-trading-game/index.html
- [ ] T098 [P] Add accessibility attributes (ARIA labels, roles) to interactive elements in specs/003-claude-trading-game/index.html
- [ ] T099 Add loading state/spinner during game initialization in specs/003-claude-trading-game/index.html
- [ ] T100 Optimize canvas rendering performance (reduce redraws, use clipping) in specs/003-claude-trading-game/index.html
- [ ] T101 Add error handling for sessionStorage quota exceeded in specs/003-claude-trading-game/index.html
- [ ] T102 Add console.error logging for debugging edge cases in specs/003-claude-trading-game/index.html
- [ ] T103 Implement graceful degradation for browsers without Canvas support in specs/003-claude-trading-game/index.html
- [ ] T104 Add chart axis labels (time, price) for clarity in specs/003-claude-trading-game/index.html
- [ ] T105 Add visual indicator for circuit breaker events in specs/003-claude-trading-game/index.html
- [ ] T106 Polish neon theme aesthetics (shadows, glows, animations) in specs/003-claude-trading-game/index.html
- [ ] T107 Add favicon and meta tags in specs/003-claude-trading-game/index.html
- [ ] T108 [P] Execute full manual browser checklist from quickstart.md across all 4 browsers (Chrome, Firefox, Safari, Edge)
- [ ] T109 [P] Perform DevTools audit (Performance, Accessibility, Best Practices)
- [ ] T110 Verify final file size meets constitution budget (total <27KB)
- [ ] T111 [P] Update quickstart.md with any implementation deviations or notes
- [ ] T112 Document deployment procedure in quickstart.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup (Phase 1) completion - BLOCKS all user stories
- **User Stories (Phase 3-7)**: All depend on Foundational (Phase 2) completion
  - User stories can proceed in parallel (if different developers) OR sequentially by priority
  - US1 (P1) is MVP - must complete first if sequential
  - US2 + US3 (both P2) can run in parallel once US1 done
  - US4 + US5 (both P3) can run in parallel once US2 + US3 done
- **Polish (Phase 8)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Foundation only - No dependencies on other stories ✅ Independent
- **User Story 2 (P2)**: Foundation only - No dependencies on other stories ✅ Independent (requires US1 for complete experience but technically independent)
- **User Story 3 (P2)**: Foundation + US2 (needs Buy to exist before Sell) ⚠️ Depends on US2
- **User Story 4 (P3)**: Foundation + US3 (needs transactions to calculate statistics) ⚠️ Depends on US3
- **User Story 5 (P3)**: Foundation only - Can test reset even without other features ✅ Independent

### Within Each User Story

- HTML structure before JavaScript functions
- Core functions before UI integration
- Implementation before manual verification
- Story complete and verified before moving to next priority

### Parallel Opportunities

- **Phase 1**: Tasks T001-T005 can run sequentially (single file)
- **Phase 2**: Tasks T006-T015 must run sequentially (shared functions in single file)
- **Phase 3-7**: If team has 5 developers, all 5 user stories can start after Phase 2 completes
  - Dev 1: US1 (T016-T029)
  - Dev 2: US2 (T030-T045) 
  - Dev 3: US3 (T046-T062)
  - Dev 4: US4 (T063-T081)
  - Dev 5: US5 (T082-T095)
- **Phase 8**: Tasks T096-T098 marked [P] can run in parallel, rest sequential
- **Reality**: Single-file architecture means most work is sequential to avoid merge conflicts

---

## Parallel Example: Multi-Story Development (if team has capacity)

```bash
# After Foundational Phase completes, all stories can start:

Developer A works on User Story 1:
- Task T016-T025: Core price display and chart rendering
- Task T026-T029: Manual verification

Developer B works on User Story 2 (in separate branch or different sections):
- Task T030-T040: Buy button implementation
- Task T041-T045: Manual verification

Developer C works on User Story 5 (least dependent):
- Task T082-T090: Reset functionality
- Task T091-T095: Manual verification

# Merge strategy: US1 → US2 → US3 → US4 → US5 → Polish
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup → HTML scaffold ready
2. Complete Phase 2: Foundational → Chart rendering and price simulation working
3. Complete Phase 3: User Story 1 → Full price display and chart animation
4. **STOP and VALIDATE**: Run manual checklist for US1 across 4 browsers
5. Deploy to web host → Users can watch live price simulation (educational value!)

**MVP Deliverable**: Functional market price visualization demonstrating volatility

### Incremental Delivery (Recommended)

1. **Sprint 1**: Setup + Foundational + US1 → Price display MVP
2. **Sprint 2**: US2 + US3 → Complete trading cycle (Buy + Sell)
3. **Sprint 3**: US4 → Add statistics and analytics
4. **Sprint 4**: US5 + Polish → Reset, refinements, cross-browser testing

Each sprint delivers independently verifiable value.

### Parallel Team Strategy (if 3+ developers available)

1. **Week 1**: Entire team completes Setup + Foundational together
2. **Week 2**: Once Foundational done:
   - Developer A: User Story 1 (MVP path)
   - Developer B: User Story 2 + 3 (trading cycle)
   - Developer C: User Story 4 + 5 (analytics + reset)
3. **Week 3**: Integration, testing, polish
4. Use feature branches and careful merge planning (single file means high conflict risk)

---

## Notes

- **Single-file architecture**: All tasks modify `specs/003-claude-trading-game/index.html` - coordination essential
- **Constitution compliance**: Tasks T014, T015, T110 verify budget constraints (CSS ≤50KB, JS ≤30KB)
- **Manual testing focus**: No automated tests per constitution - comprehensive manual checklist in quickstart.md
- **Performance targets**: 60fps (Task T027), <200ms button response (Task T042), 1-second price updates (Task T028)
- **Browser targets**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+ (Tasks T026, T108)
- **Zero dependencies**: All tasks use vanilla HTML/CSS/JS, no external libraries or frameworks
- **Session persistence**: sessionStorage used for state continuity (Tasks T007, T040, T056, T086)
- Commit strategy: Commit after each phase or logical task group to enable rollback
- Testing strategy: Manual verification tasks run after implementation, results documented in quickstart.md
- Each user story delivers independent educational value about trading concepts
