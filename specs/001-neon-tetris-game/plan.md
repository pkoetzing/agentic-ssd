# Implementation Plan: Neon-Lit Tetris Browser Game

**Branch**: `001-neon-tetris-game` | **Date**: 2025-10-17 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-neon-tetris-game/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Build a single-player Tetris game playable in a browser with neon visual aesthetics. The game features classic Tetris mechanics (falling tetrominoes, line clearing, score tracking) rendered with glowing neon-style graphics. Implementation uses vanilla HTML5 Canvas for rendering, plain CSS for UI styling, and pure JavaScript for game logic—no frameworks, build tools, or external dependencies. The entire experience fits within a single HTML file with embedded CSS and JavaScript, adhering to strict payload budgets (50KB CSS, 30KB JS unminified).

## Technical Context

**Language/Version**: HTML5, CSS3, ECMAScript 2015+ (vanilla JavaScript, browser-native)
**Primary Dependencies**: None (zero external dependencies per constitution)
**Storage**: Browser localStorage for high score persistence (optional enhancement)
**Testing**: Manual browser checklist (per constitution)
**Target Platform**: Modern evergreen browsers (Chrome, Firefox, Safari, Edge - latest 2 versions)
**Project Type**: Single-page web application (static HTML file)
**Performance Goals**: 60 FPS rendering, <100ms input response time
**Constraints**: CSS ≤50KB unminified, JS ≤30KB unminified, single HTML file, no build process
**Scale/Scope**: Single-player game, 10×20 game grid, 7 tetromino shapes, ~15-20 game states

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- ✅ **Vanilla-Only Implementation**: Confirmed - using only HTML5 Canvas, vanilla CSS, and pure JavaScript ES2015+. No frameworks, build tools, transpilers, or CDNs.
- ✅ **Single-Page Scope Lock**: Confirmed - entire game delivered as one self-contained `index.html` file with embedded CSS and JavaScript. No navigation, routing, or additional pages.
- ✅ **Rapid Delivery Discipline**: Confirmed - estimated 1 working iteration. Manual browser verification checklist documented below. No automated tests.
- ✅ **Payload Budget**: CSS target ~8KB (well under 50KB limit), JS target ~25KB (within 30KB limit). Total HTML file ~35-40KB unminified.
- ✅ **File Structure**: Single `index.html` file in repository root. Optional: neon texture image in `assets/` if needed for enhanced visuals (budget permitting).

## Project Structure

### Documentation (this feature)

```
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```
index.html              # Single-page game (HTML structure + embedded CSS + JavaScript)
assets/                 # Optional directory (only if neon textures/images needed within budget)
  └── (empty initially, add only if visual enhancement requires it)
