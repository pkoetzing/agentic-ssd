# Quickstart

## Prerequisites
- Modern desktop or mobile browser (Chrome 120+, Edge 120+, Safari 17+).
- No build tools or package managers required.

## Run Locally
1. Open `public/index.html` directly in the browser or serve the `public/` directory via a static file server (`python -m http.server 8000`).
2. Ensure JavaScript is enabled; reload the page to start a fresh session.

## Manual Verification Checklist
- Confirm the session timer starts with the configured duration and counts down.
- Validate price ticks update roughly every three seconds and the chart redraws without stutter.
- Execute a buy; UI should lock further buy actions until a sell occurs.
- Execute a sell; score should update by the captured profit/loss and history should log the trade.
- Let the timer expire with an open position and verify the system auto-settles at the last published price.
- Review the session summary to confirm trade ledger accuracy and ability to start a new session.

## Resetting State
- Refresh the page to clear in-memory state.
- Delete any cached assets via the browser if changes are not visible after updates.
