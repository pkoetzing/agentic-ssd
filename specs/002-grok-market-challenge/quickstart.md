# Quickstart Guide: Spot Market Challenge

**Feature**: Spot Market Challenge
**Date**: 2025-10-17
**Branch**: `002-grok-market-challenge`

## Overview

This guide helps developers get started with the Spot Market Challenge trading simulation game. Since this is a single-file static web application with zero dependencies, setup is minimal.

## Prerequisites

- Any modern code editor (VS Code, Sublime, Vim, etc.)
- Any modern web browser (Chrome, Firefox, Safari, Edge - latest 2 versions)
- Basic knowledge of HTML5, CSS3, and vanilla JavaScript

**No build tools, package managers, or framework knowledge required.**

## File Structure

```
agentic-ssd/
├── index.html          # The game (create this file)
├── specs/
│   └── 002-grok-market-challenge/
│       ├── spec.md         # Feature specification
│       ├── plan.md         # This implementation plan
│       ├── research.md     # Technology decisions
│       ├── data-model.md   # Data structures
│       └── quickstart.md   # This file
└── .specify/
    └── memory/
        └── constitution.md # Project principles
```

## Quick Start (3 Steps)

### 1. Create the HTML File

Create `index.html` in the repository root:

```bash
# From repository root
touch index.html
```

### 2. Open in Browser

```bash
# Option 1: Direct file open
# Drag index.html into browser window

# Option 2: Local server (recommended for development)
# Python 3:
python -m http.server 8000

# Python 2:
python -m SimpleHTTPServer 8000

# Node (if already installed, but not required):
npx http-server -p 8000

# Then visit: http://localhost:8000
```

### 3. Edit and Reload

- Make changes to `index.html`
- Save file
- Refresh browser (F5 or Cmd+R)
- No build step needed!

## Development Workflow

### Initial Implementation

1. **Read the specification**: Review `spec.md` to understand requirements
2. **Review data model**: Check `data-model.md` for state structure
3. **Start with HTML structure**: Create basic page layout
4. **Add CSS**: Implement trading-focused styling and layout
5. **Implement JavaScript**: Build trading logic incrementally

### Recommended Implementation Order

**Phase 1: Basic Structure** (30 min)
- HTML canvas element and UI containers
- CSS reset and trading color scheme
- Basic layout (chart area, controls, statistics display)

**Phase 2: Chart Rendering** (1-2 hours)
- Canvas setup and coordinate system
- Price history data structure
- Line chart drawing function
- Axis labels and grid lines

**Phase 3: Market Simulation** (1-2 hours)
- Price generation algorithm (random walk with mean reversion)
- Timer system for price updates (every 3 seconds)
- Price history management (max 100 points)

**Phase 4: Trading Mechanics** (1-2 hours)
- Buy/Sell button event handlers
- Capital and asset tracking
- Profit/loss calculations
- Transaction fee implementation

**Phase 5: Game State Management** (1-2 hours)
- Game timer (2-minute sessions)
- Session start/end logic
- Statistics tracking (trades, win rate, etc.)
- Game over and restart functionality

**Phase 6: Visual Polish** (1 hour)
- Chart animations for price updates
- Button state styling (enabled/disabled)
- Real-time statistics updates
- Results screen with final performance

**Total Estimated Time**: 6-8 hours for complete implementation

### Code Organization Within index.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Spot Market Challenge</title>
  <style>
    /* CSS Section (~200-300 lines) */
    /* 1. CSS Reset */
    /* 2. CSS Custom Properties (trading colors) */
    /* 3. Layout (flexbox/grid) */
    /* 4. Chart styling */
    /* 5. Button and control styling */
    /* 6. Statistics display */
    /* 7. Animations and transitions */
  </style>
</head>
<body>
  <!-- HTML Section (~50-100 lines) -->
  <!-- 1. Game container -->
  <!-- 2. Chart canvas element -->
  <!-- 3. Trading controls (Buy/Sell buttons) -->
  <!-- 4. Statistics displays (capital, P&L, trades) -->
  <!-- 5. Timer display -->
  <!-- 6. Game over/results overlay -->
  <!-- 7. Instructions panel -->

  <script>
    /* JavaScript Section (~600-900 lines) */
    /* 1. Constants and configuration */
    /* 2. Data structures (PricePoint, Trade, GameState) */
    /* 3. Market simulation functions */
    /* 4. Chart rendering functions */
    /* 5. Trading logic functions */
    /* 6. UI update functions */
    /* 7. Game loop and event handlers */
    /* 8. Initialization */
  </script>
</body>
</html>
```

## Implementation Tips

### Chart Rendering

```javascript
// Basic chart setup
const canvas = document.getElementById('priceChart');
const ctx = canvas.getContext('2d');

// Scale for high DPI displays
const dpr = window.devicePixelRatio || 1;
canvas.width = canvas.offsetWidth * dpr;
canvas.height = canvas.offsetHeight * dpr;
ctx.scale(dpr, dpr);

