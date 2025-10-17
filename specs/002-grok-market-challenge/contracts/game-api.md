# Game API Contract: Spot Market Challenge

**Type**: Client-Side JavaScript API
**Date**: 2025-10-17
**Feature**: Spot Market Challenge

## Overview

This document defines the internal JavaScript API for the Spot Market Challenge trading simulation game. Since this is a purely client-side application with no external services, this "contract" describes the function signatures and data flows within the single-page application.

## Core Game API

### State Management

#### `initializeGame(): GameState`

Initializes a new game state for a trading session.

**Parameters**: None

**Returns**: `GameState` object
```javascript
{
  capital: number,           // Starting capital ($10,000.00)
  ownedAssets: number,       // Quantity of assets owned (0)
  averageBuyPrice: number | null, // Average price paid for assets
  priceHistory: Array<PricePoint>, // Historical price data
  trades: Array<Trade>,      // Complete trade history
  currentPrice: number,      // Current market price
  timeRemaining: number,     // Seconds remaining (120)
  isActive: boolean,         // Whether session is active
  isGameOver: boolean,       // Whether session has ended
  startTime: number,         // Session start timestamp
  lastPriceUpdate: number    // Last price update timestamp
}
```

**Side Effects**: None (pure function)

---

#### `resetGame(): GameState`

Resets game to initial state for a new trading session.

**Parameters**: None

**Returns**: Fresh `GameState` object

**Side Effects**: None (pure function)

---

### Market Simulation

#### `generateNextPrice(currentPrice: number): number`

Generates the next price point using random walk with mean reversion.

**Parameters**:
- `currentPrice`: Current market price

**Returns**: New price value (positive number)

**Side Effects**: Uses `Math.random()` for stochastic simulation

**Algorithm**: Random walk with mean reversion and volatility clustering

---

#### `updatePriceHistory(state: GameState): GameState`

Adds a new price point to the price history.

**Parameters**:
- `state`: Current GameState

**Returns**: Updated `GameState` with new price point added

**Side Effects**: None (pure function)

**Behavior**: Maintains maximum history length (100 points), removes oldest if exceeded

---

### Trading Operations

#### `executeBuy(state: GameState, quantity: number): GameState`

Executes a buy order for the specified quantity of assets.

**Parameters**:
- `state`: Current GameState
- `quantity`: Number of assets to purchase

**Returns**: Updated `GameState` with trade executed (or unchanged if invalid)

**Side Effects**: None (pure function)

**Validation**:
- Sufficient capital available (price × quantity × 1.001 ≤ capital)
- Quantity must be positive
- Game must be active

**Effects**:
- Deducts cost + fee from capital
- Increases owned assets
- Updates average buy price
- Records trade in history

---

#### `executeSell(state: GameState, quantity: number): GameState`

Executes a sell order for the specified quantity of assets.

**Parameters**:
- `state`: Current GameState
- `quantity`: Number of assets to sell

**Returns**: Updated `GameState` with trade executed (or unchanged if invalid)

**Side Effects**: None (pure function)

**Validation**:
- Sufficient assets owned (quantity ≤ ownedAssets)
- Quantity must be positive
- Game must be active

**Effects**:
- Adds revenue - fee to capital
- Decreases owned assets
- Calculates and records profit/loss
- Resets average buy price if no assets remain
- Records trade in history

---

#### `calculateMaxBuyQuantity(state: GameState): number`

Calculates the maximum quantity of assets that can be purchased with available capital.

**Parameters**:
- `state`: Current GameState

**Returns**: Maximum affordable quantity (integer)

**Side Effects**: None (pure function)

**Formula**: `Math.floor(capital / (currentPrice * 1.001))`

---

### Statistics & Calculations

#### `calculatePortfolioValue(state: GameState): number`

Calculates the total current portfolio value.

**Parameters**:
- `state`: Current GameState

**Returns**: Total value (capital + assets × currentPrice)

**Side Effects**: None (pure function)

---

#### `calculateTotalPnL(state: GameState): number`

Calculates total profit/loss for the session.

**Parameters**:
- `state`: Current GameState

**Returns**: Net profit/loss (portfolioValue - 10000)

