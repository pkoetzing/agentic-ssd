# Data Model: Spot Trading Simulation Game

**Feature**: 003-claude-trading-game  
**Date**: 2025-10-17  
**Purpose**: Define data structures and state management for the trading game

## Overview

This game uses a simple client-side state model with no backend persistence. All data lives in a single global state object backed by sessionStorage for session continuity across page refreshes within the same browser session.

## Core Entities

### 1. GameState

The root state object containing all game data.

**Fields**:

| Field | Type | Description | Validation Rules |
|-------|------|-------------|------------------|
| `currentPrice` | number | Current spot price in dollars | Must be 50.00 ≤ price ≤ 150.00; starts at 100.00 |
| `priceHistory` | number[] | Array of all price points since game start | Max length 120 (one per second); values constrained to [50, 150] |
| `position` | Position \| null | Active trading position, or null if no position held | null when no position; object when position open |
| `score` | number | Cumulative profit/loss across all completed trades | Can be negative; precision to 2 decimal places |
| `transactions` | Transaction[] | History of all completed trades | Append-only; ordered chronologically |
| `timeRemaining` | number | Seconds remaining in current 120-second game session | Integer 0-120; decrements every second |
| `isRunning` | boolean | Whether game timer and price updates are active | true during gameplay; false before start or after end |
| `sessionStartTime` | number | Timestamp (milliseconds) when game session started | Set once at game start; used for transaction timestamps |

**Relationships**:
- GameState has zero-or-one Position
- GameState has zero-or-many Transactions
- GameState has 1-120 price points in priceHistory

**State Transitions**:
```
Initial → Running → Completed
  ↓         ↓          ↓
Reset ← ← ← ← ← ← ← ← ← 
```

- **Initial**: `isRunning=false, timeRemaining=120, position=null, score=0, transactions=[], priceHistory=[100]`
- **Running**: `isRunning=true, timeRemaining decrements, priceHistory grows`
- **Completed**: `isRunning=false, timeRemaining=0, final statistics available`
- **Reset**: Returns to Initial state with new price seed

**Example**:
```javascript
{
  currentPrice: 103.45,
  priceHistory: [100.00, 100.50, 101.20, 102.10, 103.45],
  position: {
    entryPrice: 101.20,
    entryTime: 1697548823000
  },
  score: -2.15,
  transactions: [
    {
      id: "tx_001",
      buyPrice: 105.00,
      sellPrice: 102.85,
      profit: -2.15,
      timestamp: 1697548820000
    }
  ],
  timeRemaining: 115,
  isRunning: true,
  sessionStartTime: 1697548800000
}
```

---

### 2. Position

Represents an open trading position (Buy executed, Sell not yet executed).

**Fields**:

| Field | Type | Description | Validation Rules |
|-------|------|-------------|------------------|
| `entryPrice` | number | Price at which Buy was executed | Must match a value from priceHistory at time of entry |
| `entryTime` | number | Timestamp (milliseconds) when Buy was clicked | Must be ≥ sessionStartTime and ≤ current time |

**Lifecycle**:
- Created when user clicks Buy button
- Exists as long as position is open
- Destroyed when user clicks Sell button (converted to Transaction)
- Must be destroyed (forced sell at current price) if game ends with open position

**Validation Rules**:
- Only one Position can exist at a time
- entryPrice must be within [50, 150] range
- entryTime must be valid Unix timestamp in milliseconds

**Example**:
```javascript
{
  entryPrice: 98.75,
  entryTime: 1697548815000
}
```

---

### 3. Transaction

Represents a completed trade (Buy followed by Sell).

**Fields**:

| Field | Type | Description | Validation Rules |
|-------|------|-------------|------------------|
| `id` | string | Unique transaction identifier | Format: "tx_NNN" where NNN is zero-padded 3-digit sequence |
| `buyPrice` | number | Price at which Buy was executed | Must be within [50, 150]; from Position.entryPrice |
| `sellPrice` | number | Price at which Sell was executed | Must be within [50, 150]; captured at Sell click moment |
| `profit` | number | Calculated profit/loss (sellPrice - buyPrice) | Can be negative; precision to 2 decimal places |
| `timestamp` | number | Timestamp (milliseconds) when Sell was executed | Must be > Position.entryTime and ≤ sessionStartTime + 120000 |