// Draw price line
function drawChart(priceHistory) {
  ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

  if (priceHistory.length < 2) return;

  const width = canvas.offsetWidth;
  const height = canvas.offsetHeight;

  // Find price range
  const prices = priceHistory.map(p => p.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const priceRange = maxPrice - minPrice || 1;

  // Draw line
  ctx.strokeStyle = '#00ff00';
  ctx.lineWidth = 2;
  ctx.beginPath();

  priceHistory.forEach((point, index) => {
    const x = (index / (priceHistory.length - 1)) * width;
    const y = height - ((point.price - minPrice) / priceRange) * height;

    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });

  ctx.stroke();
}
```

### Market Simulation

```javascript
// Random walk with mean reversion
function generateNextPrice(currentPrice) {
  const basePrice = 100.00;
  const meanReversionSpeed = 0.01;
  const volatility = 0.02;

  // Mean reversion component
  const meanReversion = meanReversionSpeed * (basePrice - currentPrice);

  // Random shock (normal distribution)
  const randomShock = volatility * randomNormal();

  // New price
  const newPrice = currentPrice + meanReversion + randomShock;

  return Math.max(0.01, newPrice);
}

function randomNormal() {
  // Box-Muller transform
  const u1 = Math.random();
  const u2 = Math.random();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}
```

### Trading Logic

```javascript
// Execute buy order
function executeBuy(quantity) {
  const cost = gameState.currentPrice * quantity;
  const fee = cost * 0.001; // 0.1% fee
  const totalCost = cost + fee;

  if (totalCost > gameState.capital) {
    showMessage('Insufficient capital!');
    return;
  }

  // Update state
  gameState.capital -= totalCost;
  gameState.ownedAssets += quantity;

  // Update average buy price
  if (gameState.averageBuyPrice === null) {
    gameState.averageBuyPrice = gameState.currentPrice;
  } else {
    gameState.averageBuyPrice =
      ((gameState.averageBuyPrice * (gameState.ownedAssets - quantity)) +
       (gameState.currentPrice * quantity)) / gameState.ownedAssets;
  }

  // Record trade
  const trade = {
    type: 'BUY',
    price: gameState.currentPrice,
    quantity: quantity,
    timestamp: Date.now()
  };
  gameState.trades.push(trade);

  updateUI();
}

// Execute sell order
function executeSell(quantity) {
  if (quantity > gameState.ownedAssets) {
    showMessage('Insufficient assets!');
    return;
  }

  const revenue = gameState.currentPrice * quantity;
  const fee = revenue * 0.001;
  const netRevenue = revenue - fee;

  // Calculate profit
  const profit = (gameState.currentPrice - gameState.averageBuyPrice) * quantity - fee;

  // Update state
  gameState.capital += netRevenue;
  gameState.ownedAssets -= quantity;

  // Reset average price if no assets left
  if (gameState.ownedAssets === 0) {
    gameState.averageBuyPrice = null;
  }

  // Record trade
  const trade = {
    type: 'SELL',
    price: gameState.currentPrice,
    quantity: quantity,
    profit: profit,
    timestamp: Date.now()
  };
  gameState.trades.push(trade);

  updateUI();
}
```

### Game Loop

```javascript
// Main game loop
let lastPriceUpdate = Date.now();
let lastTimeUpdate = Date.now();

function gameLoop() {
  const now = Date.now();

  // Update price every 3 seconds
  if (now - lastPriceUpdate >= 3000 && gameState.isActive) {
    updatePrice();
    drawChart();
    lastPriceUpdate = now;
  }

  // Update timer
  if (now - lastTimeUpdate >= 1000 && gameState.isActive) {
    gameState.timeRemaining = Math.max(0, gameState.timeRemaining - 1);
    updateTimerDisplay();

    if (gameState.timeRemaining === 0) {
      endGame();
    }

    lastTimeUpdate = now;
  }

  requestAnimationFrame(gameLoop);
}

// Start game
function startGame() {
  gameState.isActive = true;
  gameState.startTime = Date.now();
  gameLoop();
}
```

## Common Issues & Solutions

### Chart Not Rendering
- Check canvas dimensions are set correctly
- Ensure price history has at least 2 points
- Verify coordinate transformations

### Trading Calculations Wrong
- Double-check fee calculations (0.1% of total amount)
- Verify average buy price weighted calculation
- Test with simple numbers first

### Timer Not Working
- Ensure game loop is running (check with console.log)
- Verify timeRemaining is being decremented
- Check for blocking operations in the loop

### Performance Issues
- Limit price history to 100 points
- Clear canvas completely each frame
- Use requestAnimationFrame consistently

## Testing Checklist

- [ ] Game loads and starts automatically
- [ ] Price chart displays and updates every 3 seconds
- [ ] Buy button works with sufficient capital
- [ ] Sell button works with owned assets
- [ ] Profit/loss calculations are accurate
- [ ] Timer counts down correctly
- [ ] Game ends at 2 minutes
- [ ] Statistics display updates correctly
- [ ] Restart functionality works
- [ ] Chart scales properly on different screen sizes
- [ ] Touch controls work on mobile devices

## Next Steps

After implementing the basic game:

1. **Add visual polish**: Chart animations, better styling, sound effects (optional)
2. **Implement high scores**: localStorage persistence
3. **Add difficulty levels**: Different volatility settings
4. **Create tutorials**: Interactive guides for new players
5. **Add achievements**: Trading milestones and badges

The complete implementation should fit within the 80KB total limit while providing an engaging trading simulation experience.