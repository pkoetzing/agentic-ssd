# Quickstart Guide: Spot Trading Simulation Game

**Feature**: 003-claude-trading-game  
**Date**: 2025-10-17  
**Audience**: Developers, QA testers, and end users

## Overview

The Spot Trading Simulation Game is a browser-based educational tool that teaches buy-low/sell-high trading principles through interactive gameplay. Users trade a simulated asset over 120 seconds, with prices updating every second. The goal is to maximize profit by timing buy and sell decisions.

---

## For End Users

### How to Play

1. **Open the Game**
   - Navigate to `specs/003-claude-trading-game/index.html` in your web browser
   - No installation or dependencies required
   - Works in Chrome, Firefox, Safari, or Edge (recent versions)

2. **Start a Game Session**
   - Click the "Start Game" button
   - A 120-second timer begins counting down
   - Price chart starts updating every second

3. **Watch the Price Chart**
   - Green line shows spot price movement over time
   - Price starts at $100 and fluctuates between $50 and $150
   - Chart evolves from left to right over the full 120 seconds
   - If price hits $50 or $150, it resets to $100 (circuit breaker)

4. **Execute Trades**
   - **Buy**: Click when you think the price is low
     - Records your entry price
     - "Buy" button disables, "Sell" button enables
     - Shows your entry price and current unrealized profit/loss
   
   - **Sell**: Click when you think the price is high
     - Calculates profit: Sell Price - Buy Price
     - Adds profit to your total score
     - "Sell" button disables, "Buy" button re-enables
     - Shows transaction in history list

5. **Track Your Performance**
   - **Current Price**: Large display showing real-time price
   - **Score**: Your cumulative profit/loss across all trades
   - **Timer**: Seconds remaining in the game
   - **Position**: Shows entry price and live P&L when holding a position
   - **Transaction History**: List of all completed trades
   - **Statistics**: Win rate, total trades, best/worst trades

6. **Game End**
   - Game automatically ends after 120 seconds
   - Any open position is auto-closed at the final price
   - Review final statistics and scores
   - Click "Reset" to start a new game

### Trading Strategies

- **Volatility Trading**: Buy dips, sell rallies
- **Momentum Trading**: Follow trends, ride price waves
- **Range Trading**: Buy near $50-70, sell near $130-150
- **Risk Management**: Avoid holding positions too long near circuit breakers

### Tips

- Price updates every 1 second, so you have time to think
- Score can go negative if you make losing trades
- More trades ≠ higher score (quality over quantity)
- Watch for circuit breaker resets ($50/$150 → $100) for quick profit opportunities

---

## For Developers

### File Structure

```
specs/003-claude-trading-game/
├── index.html           # Single-file game (HTML + CSS + JS)
├── spec.md              # Feature specification
├── plan.md              # Implementation plan
├── research.md          # Technical research and decisions
├── data-model.md        # Data structures and state management
├── quickstart.md        # This file
├── contracts/
│   └── game-api.md      # JavaScript API contract
└── checklists/
    └── requirements.md  # Specification quality checklist
```

### Technology Stack

- **HTML5**: Semantic markup, canvas element
- **CSS3**: Neon styling, flexbox layout, custom properties
- **JavaScript ES2015+**: Vanilla browser-native, no frameworks
- **Canvas API**: Real-time chart rendering
- **sessionStorage**: Session-scoped state persistence

**Zero External Dependencies** - No npm, no CDN, no build tools per constitution.

### Local Development

#### Prerequisites

- Modern web browser (Chrome 90+, Firefox 88+, Safari 14+, or Edge 90+)
- Text editor (VS Code, Sublime, etc.)
- Optional: Local web server for testing (but `file://` works fine)

#### Setup

1. **Clone Repository**
   ```bash
   git clone <repository-url>
   cd agentic-ssd
   git checkout 003-claude-trading-game
   ```