**Calculation Rules**:
- `profit = sellPrice - buyPrice`
- Profit is added to GameState.score
- No transaction fees or commissions (simplified model)

**Ordering**:
- Transactions array is append-only
- Chronologically ordered by timestamp
- Used for statistics (win rate, best/worst trades)

**Example**:
```javascript
{
  id: "tx_003",
  buyPrice: 97.50,
  sellPrice: 104.20,
  profit: 6.70,
  timestamp: 1697548845000
}
```

---

## Derived State (Computed Values)

These values are calculated from core entities and not stored:

| Property | Calculation | Purpose |
|----------|-------------|---------|
| `unrealizedPnL` | `currentPrice - position.entryPrice` (if position exists, else 0) | Show live profit/loss for open position |
| `winCount` | `transactions.filter(t => t.profit > 0).length` | Statistics: number of profitable trades |
| `lossCount` | `transactions.filter(t => t.profit < 0).length` | Statistics: number of losing trades |
| `winRate` | `(winCount / transactions.length) * 100` (or 0 if no trades) | Statistics: percentage of winning trades |
| `bestTrade` | `Math.max(...transactions.map(t => t.profit))` | Statistics: highest profit trade |
| `worstTrade` | `Math.min(...transactions.map(t => t.profit))` | Statistics: largest loss trade |
| `totalTrades` | `transactions.length` | Statistics: total completed trades |
| `averageProfit` | `score / transactions.length` (or 0 if no trades) | Statistics: average profit per trade |

---

## State Persistence

**Storage Mechanism**: Browser sessionStorage API

**Key**: `"spotTradingGame"` (single key stores entire serialized GameState)

**Serialization Format**: JSON

**Persistence Rules**:
- Save to sessionStorage after every state change (buy, sell, price update, timer tick)
- Load from sessionStorage on page load/refresh
- Clear sessionStorage on explicit Reset action
- sessionStorage automatically clears when browser tab/window closes (session-scoped)

**Example Storage**:
```javascript
// Save
sessionStorage.setItem('spotTradingGame', JSON.stringify(gameState));

// Load
const savedState = sessionStorage.getItem('spotTradingGame');
if (savedState) {
  gameState = JSON.parse(savedState);
}

// Clear
sessionStorage.removeItem('spotTradingGame');
```

---

## State Update Patterns

### Functional Updates

All state modifications use pure functions that return new state or mutate the global object explicitly.

```javascript
// Price update (every second)
function updatePrice() {
  const newPrice = generateNextPrice(gameState.currentPrice);
  gameState.currentPrice = newPrice;
  gameState.priceHistory.push(newPrice);
  
  if (newPrice >= 150 || newPrice <= 50) {
    // Circuit breaker triggered
    gameState.currentPrice = 100;
    gameState.priceHistory.push(100);
  }
  
  persistState();
}

// Buy action
function executeBuy(priceAtClick) {
  if (gameState.position !== null) return; // Already have position
  
  gameState.position = {
    entryPrice: priceAtClick,
    entryTime: Date.now()
  };
  
  persistState();
  updateUI();
}

// Sell action
function executeSell(priceAtClick) {
  if (gameState.position === null) return; // No position to sell
  
  const profit = priceAtClick - gameState.position.entryPrice;
  const transaction = {
    id: `tx_${String(gameState.transactions.length + 1).padStart(3, '0')}`,
    buyPrice: gameState.position.entryPrice,
    sellPrice: priceAtClick,
    profit: parseFloat(profit.toFixed(2)),
    timestamp: Date.now()
  };
  
  gameState.transactions.push(transaction);
  gameState.score += profit;
  gameState.score = parseFloat(gameState.score.toFixed(2)); // Maintain precision
  gameState.position = null;
  
  persistState();
  updateUI();
}

// Timer tick (every second)
function tickTimer() {
  gameState.timeRemaining--;
  
  if (gameState.timeRemaining <= 0) {
    endGame();
  }
  
  persistState();
}

// Reset game
function resetGame() {
  gameState.currentPrice = 100;
  gameState.priceHistory = [100];
  gameState.position = null;
  gameState.score = 0;
  gameState.transactions = [];
  gameState.timeRemaining = 120;
  gameState.isRunning = false;
  gameState.sessionStartTime = null;
  
  sessionStorage.removeItem('spotTradingGame');
  updateUI();
}
```

