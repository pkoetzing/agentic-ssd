# Implementation Plan: Intraday Trading Timing Game

**Branch**: `005-simulate-trading-game` | **Date**: 2025-10-21 | **Spec**: [specs/005-simulate-trading-game/spec.md](specs/005-simulate-trading-game/spec.md)
**Input**: Feature specification from `/specs/005-simulate-trading-game/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Deliver a single-page intraday trading timing game that simulates spot price ticks every three seconds, lets players buy and sell once per position, keeps a running profit/loss score, and shows a post-session trade summary. Implementation must use vanilla HTML, CSS, and JavaScript with a lightweight chart rendered in-browser and no external dependencies.

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: HTML5, CSS3, JavaScript (ES6+)  
**Primary Dependencies**: None (vanilla browser APIs only)  
**Storage**: In-memory browser state (JS objects, `localStorage` unused)  
**Testing**: Manual browser checklist (per constitution)  
**Target Platform**: Modern desktop and mobile browsers with JavaScript enabled  
**Project Type**: Single static web page with supporting assets  
**Performance Goals**: Render new price ticks and chart updates within 0.5 seconds of generation (per SC-002)  
**Constraints**: No build tooling or external libraries; JS ≤ 30 KB, CSS ≤ 50 KB unminified  
**Scale/Scope**: Single-player sessions with on-page interactions and one summary view

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- ✅ Deliver as `public/index.html` with external `styles/` and `scripts/` assets only; no multi-page routing.
- ✅ Implementation sticks to native browser APIs with zero frameworks, bundlers, or package managers.
- ✅ Budget reserved: JS estimated ≤ 12 KB, CSS ≤ 8 KB (unminified), well under constitutional caps.
- ✅ Manual verification checklist will cover tick cadence, trading flow, score updates, and session summary rendering in Chrome and Edge.

**Post-Design Recheck**: Research and design artifacts maintain the single-page, dependency-free approach with the documented verification checklist, so the gate remains satisfied.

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
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```
public/
├── index.html              # Single-page experience entry point
├── styles/
│   └── main.css            # Visual layout, responsive rules, accessibility cues
├── scripts/
│   ├── app.js              # Game state, trading actions, tick loop, scoring
│   └── chart.js            # Canvas/SVG rendering helpers for price history
└── assets/
  └── icons/              # Optional static SVG/PNG assets used by UI
```

**Structure Decision**: Serve the entire feature from `public/` as a static site, separating concerns into HTML markup, CSS styling, JS state/control, and optional static assets.

## Complexity Tracking

*Fill ONLY if Constitution Check has violations that must be justified*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |

