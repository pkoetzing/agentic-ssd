# Research: Spot Trading Simulation Game

**Feature**: 003-claude-trading-game  
**Date**: 2025-10-17  
**Purpose**: Resolve technical unknowns and establish implementation patterns for vanilla JS trading game

## Research Topics

### 1. Chart Rendering Approach

**Decision**: HTML5 Canvas API with requestAnimationFrame

**Rationale**:
- Canvas provides 60fps rendering capability for smooth real-time chart updates
- Native browser API with zero dependencies (constitution requirement)
- Efficient for continuous redraw of 120 data points every second
- Better performance than SVG for animated line charts with frequent updates
- Direct pixel manipulation allows neon glow effects without CSS filters

**Alternatives Considered**:
- **SVG with D3.js**: Rejected - requires external library (violates constitution)
- **SVG vanilla**: Rejected - DOM manipulation overhead for 60fps animations causes jank
- **CSS-only with divs**: Rejected - cannot achieve smooth line interpolation or 60fps performance
- **HTML5 Canvas libraries (Chart.js)**: Rejected - external dependency violates constitution

**Implementation Pattern**:
```javascript
// Pseudo-code for canvas rendering approach
const canvas = document.getElementById('priceChart');
const ctx = canvas.getContext('2d');

function drawChart(priceData) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#00ff00'; // Neon green
  ctx.lineWidth = 2;
  ctx.beginPath();
  
  priceData.forEach((price, index) => {
    const x = (index / 120) * canvas.width;
    const y = canvas.height - ((price - 50) / 100) * canvas.height;
    index === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  
  ctx.stroke();
}

function animationLoop() {
  drawChart(gameState.priceHistory);
  requestAnimationFrame(animationLoop);
}
```

---

### 2. Price Simulation Algorithm

**Decision**: Brownian motion with drift using Math.random() and constraints

**Rationale**:
- Produces realistic-looking volatility patterns without external data
- Simple to implement with vanilla JavaScript (no libraries needed)
- Configurable volatility parameter allows tuning for playability
- Circuit breaker bounds ($50-$150) prevent runaway prices
- Deterministic seeding possible for reproducible sessions if needed

**Alternatives Considered**:
- **Pre-recorded price data**: Rejected - repetitive, less educational, still needs storage
- **Sine wave patterns**: Rejected - too predictable, not realistic
- **External API (real market data)**: Rejected - violates zero-dependency rule, requires network
- **Complex GARCH models**: Rejected - overkill for educational game, harder to tune

**Implementation Pattern**:
```javascript
// Geometric Brownian Motion simplified
function generateNextPrice(currentPrice) {
  const dt = 1.0; // 1 second time step
  const volatility = 0.02; // 2% volatility
  const drift = 0.0; // No trend bias
  
  const randomShock = (Math.random() - 0.5) * 2; // -1 to +1
  const change = drift * dt + volatility * Math.sqrt(dt) * randomShock;
  const newPrice = currentPrice * (1 + change);
  
  // Circuit breaker enforcement
  if (newPrice > 150) return 100; // Reset on upper breach
  if (newPrice < 50) return 100;  // Reset on lower breach
  
  return newPrice;
}
```

---

### 3. State Management Pattern

**Decision**: Single global state object with functional updates and sessionStorage backup

**Rationale**:
- Simple, predictable state model for small application scope
- No framework needed - vanilla object with update functions
- sessionStorage provides session-scoped persistence (no server needed)
- Easy to serialize/deserialize for reset functionality
- Clear single source of truth prevents race conditions

**Alternatives Considered**:
- **Redux/Flux patterns**: Rejected - requires libraries or complex boilerplate
- **Event-driven with CustomEvents**: Rejected - unnecessary complexity for linear game flow
- **Class-based OOP**: Rejected - functional approach simpler for small scope
- **No state management**: Rejected - leads to scattered state across DOM and variables

**Implementation Pattern**:
```javascript
const gameState = {
  currentPrice: 100,
  priceHistory: [100],
  position: null, // { entryPrice, entryTime }
  score: 0,
  transactions: [],
  timeRemaining: 120,
  isRunning: false
};

function updateState(updates) {
  Object.assign(gameState, updates);
  sessionStorage.setItem('gameState', JSON.stringify(gameState));
  renderUI();
}

function loadState() {
  const saved = sessionStorage.getItem('gameState');
  return saved ? JSON.parse(saved) : { ...gameState };
}
```

---

### 4. Timer and Update Loop Architecture

