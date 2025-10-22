# Quickstart

## Prerequisites
- Modern desktop or mobile browser (Chrome 120+, Edge 120+, Safari 17+).
- No build tools or package managers required.

## Run Locally

### Option 1: Direct File Access (Simplest)
1. Navigate to `c:\Users\pkoetzing\repos\agentic-ssd\public\`
2. Double-click `index.html` to open directly in your default browser
3. The game will load and be ready to play

### Option 2: Local Web Server (Recommended)
1. Open a terminal in the repository root
2. Start a local web server:
   
   **Python 3:**
   ```powershell
   python -m http.server 8000 --directory public
   ```
   
   **Python 2:**
   ```powershell
   python -m SimpleHTTPServer 8000
   ```
   
   **Node.js (if installed):**
   ```powershell
   npx http-server public -p 8000
   ```

3. Open your browser and navigate to `http://localhost:8000`
4. The game will be served from the local web server

### Option 3: VS Code Live Server Extension
1. Install the "Live Server" extension in VS Code
2. Right-click on `public/index.html` in the VS Code explorer
3. Select "Open with Live Server"
4. The game will open in your default browser with auto-reload on changes

## How to Play

1. **Start a Session**: Click the "Start Session" button to begin a 4-minute trading session
2. **Watch the Price**: Observe the price chart updating every 3 seconds with simulated market movements
3. **Buy Low**: Click "Buy" when you think the price is at a good entry point
4. **Sell High**: Click "Sell" when the price has moved favorably to realize your profit (or loss)
5. **Repeat**: You can execute multiple buy-sell cycles during the session
6. **Review Results**: When time expires, view your session summary with trade history and final score

## Manual Verification Checklist

### Session Timer (SC-001)
- [ ] Confirm the session timer starts with 4:00 (240 seconds) when "Start Session" is clicked
- [ ] Verify the timer counts down every second (4:00 → 3:59 → 3:58...)
- [ ] Ensure the timer displays in MM:SS format consistently
- [ ] Validate the session ends automatically when timer reaches 0:00

### Price Tick Updates (SC-002, FR-002)
- [ ] Validate price ticks update roughly every three seconds (±0.5s tolerance acceptable)
- [ ] Confirm the chart redraws smoothly without visible stutter or lag
- [ ] Verify new price points appear on the chart with each update
- [ ] Check that price changes are visible (not all flat)
- [ ] Ensure rendering completes within 0.5 seconds of price generation

### Chart Visualization (FR-002, AS-002)
- [ ] Confirm the chart retains the last 60 seconds of price history
- [ ] Verify older price points drop off as new ones are added
- [ ] Check that the chart scales automatically to show all price points clearly
- [ ] Validate grid lines and axis labels update appropriately
- [ ] Hover over chart points to see tooltip with price, change %, and timestamp

### Buy Action (FR-001, AS-001)
- [ ] Click "Buy" button when no position is open
- [ ] Verify UI shows "Position: Long @ $XX.XX" with current unrealized P/L
- [ ] Confirm "Buy" button becomes disabled after purchase
- [ ] Ensure "Sell" button becomes enabled after purchase
- [ ] Validate the position captures the exact price at the moment of click

### Sell Action (FR-001, AS-001)
- [ ] Click "Sell" button with an open position
- [ ] Verify the score updates immediately with calculated profit/loss
- [ ] Confirm the position status returns to "No active position"
- [ ] Ensure "Buy" button becomes enabled again
- [ ] Validate "Sell" button becomes disabled
- [ ] Check that profit is added (green) or loss subtracted (red) from score

### Multiple Trade Cycles
- [ ] Execute a buy, sell, buy, sell sequence
- [ ] Verify each trade updates the score cumulatively
- [ ] Confirm position status toggles correctly with each action
- [ ] Validate the running score reflects sum of all realized P/L

### Auto-Sell on Timer Expiration (FR-003)
- [ ] Start a session with an open position
- [ ] Let the timer expire without manually selling
- [ ] Verify the system auto-settles at the last published price
- [ ] Confirm the final score includes the auto-closed position P/L
- [ ] Check that the session summary appears automatically

### Session Summary (FR-003, AS-003)
- [ ] Review the session summary after timer expires
- [ ] Verify "Final Score" matches the cumulative P/L from all trades
- [ ] Confirm "Total Trades" counts only completed (sell) trades
- [ ] Check "Best Trade" shows the highest profit from a single trade
- [ ] Validate the trade ledger table lists all buy and sell actions
- [ ] Ensure each trade row shows: Time, Type (BUY/SELL), Price, P/L
- [ ] Confirm P/L column shows "--" for buy trades and calculated value for sells
- [ ] Verify trade times are formatted as MM:SS from session start

