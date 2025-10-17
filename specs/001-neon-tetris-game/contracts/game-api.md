# Game API Contract: Neon-Lit Tetris

**Type**: Client-Side JavaScript API
**Date**: 2025-10-17
**Feature**: Neon-Lit Tetris Browser Game

## Overview

This document defines the internal JavaScript API for the Tetris game. Since this is a purely client-side application with no external services, this "contract" describes the function signatures and data flows within the single-page application.

## Core Game API

### State Management

#### `initializeGame(): GameState`

Initializes a new game state.

**Parameters**: None

**Returns**: `GameState` object
```javascript
{
  grid: Array<Array<number|string>>, // 10×20 grid
  score: number,
  level: number,
  linesCleared: number,
  currentPiece: Tetromino,
  nextPiece: Tetromino,
  heldPiece: Tetromino | null,
  canHold: boolean,
  isPaused: boolean,
  isGameOver: boolean,
  dropInterval: number,
  lastDropTime: number,
  lastUpdateTime: number
}
```

**Side Effects**: None (pure function)

---

#### `resetGame(state: GameState): GameState`

Resets game to initial state while preserving high score (future enhancement).

**Parameters**:
- `state`: Current GameState

**Returns**: Fresh `GameState` object

**Side Effects**: None (pure function)

---

### Piece Generation

#### `generateRandomPiece(): Tetromino`

Creates a new random tetromino piece.

**Parameters**: None

**Returns**: `Tetromino` object
```javascript
{
  type: 'I' | 'J' | 'L' | 'O' | 'S' | 'T' | 'Z',
  shape: Array<Array<number>>, // 2D array from rotation state
  color: string, // Hex color code
  x: number, // Grid column (spawn position: 3-5 depending on piece width)
  y: number, // Grid row (spawn position: -2 to -4, above visible grid)
  rotationIndex: 0 | 1 | 2 | 3
}
```

**Side Effects**: Uses `Math.random()` for piece selection

**Notes**: Uses 7-bag randomizer algorithm to ensure fair distribution (future enhancement)

---

### Movement & Rotation

#### `movePiece(state: GameState, direction: 'left' | 'right' | 'down'): GameState`

Attempts to move the current piece in the specified direction.

**Parameters**:
- `state`: Current GameState
- `direction`: Movement direction

**Returns**: Updated `GameState` with new piece position (or unchanged if move invalid)

**Side Effects**: None (pure function)

**Validation**: Checks collision before applying move

---

#### `rotatePiece(state: GameState, direction: 'cw' | 'ccw'): GameState`

Rotates the current piece clockwise or counter-clockwise.

**Parameters**:
- `state`: Current GameState
- `direction`: Rotation direction ('cw' = clockwise, 'ccw' = counter-clockwise)

**Returns**: Updated `GameState` with rotated piece (or unchanged if rotation invalid)

**Side Effects**: None (pure function)

**Validation**: Uses Super Rotation System (SRS) with wall kicks

**Note**: Phase 1 implements clockwise only (simplified)

---

#### `hardDrop(state: GameState): GameState`

Instantly drops the current piece to the lowest valid position.

**Parameters**:
- `state`: Current GameState

**Returns**: Updated `GameState` with locked piece and potentially cleared lines

**Side Effects**: None (pure function)

**Triggers**: Line clearing, score update, level progression, next piece spawn

---

#### `holdPiece(state: GameState): GameState`

Swaps current piece with held piece (or stores current if no held piece).

**Parameters**:
- `state`: Current GameState

**Returns**: Updated `GameState` with swapped pieces (or unchanged if hold not allowed)

**Side Effects**: None (pure function)

**Validation**: Only allowed once per piece (canHold flag must be true)

---

### Collision Detection

#### `isValidPosition(piece: Tetromino, grid: Array<Array<number|string>>): boolean`

Checks if piece can occupy its current position without collision.

**Parameters**:
- `piece`: Tetromino to test
- `grid`: Current game grid

**Returns**: `true` if position is valid, `false` if collision detected

**Side Effects**: None (pure function)

**Checks**:
- Piece within horizontal bounds (0-9)
- Piece above bottom bound (row 0-19)
- All piece blocks occupy empty grid cells

---

#### `getGhostPosition(piece: Tetromino, grid: Array<Array<number|string>>): number`

Calculates the Y position where the piece would land (for ghost preview).

**Parameters**:
- `piece`: Current piece
- `grid`: Current game grid

**Returns**: Y coordinate (row number) of ghost position

**Side Effects**: None (pure function)

---

### Line Clearing & Scoring

#### `clearLines(state: GameState): GameState`

Identifies and removes complete lines from the grid.

**Parameters**:
- `state`: Current GameState

**Returns**: Updated `GameState` with cleared lines, updated score, and potentially new level

**Side Effects**: None (pure function)

**Logic**:
1. Scan grid for complete rows (all 10 cells occupied)
2. Remove complete rows
3. Shift rows above downward
4. Calculate score: `points = [100, 300, 500, 800][linesCleared - 1] * level`
5. Update level: `level = floor(totalLinesCleared / 5) + 1`
6. Update drop interval based on new level

---

#### `lockPiece(state: GameState): GameState`

Locks the current piece into the grid and spawns the next piece.

**Parameters**:
- `state`: Current GameState

**Returns**: Updated `GameState` with piece locked, lines cleared, and next piece spawned

**Side Effects**: None (pure function)

**Process**:
1. Write currentPiece blocks to grid at current position
2. Trigger line clearing
3. Set currentPiece = nextPiece
4. Generate new nextPiece
5. Reset canHold to true
6. Check game over condition

