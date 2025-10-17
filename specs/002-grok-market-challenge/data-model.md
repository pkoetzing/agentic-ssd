# Data Model: Spot Market Challenge

**Phase**: 1 - Design & Contracts
**Date**: 2025-10-17
**Feature**: Spot Market Challenge

## Overview

This document defines the data structures and state management for the trading simulation game. All data is maintained in-memory as JavaScript objects with optional localStorage persistence for high scores.

## Core Entities

### 1. GameState

The central state object containing all game data.

**Properties**:
- `capital`: Number - current available capital in dollars (0-10000)
- `ownedAssets`: Number - quantity of assets currently owned (0-1000)
- `averageBuyPrice`: Number - average price paid for owned assets (null if no assets)
- `priceHistory`: Array<PricePoint> - historical price data (max 100 points)
- `trades`: Array<Trade> - complete trade history for session
- `currentPrice`: Number - current market price
- `timeRemaining`: Number - seconds remaining in game session (0-120)
- `isActive`: Boolean - whether trading session is currently active
- `isGameOver`: Boolean - whether session has ended
- `startTime`: Number - timestamp when game started
- `lastPriceUpdate`: Number - timestamp of last price change

**State Transitions**:
- `INITIAL → ACTIVE`: On page load (auto-start)
- `ACTIVE → PAUSED`: On window blur or manual pause
- `PAUSED → ACTIVE`: On window focus or manual resume
- `ACTIVE → GAME_OVER`: When timeRemaining reaches 0
- `GAME_OVER → INITIAL`: On restart button click

**Validation Rules**:
- `capital` must be non-negative
- `ownedAssets` must be non-negative
- `averageBuyPrice` must be positive when ownedAssets > 0
- `priceHistory` length must not exceed 100
- `currentPrice` must be positive
- `timeRemaining` must be 0-120
- `trades` entries must be valid Trade objects

**Initialization**:
```javascript
const initialState = {
  capital: 10000.00,
  ownedAssets: 0,
  averageBuyPrice: null,
  priceHistory: [new PricePoint(100.00, Date.now())],
  trades: [],
  currentPrice: 100.00,
  timeRemaining: 120,
  isActive: false,
  isGameOver: false,
  startTime: null,
  lastPriceUpdate: Date.now()
};
```

### 2. PricePoint

Represents a single price observation at a specific time.

**Properties**:
- `price`: Number - asset price at this point in time
- `timestamp`: Number - milliseconds since epoch
- `isNew`: Boolean - whether this point was just added (for animation)

**Validation Rules**:
- `price` must be positive
- `timestamp` must be valid Date timestamp
- `isNew` defaults to true for new points

**Constructor**:
```javascript
function PricePoint(price, timestamp, isNew = true) {
  this.price = Math.max(0.01, price);
  this.timestamp = timestamp || Date.now();
  this.isNew = isNew;
}
```

### 3. Trade

Represents a completed buy or sell transaction.

**Properties**:
- `type`: String - 'BUY' or 'SELL'
- `price`: Number - execution price
- `quantity`: Number - assets traded
- `totalAmount`: Number - total dollar amount (price × quantity)
- `fee`: Number - transaction fee (0.1% of totalAmount)
- `netAmount`: Number - amount after fees
- `timestamp`: Number - when trade executed
- `profit`: Number - profit/loss for sell trades (null for buys)

**Validation Rules**:
- `type` must be 'BUY' or 'SELL'
- `price` must be positive
- `quantity` must be positive
- `totalAmount` must equal price × quantity
- `fee` must equal totalAmount × 0.001
- `netAmount` must be totalAmount - fee for buys, totalAmount + fee for sells
- `profit` must be calculated for sell trades: (price - averageBuyPrice) × quantity - fees

**Constructor**:
```javascript
function Trade(type, price, quantity, timestamp) {
  this.type = type.toUpperCase();
  this.price = price;
  this.quantity = quantity;
  this.totalAmount = price * quantity;
  this.fee = this.totalAmount * 0.001; // 0.1% fee
  this.netAmount = type === 'BUY' ? 
    this.totalAmount + this.fee : 
    this.totalAmount - this.fee;
  this.timestamp = timestamp || Date.now();
  this.profit = null; // Set later for sell trades
}
```

## Derived Data

### Portfolio Value

**Calculation**: `capital + (ownedAssets × currentPrice)`

**Purpose**: Total current portfolio value including cash and assets.

### Total Profit/Loss

**Calculation**: `portfolioValue - 10000` (initial capital)

**Purpose**: Overall performance metric for the session.

### Win Rate

**Calculation**: `(profitableTrades / totalTrades) × 100`

**Purpose**: Percentage of trades that resulted in profit.

### Best Trade

**Calculation**: `Math.max(...trades.filter(t => t.profit > 0).map(t => t.profit))`

**Purpose**: Largest single profitable trade amount.

### Trading Statistics

