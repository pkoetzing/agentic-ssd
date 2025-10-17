# Game API Contract: Spot Trading Simulation

**Feature**: 003-claude-trading-game  
**Date**: 2025-10-17  
**Purpose**: Define internal JavaScript API for game state management and user interactions

## Overview

This contract defines the JavaScript function signatures and behaviors for the trading game. Since this is a client-side vanilla JS application with no backend, this represents the "public API" of the game module that UI event handlers will call.

## Core API Functions

### Game Lifecycle

#### `initializeGame(): void`

Initializes the game state and sets up event listeners. Called once on page load.

**Behavior**:
- Loads state from sessionStorage if exists, otherwise creates fresh initial state
- Attaches event listeners to Buy, Sell, Reset buttons
- Sets up canvas for chart rendering
- Does NOT start the game timer (requires explicit startGame() call)

**Side Effects**:
- Initializes global `gameState` object
- Attaches DOM event listeners
- Renders initial UI

**Example**:
```javascript
// Called on DOMContentLoaded
initializeGame();
```

---

#### `startGame(): void`

Starts a new game session with 120-second timer and price updates.

**Preconditions**:
- Game must not already be running (`gameState.isRunning === false`)

**Behavior**:
- Sets `gameState.isRunning = true`
- Sets `gameState.sessionStartTime = Date.now()`
- Starts 1-second interval timer for price updates
- Starts requestAnimationFrame loop for chart rendering
- Initializes price at $100 with first data point

**Side Effects**:
- Starts two loops: setInterval (price updates) and requestAnimationFrame (chart rendering)
- Updates UI to show "Running" state
- Enables Buy button (if no position) or Sell button (if position exists)

**Returns**: void

**Example**:
```javascript
startButton.addEventListener('click', () => {
  startGame();
});
```

---

#### `endGame(): void`

Ends the current game session when timer reaches 0 or user explicitly ends.

**Behavior**:
- Sets `gameState.isRunning = false`
- Clears setInterval timer
- Cancels requestAnimationFrame loop
- Force-closes any open position (auto-sell at current price)
- Displays final statistics modal/panel
- Disables Buy/Sell buttons

**Side Effects**:
- Stops all timers and animations
- May create final transaction if position is open
- Updates UI to show "Completed" state
- Keeps state in sessionStorage for review

**Returns**: void

**Example**:
```javascript
// Called automatically when timeRemaining === 0
if (gameState.timeRemaining <= 0) {
  endGame();
}
```

---

#### `resetGame(): void`

Resets the game to initial state, clearing all history and scores.

**Behavior**:
- Shows confirmation dialog ("Are you sure? All progress will be lost")
- If confirmed:
  - Stops game if running (calls endGame())
  - Resets all gameState fields to defaults
  - Clears sessionStorage
  - Re-initializes UI to initial state
  - Enables Start button

**Side Effects**:
- Clears sessionStorage
- Resets global gameState object
- Updates entire UI
- User loses all progress

**Returns**: void

**Example**:
```javascript
resetButton.addEventListener('click', () => {
  resetGame();
});
```

---

### Trading Actions

#### `executeBuy(): void`

Executes a Buy transaction at the current market price.

**Preconditions**:
- Game must be running (`gameState.isRunning === true`)
- No position currently held (`gameState.position === null`)
- Time remaining > 0

**Behavior**:
- Captures current price at exact moment of button click
- Creates new Position object with entryPrice and entryTime
- Disables Buy button
- Enables Sell button
- Provides visual feedback (button state change, confirmation message)
- Persists state to sessionStorage

**Side Effects**:
- Creates `gameState.position`
- Updates button states
- Saves to sessionStorage
- Updates UI

**Returns**: void

**Errors**: Silently ignores if preconditions not met (button should be disabled)

**Example**:
```javascript
buyButton.addEventListener('click', () => {
  executeBuy();
});
```

---

#### `executeSell(): void`

Executes a Sell transaction at the current market price, closing the open position.

**Preconditions**:
- Game must be running (`gameState.isRunning === true`)
- Position must be held (`gameState.position !== null`)
- Time remaining > 0

**Behavior**:
- Captures current price at exact moment of button click
- Calculates profit: `sellPrice - position.entryPrice`
- Creates Transaction record with sequential ID
- Adds profit to cumulative score
- Clears position (`gameState.position = null`)
- Disables Sell button
- Enables Buy button
- Provides visual feedback (profit/loss display, score update)
- Persists state to sessionStorage

**Side Effects**:
- Removes `gameState.position`
- Adds Transaction to `gameState.transactions`
- Updates `gameState.score`
- Updates button states
- Saves to sessionStorage
- Updates UI

**Returns**: void

**Errors**: Silently ignores if preconditions not met (button should be disabled)

**Example**:
```javascript
sellButton.addEventListener('click', () => {
  executeSell();
});
```

---

### Price Simulation

#### `generateNextPrice(currentPrice: number): number`

Generates the next price point using Brownian motion algorithm.