2. **Open in Browser**
   ```bash
   # Option 1: Direct file open
   open specs/003-claude-trading-game/index.html
   
   # Option 2: Local server (optional)
   cd specs/003-claude-trading-game
   python -m http.server 8000
   # Then navigate to http://localhost:8000/index.html
   ```

3. **Development Workflow**
   - Edit `index.html` (HTML, CSS, and JS are in one file)
   - Refresh browser to see changes
   - Use browser DevTools for debugging

#### Code Organization

The `index.html` file contains three sections:

1. **HTML Structure** (top)
   - Semantic elements: `<header>`, `<main>`, `<section>`, `<aside>`
   - Canvas element for chart
   - Buttons and display elements

2. **CSS Styles** (middle, in `<style>` tag)
   - CSS custom properties for neon colors
   - Flexbox layouts
   - Neon glow effects with box-shadow
   - Button states and animations

3. **JavaScript Logic** (bottom, in `<script>` tag)
   - Global `gameState` object
   - Game lifecycle functions (`initializeGame`, `startGame`, `endGame`, `resetGame`)
   - Trading functions (`executeBuy`, `executeSell`)
   - Price simulation (`generateNextPrice`, `updatePrice`)
   - Rendering (`renderChart`, `updateUI`)
   - Event handlers and timers

### Key Functions

See [`contracts/game-api.md`](./contracts/game-api.md) for complete API documentation.

**Essential Functions**:
- `initializeGame()`: Setup on page load
- `startGame()`: Begin 120-second game session
- `executeBuy()`: Open position at current price
- `executeSell()`: Close position and record profit
- `updatePrice()`: Generate next price (called every 1s)
- `renderChart()`: Draw chart on canvas (called at 60fps)
- `updateUI()`: Refresh all UI elements

### State Management

State is stored in a global `gameState` object with this structure:

```javascript
const gameState = {
  currentPrice: 100,                    // Current spot price
  priceHistory: [100],                  // Array of all prices (max 120)
  position: null,                       // { entryPrice, entryTime } or null
  score: 0,                             // Cumulative profit/loss
  transactions: [],                     // Array of completed trades
  timeRemaining: 120,                   // Seconds left in game
  isRunning: false,                     // Game active state
  sessionStartTime: null                // Unix timestamp of game start
};
```

State persists to `sessionStorage` after every change and loads on page refresh.

See [`data-model.md`](./data-model.md) for complete data model documentation.

### Testing

**Manual Browser Checklist** (per constitution - no automated tests):

1. **Game Initialization**
   - [ ] Page loads without errors
   - [ ] Initial price is $100
   - [ ] Timer shows 120 seconds
   - [ ] Score is $0.00
   - [ ] Buy button enabled, Sell button disabled

2. **Game Start**
   - [ ] Start button begins game
   - [ ] Timer counts down every second
   - [ ] Price updates every 1 second
   - [ ] Chart animates smoothly at 60fps (check DevTools FPS)

3. **Buy Transaction**
   - [ ] Buy button captures current price
   - [ ] Buy creates position with correct entry price
   - [ ] Buy button disables, Sell button enables
   - [ ] Unrealized P&L displays and updates

4. **Sell Transaction**
   - [ ] Sell button captures current price
   - [ ] Profit calculated correctly: Sell - Buy
   - [ ] Score updates with profit/loss
   - [ ] Transaction appears in history
   - [ ] Sell button disables, Buy button re-enables

5. **Price Simulation**
   - [ ] Prices stay within $50-$150 range
   - [ ] Circuit breaker resets to $100 when hitting bounds
   - [ ] Price movement looks realistic (not too erratic or flat)
   - [ ] 120 price points generated over 120 seconds

6. **Game End**
   - [ ] Game ends automatically at 0 seconds
   - [ ] Open position force-closed at final price
   - [ ] Final statistics display correctly
   - [ ] Buttons disable after game end

7. **Statistics**
   - [ ] Win rate calculates correctly
   - [ ] Total trades count accurate
   - [ ] Best/worst trades identified correctly
   - [ ] Average profit calculates correctly

