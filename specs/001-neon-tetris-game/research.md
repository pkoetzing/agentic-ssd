# Research: Neon-Lit Tetris Browser Game

**Phase**: 0 - Outline & Research
**Date**: 2025-10-17
**Feature**: Neon-Lit Tetris Browser Game

## Overview

This document consolidates research findings for implementing a browser-based Tetris game with neon aesthetics using vanilla HTML5, CSS3, and JavaScript. All decisions prioritize zero dependencies, single-file delivery, and adherence to payload budgets.

## Key Technology Decisions

### 1. Rendering Approach

**Decision**: HTML5 Canvas 2D Context

**Rationale**:
- Native browser API, zero dependencies
- Excellent performance for 60 FPS rendering of simple 2D shapes
- Direct pixel manipulation enables neon glow effects via shadowBlur
- Well-supported across all evergreen browsers
- Minimal code footprint compared to DOM manipulation for game grid

**Alternatives Considered**:
- **DOM-based grid (div elements)**: Rejected - higher memory overhead for 200 cells (10×20 grid), more complex styling, harder to achieve smooth animations
- **SVG rendering**: Rejected - unnecessary complexity for simple rectangular blocks, larger code size for managing SVG elements
- **WebGL**: Rejected - massive overkill for 2D Tetris, would violate payload budget, adds complexity

### 2. Neon Visual Effects

**Decision**: CSS box-shadow and Canvas shadowBlur for glow effects