---

### Game Loop

#### `update(state: GameState, deltaTime: number): GameState`

Main game update function called every frame.

**Parameters**:
- `state`: Current GameState
- `deltaTime`: Milliseconds elapsed since last update

**Returns**: Updated `GameState`

**Side Effects**: None (pure function)

**Logic**:
1. If paused or game over, return unchanged state
2. Accumulate time since last drop
3. If drop interval elapsed, move piece down automatically
4. If piece can't move down, lock it
5. Return updated state

---

### Rendering

#### `render(state: GameState, ctx: CanvasRenderingContext2D): void`

Renders the current game state to the canvas.

**Parameters**:
- `state`: Current GameState
- `ctx`: Canvas 2D rendering context

**Returns**: `void`

**Side Effects**: Modifies canvas pixels (rendering)

**Draws**:
1. Clear canvas
2. Draw grid background
3. Draw locked blocks from grid
4. Draw ghost piece (preview of landing position)
5. Draw current piece with neon glow
6. Update UI text elements (score, level, lines)
7. Draw next piece preview
8. Draw held piece preview
9. Show pause/game over overlay if applicable

---

## Input Handling API

### Keyboard Events

#### `handleKeyDown(event: KeyboardEvent, state: GameState): GameState`

Processes keyboard input and updates game state accordingly.

**Parameters**:
- `event`: Browser KeyboardEvent
- `state`: Current GameState

**Returns**: Updated `GameState`

**Side Effects**: May call `event.preventDefault()` to prevent browser scrolling

**Key Mappings**:
- `ArrowLeft`: Move piece left
- `ArrowRight`: Move piece right
- `ArrowUp`: Rotate piece clockwise
- `ArrowDown`: Soft drop (continuous move down)
- `Space`: Toggle pause
- `KeyP`: Toggle pause
- `KeyC`: Hold piece
- `ShiftLeft`/`ShiftRight`: Hold piece
- `Enter`: Restart game (if game over)
- `KeyR`: Restart game (if game over)

**Debouncing**: 50ms threshold for repeat actions

---

## Configuration Constants

### Game Constants

```javascript
const CONFIG = {
  GRID_WIDTH: 10,
  GRID_HEIGHT: 20,
  CELL_SIZE: 30, // pixels
  INITIAL_DROP_INTERVAL: 1000, // ms
  LEVEL_SPEEDUP_FACTOR: 0.15, // 15% faster per level
  MIN_DROP_INTERVAL: 100, // ms (fastest speed)
  LINES_PER_LEVEL: 5,
  SOFT_DROP_MULTIPLIER: 10, // Soft drop is 10× faster
  INPUT_DEBOUNCE_MS: 50,
  CANVAS_WIDTH: 300, // GRID_WIDTH * CELL_SIZE
  CANVAS_HEIGHT: 600 // GRID_HEIGHT * CELL_SIZE
};
```

### Scoring Constants

```javascript
const SCORING = {
  SINGLE: 100,
  DOUBLE: 300,
  TRIPLE: 500,
  TETRIS: 800
};
```

### Visual Constants

```javascript
const COLORS = {
  I: '#00f0ff', // Cyan
  J: '#0000ff', // Blue
  L: '#ff6600', // Orange
  O: '#ffff00', // Yellow
  S: '#00ff00', // Lime
  T: '#9900ff', // Purple
  Z: '#ff0033'  // Red
};

const GLOW = {
  BLUR: 10, // shadowBlur radius in pixels
  OFFSET: 0, // shadowOffset (centered glow)
  ALPHA: 0.8 // Glow opacity
};
```

---

## Data Flow Diagram

```
User Input (Keyboard)
    ↓
handleKeyDown(event, state)
    ↓
movePiece/rotatePiece/holdPiece/togglePause
    ↓
Updated GameState
    ↓
Game Loop: update(state, deltaTime)
    ↓
Auto-drop piece / Lock piece
    ↓
clearLines → Calculate score → Update level
    ↓
Updated GameState
    ↓
render(state, ctx)
    ↓
Canvas Display + UI Updates
```

---

## Error Handling

All functions are designed to fail gracefully:

- **Invalid moves**: Return unchanged state (piece doesn't move)
- **Invalid rotation**: Return unchanged state (piece doesn't rotate)
- **Hold when not allowed**: Return unchanged state (no swap)
- **Out of bounds**: Caught by collision detection, prevented

**No exceptions thrown** - all operations are safe and predictable.

---

## Browser API Dependencies

**Canvas 2D Context**:
- `getContext('2d')`
- `fillRect()`, `clearRect()`, `strokeRect()`
- `fillText()`
- `shadowBlur`, `shadowColor`

**Animation**:
- `requestAnimationFrame(callback)`

**Input**:
- `addEventListener('keydown', handler)`
- `addEventListener('blur', handler)` (auto-pause)

**Time**:
- `Date.now()` or `performance.now()`

**Random**:
- `Math.random()` (for piece generation)

---

## Testing Contract

Manual testing verifies the API contracts:

1. **Pure functions**: Given same inputs, return same outputs
2. **State immutability**: Original state never modified (new objects returned)
3. **Collision detection**: Invalid moves always rejected
4. **Score calculation**: Always matches formula
5. **Rendering**: State changes always reflected visually

---

## Summary

This internal API provides a clean, functional interface for game logic. All state transitions are predictable, testable, and maintainable. The API adheres to the constitution's simplicity principle—no complex abstractions, just clear function signatures and data transformations.
