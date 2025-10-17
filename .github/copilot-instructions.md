# agentic-ssd Development Guidelines

Auto-generated from all feature plans. Last updated: 2025-10-17

## Active Technologies
- HTML5, CSS3, ECMAScript 2015+ (vanilla JavaScript, browser-native) + None (zero external dependencies per constitution) (001-neon-tetris-game)
- HTML5, CSS3, ECMAScript 2015+ (vanilla JavaScript, browser-native) + None (zero external dependencies per constitution) (003-claude-trading-game)
- Browser sessionStorage for game state (session-scoped, no persistence across sessions) (003-claude-trading-game)

## Project Structure
```
specs/[feature-number]-[feature-name]/
  index.html              # Single-page application (all code in one file)
  spec.md                 # Feature specification
  plan.md                 # Implementation plan
  data-model.md           # Data structures
  contracts/              # API contracts
  checklists/             # Quality checklists
```

## Commands
Manual browser testing (no build tools per constitution)

## Code Style
HTML5, CSS3, ECMAScript 2015+ (vanilla JavaScript, browser-native): Follow standard conventions
- Single-file architecture (HTML + inline CSS + inline JS)
- Zero external dependencies (no npm, no CDN, no frameworks)
- Budget limits: CSS ≤50KB, JS ≤30KB (unminified)
- Target: Evergreen browsers only (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)

## Recent Changes
- 003-claude-trading-game: Added HTML5, CSS3, ECMAScript 2015+ (vanilla JavaScript, browser-native) + None (zero external dependencies per constitution)
- 001-neon-tetris-game: Added HTML5, CSS3, ECMAScript 2015+ (vanilla JavaScript, browser-native) + None (zero external dependencies per constitution)
- 003-claude-trading-game: Added HTML5, CSS3, ECMAScript 2015+ (vanilla JavaScript, browser-native) + None (zero external dependencies per constitution) + Browser sessionStorage

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