**Parameters**:
- `currentPrice` (number): The current spot price to use as starting point

**Returns**: number - The new price, bounded and enforced by circuit breakers

**Behavior**:
- Applies random walk with 2% volatility
- Enforces circuit breaker bounds: if price > $150 or < $50, returns $100
- Returns new price within valid range [50, 150]

**Algorithm**:
```javascript
function generateNextPrice(currentPrice) {
  const volatility = 0.02;
  const randomShock = (Math.random() - 0.5) * 2; // -1 to +1
  const change = volatility * randomShock;
  let newPrice = currentPrice * (1 + change);
  
  // Circuit breakers
  if (newPrice > 150 || newPrice < 50) {
    return 100;
  }
  
  return newPrice;
}
```

**Example**:
```javascript
const nextPrice = generateNextPrice(gameState.currentPrice);
gameState.currentPrice = nextPrice;
gameState.priceHistory.push(nextPrice);
```

---

#### `updatePrice(): void`

Updates the current price and price history. Called every second by timer.

**Behavior**:
- Calls `generateNextPrice(gameState.currentPrice)`
- Appends new price to `gameState.priceHistory`
- Updates `gameState.currentPrice`
- Enforces max 120 price points (circular buffer if needed, but game is exactly 120 seconds)
- Persists state to sessionStorage
- Updates UI price display

**Side Effects**:
- Modifies `gameState.currentPrice`
- Modifies `gameState.priceHistory`
- Saves to sessionStorage
- Updates UI

**Returns**: void

**Called By**: setInterval timer (every 1000ms)

---

### UI Rendering

#### `renderChart(): void`

Renders the price chart on canvas. Called by requestAnimationFrame loop at 60fps.

**Behavior**:
- Clears canvas
- Draws grid lines and axes
- Draws price line from priceHistory
- Highlights current price point
- Draws circuit breaker bounds ($50 and $150 horizontal lines)
- Applies neon glow effect to line

**Side Effects**:
- Mutates canvas pixel buffer
- No state changes

**Returns**: void

**Called By**: requestAnimationFrame loop

**Performance**: Target <16ms per frame (60fps)

---

#### `updateUI(): void`

Updates all UI elements to reflect current game state.

**Behavior**:
- Updates current price display
- Updates score display
- Updates timer display (seconds remaining)
- Updates position panel (entry price, unrealized P&L if position open)
- Updates transaction history list
- Updates statistics panel (win rate, total trades, best/worst)
- Updates button states (enabled/disabled based on game state)

**Side Effects**:
- Mutates DOM text content and attributes
- No state changes

**Returns**: void

**Called By**: All state-changing functions (executeBuy, executeSell, updatePrice, etc.)

---

### Statistics

#### `calculateStatistics(): Statistics`

Calculates aggregate statistics from transaction history.

**Returns**: Statistics object
```javascript
{
  totalTrades: number,      // gameState.transactions.length
  winCount: number,         // Count of profitable trades
  lossCount: number,        // Count of losing trades
  winRate: number,          // (winCount / totalTrades) * 100
  bestTrade: number,        // Max profit from any transaction
  worstTrade: number,       // Min profit (max loss) from any transaction
  averageProfit: number,    // gameState.score / totalTrades
  totalProfit: number       // gameState.score
}
```

**Behavior**:
- Iterates through `gameState.transactions`
- Computes aggregations
- Returns object (does not modify state)

**Example**:
```javascript
const stats = calculateStatistics();
console.log(`Win Rate: ${stats.winRate.toFixed(1)}%`);
```

---

#### `getUnrealizedPnL(): number`

Calculates unrealized profit/loss for the current open position.

**Returns**: number - Current unrealized P&L, or 0 if no position

**Behavior**:
```javascript
function getUnrealizedPnL() {
  if (gameState.position === null) {
    return 0;
  }
  return gameState.currentPrice - gameState.position.entryPrice;
}
```

**Example**:
```javascript
const pnl = getUnrealizedPnL();
document.getElementById('unrealizedPnL').textContent = 
  `Unrealized P&L: $${pnl.toFixed(2)}`;
```

---

### State Persistence

#### `persistState(): void`

Saves current game state to sessionStorage.

**Behavior**:
- Serializes `gameState` to JSON
- Writes to sessionStorage with key `"spotTradingGame"`

**Side Effects**:
- Writes to sessionStorage

**Returns**: void

**Called By**: All state-changing functions

**Example**:
```javascript
function persistState() {
  sessionStorage.setItem('spotTradingGame', JSON.stringify(gameState));
}
```

---

#### `loadState(): GameState`

Loads game state from sessionStorage if exists, otherwise returns default state.

**Returns**: GameState object (either loaded or fresh)

**Behavior**:
- Reads from sessionStorage key `"spotTradingGame"`
- If exists and valid JSON, parses and returns
- If not exists or invalid, returns default initial state

**Side Effects**: None (pure function)

**Called By**: `initializeGame()`

