/**
 * App.js - Trading Timing Game Core Logic
 * Manages game state, trading actions, price simulation, and UI updates
 */

(function(window) {
    'use strict';

    // Game configuration constants
    const GAME_CONFIG = {
        tickInterval: 3000, // 3 seconds between price updates
        sessionDuration: 240, // 240 seconds (4 minutes) default
        initialPrice: 100.00,
        priceVolatility: 0.03, // Max 3% change per tick
        minPrice: 50.00,
        maxPrice: 200.00,
    };

    /**
     * GameSession - Core game state management
     */
    class GameSession {
        constructor(durationSeconds = GAME_CONFIG.sessionDuration) {
            this.id = this.generateId();
            this.startedAt = new Date();
            this.durationSeconds = durationSeconds;
            this.timeRemaining = durationSeconds;
            this.priceHistory = [];
            this.trades = [];
            this.openPosition = null;
            this.score = 0;
            this.status = 'pending';
            this.currentPrice = GAME_CONFIG.initialPrice;
            this.tickTimer = null;
            this.countdownTimer = null;
        }

        generateId() {
            return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        }

        start() {
            this.status = 'active';
            this.timeRemaining = this.durationSeconds;
            
            // Generate initial price tick
            this.generatePriceTick();
            
            // Start price tick generation
            this.tickTimer = setInterval(() => {
                this.generatePriceTick();
            }, GAME_CONFIG.tickInterval);

            // Start countdown timer
            this.countdownTimer = setInterval(() => {
                this.timeRemaining--;
                
                if (this.timeRemaining <= 0) {
                    this.end();
                }
                
                this.updateUI();
            }, 1000);

            this.updateUI();
        }

        generatePriceTick() {
            const timestamp = Date.now() - this.startedAt.getTime();
            
            // Calculate random price change with volatility
            const changePercent = (Math.random() - 0.5) * 2 * GAME_CONFIG.priceVolatility;
            let newPrice = this.currentPrice * (1 + changePercent);
            
            // Clamp price to min/max bounds
            newPrice = Math.max(GAME_CONFIG.minPrice, Math.min(GAME_CONFIG.maxPrice, newPrice));
            
            // Determine direction
            let direction = 'flat';
            let percentChange = 0;
            
            if (this.priceHistory.length > 0) {
                const previousPrice = this.currentPrice;
                percentChange = ((newPrice - previousPrice) / previousPrice) * 100;
                
                if (percentChange > 0.01) {
                    direction = 'up';
                } else if (percentChange < -0.01) {
                    direction = 'down';
                }
            }

            const tick = {
                timestamp,
                price: Math.round(newPrice * 100) / 100, // Round to 2 decimals
                direction,
                percentChange: Math.round(percentChange * 100) / 100
            };

            this.currentPrice = tick.price;
            this.priceHistory.push(tick);

            // Update chart
            if (window.chartRenderer) {
                window.chartRenderer.updatePriceHistory(this.priceHistory);
            }

            // Update current price display
            this.updatePriceDisplay(tick);

            return tick;
        }

        updatePriceDisplay(tick) {
            const priceValue = document.getElementById('price-value');
            const priceChange = document.getElementById('price-change');

            if (priceValue) {
                priceValue.textContent = `$${tick.price.toFixed(2)}`;
            }

            if (priceChange && this.priceHistory.length > 1) {
                const changeSymbol = tick.percentChange >= 0 ? '+' : '';
                priceChange.textContent = `${changeSymbol}${tick.percentChange.toFixed(2)}%`;
                priceChange.className = 'price-change ' + tick.direction;
            }
        }

        buy() {
            if (this.status !== 'active') {
                return { success: false, error: 'Session not active' };
            }

            if (this.openPosition !== null) {
                return { success: false, error: 'Position already open' };
            }

            const timestamp = Date.now() - this.startedAt.getTime();
            const price = this.currentPrice;

            const trade = {
                id: this.generateTradeId(),
                type: 'buy',
                timestamp,
                price
            };

            this.trades.push(trade);
            this.openPosition = {
                buyPrice: price,
                timestamp
            };

            this.updateUI();
            return { success: true, trade };
        }

        sell() {
            if (this.status !== 'active') {
                return { success: false, error: 'Session not active' };
            }

            if (this.openPosition === null) {
                return { success: false, error: 'No open position to sell' };
            }

            const timestamp = Date.now() - this.startedAt.getTime();
            const price = this.currentPrice;
            const profitLoss = price - this.openPosition.buyPrice;

            const trade = {
                id: this.generateTradeId(),
                type: 'sell',
                timestamp,
                price,
                profitLoss: Math.round(profitLoss * 100) / 100
            };

            this.trades.push(trade);
            this.score += trade.profitLoss;
            this.score = Math.round(this.score * 100) / 100; // Round to 2 decimals
            this.openPosition = null;

            this.updateUI();
            return { success: true, trade };
        }

        generateTradeId() {
            return 'trade_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        }

        end() {
            this.status = 'ended';
            this.timeRemaining = 0;

            // Auto-sell open position at last price
            if (this.openPosition !== null) {
                this.sell();
            }

            // Clear timers
            if (this.tickTimer) {
                clearInterval(this.tickTimer);
                this.tickTimer = null;
            }

            if (this.countdownTimer) {
                clearInterval(this.countdownTimer);
                this.countdownTimer = null;
            }

            this.updateUI();
            this.showSummary();
        }

        updateUI() {
            // Update timer
            const timerDisplay = document.getElementById('timer-display');
            if (timerDisplay) {
                const minutes = Math.floor(this.timeRemaining / 60);
                const seconds = this.timeRemaining % 60;
                timerDisplay.textContent = 
                    `${minutes}:${seconds.toString().padStart(2, '0')}`;
            }

            // Update score
            const scoreDisplay = document.getElementById('score-display');
            if (scoreDisplay) {
                const scoreClass = this.score >= 0 ? 'profit' : 'loss';
                scoreDisplay.textContent = `$${this.score.toFixed(2)}`;
                scoreDisplay.className = 'score-display ' + scoreClass;
            }

            // Update position status
            const positionStatus = document.getElementById('position-status');
            const positionText = document.getElementById('position-text');
            
            if (positionStatus && positionText) {
                if (this.openPosition) {
                    positionStatus.classList.add('active');
                    const currentPL = this.currentPrice - this.openPosition.buyPrice;
                    positionText.textContent = 
                        `Position: Long @ $${this.openPosition.buyPrice.toFixed(2)} ` +
                        `(P/L: $${currentPL.toFixed(2)})`;
                } else {
                    positionStatus.classList.remove('active');
                    positionText.textContent = 'No active position';
                }
            }

            // Update button states
            const buyButton = document.getElementById('buy-button');
            const sellButton = document.getElementById('sell-button');
            const startButton = document.getElementById('start-button');

            if (this.status === 'pending') {
                if (buyButton) buyButton.disabled = true;
                if (sellButton) sellButton.disabled = true;
                if (startButton) startButton.disabled = false;
            } else if (this.status === 'active') {
                if (buyButton) buyButton.disabled = this.openPosition !== null;
                if (sellButton) sellButton.disabled = this.openPosition === null;
                if (startButton) startButton.disabled = true;
            } else {
                if (buyButton) buyButton.disabled = true;
                if (sellButton) sellButton.disabled = true;
                if (startButton) startButton.disabled = true;
            }
        }

        showSummary() {
            const summarySection = document.getElementById('summary-section');
            if (!summarySection) return;

            summarySection.classList.remove('hidden');

            // Calculate summary stats
            const sellTrades = this.trades.filter(t => t.type === 'sell');
            const bestTrade = sellTrades.length > 0
                ? Math.max(...sellTrades.map(t => t.profitLoss))
                : 0;

            // Update summary stats
            document.getElementById('final-score').textContent = `$${this.score.toFixed(2)}`;
            document.getElementById('trade-count').textContent = sellTrades.length;
            document.getElementById('best-trade').textContent = `$${bestTrade.toFixed(2)}`;

            // Populate trade ledger
            const ledgerBody = document.getElementById('trade-ledger-body');
            if (ledgerBody) {
                ledgerBody.innerHTML = '';

                this.trades.forEach(trade => {
                    const row = document.createElement('tr');
                    
                    const timeCell = document.createElement('td');
                    timeCell.textContent = this.formatTimestamp(trade.timestamp);
                    row.appendChild(timeCell);

                    const typeCell = document.createElement('td');
                    typeCell.textContent = trade.type.toUpperCase();
                    typeCell.className = trade.type === 'buy' ? 'trade-buy' : 'trade-sell';
                    row.appendChild(typeCell);

                    const priceCell = document.createElement('td');
                    priceCell.textContent = `$${trade.price.toFixed(2)}`;
                    row.appendChild(priceCell);

                    const plCell = document.createElement('td');
                    if (trade.type === 'sell') {
                        const plClass = trade.profitLoss >= 0 ? 'profit' : 'loss';
                        plCell.textContent = `$${trade.profitLoss.toFixed(2)}`;
                        plCell.className = plClass;
                    } else {
                        plCell.textContent = '--';
                    }
                    row.appendChild(plCell);

                    ledgerBody.appendChild(row);
                });
            }

            // Hide chart and controls sections
            document.getElementById('chart-section')?.classList.add('hidden');
            document.getElementById('controls-section')?.classList.add('hidden');
        }

        formatTimestamp(timestamp) {
            const seconds = Math.floor(timestamp / 1000);
            const minutes = Math.floor(seconds / 60);
            const remainingSeconds = seconds % 60;
            return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
        }

        getSummary() {
            const sellTrades = this.trades.filter(t => t.type === 'sell');
            const bestTrade = sellTrades.length > 0
                ? Math.max(...sellTrades.map(t => t.profitLoss))
                : 0;

            return {
                sessionId: this.id,
                finalScore: this.score,
                trades: this.trades,
                bestTradeMargin: bestTrade,
                tradeCount: sellTrades.length,
                durationSeconds: this.durationSeconds
            };
        }
    }

    /**
     * Game Controller - Manages game lifecycle and UI interactions
     */
    class GameController {
        constructor() {
            this.currentSession = null;
            this.initializeUI();
        }

        initializeUI() {
            // Initialize chart renderer
            window.chartRenderer = new window.ChartRenderer('price-chart', 'price-tooltip');

            // Bind button events
            const startButton = document.getElementById('start-button');
            const buyButton = document.getElementById('buy-button');
            const sellButton = document.getElementById('sell-button');
            const newSessionButton = document.getElementById('new-session-button');

            if (startButton) {
                startButton.addEventListener('click', () => this.startSession());
            }

            if (buyButton) {
                buyButton.addEventListener('click', () => this.executeBuy());
            }

            if (sellButton) {
                sellButton.addEventListener('click', () => this.executeSell());
            }

            if (newSessionButton) {
                newSessionButton.addEventListener('click', () => this.resetAndStart());
            }
        }

        startSession() {
            if (this.currentSession && this.currentSession.status === 'active') {
                return;
            }

            this.currentSession = new GameSession(GAME_CONFIG.sessionDuration);
            this.currentSession.start();
        }

        executeBuy() {
            if (!this.currentSession) return;

            const result = this.currentSession.buy();
            if (!result.success) {
                console.warn('Buy failed:', result.error);
            }
        }

        executeSell() {
            if (!this.currentSession) return;

            const result = this.currentSession.sell();
            if (!result.success) {
                console.warn('Sell failed:', result.error);
            }
        }

        resetAndStart() {
            // Hide summary, show game sections
            document.getElementById('summary-section')?.classList.add('hidden');
            document.getElementById('chart-section')?.classList.remove('hidden');
            document.getElementById('controls-section')?.classList.remove('hidden');

            // Clear chart
            if (window.chartRenderer) {
                window.chartRenderer.clear();
            }

            // Start new session
            this.startSession();
        }
    }

    // Initialize game when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            window.gameController = new GameController();
        });
    } else {
        window.gameController = new GameController();
    }

})(window);
