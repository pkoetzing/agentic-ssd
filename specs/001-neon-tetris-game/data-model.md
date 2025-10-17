# Data Model: Neon-Lit Tetris Browser Game

**Phase**: 1 - Design & Contracts
**Date**: 2025-10-17
**Feature**: Neon-Lit Tetris Browser Game

## Overview

This document defines the data structures and state management for the Tetris game. All data is maintained in-memory as JavaScript objects with no persistence layer (optional localStorage enhancement deferred).

## Core Entities

### 1. GameState

The central state object containing all game data.

**Properties**:
- `grid`: 2D array (10 columns × 20 rows) - each cell: `0` (empty) or color string (occupied)
- `score`: Number - current score (0-999999)
- `level`: Number - current difficulty level (1-20)
- `linesCleared`: Number - total lines cleared this session (0-9999)
- `currentPiece`: Tetromino object - currently falling piece
- `nextPiece`: Tetromino object - preview of next piece
- `heldPiece`: Tetromino object or null - stored piece
- `canHold`: Boolean - whether hold action is allowed (resets after piece lands)
- `isPaused`: Boolean - game pause state
- `isGameOver`: Boolean - game over state
- `dropInterval`: Number - milliseconds between automatic piece drops (decreases with level)
- `lastDropTime`: Number - timestamp of last auto-drop
- `lastUpdateTime`: Number - timestamp for delta time calculation

**State Transitions**:
- `INITIAL → PLAYING`: On page load (auto-start)
- `PLAYING → PAUSED`: On Space/P key or window blur
- `PAUSED → PLAYING`: On Space/P key
- `PLAYING → GAME_OVER`: When new piece cannot spawn (grid full)
- `GAME_OVER → INITIAL`: On Enter/R key (restart)

**Validation Rules**:
- `grid` must always be 10×20 dimensions
- `score` must be non-negative
- `level` must be 1-20
- `linesCleared` must be non-negative
- `currentPiece` must exist when state is PLAYING
- `nextPiece` must always exist (pre-generated)
- `heldPiece` can be null
- `canHold` resets to true when currentPiece lands

**Initialization**:
```javascript
const initialState = {
  grid: Array(20).fill(null).map(() => Array(10).fill(0)),
  score: 0,
  level: 1,
  linesCleared: 0,
  currentPiece: generateRandomPiece(),
  nextPiece: generateRandomPiece(),
  heldPiece: null,
  canHold: true,
  isPaused: false,
  isGameOver: false,
  dropInterval: 1000, // 1 second at level 1
  lastDropTime: Date.now(),
  lastUpdateTime: Date.now()
};
```

### 2. Tetromino

Represents a single tetromino piece (current, next, or held).

**Properties**:
- `type`: String - one of: 'I', 'J', 'L', 'O', 'S', 'T', 'Z'
- `shape`: 2D array - current rotation state (4×4 max, most 3×3 or 2×4)
- `color`: String - neon color code (e.g., '#00f0ff')
- `x`: Number - grid column position of top-left corner (0-9)
- `y`: Number - grid row position of top-left corner (0-19, can be negative during spawn)
- `rotationIndex`: Number - current rotation state (0-3)