---

## Data Validation

### Price Bounds Enforcement

```javascript
function enforceCircuitBreaker(price) {
  if (price > 150) return 100; // Upper breaker hit
  if (price < 50) return 100;  // Lower breaker hit
  return price;
}
```

### Position Validation

```javascript
function canBuy() {
  return gameState.isRunning && 
         gameState.position === null && 
         gameState.timeRemaining > 0;
}

function canSell() {
  return gameState.isRunning && 
         gameState.position !== null && 
         gameState.timeRemaining > 0;
}
```

### Transaction ID Generation

```javascript
function generateTransactionId() {
  const nextId = gameState.transactions.length + 1;
  return `tx_${String(nextId).padStart(3, '0')}`;
}
```

---

## Schema Summary

```typescript
// TypeScript-style notation for clarity (actual implementation is vanilla JS)

interface GameState {
  currentPrice: number;           // 50.00 - 150.00
  priceHistory: number[];         // max 120 elements
  position: Position | null;      // zero or one
  score: number;                  // cumulative P&L, can be negative
  transactions: Transaction[];    // append-only history
  timeRemaining: number;          // 0 - 120 seconds
  isRunning: boolean;             // game active state
  sessionStartTime: number | null; // Unix timestamp in ms
}

interface Position {
  entryPrice: number;   // 50.00 - 150.00
  entryTime: number;    // Unix timestamp in ms
}

interface Transaction {
  id: string;           // "tx_001", "tx_002", etc.
  buyPrice: number;     // 50.00 - 150.00
  sellPrice: number;    // 50.00 - 150.00
  profit: number;       // can be negative, 2 decimal precision
  timestamp: number;    // Unix timestamp in ms
}
```

---

## Data Flow Diagram

```
User Actions                State Changes                    Persistence
────────────────────────────────────────────────────────────────────────

[Start Game] ───────────► gameState.isRunning = true ─────► sessionStorage
                          priceHistory = [100]
                          sessionStartTime = now()
                          
                ┌────────► currentPrice updates (1Hz) ────► sessionStorage
[Timer Tick] ───┤
                └────────► timeRemaining-- ────────────────► sessionStorage

[Buy Click] ────────────► position = { entryPrice, time } ─► sessionStorage
                          buyButton.disabled = true
                          sellButton.disabled = false

[Sell Click] ───────────► transactions.push(new Tx) ───────► sessionStorage
                          score += profit
                          position = null
                          buyButton.disabled = false
                          sellButton.disabled = true

[Reset Click] ──────────► Reset all state to defaults ────► clear storage
                          Confirm dialog first

[Page Load] ────────────► Load from sessionStorage ────────► (if exists)
                          OR initialize defaults
```

---

## Performance Considerations

1. **State Size**: Max ~10KB when serialized to JSON (120 prices + 50 transactions = ~2KB data)
2. **Update Frequency**: State persisted every second (timer tick) + on user actions
3. **sessionStorage Limit**: 5-10MB typical browser limit; game uses <1% of quota
4. **Memory Footprint**: Single global object, no memory leaks from closures
5. **Computation Cost**: All calculations O(1) except statistics (O(n) where n = transaction count, typically <50)

---

## Testing Checklist

Manual verification points for data model:

- [ ] Price starts at $100 and updates every second
- [ ] Price history grows to exactly 120 elements by game end
- [ ] Circuit breakers trigger at $50 and $150, reset to $100
- [ ] Buy creates position with correct entry price
- [ ] Buy disables Buy button, enables Sell button
- [ ] Sell calculates profit correctly: sellPrice - buyPrice
- [ ] Sell updates score cumulatively
- [ ] Sell creates transaction with sequential ID (tx_001, tx_002, etc.)
- [ ] Score can go negative from losses
- [ ] Transaction profit maintains 2 decimal precision
- [ ] Game state persists across page refresh (sessionStorage)
- [ ] Reset clears all state and sessionStorage
- [ ] Timer counts down from 120 to 0
- [ ] Game ends automatically at 0 seconds
- [ ] Open position forced-closed if game ends (auto-sell at current price)
- [ ] Statistics calculate correctly: win rate, best/worst trades, averages
