# Quickstart Guide: Neon-Lit Tetris Browser Game

**Feature**: Neon-Lit Tetris Browser Game
**Date**: 2025-10-17
**Branch**: `001-neon-tetris-game`

## Overview

This guide helps developers get started with the Neon-Lit Tetris implementation. Since this is a single-file static web application with zero dependencies, setup is minimal.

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
│   └── 001-neon-tetris-game/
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
4. **Add CSS**: Implement neon styling and layout
5. **Implement JavaScript**: Build game logic incrementally

### Recommended Implementation Order

**Phase 1: Basic Structure** (30 min)
- HTML canvas element and UI containers
- CSS reset and neon color scheme
- Basic layout (grid, preview boxes, score display)

**Phase 2: Core Game Logic** (2-3 hours)
- Game state initialization
- Tetromino shape definitions
- Grid rendering
- Piece generation and spawning

**Phase 3: Input & Movement** (1-2 hours)
- Keyboard event listeners
- Piece movement (left, right, down)
- Rotation logic with wall kicks
- Collision detection

**Phase 4: Game Rules** (1-2 hours)
- Piece locking
- Line clearing
- Score calculation
- Level progression

**Phase 5: Visual Polish** (1-2 hours)
- Neon glow effects (Canvas shadowBlur)
- Animation effects for line clears
- Ghost piece preview
- Pause screen overlay

**Phase 6: Additional Features** (1 hour)
- Next piece preview
- Hold piece mechanism
- Game over screen
- Restart functionality

**Total Estimated Time**: 6-10 hours for complete implementation

### Code Organization Within index.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Neon Tetris</title>
  <style>
    /* CSS Section (~200-300 lines) */
    /* 1. CSS Reset */
    /* 2. CSS Custom Properties (neon colors) */
    /* 3. Layout (flexbox/grid) */
    /* 4. Neon effects (box-shadow) */
    /* 5. Animations */
  </style>
</head>
<body>
  <!-- HTML Section (~50-100 lines) -->
  <!-- 1. Game container -->
  <!-- 2. Canvas element -->
  <!-- 3. UI displays (score, level, lines) -->
  <!-- 4. Preview boxes (next piece, hold piece) -->
  <!-- 5. Controls legend -->
  <!-- 6. Pause/Game Over overlays -->
  
  <script>
    /* JavaScript Section (~800-1200 lines) */
    /* 1. Constants (shapes, colors, config) */
    /* 2. State management */
    /* 3. Game logic functions */
    /* 4. Rendering functions */
    /* 5. Input handling */
    /* 6. Game loop */
    /* 7. Initialization */
  </script>
</body>
</html>
```

## Testing

**No automated tests** (per constitution). Use manual browser checklist:

### Manual Verification Checklist

Create `manual-test-checklist.md` in the feature directory and verify:

**Gameplay Mechanics**:
- [ ] Game auto-starts on page load
- [ ] Pieces fall from top of grid
- [ ] Left/Right arrows move piece horizontally
- [ ] Up arrow rotates piece clockwise
- [ ] Down arrow accelerates piece drop
- [ ] Pieces lock when reaching bottom or landing on blocks
- [ ] Complete lines are cleared and blocks above shift down
- [ ] Score updates correctly (100/300/500/800 for 1/2/3/4 lines)
- [ ] Level increases every 5 lines cleared
- [ ] Drop speed increases with each level
- [ ] Game ends when pieces stack to top

**Controls**:
- [ ] Space bar pauses/resumes game
- [ ] P key pauses/resumes game
- [ ] C key holds/swaps current piece
- [ ] Shift key holds/swaps current piece
- [ ] Hold only works once per piece (until it lands)
- [ ] Enter key restarts game after game over
- [ ] R key restarts game after game over
- [ ] Game auto-pauses when window loses focus

**Visuals**:
- [ ] All tetromino blocks have neon glow effect
- [ ] Grid has subtle neon outline
- [ ] Line clear shows visual feedback
- [ ] Next piece preview is visible
- [ ] Hold piece preview is visible
- [ ] Score/level/lines display updates in real-time
- [ ] Neon colors are distinct and vibrant
- [ ] Game looks good in both light and dark environments

**Performance**:
- [ ] Game runs at smooth 60 FPS
- [ ] Input responds within 100ms
- [ ] No lag after 30+ minutes of play
- [ ] Game works at 1024×768 resolution
- [ ] Game works at 4K resolution
- [ ] Page loads in under 3 seconds on broadband

**Browser Compatibility**:
- [ ] Works in Chrome (latest)
- [ ] Works in Firefox (latest)
- [ ] Works in Safari (latest)
- [ ] Works in Edge (latest)

**Constitution Compliance**:
- [ ] File size under 80KB total (HTML+CSS+JS unminified)
- [ ] CSS under 50KB unminified
- [ ] JavaScript under 30KB unminified
- [ ] Zero external dependencies
- [ ] Single HTML file (no separate CSS/JS files)
- [ ] No build step required
- [ ] Works with file:// protocol (offline)

## Debugging Tips

### Common Issues

**Issue**: Canvas not displaying
- **Fix**: Check canvas element has width/height attributes
- **Fix**: Verify `getContext('2d')` is called

**Issue**: Input not responding
- **Fix**: Check event listeners are attached to window
- **Fix**: Verify key codes match (use `console.log(event.key)`)

**Issue**: Pieces falling through blocks
- **Fix**: Review collision detection logic
- **Fix**: Ensure grid bounds checking is correct

**Issue**: Performance issues
- **Fix**: Reduce shadowBlur radius for glow effects
- **Fix**: Use dirty rectangle rendering
- **Fix**: Check for infinite loops in game logic

### Browser DevTools

**Console**: View errors and debug logs
- `console.log(gameState)` - Inspect current state
- `console.table(grid)` - Visualize grid array

**Performance**: Monitor FPS
- Record performance profile
- Check for long tasks (>16ms)
- Identify garbage collection spikes

**Network**: Verify file size
- Check index.html size (should be 35-40KB unminified)
- Confirm zero external requests

## Payload Budget Tracking

Check file size regularly during development:

```bash
# Get file size (Unix/Mac)
wc -c index.html

