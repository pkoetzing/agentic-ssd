# API Contracts: GPT41 Market Challenge

## Overview
All logic is client-side. No network APIs. Contracts define internal JS function signatures and event flows.

---

## 1. Market Simulation

### `function simulateMarketTick(market: Market): void`
- Advances the market by one tick, updating price and priceHistory.

### `function getCurrentPrice(market: Market): number`
- Returns the current price for the symbol.

---

## 2. Order Management

### `function placeOrder(player: Player, market: Market, order: Order): boolean`
- Attempts to place an order. Returns true if accepted, false if invalid.

### `function processOrders(player: Player, market: Market): void`
- Fills eligible orders, updates player portfolio and cash.

---

## 3. Game State

### `function startNewRound(): void`
- Initializes a new game round, resets state.

### `function endRound(): void`
- Ends the current round, updates bestScore if needed.

---

## 4. Persistence

### `function loadBestScore(): number`
- Loads best score from localStorage.

### `function saveBestScore(score: number): void`
- Saves best score to localStorage.

---

## 5. UI Events

- `onBuyClick(quantity: number)`: User clicks Buy
- `onSellClick(quantity: number)`: User clicks Sell
- `onStartClick()`: User starts new round
- `onOrderInputChange()`: User edits order form

---

*End of API contracts. Proceed to quickstart.*