**Rationale**:
- Native CSS `box-shadow` with multiple layers creates convincing neon glow for UI elements (score, controls display)
- Canvas `shadowBlur` and `shadowColor` properties render glowing blocks efficiently
- Color palette: Electric blue (#00f0ff), magenta (#ff00ff), lime (#00ff00), yellow (#ffff00), orange (#ff6600), purple (#9900ff), red (#ff0033)
- CSS filters (brightness, contrast) enhance neon aesthetic without images
- Total CSS budget: ~8KB includes all glow effects, layout, and typography

**Alternatives Considered**:
- **PNG/WebP neon textures**: Rejected - adds 5-15KB per image, HTTP requests, violates zero-dependency principle
- **Animated gradients**: Rejected - performance cost for continuous animations, minimal visual benefit
- **WebGL shaders**: Rejected - overkill, massive complexity and payload increase

### 3. Game State Management

**Decision**: Single JavaScript object with state machine pattern

**Rationale**:
- Centralized `gameState` object tracks: score, level, lines, grid (2D array), currentPiece, nextPiece, heldPiece, isPaused, isGameOver
- State transitions handled by pure functions (e.g., `movePiece()`, `rotatePiece()`, `clearLines()`)
- Immutable update pattern prevents side effects
- Minimal code (~200 lines for state logic)
- Easy to serialize for localStorage (future enhancement)

**Alternatives Considered**:
- **Event-driven architecture**: Rejected - unnecessary complexity, larger code size
- **OOP with classes**: Rejected - functional approach is more concise, reduces payload
- **Flux/Redux pattern**: Rejected - framework dependency, massive overkill

### 4. Input Handling

**Decision**: Direct keyboard event listeners with debouncing

**Rationale**:
- `keydown` event listener on window object
- Key mappings: ArrowLeft/Right (move), ArrowUp (rotate), ArrowDown (drop), Space/P (pause), C/Shift (hold), Enter/R (restart)
- Debouncing prevents double-input issues (50ms threshold)
- Simple switch statement for key routing (~50 lines)
- Automatic pause on window blur (visibility API)

**Alternatives Considered**:
- **Input queue system**: Rejected - unnecessary for single-player game
- **Configurable key bindings**: Rejected - adds UI complexity, increases payload
- **Gamepad API support**: Rejected - out of scope, violates simplicity principle

### 5. Animation Loop

**Decision**: requestAnimationFrame with delta time tracking

**Rationale**:
- Browser-native `requestAnimationFrame` provides 60 FPS target
- Delta time calculation ensures consistent game speed across devices
- Fixed time step for game logic (piece drop interval based on level)
- Separate render and update cycles
- ~30 lines of game loop code

**Alternatives Considered**:
- **setInterval**: Rejected - less precise timing, doesn't sync with display refresh
- **setTimeout recursive**: Rejected - similar issues to setInterval
- **CSS animations**: Rejected - insufficient control for game logic timing

### 6. Collision Detection

**Decision**: Grid-based 2D array lookup

**Rationale**:
- Game grid represented as 10×20 2D array (200 elements)
- Each cell: 0 (empty) or color code (occupied)
- Collision check: iterate 4 blocks of current tetromino, test grid boundaries and occupancy
- Rotation validation: test rotated position before applying
- ~80 lines for all collision logic
- O(1) lookup performance

**Alternatives Considered**:
- **Bounding box collision**: Rejected - overkill for grid-based game
- **Quadtree spatial partitioning**: Rejected - unnecessary complexity for small grid

### 7. Tetromino Representation

**Decision**: Shape data as 2D arrays with rotation states

**Rationale**:
- 7 tetromino types (I, J, L, O, S, T, Z) stored as constants
- Each shape: 4 rotation states (90° increments) as 2D arrays
- Example: I-piece vertical = `[[1],[1],[1],[1]]`, horizontal = `[[1,1,1,1]]`
- Color assigned to each shape type
- Total data: ~150 lines including all shapes and rotations
- Simple array indexing for rotation: `rotationState = (rotationState + 1) % 4`

**Alternatives Considered**:
- **Algorithmic rotation**: Rejected - more complex code, harder to debug
- **Single rotation state with matrix math**: Rejected - larger code size

### 8. Scoring Algorithm

**Decision**: Exponential scale based on simultaneous line clears

**Rationale**:
- 1 line = 100 points
- 2 lines = 300 points (3× single)
- 3 lines = 500 points (5× single)
- 4 lines (Tetris) = 800 points (8× single)
- Incentivizes strategic multi-line clears
- Simple lookup table or formula: `points = [100, 300, 500, 800][linesCleared - 1]`

### 9. Level Progression

**Decision**: Level increases every 5 lines cleared

**Rationale**:
- Fast progression maintains player engagement
- Drop speed formula: `baseSpeed / (1 + level * 0.2)` (gets 20% faster per level)
- Caps at reasonable maximum to remain playable
- Level displayed prominently in UI

### 10. Performance Optimization

**Decision**: Dirty rectangle rendering and object pooling

**Rationale**:
- Only redraw changed grid cells (dirty flag system)
- Pre-allocate tetromino objects, reuse instead of creating new
- Minimize garbage collection pressure
- Target: maintain 60 FPS even after 30+ minutes play
- ~50 lines of optimization code

**Alternatives Considered**:
- **Full grid redraw every frame**: Rejected - wasteful for static cells
- **OffscreenCanvas caching**: Rejected - minimal benefit for simple shapes, adds complexity

## Best Practices Applied

### HTML5 Canvas Best Practices
- Clear canvas only in changed regions
- Use integer coordinates for crisp rendering
- Set `imageSmoothingEnabled = false` for pixel-perfect blocks
- Cache canvas context in variable (avoid repeated `getContext` calls)

### Vanilla JavaScript Best Practices
- Use `const` and `let`, avoid `var`
- Arrow functions for callbacks
- Array methods (map, filter, reduce) for data transformation
- Avoid deep nesting (max 3 levels)
- Pure functions for game logic (no side effects)

### CSS Performance Best Practices
- Use CSS custom properties (variables) for neon colors
- Prefer `transform` over `top/left` for animations
- Use `will-change` sparingly for performance hints
- Minimize reflows with fixed-size containers

### Payload Optimization
- Minify via manual optimization (remove comments, shorten variable names in final pass)
- Inline all CSS and JavaScript (no external files)
- Use CSS shorthand properties
- Combine similar rules
- Target: 35-40KB total unminified

## Integration Patterns

**None required** - This is a self-contained static web application with zero external dependencies or integrations.

## Security & Privacy

- No data transmission (everything runs client-side)
- No cookies or tracking
- Optional localStorage for high score (future enhancement, user-controlled)
- No third-party scripts or analytics

## Browser Compatibility

**Target**: Evergreen browsers (latest 2 versions)
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Required APIs**:
- HTML5 Canvas 2D Context (universal support)
- requestAnimationFrame (universal support)
- Arrow functions (ES2015+)
- const/let (ES2015+)
- Array.from, Array methods (ES2015+)
- Page Visibility API (optional graceful degradation)

**No polyfills needed** - all target browsers support these natively.

## Deployment

**Method**: Static file hosting
- Simple HTTP server (no processing required)
- CDN-ready (Cloudflare Pages, Netlify, GitHub Pages, Vercel)
- Deploy command: Copy `index.html` to hosting directory
- No build step, no CI/CD pipeline needed
- Version control: Git (already in repository)

## Summary

All technical decisions support the constitution's core principles:
- **Vanilla-Only**: Zero frameworks, build tools, or dependencies
- **Single-Page**: One self-contained HTML file
- **Rapid Delivery**: Simple stack enables fast implementation
- **Payload Budget**: Estimated 35-40KB total (within limits)
- **Manual Testing**: Browser checklist replaces automated tests

Implementation can proceed to Phase 1 (Design & Contracts).
