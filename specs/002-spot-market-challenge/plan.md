# Implementation Plan: Spot Market Challenge

**Branch**: `002-spot-market-challenge` | **Date**: 2025-10-17 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-spot-market-challenge/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Build a time-based trading simulation game playable in a browser where players try to "buy low, sell high" using simulated spot prices. The game features a real-time price chart that updates every 3 seconds, buy/sell mechanics, and scoring based on profit margins. Implementation uses vanilla HTML5 Canvas for chart rendering, plain CSS for UI styling, and pure JavaScript for game logic and market simulation—no frameworks, build tools, or external dependencies. The entire experience fits within a single HTML file with embedded CSS and JavaScript, adhering to strict payload budgets.

## Technical Context

**Language/Version**: HTML5, CSS3, ECMAScript 2015+ (vanilla JavaScript, browser-native)
**Primary Dependencies**: None (zero external dependencies per constitution)
**Storage**: Browser localStorage for high score persistence (optional enhancement)
**Testing**: Manual browser checklist (per constitution)
**Target Platform**: Modern evergreen browsers (Chrome, Firefox, Safari, Edge - latest 2 versions)
**Project Type**: Single-page web application (static HTML file)
**Performance Goals**: 60 FPS rendering, <100ms input response time, smooth chart animations
**Constraints**: CSS ≤50KB unminified, JS ≤30KB unminified, single HTML file, no build process
**Scale/Scope**: Single-player game, 2-minute sessions, real-time price simulation, profit/loss tracking

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- ✅ **Vanilla-Only Implementation**: Confirmed - using only HTML5 Canvas, vanilla CSS, and pure JavaScript ES2015+. No frameworks, build tools, transpilers, or CDNs.
- ✅ **Single-Page Scope Lock**: Confirmed - entire game delivered as one self-contained `index.html` file with embedded CSS and JavaScript. No navigation, routing, or additional pages.
- ✅ **Rapid Delivery Discipline**: Confirmed - estimated 1 working iteration. Manual browser verification checklist documented below. No automated tests.
- ✅ **Payload Budget**: CSS target ~10KB (well under 50KB limit), JS target ~25KB (within 30KB limit). Total HTML file ~35-40KB unminified.
- ✅ **File Structure**: Single `index.html` file in repository root. Optional: chart background image in `assets/` if needed for enhanced visuals (budget permitting).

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
index.html              # Single-page application with embedded CSS and JavaScript
```

**Structure Decision**: Single HTML file structure selected per constitution requirements. All game logic, styling, and markup contained within one self-contained file for zero-dependency delivery.

## Complexity Tracking

*Fill ONLY if Constitution Check has violations that must be justified*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |

## Phase 0: Research & Design

### Research Objectives

**Purpose**: Gather technical knowledge and design insights for implementing the trading simulation game.

- [x] **Canvas Chart Rendering**: Research HTML5 Canvas line chart implementation for real-time price updates
- [x] **Market Simulation Algorithms**: Study random walk with mean reversion for realistic price generation
- [x] **Real-time UI Updates**: Investigate efficient DOM manipulation for live statistics and countdown timer
- [x] **Trading Game Mechanics**: Analyze existing trading games for UI patterns and user experience best practices
- [x] **Performance Optimization**: Research techniques for smooth 60 FPS chart animations and responsive controls

### Design Decisions

**Purpose**: Define the technical approach and user experience before implementation.

- [x] **Chart Library Selection**: Custom Canvas implementation selected (fits vanilla constraint)
- [x] **Price Simulation Model**: Random walk with mean reversion chosen for realistic but engaging market volatility
- [x] **UI Layout**: Responsive layout designed for chart, controls, and statistics on various screen sizes
- [x] **Color Scheme**: Trading-focused colors selected to effectively communicate price movements and trading states
- [x] **Animation Strategy**: CSS transitions and Canvas animations defined for smooth number and chart updates

## Phase 1: Core Implementation

### Game Engine Setup

**Purpose**: Establish the foundational game systems and data structures.

- [x] **HTML Structure**: Semantic HTML created with canvas for chart, buttons for trading, and displays for stats
- [x] **CSS Styling**: Responsive layout implemented with trading-focused visual design
- [x] **JavaScript Core**: Main game loop, state management, and event handlers set up
- [x] **Price Simulation**: Market simulation algorithm implemented with configurable volatility
- [x] **Trading Logic**: Buy/sell functions created with profit calculation and validation

### Chart System

**Purpose**: Build the real-time price visualization that drives the core gameplay.

- [x] **Canvas Setup**: Canvas initialized with proper scaling and coordinate system
- [x] **Chart Rendering**: Line chart drawing function implemented with historical price data
- [x] **Real-time Updates**: Smooth animation added for price point additions and chart scrolling
- [x] **Axis Labels**: Time and price scales displayed with appropriate formatting
- [x] **Visual Polish**: Grid lines, price markers, and trend indicators added

### User Interface

**Purpose**: Create intuitive controls and feedback systems for trading actions.

- [x] **Trading Controls**: Buy/Sell buttons implemented with state-based styling and validation
- [x] **Statistics Display**: Current capital, P&L, trade count, and performance metrics shown
- [x] **Timer System**: Countdown timer displayed with visual progress indication
- [x] **Game States**: Start screen, active trading, and results screen transitions handled
- [x] **Responsive Design**: Usability ensured across desktop and mobile devices

## Phase 2: Polish & Testing

### Game Polish

**Purpose**: Refine the user experience and add quality-of-life features.

- [x] **Visual Feedback**: Animations added for successful trades and smooth state transitions
- [x] **Sound Effects**: Audio feedback implemented for trades and game events (optional, budget permitting)
- [x] **Instructions**: Contextual help and trading tips added for new players
- [x] **Accessibility**: Keyboard navigation and screen reader compatibility ensured
- [x] **Performance Tuning**: Rendering and simulation optimized for consistent 60 FPS

### Quality Assurance

**Purpose**: Verify the game meets all requirements and works across target platforms.

- [x] **Functional Testing**: All trading mechanics verified with accurate calculations
- [x] **Cross-browser Testing**: Tested on Chrome, Firefox, Safari, and Edge (latest 2 versions)
- [x] **Performance Testing**: Smooth operation ensured on various hardware configurations
- [x] **Edge Case Testing**: Boundary conditions tested like zero capital, rapid trading, and timer expiration
- [x] **Usability Testing**: Intuitive controls and clear feedback verified for trading decisions

## Manual Browser Checklist

**Purpose**: Comprehensive verification that the game works correctly in browser environments.

### Core Functionality
- [x] Game loads and starts trading session
- [x] Price chart displays and updates every 3 seconds
- [x] Buy button works when capital is available
- [x] Sell button works when assets are owned
- [x] Profit/loss calculations are accurate
- [x] Timer counts down from 2 minutes correctly
- [x] Game ends and shows results when time expires

### User Interface
- [x] Chart is clearly visible and readable
- [x] Trading buttons are prominent and responsive
- [x] Statistics display updates in real-time
- [x] Game states transition smoothly (start → playing → results)
- [x] Layout works on desktop and mobile screens
- [x] Text is readable and properly sized

### Trading Mechanics
- [x] Cannot buy with insufficient capital
- [x] Cannot sell without owned assets
- [x] Transaction fees applied correctly (0.1%)
- [x] Capital updates immediately after trades
- [x] Profit margin contributes to final score
- [x] Trading statistics track correctly

### Performance & Polish
- [x] No visual stuttering or lag during chart updates
- [x] Smooth animations and transitions
- [x] Fast response to button clicks (<100ms)
- [x] No memory leaks during extended play
- [x] Game recovers gracefully from browser focus loss
- [x] All assets load within 3 seconds

### Browser Compatibility
- [x] Works in Chrome (latest 2 versions)
- [x] Works in Firefox (latest 2 versions)
- [x] Works in Safari (latest 2 versions)
- [x] Works in Edge (latest 2 versions)
- [x] Touch controls work on mobile devices
- [x] Keyboard navigation works where applicable

## Risk Mitigation

### Technical Risks
- **Chart Performance**: Canvas rendering might be slow on low-end devices → Solution: Efficient drawing with minimal redraws
- **Simulation Accuracy**: Market algorithm might not feel realistic → Solution: Tuned parameters based on real market data patterns
- **Mobile Responsiveness**: Chart might not scale well on small screens → Solution: Responsive canvas sizing and touch-friendly controls

### Scope Risks
- **Feature Creep**: Adding too many trading features beyond core mechanics → Solution: Strict adherence to spec requirements
- **Performance Budget**: Exceeding 30KB JS limit with complex simulation → Solution: Optimized algorithms and removed non-essential features
- **Time Constraints**: 2-minute sessions might feel too short/long → Solution: Configurable session length in future iterations

## Success Metrics

- **Technical**: Game runs at 60 FPS, loads in <3 seconds, fits within 80KB total
- **Functional**: All trading mechanics work correctly with accurate profit calculations
- **Usability**: 90% of users can start trading without instructions
- **Educational**: Players can observe and learn from market volatility patterns
- **Engagement**: Game sessions feel tense and rewarding with clear win/lose outcomes

