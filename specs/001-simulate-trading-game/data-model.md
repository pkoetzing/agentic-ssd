# Data Model

## Entities

### Price Tick
- Fields:
  - `timestamp` (number; epoch ms relative to session start)
  - `price` (number; >= 0, precision to two decimals)
  - `direction` ("up" | "down" | "flat")
  - `percentChange` (number; comparison to previous tick, range -100 to 100)
- Relationships: linked to `GameSession.priceHistory` in chronological order.
- Validation Rules:
  - Clamp `price` to a configurable min/max band to prevent unrealistic spikes.
  - `direction` derived from difference between consecutive ticks.

### Trade Action
- Fields:
  - `id` (string; unique per trade)
  - `type` ("buy" | "sell")
  - `timestamp` (number; epoch ms relative to session start)
  - `price` (number; captured tick price)
  - `profitLoss` (number; required for `sell` trades only)
- Relationships: appended to `GameSession.trades` in the order executed.
- Validation Rules:
  - Enforce alternating `buy` then `sell`; reject duplicate actions while position state conflicts.
  - `profitLoss` calculated only when closing a position.

### Game Session
- Fields:
  - `id` (string; unique per session)
  - `startedAt` (Date)
  - `durationSeconds` (number; default 180–300)
  - `timeRemaining` (number; derived)
  - `priceHistory` (PriceTick[]; retains last 60 seconds minimum)
  - `trades` (TradeAction[])
  - `openPosition` (object | null with `buyPrice`, `timestamp`)
  - `score` (number; cumulative realized P/L)
  - `status` ("pending" | "active" | "ended")
- Relationships: owns ticks and trades; exposes data to UI components.
- Validation Rules:
  - Transition `status` to `ended` when timer hits zero or player exits.
  - Auto-close `openPosition` at last tick price on session end.

### Scoreboard Entry
- Fields:
  - `sessionId` (string)
  - `finalScore` (number)
  - `tradeCount` (number)
  - `bestTradeMargin` (number)
- Relationships: derived summary for in-session display only (no persistence).
- Validation Rules:
  - `tradeCount` equals length of executed `sell` actions.
  - `bestTradeMargin` computed as max of trade profit/loss.

## State Transitions
- `GameSession.status` flows `pending → active → ended`.
- `openPosition` moves from `null` → `{ buyPrice, timestamp }` on buy, returns to `null` on sell or forced close.
- `score` increments by each realized `profitLoss` when sell finalizes.