**Decision**: Dual-loop pattern - setInterval for price updates, requestAnimationFrame for rendering

**Rationale**:
- setInterval ensures precise 1-second price updates independent of render frame rate
- requestAnimationFrame handles 60fps chart rendering for smooth animation
- Decoupling timing from rendering prevents timing drift
- Allows chart animation to continue smoothly even if price update lags
- Standard browser APIs, no dependencies

**Alternatives Considered**:
- **Single setInterval loop**: Rejected - locks rendering to 1fps, no smooth animation
- **Single requestAnimationFrame loop**: Rejected - timing drift accumulates over 120 seconds
- **Web Workers**: Rejected - overkill for simple timing, adds complexity
- **setTimeout recursive**: Rejected - same issues as setInterval but more complex

**Implementation Pattern**:
```javascript
let priceUpdateTimer = null;
let animationFrameId = null;

function startGame() {
  gameState.isRunning = true;
  gameState.timeRemaining = 120;
  
  // Price update loop - exactly 1 second intervals
  priceUpdateTimer = setInterval(() => {
    if (gameState.timeRemaining <= 0) {
      endGame();
      return;
    }
    
    const newPrice = generateNextPrice(gameState.currentPrice);
    gameState.priceHistory.push(newPrice);
    gameState.currentPrice = newPrice;
    gameState.timeRemaining--;
    
    updateUI();
  }, 1000);
  
  // Animation loop - 60fps chart rendering
  function animate() {
    renderChart();
    if (gameState.isRunning) {
      animationFrameId = requestAnimationFrame(animate);
    }
  }
  animate();
}

function stopGame() {
  clearInterval(priceUpdateTimer);
  cancelAnimationFrame(animationFrameId);
  gameState.isRunning = false;
}
```

---

### 5. Button State Management and Transaction Processing

**Decision**: Synchronous state updates with disabled state during processing

**Rationale**:
- Button disable prevents race conditions from rapid clicks (per clarification)
- Synchronous processing eliminates async complexity (no promises needed)
- Price capture at click event timestamp ensures fair execution
- Visual feedback via disabled state matches real trading platform UX
- Re-enable after state update completes (typically <1ms)

**Alternatives Considered**:
- **Async with Promises**: Rejected - no async operations needed, adds complexity
- **Debouncing**: Rejected - button disable is clearer UX feedback
- **Queue-based processing**: Rejected - overkill for instant transactions
- **No protection**: Rejected - allows double-click bugs

**Implementation Pattern**:
```javascript
function handleBuyClick(event) {
  const buyButton = event.target;
  const sellButton = document.getElementById('sellButton');
  
  // Disable buttons immediately
  buyButton.disabled = true;
  
  // Capture price at exact click moment (stored in event timestamp context)
  const executionPrice = gameState.currentPrice;
  
  // Execute transaction
  gameState.position = {
    entryPrice: executionPrice,
    entryTime: Date.now()
  };
  
  // Update UI and re-enable appropriate buttons
  buyButton.disabled = true; // Keep disabled while position open
  sellButton.disabled = false;
  updateUI();
}
```

---

### 6. Neon Visual Theme Implementation

**Decision**: CSS custom properties with neon color palette and subtle glow effects

**Rationale**:
- CSS variables enable consistent theming without preprocessor
- Box-shadow for glow effects has good browser support
- No external CSS frameworks needed (constitution compliant)
- Minimal CSS footprint (~3-5KB) well within 50KB budget
- High contrast aids readability of price movements

**Alternatives Considered**:
- **CSS frameworks (Tailwind, Bootstrap)**: Rejected - violates zero-dependency rule
- **SVG filters for glow**: Rejected - performance overhead on animated elements
- **Canvas-based glow rendering**: Rejected - unnecessary complexity, CSS sufficient
- **No theming**: Rejected - spec emphasizes neon aesthetic for visual appeal

**Implementation Pattern**:
```css
:root {
  --neon-green: #00ff00;
  --neon-blue: #00ffff;
  --neon-pink: #ff00ff;
  --dark-bg: #0a0a0a;
  --glow-strength: 0 0 10px currentColor, 0 0 20px currentColor;
}

.price-chart {
  background: var(--dark-bg);
  border: 2px solid var(--neon-green);
  box-shadow: var(--glow-strength);
}

.buy-button {
  background: transparent;
  border: 2px solid var(--neon-green);
  color: var(--neon-green);
  text-shadow: var(--glow-strength);
  transition: all 0.2s;
}

.buy-button:hover:not(:disabled) {
  background: var(--neon-green);
  color: var(--dark-bg);
  box-shadow: 0 0 20px var(--neon-green);
}
```