**Properties**:
- `totalTrades`: Number - total number of trades executed
- `buyTrades`: Number - number of buy transactions
- `sellTrades`: Number - number of sell transactions
- `totalFees`: Number - sum of all transaction fees
- `averageTradeSize`: Number - average dollar amount per trade

## Market Simulation Data

### Simulation Parameters

**Constants**:
```javascript
const MARKET_PARAMS = {
  basePrice: 100.00,
  meanReversionSpeed: 0.01,
  baseVolatility: 0.02,
  volatilityClustering: 0.8,
  updateInterval: 3000, // 3 seconds
  maxHistoryPoints: 100
};
```

### Price Generation Algorithm

**Random Walk with Mean Reversion**:
```javascript
function generateNextPrice(currentPrice, timeStep) {
  // Mean reversion component
  const meanReversion = MARKET_PARAMS.meanReversionSpeed * 
    (MARKET_PARAMS.basePrice - currentPrice);
  
  // Volatility with clustering (simplified)
  const volatility = MARKET_PARAMS.baseVolatility;
  const randomShock = volatility * randomNormal();
  
  // New price calculation
  const newPrice = currentPrice + meanReversion * timeStep + randomShock;
  
  // Ensure positive price
  return Math.max(0.01, newPrice);
}

function randomNormal() {
  // Box-Muller transform
  const u1 = Math.random();
  const u2 = Math.random();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}
```

## State Management Functions

### Core State Updates

**Buy Assets**:
```javascript
function executeBuy(state, quantity) {
  const cost = state.currentPrice * quantity;
  const fee = cost * 0.001;
  const totalCost = cost + fee;
  
  if (totalCost > state.capital) {
    return state; // Insufficient funds
  }
  
  const newAveragePrice = state.ownedAssets === 0 ? 
    state.currentPrice : 
    ((state.averageBuyPrice * state.ownedAssets) + (state.currentPrice * quantity)) / 
    (state.ownedAssets + quantity);
  
  const trade = new Trade('BUY', state.currentPrice, quantity);
  
  return {
    ...state,
    capital: state.capital - totalCost,
    ownedAssets: state.ownedAssets + quantity,
    averageBuyPrice: newAveragePrice,
    trades: [...state.trades, trade]
  };
}
```

**Sell Assets**:
```javascript
function executeSell(state, quantity) {
  if (quantity > state.ownedAssets) {
    return state; // Insufficient assets
  }
  
  const revenue = state.currentPrice * quantity;
  const fee = revenue * 0.001;
  const netRevenue = revenue - fee;
  
  const profit = (state.currentPrice - state.averageBuyPrice) * quantity - fee;
  const trade = new Trade('SELL', state.currentPrice, quantity);
  trade.profit = profit;
  
  const remainingAssets = state.ownedAssets - quantity;
  const newAveragePrice = remainingAssets === 0 ? null : state.averageBuyPrice;
  
  return {
    ...state,
    capital: state.capital + netRevenue,
    ownedAssets: remainingAssets,
    averageBuyPrice: newAveragePrice,
    trades: [...state.trades, trade]
  };
}
```

**Update Price**:
```javascript
function updatePrice(state) {
  const newPrice = generateNextPrice(state.currentPrice, 1);
  const newPricePoint = new PricePoint(newPrice, Date.now());
  
  return {
    ...state,
    currentPrice: newPrice,
    priceHistory: [...state.priceHistory.slice(-99), newPricePoint],
    lastPriceUpdate: Date.now()
  };
}
```

**Update Timer**:
```javascript
function updateTimer(state, deltaTime) {
  const newTimeRemaining = Math.max(0, state.timeRemaining - deltaTime);
  const isGameOver = newTimeRemaining === 0;
  
  return {
    ...state,
    timeRemaining: newTimeRemaining,
    isActive: !isGameOver,
    isGameOver: isGameOver
  };
}
```

## Data Persistence

### Local Storage Schema

**High Scores**:
```javascript
// Stored as JSON array of score objects
const highScores = [
  {
    score: 1250.75,
    trades: 8,
    winRate: 62.5,
    timestamp: 1640995200000
  }
];
```

**Game Settings** (Future Enhancement):
```javascript
const settings = {
  sessionLength: 120, // seconds
  startingCapital: 10000,
  transactionFee: 0.001
};
```

## Validation & Error Handling

### State Invariants

- Capital must never be negative
- Owned assets must never be negative
- Average buy price must be positive when assets are owned
- Price history must contain at least one point
- Current price must be positive
- Time remaining must be between 0 and session length

### Error Conditions

- **Insufficient Funds**: Buy attempt with capital < required amount
- **Insufficient Assets**: Sell attempt with ownedAssets < requested quantity
- **Invalid Price**: Price update results in negative or zero value
- **Timer Error**: Time remaining goes negative

### Recovery Strategies

- Clamp negative values to zero
- Prevent invalid transactions
- Reset corrupted state to initial values
- Log errors for debugging (development only)