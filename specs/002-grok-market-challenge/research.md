# Research: Spot Market Challenge

**Phase**: 0 - Outline & Research
**Date**: 2025-10-17
**Feature**: Spot Market Challenge

## Overview

This document consolidates research findings for implementing a browser-based trading simulation game using vanilla HTML5, CSS3, and JavaScript. All decisions prioritize zero dependencies, single-file delivery, and adherence to payload budgets.

## Key Technology Decisions

### 1. Chart Rendering Approach

**Decision**: HTML5 Canvas 2D Context with custom line drawing

**Rationale**:
- Native browser API, zero dependencies
- Excellent performance for real-time line chart updates at 60 FPS
- Direct path drawing enables smooth price line animations
- Well-supported across all evergreen browsers
- Minimal code footprint (~15KB) for complete charting functionality

**Alternatives Considered**:
- **DOM-based chart (SVG elements)**: Rejected - higher memory overhead for continuous updates, complex element management
- **Canvas libraries**: Rejected - external dependencies violate constitution
- **WebGL**: Rejected - massive overkill for 2D line charts, violates payload budget

### 2. Market Simulation Algorithm

**Decision**: Random walk with mean reversion and volatility clustering

**Rationale**:
- **Random Walk**: `price[t+1] = price[t] * (1 + drift + volatility * random_normal)`
- **Mean Reversion**: Adds tendency to return to long-term average price
- **Volatility Clustering**: Periods of high volatility tend to persist
- Realistic market behavior without complex dependencies
- ~200 lines of simulation code, fits within 30KB JS budget
- Configurable parameters for different difficulty levels

**Alternatives Considered**:
- **Geometric Brownian Motion**: Rejected - too simplistic, doesn't capture market mean reversion
- **ARIMA models**: Rejected - mathematical complexity increases code size significantly
- **Historical data replay**: Rejected - requires external data, violates zero-dependency principle

### 3. Real-time UI Updates

**Decision**: Direct DOM manipulation with CSS transitions

**Rationale**:
- Direct element updates for statistics (capital, P&L, timer)
- CSS transitions for smooth number animations
- Minimal DOM manipulation to maintain performance
- Event delegation for button interactions
- ~100 lines for UI update logic

**Alternatives Considered**:
- **Virtual DOM**: Rejected - framework dependency, overkill for simple updates
- **Animation libraries**: Rejected - external dependencies
- **Canvas-only UI**: Rejected - text rendering complexity, accessibility issues

### 4. Game State Management

**Decision**: Single JavaScript object with functional updates

**Rationale**:
- Centralized `gameState` object tracks: capital, ownedAssets, trades[], priceHistory[], timeRemaining
- Pure functions for state transitions (buy, sell, updatePrices)
- Immutable update pattern prevents bugs
- Easy serialization for localStorage high scores
- ~150 lines for state management logic

**Alternatives Considered**:
- **Class-based OOP**: Rejected - increases code size, functional approach is more concise
- **State management libraries**: Rejected - external dependencies
- **Event-driven architecture**: Rejected - unnecessary complexity

### 5. Timer and Game Loop

**Decision**: setInterval for price updates, requestAnimationFrame for rendering

**Rationale**:
- `setInterval` at 3-second intervals for price simulation
- `requestAnimationFrame` for smooth chart animations and UI updates
- Separate timing concerns: game logic (3s) vs rendering (60 FPS)
- Countdown timer with visual progress bar
- ~80 lines for timing and game loop logic

**Alternatives Considered**:
- **Single requestAnimationFrame loop**: Rejected - less precise for business logic timing
- **Web Workers**: Rejected - overkill for simple simulation, increases complexity
- **CSS animations for timer**: Rejected - insufficient precision for game state

### 6. Trading Calculations

**Decision**: Floating-point arithmetic with rounding

**Rationale**:
- Standard JavaScript numbers for currency calculations
- Rounding to 2 decimal places for display
- Transaction fee calculation: `fee = amount * 0.001`
- Profit calculation: `profit = (sellPrice - buyPrice) * quantity - fees`
- ~50 lines for financial calculation logic