```

**Structure Decision**: Single `index.html` file containing all HTML markup, CSS styles in `<style>` block, and JavaScript in `<script>` block. This satisfies the constitution's Single-Page Scope Lock and file layout simplicity requirements. The game uses HTML5 Canvas for rendering the grid and blocks, with CSS handling the neon glow effects and UI styling.

## Complexity Tracking

*No constitution violations - this section not applicable. All principles satisfied.*

## Manual Testing Checklist

Per the Rapid Delivery Discipline principle, automated tests are excluded. The following manual browser verification checklist replaces automated testing:

### Gameplay Mechanics (Priority: P1)
- [ ] **Auto-start**: Game automatically starts when page loads
- [ ] **Piece falling**: Tetromino blocks fall from top of 10×20 grid
- [ ] **Left/Right movement**: Arrow keys move piece horizontally (no lag, stays in bounds)
- [ ] **Rotation**: Up arrow rotates piece 90° clockwise with wall kicks
- [ ] **Soft drop**: Down arrow accelerates piece descent
- [ ] **Piece locking**: Pieces lock when reaching bottom or landing on blocks
- [ ] **Line clearing**: Complete horizontal lines disappear, blocks above shift down
- [ ] **Multiple lines**: Can clear 1-4 lines simultaneously (Tetris bonus)
- [ ] **Collision detection**: Pieces cannot move through walls or other blocks
- [ ] **Random generation**: All 7 tetromino shapes appear with fair distribution

### Scoring System (Priority: P1)
- [ ] **Single line**: Clearing 1 line = 100 points × level
- [ ] **Double lines**: Clearing 2 lines = 300 points × level
- [ ] **Triple lines**: Clearing 3 lines = 500 points × level
- [ ] **Tetris**: Clearing 4 lines = 800 points × level
- [ ] **Score display**: Score updates immediately and visibly after line clears
- [ ] **Level progression**: Level increases every 5 lines cleared
- [ ] **Speed increase**: Drop speed increases proportionally with each level
- [ ] **Lines counter**: Total lines cleared displays accurately

### Controls & Input (Priority: P1)
- [ ] **Pause - Space**: Space bar pauses and resumes game
- [ ] **Pause - P**: P key pauses and resumes game
- [ ] **Hold - C**: C key holds/swaps current piece
- [ ] **Hold - Shift**: Shift key holds/swaps current piece
- [ ] **Hold limitation**: Hold only works once per piece until it lands
- [ ] **Restart - Enter**: Enter key restarts game after game over
- [ ] **Restart - R**: R key restarts game after game over
- [ ] **Auto-pause**: Game pauses when browser window loses focus
- [ ] **Input responsiveness**: All actions respond within 100ms
- [ ] **No accidental inputs**: Proper debouncing prevents double-inputs

### Visual Aesthetics (Priority: P2)
- [ ] **Neon colors**: All 7 tetromino types have distinct bright neon colors
- [ ] **Glow effects**: Blocks have visible glowing outlines/halos
- [ ] **Grid visibility**: Game grid has subtle neon border/lines
- [ ] **Line clear effect**: Visual feedback when lines clear (flash/pulse)
- [ ] **Ghost piece**: Semi-transparent preview shows where piece will land
- [ ] **Next piece preview**: Clear display of upcoming tetromino
- [ ] **Hold piece preview**: Clear display of held tetromino
- [ ] **Dark environment**: Neon effects visible and aesthetic in dark settings
- [ ] **Light environment**: Neon effects still visible in bright settings
- [ ] **Color contrast**: All colors distinguishable from each other

### UI Elements (Priority: P2)
- [ ] **Score display**: Large, prominent, updates in real-time
- [ ] **Level display**: Clearly shows current level
- [ ] **Lines display**: Shows total lines cleared
- [ ] **Next preview**: Dedicated area showing next piece
- [ ] **Hold preview**: Dedicated area showing held piece
- [ ] **Controls legend**: On-screen display of keyboard controls
- [ ] **Pause overlay**: Clear indication when game is paused
- [ ] **Game over screen**: Clear "Game Over" message with final score
- [ ] **Restart instructions**: Clear instructions to restart after game over

### Performance (Priority: P1)
- [ ] **Frame rate**: Maintains 60 FPS during gameplay
- [ ] **Smooth animation**: No stuttering or frame drops
- [ ] **Extended play**: No slowdown after 30+ minutes of continuous play
- [ ] **Input lag**: Actions respond instantly (<100ms)
- [ ] **Load time**: Page loads in under 3 seconds on broadband
- [ ] **Memory stable**: No memory leaks over extended sessions

### Browser Compatibility (Priority: P1)
- [ ] **Chrome**: Works in latest Chrome (version 90+)
- [ ] **Firefox**: Works in latest Firefox (version 88+)
- [ ] **Safari**: Works in latest Safari (version 14+)
- [ ] **Edge**: Works in latest Edge (version 90+)
- [ ] **Offline**: Works with file:// protocol (no server required)

### Responsive Design (Priority: P2)
- [ ] **1024×768**: Game displays correctly at minimum resolution
- [ ] **1920×1080**: Game displays correctly at Full HD
- [ ] **4K**: Game displays correctly at 3840×2160
- [ ] **Window resize**: Game adapts or pauses gracefully on window resize
- [ ] **Aspect ratio**: Maintains proper proportions at all resolutions

### Constitution Compliance (Priority: P1)
- [ ] **Single file**: Entire game in one index.html file
- [ ] **Payload - Total**: File size under 80KB unminified
- [ ] **Payload - CSS**: CSS under 50KB unminified
- [ ] **Payload - JS**: JavaScript under 30KB unminified
- [ ] **Zero dependencies**: No external libraries, frameworks, or CDNs
- [ ] **No build step**: Can be opened directly in browser (file:// works)
- [ ] **Vanilla stack**: Only HTML5, CSS3, and native JavaScript ES2015+

### Edge Cases (Priority: P3)
- [ ] **Top-out**: Game ends when pieces stack to top of grid
- [ ] **Rapid input**: Handles rapid key presses without lag or errors
- [ ] **Tab switch**: Game pauses when switching browser tabs
- [ ] **Keyboard focus**: Input works immediately after page load
- [ ] **Invalid rotations**: Pieces don't rotate through walls or blocks

**Testing Instructions**:
1. Open `index.html` in each target browser
2. Work through checklist systematically
3. Mark items complete (✓) or failed (✗)
4. Document any issues found
5. Retest after fixes
6. Obtain reviewer sign-off before deployment

## Implementation Phases

### Phase 0: Research & Design ✅ COMPLETE

**Status**: Complete
**Artifacts Generated**:
- `research.md` - Technology decisions and best practices
- `data-model.md` - State structure and entity definitions
- `contracts/game-api.md` - Internal JavaScript API contract
- `quickstart.md` - Developer onboarding guide

**Key Decisions**:
- HTML5 Canvas 2D Context for rendering
- CSS shadowBlur for neon glow effects
- Functional state management pattern
- Direct keyboard event handling
- requestAnimationFrame game loop

### Phase 1: Core Structure ✅ COMPLETE

**Status**: Complete
**Artifacts Generated**: All design documents and contracts

**Next Step**: Execute `/speckit.task` to generate actionable implementation tasks

### Phase 2: Task Generation (Next Phase)

**Command**: `/speckit.task`

**Will Generate**: `tasks.md` with prioritized, actionable implementation tasks

**Not executed by this command** - Phase 2 is handled by separate `/speckit.task` command

## Implementation Roadmap

### Recommended Build Order (Post-Task Generation)

1. **HTML Structure** (30 min)
   - Canvas element
   - UI containers (score, next, hold)
   - Controls legend
   - Pause/game over overlays

2. **CSS Foundation** (1 hour)
   - CSS reset
   - Neon color variables
   - Layout (flexbox/grid)
   - Basic styling

3. **JavaScript Foundation** (1 hour)
   - State initialization
   - Tetromino shape constants
   - Canvas setup
   - Basic rendering

4. **Game Loop** (1 hour)
   - requestAnimationFrame loop
   - Delta time tracking
   - Update/render cycle
   - Pause handling

5. **Core Mechanics** (2-3 hours)
   - Piece spawning
   - Movement (left, right, down)
   - Rotation with wall kicks
   - Collision detection
   - Piece locking

6. **Game Rules** (1-2 hours)
   - Line detection and clearing
   - Score calculation
   - Level progression
   - Drop speed adjustment

7. **Visual Polish** (1-2 hours)
   - Neon glow effects (shadowBlur)
   - Line clear animations
   - Ghost piece preview
   - UI updates

8. **Advanced Features** (1-2 hours)
   - Next piece preview
   - Hold piece system
   - Game over detection
   - Restart mechanism

9. **Testing & Refinement** (1-2 hours)
   - Run manual checklist
   - Cross-browser testing
   - Performance optimization
   - Payload verification

**Total Estimated Time**: 8-12 hours

## Payload Budget Status

**Current Estimates**:
- HTML structure: ~5 KB
- CSS (with neon effects): ~8 KB
- JavaScript (game logic): ~25 KB
- **Total**: ~38 KB unminified

**Budget Limits**:
- CSS: 50 KB (16% used)
- JavaScript: 30 KB (83% used)
- Total: 80 KB (48% used)

**Status**: ✅ Well within budget with room for enhancements

## Deployment Plan

**Method**: Static file hosting

**Steps**:
1. Verify manual checklist complete
2. Confirm payload within budget
3. Copy `index.html` to hosting provider
4. Test deployed version in all browsers
5. Document any deployment-specific issues

**Hosting Options** (constitution-compliant):
- GitHub Pages (free, git-based)
- Netlify (free tier, drag-and-drop)
- Cloudflare Pages (free, fast CDN)
- Vercel (free tier)
- Any static HTTP server

**No build step or CI/CD required** - direct file deployment

## Next Steps

1. ✅ **Phase 0 Complete**: Research and design artifacts generated
2. ✅ **Phase 1 Complete**: Data model, contracts, and quickstart created
3. ✅ **Agent Context Updated**: Copilot instructions updated with tech stack
4. ⏭️ **Next Command**: Run `/speckit.task` to generate implementation tasks
5. ⏭️ **After Tasks**: Run `/speckit.implement` to execute task list

## Summary

The implementation plan is complete and ready for task generation. All design decisions align with the constitution's core principles:

- **Vanilla-Only Implementation**: Pure HTML/CSS/JS, zero dependencies ✅
- **Single-Page Scope Lock**: One self-contained index.html file ✅
- **Rapid Delivery Discipline**: Estimated 8-12 hours implementation time ✅
- **Payload Budget**: 38KB estimated (within 80KB limit) ✅
- **Manual Testing**: Comprehensive browser checklist documented ✅

All Phase 0 and Phase 1 artifacts have been generated. The feature is ready for task breakdown and implementation.

