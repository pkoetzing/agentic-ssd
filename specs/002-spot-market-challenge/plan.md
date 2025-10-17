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

## Phase 0: Research & Design

### Research Objectives

**Purpose**: Gather technical knowledge and design insights for implementing the trading simulation game.

- [ ] **Canvas Chart Rendering**: Research HTML5 Canvas line chart implementation for real-time price updates
- [ ] **Market Simulation Algorithms**: Study random walk with mean reversion for realistic price generation
- [ ] **Real-time UI Updates**: Investigate efficient DOM manipulation for live statistics and countdown timer
- [ ] **Trading Game Mechanics**: Analyze existing trading games for UI patterns and user experience best practices
- [ ] **Performance Optimization**: Research techniques for smooth 60 FPS chart animations and responsive controls

### Design Decisions

**Purpose**: Define the technical approach and user experience before implementation.

- [ ] **Chart Library Selection**: Decide between custom Canvas implementation vs. lightweight charting solution (must fit vanilla constraint)
- [ ] **Price Simulation Model**: Choose algorithm parameters for realistic but engaging market volatility
- [ ] **UI Layout**: Design responsive layout for chart, controls, and statistics on various screen sizes
- [ ] **Color Scheme**: Select colors that effectively communicate price movements and trading states
- [ ] **Animation Strategy**: Define smooth transitions for price updates and UI state changes

## Phase 1: Core Implementation

### Game Engine Setup

**Purpose**: Establish the foundational game systems and data structures.

- [ ] **HTML Structure**: Create semantic HTML with canvas for chart, buttons for trading, and displays for stats
- [ ] **CSS Styling**: Implement responsive layout with trading-focused visual design
- [ ] **JavaScript Core**: Set up main game loop, state management, and event handlers
- [ ] **Price Simulation**: Implement market simulation algorithm with configurable volatility
- [ ] **Trading Logic**: Create buy/sell functions with profit calculation and validation

### Chart System

**Purpose**: Build the real-time price visualization that drives the core gameplay.

- [ ] **Canvas Setup**: Initialize canvas with proper scaling and coordinate system
- [ ] **Chart Rendering**: Implement line chart drawing with historical price data
- [ ] **Real-time Updates**: Add smooth animation for price point additions and chart scrolling
- [ ] **Axis Labels**: Display time and price scales with appropriate formatting
- [ ] **Visual Polish**: Add grid lines, price markers, and trend indicators

### User Interface

**Purpose**: Create intuitive controls and feedback systems for trading actions.

- [ ] **Trading Controls**: Implement Buy/Sell buttons with state-based styling and validation
- [ ] **Statistics Display**: Show capital, P&L, trade count, and performance metrics
- [ ] **Timer System**: Display countdown timer with visual progress indication
- [ ] **Game States**: Handle start screen, active trading, and results screen transitions
- [ ] **Responsive Design**: Ensure usability across desktop and mobile devices

## Phase 2: Polish & Testing

### Game Polish

**Purpose**: Refine the user experience and add quality-of-life features.

- [ ] **Visual Feedback**: Add animations for successful trades and smooth state transitions
- [ ] **Sound Effects**: Implement audio feedback for trades and game events (optional, budget permitting)
- [ ] **Instructions**: Add contextual help and trading tips for new players
- [ ] **Accessibility**: Ensure keyboard navigation and screen reader compatibility
- [ ] **Performance Tuning**: Optimize rendering and simulation for consistent 60 FPS

### Quality Assurance

**Purpose**: Verify the game meets all requirements and works across target platforms.

- [ ] **Functional Testing**: Verify all trading mechanics work correctly with accurate calculations
- [ ] **Cross-browser Testing**: Test on Chrome, Firefox, Safari, and Edge (latest 2 versions)
- [ ] **Performance Testing**: Ensure smooth operation on various hardware configurations
- [ ] **Edge Case Testing**: Test boundary conditions like zero capital, rapid trading, and timer expiration
- [ ] **Usability Testing**: Verify intuitive controls and clear feedback for trading decisions

## Manual Browser Checklist

**Purpose**: Comprehensive verification that the game works correctly in browser environments.

### Core Functionality
- [ ] Game loads automatically and starts trading session
- [ ] Price chart displays and updates every 3 seconds
- [ ] Buy button works when capital is available
- [ ] Sell button works when assets are owned
- [ ] Profit/loss calculations are accurate
- [ ] Timer counts down from 2 minutes correctly
- [ ] Game ends and shows results when time expires

### User Interface
- [ ] Chart is clearly visible and readable
- [ ] Trading buttons are prominent and responsive
- [ ] Statistics display updates in real-time
- [ ] Game states transition smoothly (start → playing → results)
- [ ] Layout works on desktop and mobile screens
- [ ] Text is readable and properly sized

### Trading Mechanics
- [ ] Cannot buy with insufficient capital
- [ ] Cannot sell without owned assets
- [ ] Transaction fees are applied correctly (0.1%)
- [ ] Capital updates immediately after trades
- [ ] Profit margin contributes to final score
- [ ] Trading statistics track correctly

### Performance & Polish
- [ ] No visual stuttering or lag during chart updates
- [ ] Smooth animations and transitions
- [ ] Fast response to button clicks (<100ms)
- [ ] No memory leaks during extended play
- [ ] Game recovers gracefully from browser focus loss
- [ ] All assets load within 3 seconds

### Browser Compatibility
- [ ] Works in Chrome (latest 2 versions)
- [ ] Works in Firefox (latest 2 versions)
- [ ] Works in Safari (latest 2 versions)
- [ ] Works in Edge (latest 2 versions)
- [ ] Touch controls work on mobile devices
- [ ] Keyboard navigation works where applicable

## Risk Mitigation

### Technical Risks
- **Chart Performance**: Canvas rendering might be slow on low-end devices → Solution: Implement efficient drawing with minimal redraws
- **Simulation Accuracy**: Market algorithm might not feel realistic → Solution: Research and tune parameters based on real market data patterns
- **Mobile Responsiveness**: Chart might not scale well on small screens → Solution: Implement responsive canvas sizing and touch-friendly controls

### Scope Risks
- **Feature Creep**: Adding too many trading features beyond core mechanics → Solution: Stick strictly to spec requirements
- **Performance Budget**: Exceeding 30KB JS limit with complex simulation → Solution: Optimize algorithms and remove non-essential features
- **Time Constraints**: 2-minute sessions might feel too short/long → Solution: Allow configurable session length in future iterations

## Success Metrics

- **Technical**: Game runs at 60 FPS, loads in <3 seconds, fits within 80KB total
- **Functional**: All trading mechanics work correctly with accurate profit calculations
- **Usability**: 90% of users can start trading without instructions
- **Educational**: Players can observe and learn from market volatility patterns
- **Engagement**: Game sessions feel tense and rewarding with clear win/lose outcomes