### New Session
- [ ] Click "Start New Session" from the summary screen
- [ ] Verify the summary disappears and game sections reappear
- [ ] Confirm the chart is cleared of previous session data
- [ ] Ensure score resets to $0.00
- [ ] Validate timer resets to 4:00
- [ ] Check that a fresh session begins with new price simulation

### Edge Cases
- [ ] Rapidly click "Buy" multiple times (should only execute once)
- [ ] Try clicking "Sell" with no position (button should be disabled)
- [ ] Try clicking "Buy" with an open position (button should be disabled)
- [ ] Start a session, immediately buy and sell, verify score updates correctly
- [ ] Verify score can go negative (accumulate losses)
- [ ] Test with window resize - chart should redraw appropriately

### Accessibility (FR-004)
- [ ] Verify all buttons have appropriate `aria-label` attributes
- [ ] Check that the chart canvas has an `aria-label`
- [ ] Confirm tooltips use `role="tooltip"` and `aria-live="polite"`
- [ ] Validate position status uses `aria-live="polite"` for screen reader updates
- [ ] Test keyboard navigation through all interactive elements (Tab key)
- [ ] Ensure focus indicators are visible on all buttons
- [ ] Verify color contrast meets WCAG AA standards for all text

### Browser Compatibility
- [ ] Test in Chrome 120+ (Windows/Mac)
- [ ] Test in Edge 120+ (Windows)
- [ ] Test in Safari 17+ (Mac/iOS)
- [ ] Test on mobile device (responsive layout)
- [ ] Verify JavaScript executes without console errors
- [ ] Confirm no build warnings or browser compatibility issues

## Resetting State
- Refresh the page to clear in-memory state and start over
- Delete browser cache if changes are not visible after code updates (Ctrl+Shift+Delete or Cmd+Shift+Delete)
- No localStorage or cookies are used, so all state is ephemeral

## File Size Verification
Per project constitution constraints:
- JavaScript budget: ≤ 30 KB unminified
- CSS budget: ≤ 50 KB unminified

**Current Implementation:**
- `scripts/app.js`: ~11 KB
- `scripts/chart.js`: ~13 KB
- `styles/main.css`: ~9 KB
- **Total JS**: ~24 KB (within budget ✓)
- **Total CSS**: ~9 KB (within budget ✓)

## Deployment to Production

### Static Hosting Options

#### GitHub Pages
1. Ensure `public/` directory contains all files
2. Go to repository Settings → Pages
3. Select branch and `/public` folder as source
4. Save and wait for deployment
5. Access at `https://[username].github.io/[repo-name]/`

#### Netlify
1. Create new site from Git repository
2. Set publish directory to `public`
3. Leave build command empty (no build step needed)
4. Deploy

#### Vercel
1. Import repository
2. Set output directory to `public`
3. Leave build command empty
4. Deploy

#### Azure Static Web Apps
1. Create new Static Web App resource
2. Link to repository
3. Set app location to `public`
4. Leave build command empty
5. Deploy

All hosting options work with zero build configuration since this is pure HTML/CSS/JS.

## Troubleshooting

**Issue**: Chart not rendering
- **Solution**: Ensure browser supports HTML5 Canvas. Check browser console for JavaScript errors.

**Issue**: Prices not updating
- **Solution**: Verify JavaScript is enabled. Check that no browser extensions are blocking scripts.

**Issue**: Buttons not responding
- **Solution**: Refresh page to reset state. Ensure session has been started with "Start Session" button.

**Issue**: Timer not counting down
- **Solution**: Check browser console for errors. Verify `setInterval` is not being blocked.

**Issue**: Summary not showing
- **Solution**: Ensure session has ended (timer reached 0:00). Check that trade actions were executed.

## Technical Notes

- No external dependencies or frameworks required
- All game state is maintained in-memory (no persistence)
- Canvas rendering uses native 2D context API
- Price simulation uses `Math.random()` with configurable volatility
- Timers use `setInterval` for both price ticks and countdown
- Responsive design works on desktop and mobile browsers
- All modern ES6+ features are used (arrow functions, classes, template literals)

## Development Workflow

1. Make changes to HTML, CSS, or JS files in `public/` directory
2. Refresh browser to see changes (no build step required)
3. Use browser DevTools to debug (F12 or Cmd+Option+I)
4. Test manual verification checklist after changes
5. Commit changes to version control

## Next Steps

After verifying the manual checklist:
1. Deploy to a static hosting service for public access
2. Share the URL with others to play
3. Consider adding features like leaderboards, difficulty levels, or custom session durations
4. Monitor browser console for any runtime issues in production
