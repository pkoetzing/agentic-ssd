
# Feature Specification: GPT41 Market Challenge

**Feature Branch**: `004-gpt41-market-challenge`  
**Created**: 2025-10-18  
**Status**: Draft  
**Input**: User description: "A browser-based simulation game to demonstrate intraday trading volatility and timing. Users try to 'buy low, sell high' based on simulated spot prices. Core features: live price chart, fixed time axis, open position price line, buy/sell/close buttons, score calculation, round timer, volatility control, tick speed control, trade history table, best score tracking, keyboard shortcuts. Simulation model: mean-reverting stochastic process, anchored around 100, random shocks via Box-Muller, volatility and tick speed adjustable. Controls: start round, pause, reset, buy, sell, close, round length, tick speed, volatility."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Trade and Score (Priority: P1)

As a user, I want to participate in a timed trading round, buying and selling based on simulated spot prices, so I can try to maximize my score by buying low and selling high.

**Why this priority**: This is the core gameplay loop and delivers the main value of the simulation.

**Independent Test**: Can be fully tested by completing a round and verifying that trades, P&L, and scores are tracked and displayed.

**Acceptance Scenarios**:
1. **Given** the game is started, **When** the user buys and sells during a round, **Then** the system logs trades, updates P&L, and displays the score.
2. **Given** a round is completed, **When** the timer ends, **Then** the final score is shown and best score is updated if applicable.

---

### User Story 2 - Adjust Simulation (Priority: P2)

As a user, I want to adjust volatility and tick speed before or during a round, so I can experience different market conditions and challenge levels.

**Why this priority**: Adjusting simulation parameters increases replay value and educational impact.

**Independent Test**: Can be tested by changing volatility/tick speed and observing their effect on price movement during a round.

**Acceptance Scenarios**:
1. **Given** the game is running, **When** the user changes volatility or tick speed, **Then** the price chart and simulation update accordingly.

---

### User Story 3 - Game Controls & Shortcuts (Priority: P3)

As a user, I want to use buttons and keyboard shortcuts to control the game (start, pause, reset, buy, sell, close), so I can interact efficiently and intuitively.

**Why this priority**: Efficient controls improve user experience and accessibility.

**Independent Test**: Can be tested by using all controls and shortcuts and verifying correct game behavior.

**Acceptance Scenarios**:
1. **Given** the game is loaded, **When** the user uses any control or shortcut, **Then** the corresponding action is performed and UI updates as expected.

---

### Edge Cases

- What happens if the user tries to buy or sell when the round is paused?
- How does the system handle rapid repeated button presses or shortcut keys?
- What if the user closes the browser mid-round? (Best score should persist, current round state may be lost)
- How does the system handle invalid input for round length, tick speed, or volatility?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST simulate spot prices using a mean-reverting stochastic process with adjustable volatility and tick speed.
- **FR-002**: System MUST display a live price chart with a fixed time axis and open position price line.
- **FR-003**: Users MUST be able to buy, sell, and close positions at any time during a round.
- **FR-004**: System MUST track and display realized and unrealized P&L, total score, and best score (persisted in localStorage).
- **FR-005**: System MUST provide controls for starting, pausing, resetting rounds, and adjusting round length, tick speed, and volatility.
- **FR-006**: System MUST log all trades with timestamp, action, price, and P&L in a trade history table.
- **FR-007**: System MUST support keyboard shortcuts for all major actions (B, S, C, Space, etc.).
- **FR-008**: System MUST handle edge cases such as invalid input, rapid user actions, and browser refresh/close gracefully.

### Key Entities

- **Trade**: Represents a buy/sell/close action. Attributes: timestamp, action, price, P&L.
- **Round**: Represents a single trading session. Attributes: start time, end time, duration, trades, score, volatility, tick speed.
- **Score**: Tracks realized/unrealized P&L and best score (persisted).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can complete a trading round and see their score and trade history within 5 minutes.
- **SC-002**: 95% of users can successfully buy, sell, and close positions using both buttons and keyboard shortcuts.
- **SC-003**: Users can adjust volatility and tick speed and observe changes in price movement in real time.
- **SC-004**: Best score persists across browser sessions for 100% of users.
- **SC-005**: No critical bugs or crashes during rapid user input or browser refresh/close events.