**Alternatives Considered**:
- **BigDecimal libraries**: Rejected - external dependencies, overkill for game
- **Integer cents**: Rejected - more complex code for no real benefit
- **Fixed precision**: Rejected - JavaScript floating point is sufficient for game accuracy

## Technical Implementation Details

### Chart Rendering Implementation

```javascript
// Canvas setup
const canvas = document.getElementById('priceChart');
const ctx = canvas.getContext('2d');
ctx.scale(devicePixelRatio, devicePixelRatio);

// Price history rendering
function drawChart(prices, width, height) {
  ctx.clearRect(0, 0, width, height);
  
  // Draw grid
  ctx.strokeStyle = '#333';
  // ... grid drawing logic
  
  // Draw price line
  ctx.strokeStyle = '#00ff00';
  ctx.lineWidth = 2;
  ctx.beginPath();
  prices.forEach((price, index) => {
    const x = (index / prices.length) * width;
    const y = height - ((price - minPrice) / priceRange) * height;
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();
}
```

### Market Simulation Implementation

```javascript
// Random walk with mean reversion
function simulatePrice(currentPrice, timeStep) {
  const longTermMean = 100; // Base price
  const meanReversionSpeed = 0.01;
  const volatility = 0.02;
  
  // Mean reversion component
  const meanReversion = meanReversionSpeed * (longTermMean - currentPrice);
  
  // Random shock
  const randomShock = volatility * randomNormal();
  
  // New price
  const newPrice = currentPrice + meanReversion + randomShock;
  
  return Math.max(0.01, newPrice); // Prevent negative prices
}

function randomNormal() {
  // Box-Muller transform for normal distribution
  const u1 = Math.random();
  const u2 = Math.random();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}
```

### UI Update Patterns

```javascript
// Efficient DOM updates
function updateStats(capital, pnl, trades) {
  document.getElementById('capital').textContent = `$${capital.toFixed(2)}`;
  document.getElementById('pnl').textContent = `${pnl >= 0 ? '+' : ''}$${pnl.toFixed(2)}`;
  document.getElementById('trades').textContent = trades.length;
  
  // Color coding for P&L
  const pnlElement = document.getElementById('pnl');
  pnlElement.className = pnl >= 0 ? 'positive' : 'negative';
}
```

## Performance Considerations

### Rendering Performance
- Canvas redraw only when prices update (every 3 seconds)
- Minimal DOM updates for statistics
- CSS transitions for smooth animations
- Target: 60 FPS with <10ms frame times

### Memory Management
- Price history array limited to last 100 points (5 minutes)
- No object creation in game loop
- Efficient canvas clearing and redrawing
- Target: <50MB memory usage

### Code Size Optimization
- Functional programming reduces boilerplate
- Shared utility functions
- Minified variable names in production
- Target: <30KB JS, <10KB CSS

## Browser Compatibility

### Supported Features
- HTML5 Canvas (all evergreen browsers)
- ES2015+ features (arrow functions, const/let, template literals)
- CSS Grid/Flexbox for layout
- requestAnimationFrame for smooth animations
- setInterval for game timing

### Fallback Strategies
- Canvas unavailable: Show message to use modern browser
- Touch devices: Button sizing optimized for touch
- Low-performance devices: Reduce chart animation smoothness

## Security Considerations

### Client-side Security
- No server communication (single-page game)
- No user data collection
- No external script loading
- Safe for offline play

### Financial Education
- Clearly marked as "virtual currency" game
- No real money integration
- Educational focus on market timing concepts
- Appropriate disclaimers about trading risks

## Testing Strategy

### Manual Testing Checklist
- Price chart renders correctly on load
- Buy/sell buttons work with proper validation
- Profit calculations are accurate
- Timer counts down correctly
- Game ends and shows results properly
- Chart updates smoothly every 3 seconds
- UI remains responsive during gameplay

### Performance Testing
- Frame rate monitoring during chart updates
- Memory usage tracking over game session
- Load time measurement
- Cross-browser compatibility verification

### Edge Case Testing
- Zero capital scenarios
- Rapid button clicking
- Browser focus loss
- Window resize events
- Mobile device testing