8. **Reset**
   - [ ] Reset shows confirmation dialog
   - [ ] Reset clears all state
   - [ ] Reset clears sessionStorage
   - [ ] New game starts fresh from $100

9. **Persistence**
   - [ ] State saves to sessionStorage on changes
   - [ ] Page refresh preserves game state
   - [ ] Reset clears sessionStorage

10. **Performance**
    - [ ] Chart renders at 60fps (no stuttering)
    - [ ] Button clicks respond within 200ms
    - [ ] No memory leaks over 10+ game sessions
    - [ ] CPU usage stays reasonable (<20% on modern hardware)

11. **Browser Compatibility**
    - [ ] Works in Chrome 90+
    - [ ] Works in Firefox 88+
    - [ ] Works in Safari 14+
    - [ ] Works in Edge 90+

### Debugging Tips

1. **DevTools Console**
   ```javascript
   // Check current state
   console.log(gameState);
   
   // Manually trigger functions
   executeBuy();
   executeSell();
   
   // Inspect sessionStorage
   console.log(sessionStorage.getItem('spotTradingGame'));
   ```

2. **Performance Monitoring**
   - Open DevTools → Performance tab
   - Start recording
   - Play game for 30 seconds
   - Check for frame drops or long tasks

3. **Canvas Debugging**
   - Canvas rendering issues: Check browser console for WebGL/Canvas errors
   - Chart not updating: Verify `requestAnimationFrame` loop is running
   - Price line incorrect: Log `priceHistory` array

4. **Common Issues**
   - **Timer drift**: Ensure `setInterval` is exactly 1000ms
   - **Button state bugs**: Verify `canExecuteBuy()` and `canExecuteSell()` logic
   - **Score rounding errors**: Use `parseFloat(score.toFixed(2))` for precision
   - **sessionStorage quota**: Clear storage if hitting limits (unlikely)

### Code Style Guidelines

- **No external dependencies** - Constitution requirement
- **Single file** - All code in `index.html`
- **Vanilla JS** - No frameworks, ES2015+ features only
- **Budget limits**: CSS <50KB, JS <30KB (unminified)
- **Comments**: Explain non-obvious logic, especially price simulation
- **Naming**: camelCase for functions/variables, UPPER_CASE for constants
- **Formatting**: 2-space indentation, semicolons required

---

## For QA Testers

### Test Scenarios

#### Happy Path

1. Open game → Start → Buy at $95 → Sell at $105 → Verify $10 profit
2. Complete 5 trades → Check statistics calculate correctly
3. Let game run to completion → Verify auto-end and final stats
4. Reset game → Start new session → Verify clean state

#### Edge Cases

1. **Circuit Breakers**
   - Force price near $50 (modify volatility if needed)
   - Verify reset to $100
   - Repeat for $150 upper bound

2. **Rapid Clicking**
   - Click Buy repeatedly during transaction
   - Verify button disable prevents double-entry
   - Same for Sell button

3. **Idle Behavior**
   - Start game and leave idle for 120 seconds
   - Verify game ends automatically
   - Verify no position created if never clicked Buy

4. **Position Held at Game End**
   - Buy at any price
   - Let timer run to 0 without selling
   - Verify auto-sell at final price
   - Verify transaction created correctly

5. **Negative Score**
   - Execute multiple losing trades (Buy high, Sell low)
   - Verify score can go negative
   - Verify negative display formatting

6. **Session Persistence**
   - Start game, make trades
   - Refresh page mid-game
   - Verify state restores correctly
   - Verify timer continues from correct point

#### Browser-Specific Tests

- **Safari**: Verify canvas rendering (known quirks with glow effects)
- **Firefox**: Check DevTools console for any warnings
- **Chrome**: Performance profiling for 60fps validation
- **Edge**: Cross-check against Chrome (Chromium-based)

### Bug Reporting Template

