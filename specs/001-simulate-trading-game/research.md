# Research Findings

## Chart Rendering Without Libraries
- Decision: Use a `<canvas>` element with a dedicated `chart.js` helper that redraws price history on each tick using lightweight 2D primitives.
- Rationale: Canvas offers smooth rendering for rapidly updating line graphs without introducing external dependencies and keeps JS size low.
- Alternatives considered: SVG paths (simpler to implement but less performant for frequent redraws), ASCII/DOM-based plotting (lightweight but visually inadequate for volatility cues).

## Price Tick Simulation Cadence
- Decision: Drive price updates with `setInterval` targeting a 3-second cadence and introduce slight random jitter to mimic volatility while clamping extreme swings.
- Rationale: `setInterval` is sufficient for a single-tab browser game, easy to pause/resume, and keeps implementation minimal.
- Alternatives considered: `requestAnimationFrame` loop (unnecessary overhead for 3-second ticks), worker-based timers (adds complexity with no user benefit).

## Trade State Management
- Decision: Track the active position, trade history, and score in plain JS objects exposed through a small state module within `app.js`.
- Rationale: The game scope is limited to one position at a time, so in-memory objects deliver clarity without storage synchronization concerns.
- Alternatives considered: `localStorage` persistence (not required per spec and would complicate session resets), class-based models (heavier syntax without clear benefits).

## Session Summary Presentation
- Decision: Populate a dedicated summary panel using template literals and semantic HTML once the timer ends or the player exits early.
- Rationale: Static HTML snippets can be efficiently rendered and reset between sessions while preserving accessibility.
- Alternatives considered: Pre-rendered hidden markup (less flexible for dynamic trade counts), generating downloadable CSV (overkill for educational demo).