**Example**:
```javascript
function loadState() {
  const saved = sessionStorage.getItem('spotTradingGame');
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.warn('Failed to parse saved state, using defaults');
    }
  }
  return getDefaultState();
}
```

---

## Event Handlers

### Button Click Handlers

#### `handleBuyClick(event: MouseEvent): void`

**Attached To**: Buy button

**Behavior**:
1. Disable Buy button immediately
2. Call `executeBuy()`
3. Button re-enabled/disabled by `updateUI()` based on new state

---

#### `handleSellClick(event: MouseEvent): void`

**Attached To**: Sell button

**Behavior**:
1. Disable Sell button immediately
2. Call `executeSell()`
3. Button re-enabled/disabled by `updateUI()` based on new state

---

#### `handleResetClick(event: MouseEvent): void`

**Attached To**: Reset button

**Behavior**:
1. Show confirmation dialog
2. If confirmed, call `resetGame()`
3. Button remains enabled

---

#### `handleStartClick(event: MouseEvent): void`

**Attached To**: Start button (if separate from game initialization)

**Behavior**:
1. Call `startGame()`
2. Hide/disable Start button
3. Show game controls

---

## Timer Functions

### `priceUpdateLoop(): void`

Internal function called by setInterval every 1000ms.

**Behavior**:
```javascript
function priceUpdateLoop() {
  if (!gameState.isRunning) return;
  
  // Update price
  updatePrice();
  
  // Decrement timer
  gameState.timeRemaining--;
  
  // Check for game end
  if (gameState.timeRemaining <= 0) {
    endGame();
    return;
  }
  
  // Persist and render
  persistState();
  updateUI();
}
```

---

### `chartRenderLoop(): void`

Internal function called by requestAnimationFrame at 60fps.

**Behavior**:
```javascript
function chartRenderLoop() {
  renderChart();
  
  if (gameState.isRunning) {
    requestAnimationFrame(chartRenderLoop);
  }
}
```

---

## Data Validation Functions

### `canExecuteBuy(): boolean`

Validates preconditions for Buy action.

**Returns**: true if Buy is allowed, false otherwise

```javascript
function canExecuteBuy() {
  return gameState.isRunning &&
         gameState.position === null &&
         gameState.timeRemaining > 0;
}
```

---

### `canExecuteSell(): boolean`

Validates preconditions for Sell action.

**Returns**: true if Sell is allowed, false otherwise

```javascript
function canExecuteSell() {
  return gameState.isRunning &&
         gameState.position !== null &&
         gameState.timeRemaining > 0;
}
```

---

## Error Handling

Since this is a simple client-side game with no network calls, error handling is minimal:

1. **Invalid State Transitions**: Functions check preconditions and silently return if invalid
2. **sessionStorage Errors**: Wrapped in try-catch, falls back to default state
3. **Canvas Errors**: Checked during initialization, fallback to error message if not supported
4. **Timer Precision**: No error handling needed, browser guarantees reasonable precision

---

## API Summary Table

| Function | Purpose | Side Effects | Returns |
|----------|---------|--------------|---------|
| `initializeGame()` | Setup on page load | Attaches listeners, loads state | void |
| `startGame()` | Begin game session | Starts timers, updates UI | void |
| `endGame()` | End game session | Stops timers, shows results | void |
| `resetGame()` | Clear all progress | Resets state, clears storage | void |
| `executeBuy()` | Open position | Creates position, updates buttons | void |
| `executeSell()` | Close position | Creates transaction, updates score | void |
| `generateNextPrice(n)` | Price simulation | None (pure) | number |
| `updatePrice()` | Tick price forward | Updates state, persists | void |
| `renderChart()` | Draw chart on canvas | Mutates canvas pixels | void |
| `updateUI()` | Refresh all UI | Mutates DOM | void |
| `calculateStatistics()` | Aggregate stats | None (pure) | Statistics |
| `getUnrealizedPnL()` | Current open P&L | None (pure) | number |
| `persistState()` | Save to storage | Writes sessionStorage | void |
| `loadState()` | Load from storage | None (pure) | GameState |

---

## Testing Contract

Manual verification checklist for API behavior:

- [ ] `initializeGame()` loads saved state or creates fresh state
- [ ] `startGame()` starts timer and price updates at 1-second intervals
- [ ] `executeBuy()` captures price at click moment and creates position
- [ ] `executeSell()` calculates correct profit and updates score
- [ ] `generateNextPrice()` respects circuit breakers ($50/$150 → $100)
- [ ] `updatePrice()` adds exactly one price point per second
- [ ] `renderChart()` maintains 60fps (check with DevTools FPS meter)
- [ ] `updateUI()` reflects state changes immediately (<200ms)
- [ ] `calculateStatistics()` computes win rate and aggregates correctly
- [ ] `persistState()` survives page refresh
- [ ] `resetGame()` clears all state and storage
- [ ] `endGame()` force-closes open position at current price
- [ ] Button states (enabled/disabled) match game state at all times
- [ ] Timer counts down from 120 to 0 exactly over 120 seconds
- [ ] No console errors during normal gameplay