```markdown
**Title**: [Brief description]

**Severity**: Critical | High | Medium | Low

**Browser**: Chrome 120 / Firefox 118 / Safari 17 / Edge 120

**Steps to Reproduce**:
1. Open index.html
2. [Step 2]
3. [Step 3]

**Expected Result**: [What should happen]

**Actual Result**: [What actually happens]

**Screenshots**: [If applicable]

**Console Errors**: [Copy-paste any console errors]

**Game State**: [Copy gameState from console if relevant]
```

---

## Performance Benchmarks

Target metrics (measured on modern hardware: 2020+ laptop/desktop):

- **Frame Rate**: 60fps chart animation (verified with DevTools Performance)
- **Button Response**: <200ms from click to visual feedback
- **Price Update Precision**: ±50ms from 1-second interval target
- **Memory Usage**: <10MB total page footprint
- **CPU Usage**: <20% during active gameplay
- **Load Time**: <100ms to first paint (single HTML file)

---

## Deployment

### Production Checklist

- [ ] Code minified (optional, but recommended)
- [ ] No console.log statements in production
- [ ] All comments reviewed (remove debug comments)
- [ ] CSS/JS within budget (50KB/30KB unminified)
- [ ] Manual browser checklist passed 100%
- [ ] No console errors in any supported browser
- [ ] Performance benchmarks met

### Deployment Steps

1. **Validate File**
   - Ensure `index.html` is self-contained
   - No external file references
   - All assets inline or embedded

2. **Copy to Hosting**
   ```bash
   # Example: Copy to web server
   scp specs/003-claude-trading-game/index.html user@server:/var/www/html/trading-game.html
   
   # Or GitHub Pages
   git checkout gh-pages
   cp specs/003-claude-trading-game/index.html ./trading-game.html
   git add trading-game.html
   git commit -m "Deploy trading game"
   git push origin gh-pages
   ```

3. **Test in Production**
   - Load from production URL
   - Run full manual checklist
   - Verify sessionStorage works (no CORS issues)

### Rollback Plan

If issues arise:
1. Revert to previous version (single file, easy rollback)
2. Clear user sessionStorage if needed (localStorage.clear() in console)
3. Investigate issue locally, fix, re-deploy

---

## FAQ

**Q: Why is everything in one HTML file?**  
A: Constitution mandates single-page application with zero external dependencies. This keeps deployment trivial and eliminates dependency management.

**Q: Can I use this offline?**  
A: Yes! Once loaded, the game works completely offline. No network requests.

**Q: Does my score persist between sessions?**  
A: No. sessionStorage is session-scoped only. Close the browser tab/window and the state is lost. This is intentional per the spec (no user accounts/persistence).

**Q: Why no automated tests?**  
A: Constitution mandates manual browser checklists instead of automated test suites for rapid delivery.

**Q: Can I add libraries like Chart.js?**  
A: No. Constitution prohibits external dependencies. All code must be vanilla and self-contained.

**Q: How do I report bugs?**  
A: Use the bug reporting template above and submit via your project's issue tracker.

**Q: Can I extend this with more features?**  
A: Yes, but any additions must comply with the constitution: no dependencies, single page, budget limits, manual testing. File a new spec and plan for the feature.

---

## Resources

- [Feature Specification](./spec.md) - What the game does and why
- [Implementation Plan](./plan.md) - How it's built
- [Data Model](./data-model.md) - State structure and management
- [API Contract](./contracts/game-api.md) - Function signatures and behaviors
- [Research](./research.md) - Technical decisions and alternatives
- [Constitution](../../.specify/memory/constitution.md) - Project governance rules

---

## Support

For questions or issues:
1. Check this quickstart guide
2. Review the [spec](./spec.md) and [plan](./plan.md)
3. Search existing issues in the project tracker
4. File a new issue with the bug template above

---

**Version**: 1.0.0  
**Last Updated**: 2025-10-17  
**Maintainer**: Agentic SSD Team