**Shape Data** (constant lookup):
```javascript
const TETROMINO_SHAPES = {
  I: {
    color: '#00f0ff', // Cyan
    rotations: [
      [[0,0,0,0], [1,1,1,1], [0,0,0,0], [0,0,0,0]],
      [[0,0,1,0], [0,0,1,0], [0,0,1,0], [0,0,1,0]],
      [[0,0,0,0], [0,0,0,0], [1,1,1,1], [0,0,0,0]],
      [[0,1,0,0], [0,1,0,0], [0,1,0,0], [0,1,0,0]]
    ]
  },
  J: {
    color: '#0000ff', // Blue
    rotations: [
      [[1,0,0], [1,1,1], [0,0,0]],
      [[0,1,1], [0,1,0], [0,1,0]],
      [[0,0,0], [1,1,1], [0,0,1]],
      [[0,1,0], [0,1,0], [1,1,0]]
    ]
  },
  L: {
    color: '#ff6600', // Orange
    rotations: [
      [[0,0,1], [1,1,1], [0,0,0]],
      [[0,1,0], [0,1,0], [0,1,1]],
      [[0,0,0], [1,1,1], [1,0,0]],
      [[1,1,0], [0,1,0], [0,1,0]]
    ]
  },
  O: {
    color: '#ffff00', // Yellow
    rotations: [
      [[1,1], [1,1]],
      [[1,1], [1,1]],
      [[1,1], [1,1]],
      [[1,1], [1,1]]
    ]
  },
  S: {
    color: '#00ff00', // Lime
    rotations: [
      [[0,1,1], [1,1,0], [0,0,0]],
      [[0,1,0], [0,1,1], [0,0,1]],
      [[0,0,0], [0,1,1], [1,1,0]],
      [[1,0,0], [1,1,0], [0,1,0]]
    ]
  },
  T: {
    color: '#9900ff', // Purple
    rotations: [
      [[0,1,0], [1,1,1], [0,0,0]],
      [[0,1,0], [0,1,1], [0,1,0]],
      [[0,0,0], [1,1,1], [0,1,0]],
      [[0,1,0], [1,1,0], [0,1,0]]
    ]
  },
  Z: {
    color: '#ff0033', // Red
    rotations: [
      [[1,1,0], [0,1,1], [0,0,0]],
      [[0,0,1], [0,1,1], [0,1,0]],
      [[0,0,0], [1,1,0], [0,1,1]],
      [[0,1,0], [1,1,0], [1,0,0]]
    ]
  }
};
```

**Validation Rules**:
- `type` must be one of the 7 valid types
- `shape` must match rotation state from TETROMINO_SHAPES
- `x` position must allow piece to fit within grid (0 to 10 - pieceWidth)
- `y` can be negative during spawn (above visible grid)
- `rotationIndex` must be 0-3

**Methods** (pure functions):
- `rotatePiece(piece)`: Returns new piece with next rotation state
- `movePiece(piece, dx, dy)`: Returns new piece with updated position
- `canPlace(piece, grid)`: Returns boolean - whether piece can occupy position

### 3. Grid Cell

Individual cell in the 10×20 game grid.

**Value**:
- `0` - Empty cell
- `String` (color code) - Occupied cell with color of landed tetromino block

**Operations**:
- Set cell: `grid[row][col] = color`
- Check occupancy: `grid[row][col] !== 0`
- Clear cell: `grid[row][col] = 0`

### 4. Input State

Tracks keyboard input for debouncing and control.

**Properties**:
- `keysPressed`: Object - map of key codes to boolean (currently pressed)
- `lastKeyTime`: Object - map of key codes to timestamp (for debouncing)
- `keyRepeatDelay`: Number - milliseconds before key repeat (150ms)

**Key Mappings**:
- `ArrowLeft`: Move piece left
- `ArrowRight`: Move piece right
- `ArrowUp`: Rotate piece clockwise
- `ArrowDown`: Soft drop (accelerate)
- `Space`: Pause/resume
- `KeyP`: Pause/resume
- `KeyC`: Hold piece
- `ShiftLeft`/`ShiftRight`: Hold piece
- `Enter`: Restart (when game over)
- `KeyR`: Restart (when game over)

## State Management Functions

### Core Game Logic

**`update(deltaTime)`**:
- Input: Time elapsed since last frame (ms)
- Handles automatic piece dropping based on level speed
- Returns: Updated gameState

**`movePiece(direction)`**:
- Input: 'left', 'right', or 'down'
- Tests collision, updates currentPiece position if valid
- Returns: Boolean (success/failure)

