# Phase 0: Research Log

## Research Questions
- What are the best practices for implementing a browser-based trading simulation game with zero dependencies?
- How can we efficiently render real-time price charts using only vanilla JS and HTML5 `<canvas>`?
- What UI/UX patterns are most effective for single-page trading games?
- How can we persist best scores securely using only browser APIs?
- What are the most common edge cases in trading simulations (e.g., market halts, invalid orders)?

## Key Findings
- Vanilla JS and `<canvas>` are sufficient for performant, interactive charting at 60 fps for simple time series.
- sessionStorage/localStorage are the only allowed persistence mechanisms; sessionStorage is session-scoped, localStorage is persistent.
- Manual browser testing is required; no automated test frameworks are allowed.
- UI should be responsive and accessible, with keyboard navigation and clear feedback for all actions.
- Edge cases include: rapid order spam, negative balances, market close, and invalid input handling.

## References
- [MDN Web Docs: Using the canvas element](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial)
- [MDN Web Docs: localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [Game UI Patterns](https://gameuidatabase.com/)

## Constraints
- No external JS/CSS dependencies, no build tools, no server code.
- All code and styles must be inline in a single HTML file.
- CSS ≤ 50 KB, JS ≤ 30 KB (unminified).

## Open Questions
- Should the game support mobile touch controls? (Default: Yes, for accessibility)
- What is the minimum browser version to support? (Default: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)

---

*End of Phase 0 research. Proceed to data model design.*