**Side Effects**: None (pure function)

---

#### `calculateWinRate(state: GameState): number`

Calculates the percentage of profitable trades.

**Parameters**:
- `state`: Current GameState

**Returns**: Win rate as percentage (0-100)

**Side Effects**: None (pure function)

**Formula**: `(profitableTrades / totalTrades) × 100`

---

#### `getBestTrade(state: GameState): Trade | null`

Finds the trade with the highest profit.

**Parameters**:
- `state`: Current GameState

**Returns**: Most profitable Trade object or null if no profitable trades

**Side Effects**: None (pure function)

---

### Game Flow Control

#### `startGame(state: GameState): GameState`

Starts a new trading session.

**Parameters**:
- `state`: Current GameState

**Returns**: Updated `GameState` with session started

**Side Effects**: Sets startTime, enables price updates

---

#### `endGame(state: GameState): GameState`

Ends the current trading session.

**Parameters**:
- `state`: Current GameState

**Returns**: Updated `GameState` with session ended

**Side Effects**: Disables further trading, calculates final statistics

---

#### `updateTimer(state: GameState): GameState`

Updates the game timer by one second.

**Parameters**:
- `state`: Current GameState

**Returns**: Updated `GameState` with decremented timeRemaining

**Side Effects**: None (pure function)

**Behavior**: Ends game when timeRemaining reaches 0

---

### Data Structures

#### `PricePoint`

Represents a single price observation.

```javascript
{
  price: number,      // Asset price at this point
  timestamp: number,  // Milliseconds since epoch
  isNew: boolean      // Whether this point was just added
}
```

#### `Trade`

Represents a completed buy or sell transaction.

```javascript
{
  type: 'BUY' | 'SELL',    // Transaction type
  price: number,           // Execution price
  quantity: number,        // Assets traded
  totalAmount: number,     // Price × quantity
  fee: number,            // Transaction fee (0.1% of totalAmount)
  netAmount: number,      // Amount after fees
  timestamp: number,      // When trade executed
  profit: number | null   // Profit/loss for sell trades
}
```

#### `GameState`

Complete game state object (see initializeGame for full structure).

## UI Integration API

### Chart Rendering

#### `drawChart(priceHistory: Array<PricePoint>, canvas: HTMLCanvasElement): void`

Renders the price chart on the canvas.

**Parameters**:
- `priceHistory`: Array of price points to display
- `canvas`: Canvas element to draw on

**Returns**: void

**Side Effects**: Modifies canvas content

---

### UI Updates

#### `updateStatsDisplay(state: GameState): void`

Updates all statistics displays in the UI.

**Parameters**:
- `state`: Current GameState

**Returns**: void

**Side Effects**: Modifies DOM elements

---

#### `updateTimerDisplay(timeRemaining: number): void`

Updates the countdown timer display.

**Parameters**:
- `timeRemaining`: Seconds remaining

**Returns**: void

**Side Effects**: Modifies timer DOM element

---

#### `showMessage(message: string): void`

Displays a temporary message to the user.

**Parameters**:
- `message`: Message text to display

**Returns**: void

**Side Effects**: Shows message overlay, auto-hides after delay

---

### Event Handlers

#### `handleBuyClick(): void`

Handles buy button click events.

**Returns**: void

**Side Effects**: Executes buy trade, updates UI

---

#### `handleSellClick(): void`

Handles sell button click events.

**Returns**: void

**Side Effects**: Executes sell trade, updates UI

---

## Error Handling

### Validation Errors

- **INSUFFICIENT_CAPITAL**: Buy attempt with capital < required amount
- **INSUFFICIENT_ASSETS**: Sell attempt with ownedAssets < requested quantity
- **INVALID_QUANTITY**: Non-positive quantity specified
- **GAME_INACTIVE**: Trading attempt when game is not active

### Recovery Strategies

- Invalid trades return unchanged state
- UI messages inform user of errors
- Game state remains consistent
- Logging for debugging (development only)

## Performance Requirements

- All pure functions complete in <10ms
- Chart rendering maintains 60 FPS
- UI updates complete in <100ms
- Memory usage remains <50MB
- No memory leaks during extended play