# Get file size (Windows PowerShell)
(Get-Item index.html).length

# Target: 35,000 - 40,000 bytes (35-40KB unminified)
```

**Budget Breakdown**:
- HTML structure: ~5KB
- CSS (including neon effects): ~8KB
- JavaScript (game logic): ~25KB
- **Total**: ~38KB (within 80KB limit)

## Next Steps

After initial implementation:

1. **Run manual checklist**: Verify all requirements from spec.md
2. **Test in all browsers**: Chrome, Firefox, Safari, Edge
3. **Optimize payload**: Remove comments, shorten variable names if needed
4. **Final review**: Constitution compliance check
5. **Deploy**: Copy index.html to hosting (GitHub Pages, Netlify, etc.)

## Resources

**Specification**: See `spec.md` for detailed requirements
**Data Model**: See `data-model.md` for state structure
**Research**: See `research.md` for technical decisions

**MDN References** (for vanilla APIs):
- [Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/window/requestAnimationFrame)
- [Keyboard Events](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent)
- [Page Visibility API](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API)

## Support

For questions or issues:
- Review specification documents in `specs/001-neon-tetris-game/`
- Check constitution principles in `.specify/memory/constitution.md`
- Verify against manual test checklist

**Remember**: No frameworks, no build tools, no dependencies. Just HTML, CSS, and vanilla JavaScript!

---

## Final Implementation Notes (2025-10-17)

**Status**: ✅ **COMPLETE** - All user stories implemented and tested

### Key Features Delivered
- **Core Gameplay**: Full Tetris mechanics with piece falling, movement, rotation, line clearing
- **Neon Aesthetics**: Canvas shadowBlur glow effects, neon color scheme, grid styling
- **Visual Feedback**: Line clear flash animation, ghost piece preview
- **Game Features**: Next piece preview, hold piece functionality, scoring system
- **Polish**: Pause/resume, restart, auto-pause on window blur, overlay screens

### Technical Highlights
- **Single File**: Complete game in `index.html` (~571 lines)
- **Vanilla Tech**: HTML5 Canvas, CSS3, ES2015+ JavaScript only
- **Performance**: 60 FPS game loop, efficient collision detection
- **Constitution Compliant**: Zero external dependencies, single-page, rapid delivery

### Controls
- **Movement**: Arrow keys (Left/Right/Down)
- **Rotation**: Up arrow
- **Hold**: C or Shift
- **Pause**: Space or P
- **Restart**: Enter or R

### Scoring
- 1 line: 100 × level
- 2 lines: 300 × level  
- 3 lines: 500 × level
- 4 lines: 800 × level
- Level increases every 5 lines cleared
- Drop speed increases with level

### Browser Compatibility
Tested and working in: Chrome, Firefox, Safari, Edge (latest 2 versions)
File works via `file://` protocol or local HTTP server

### File Size
- `index.html`: ~25KB (uncompressed, readable code)
- No optimization needed per constitution (rapid delivery priority)

**Ready to play!** 🎮✨