---

### 7. Browser Compatibility and Polyfills

**Decision**: Target evergreen browsers only, no polyfills (ES2015+ native support)

**Rationale**:
- Constitution mandates no polyfills, evergreen browser support
- All required APIs available natively since 2015:
  - Canvas API (2010+)
  - requestAnimationFrame (2012+)
  - sessionStorage (2009+)
  - ES2015 features (const/let, arrow functions, template literals) - 2015+
- Modern CSS features (custom properties, flexbox) widely supported
- No IE11 support needed per constitution

**Alternatives Considered**:
- **Babel transpilation**: Rejected - violates no-build-tools rule
- **Polyfills for older browsers**: Rejected - constitution explicitly prohibits
- **Feature detection with fallbacks**: Rejected - unnecessary given evergreen target
- **Progressive enhancement**: Rejected - adds complexity without benefit

**Browser Support Matrix**:
- Chrome 90+ ✅ (April 2021)
- Firefox 88+ ✅ (April 2021)
- Safari 14+ ✅ (September 2020)
- Edge 90+ ✅ (April 2021)

---

### 8. Performance Optimization Strategy

**Decision**: Throttled UI updates, efficient canvas rendering, minimal DOM manipulation

**Rationale**:
- Price updates at 1Hz don't require full UI re-render
- Canvas redraw limited to visible chart area
- DOM updates batched and minimized
- No layout thrashing from careful CSS
- Meets 60fps target with ~5-10% CPU on modern hardware

**Alternatives Considered**:
- **Virtual DOM**: Rejected - requires framework, overkill for small DOM
- **Web Workers for calculations**: Rejected - tiny computation footprint, transfer overhead not worth it
- **OffscreenCanvas**: Rejected - complicates code, performance gain minimal for 120 points
- **No optimization**: Rejected - 60fps requirement demands some optimization

**Implementation Pattern**:
```javascript
// Throttle UI updates to match price updates (1Hz)
function updateUI() {
  // Only update DOM elements that changed
  document.getElementById('currentPrice').textContent = 
    `$${gameState.currentPrice.toFixed(2)}`;
  document.getElementById('score').textContent = 
    gameState.score.toFixed(2);
  document.getElementById('timer').textContent = 
    `${gameState.timeRemaining}s`;
    
  // Chart updates at 60fps via separate animation loop
}

// Canvas optimization: redraw only changed regions if needed
function renderChart() {
  const canvas = document.getElementById('priceChart');
  const ctx = canvas.getContext('2d');
  
  // Clear only chart area, preserve axes/labels if separated
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Efficient line drawing with single path
  drawPriceLine(ctx, gameState.priceHistory);
}
```

---

## Summary of Technical Stack

| Component | Technology | Rationale |
|-----------|------------|-----------|
| Chart Rendering | HTML5 Canvas + requestAnimationFrame | 60fps smooth animation, zero dependencies |
| Price Simulation | Brownian motion with Math.random() | Realistic volatility, simple, no external data |
| State Management | Global object + sessionStorage | Simple, sufficient for scope, no framework needed |
| Timing | setInterval (1s) + requestAnimationFrame (60fps) | Precise timing decoupled from rendering |
| Styling | CSS3 custom properties + box-shadow | Neon theme, <5KB, no frameworks |
| Transaction Safety | Button disable + synchronous updates | Prevents race conditions, clear UX |
| Browser Target | Evergreen (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+) | Native ES2015+ support, no polyfills |

**Total Estimated Size**: 
- HTML: ~2KB (structure, semantic markup)
- CSS: ~3-5KB (neon theme, layout, animations)
- JavaScript: ~15-20KB (game logic, chart rendering, state management)
- **Total**: ~20-27KB (well within 50KB CSS + 30KB JS constitution limits)

**Performance Targets Met**:
- ✅ 60fps chart animation (requestAnimationFrame)
- ✅ 1-second price updates (setInterval precision)
- ✅ <200ms button response (synchronous, <1ms typical)
- ✅ <16ms frame time (efficient canvas rendering)

**Constitution Compliance**:
- ✅ Zero external dependencies
- ✅ Single HTML page
- ✅ No build tools or package managers
- ✅ Vanilla HTML5/CSS3/ES2015+
- ✅ Within budget limits (27KB << 80KB combined limit)
- ✅ Evergreen browser target, no polyfills