**`rotatePiece()`**:
- Tests rotation with wall kicks (standard Tetris rotation system)
- Updates currentPiece rotation if valid
- Returns: Boolean (success/failure)

**`hardDrop()`**:
- Instantly drops currentPiece to lowest valid position
- Locks piece immediately
- Returns: Number (rows dropped for bonus points)

**`holdPiece()`**:
- Swaps currentPiece with heldPiece (or stores if first hold)
- Only allowed once per piece (canHold flag)
- Returns: Boolean (success/failure)

**`lockPiece()`**:
- Writes currentPiece blocks to grid
- Triggers line clear check
- Spawns next piece
- Checks game over condition
- Returns: Updated gameState

**`clearLines()`**:
- Scans grid for complete rows
- Removes complete rows, shifts above rows down
- Updates score based on lines cleared (exponential scale)
- Updates level every 5 lines
- Returns: Object { linesCleared, score, level }

**`checkGameOver()`**:
- Tests if new piece can spawn (top rows clear)
- Returns: Boolean (game over state)

**`resetGame()`**:
- Reinitializes gameState to initial values
- Returns: Fresh gameState object

### Collision Detection

**`isValidPosition(piece, grid)`**:
- Tests if piece at current position collides with grid boundaries or occupied cells
- Input: Tetromino object, grid array
- Returns: Boolean (valid/invalid)

**`getGhostPiece(piece, grid)`**:
- Calculates lowest valid position for current piece (for ghost preview)
- Input: Tetromino object, grid array
- Returns: Y coordinate of ghost position

## Scoring Algorithm

**Formula**:
```javascript
const POINTS = {
  1: 100,   // Single line
  2: 300,   // Double (3× single)
  3: 500,   // Triple (5× single)
  4: 800    // Tetris (8× single)
};

function calculateScore(linesCleared, currentLevel) {
  return POINTS[linesCleared] * currentLevel;
}
```

**Level Progression**:
```javascript
function calculateLevel(totalLinesCleared) {
  return Math.floor(totalLinesCleared / 5) + 1; // Level up every 5 lines
}

function calculateDropInterval(level) {
  const baseSpeed = 1000; // 1000ms at level 1
  const speedIncrease = 0.15; // 15% faster per level
  const minSpeed = 100; // Cap at 100ms (level 17+)
  return Math.max(minSpeed, baseSpeed / Math.pow(1 + speedIncrease, level - 1));
}
```

## Rendering Data

**Canvas Layout**:
- Game grid: 300px × 600px (each cell 30px × 30px)
- Next piece preview: 120px × 120px
- Hold piece preview: 120px × 120px
- Score/Level/Lines display: Text elements

**Colors** (CSS Custom Properties):
```css
:root {
  --neon-cyan: #00f0ff;
  --neon-blue: #0000ff;
  --neon-orange: #ff6600;
  --neon-yellow: #ffff00;
  --neon-lime: #00ff00;
  --neon-purple: #9900ff;
  --neon-red: #ff0033;
  --neon-magenta: #ff00ff;
  --bg-dark: #0a0a0a;
  --bg-grid: #1a1a1a;
}
```

## Data Flow

1. **Input** → Update input state → Check valid moves → Update currentPiece
2. **Game Loop** → Calculate delta time → Auto-drop piece → Check collisions → Lock if landed
3. **Lock** → Write to grid → Clear lines → Update score/level → Spawn next piece
4. **Render** → Read grid state → Draw blocks with neon glow → Display UI

## Persistence

**Phase 1**: No persistence (in-memory only)

**Future Enhancement** (optional):
```javascript
// localStorage schema
{
  "tetris_highscore": Number,
  "tetris_highscore_date": ISO8601 String,
  "tetris_total_games": Number
}
```

## Summary

The data model uses simple JavaScript primitives and arrays, totaling ~200 lines of state management code. All state transitions are pure functions with no side effects, enabling predictable game behavior and easy manual testing.
