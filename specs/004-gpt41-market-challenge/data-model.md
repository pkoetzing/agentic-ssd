# Data Model: GPT41 Market Challenge

## Entities

### 1. Player
- `cash`: number (current cash balance)
- `portfolio`: { [symbol: string]: number } (shares held per symbol)
- `orders`: Order[] (active/pending orders)
- `bestScore`: number (highest net worth, from localStorage)

### 2. Order
- `id`: string (unique order ID)
- `symbol`: string (e.g., "GPT41")
- `type`: 'buy' | 'sell'
- `quantity`: number
- `price`: number (limit/market price)
- `status`: 'open' | 'filled' | 'cancelled'
- `timestamp`: number (ms since epoch)

### 3. Market
- `symbol`: string
- `priceHistory`: Array<{ time: number, price: number }>
- `currentPrice`: number
- `isOpen`: boolean
- `volatility`: number (controls price movement)

### 4. Game State
- `round`: number
- `startTime`: number
- `endTime`: number
- `player`: Player
- `market`: Market
- `messages`: string[] (UI feedback)

## Relationships
- Player places Orders on Market.
- Market updates priceHistory and currentPrice.
- Game State tracks round, time, and aggregates all entities.

## Storage
- Only `bestScore` is persisted in localStorage.
- All other state is in-memory and resets per session.

## Edge Cases
- Negative balances or share counts are prevented.
- Orders with invalid quantities/prices are rejected.
- Market halts (isOpen = false) block new orders.

---

*End of data model. Proceed to API contracts and quickstart.*
