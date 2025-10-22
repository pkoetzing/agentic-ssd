/**
 * Chart.js - Price Chart Rendering Module
 * Handles canvas-based price chart visualization with real-time updates
 */

(function(window) {
    'use strict';

    // Chart configuration constants
    const CHART_CONFIG = {
        padding: { top: 20, right: 40, bottom: 40, left: 60 },
        lineColor: '#2563eb',
        lineWidth: 2,
        gridColor: '#e2e8f0',
        textColor: '#64748b',
        axisColor: '#94a3b8',
        pointRadius: 4,
        pointColor: '#2563eb',
        pointHoverRadius: 6,
        backgroundColor: '#ffffff',
        historyDuration: 60000, // 60 seconds in milliseconds
    };

    /**
     * ChartRenderer - Manages price chart visualization
     */
    class ChartRenderer {
        constructor(canvasId, tooltipId) {
            this.canvas = document.getElementById(canvasId);
            this.tooltip = document.getElementById(tooltipId);
            this.ctx = null;
            this.priceHistory = [];
            this.hoveredPoint = null;
            
            if (this.canvas) {
                this.ctx = this.canvas.getContext('2d');
                this.setupCanvas();
                this.setupEventListeners();
            }
        }

        setupCanvas() {
            // Set canvas size to match display size
            const rect = this.canvas.getBoundingClientRect();
            this.canvas.width = rect.width * window.devicePixelRatio;
            this.canvas.height = rect.height * window.devicePixelRatio;
            this.ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
            
            // Store display dimensions
            this.width = rect.width;
            this.height = rect.height;
        }

        setupEventListeners() {
            // Handle canvas resize
            window.addEventListener('resize', () => {
                this.setupCanvas();
                this.render();
            });

            // Handle mouse hover for tooltips
            this.canvas.addEventListener('mousemove', (e) => {
                this.handleMouseMove(e);
            });

            this.canvas.addEventListener('mouseleave', () => {
                this.hideTooltip();
            });
        }

        handleMouseMove(event) {
            const rect = this.canvas.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            // Find closest point to mouse
            const point = this.findClosestPoint(x, y);
            
            if (point && this.isNearPoint(x, y, point.x, point.y)) {
                this.showTooltip(point, event.clientX, event.clientY);
            } else {
                this.hideTooltip();
            }
        }

        findClosestPoint(mouseX, mouseY) {
            if (this.priceHistory.length === 0) return null;

            const chartArea = this.getChartArea();
            let closestPoint = null;
            let minDistance = Infinity;

            this.priceHistory.forEach((tick, index) => {
                const point = this.getPointCoordinates(tick, index, chartArea);
                const distance = Math.sqrt(
                    Math.pow(mouseX - point.x, 2) + Math.pow(mouseY - point.y, 2)
                );

                if (distance < minDistance) {
                    minDistance = distance;
                    closestPoint = { ...point, tick };
                }
            });

            return closestPoint;
        }

        isNearPoint(x, y, pointX, pointY, threshold = 20) {
            return Math.sqrt(
                Math.pow(x - pointX, 2) + Math.pow(y - pointY, 2)
            ) < threshold;
        }

        showTooltip(point, clientX, clientY) {
            if (!this.tooltip) return;

            const tick = point.tick;
            const changeSymbol = tick.percentChange >= 0 ? '+' : '';
            
            this.tooltip.innerHTML = `
                <div><strong>Price:</strong> $${tick.price.toFixed(2)}</div>
                <div><strong>Change:</strong> ${changeSymbol}${tick.percentChange.toFixed(2)}%</div>
                <div><strong>Time:</strong> ${this.formatTimestamp(tick.timestamp)}</div>
            `;

            // Position tooltip near cursor
            this.tooltip.style.left = `${clientX + 10}px`;
            this.tooltip.style.top = `${clientY + 10}px`;
            this.tooltip.classList.add('visible');
        }

        hideTooltip() {
            if (this.tooltip) {
                this.tooltip.classList.remove('visible');
            }
        }

        formatTimestamp(timestamp) {
            const seconds = Math.floor(timestamp / 1000);
            const minutes = Math.floor(seconds / 60);
            const remainingSeconds = seconds % 60;
            return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
        }

        updatePriceHistory(ticks) {
            // Store ticks and trim to history duration
            this.priceHistory = ticks.filter(tick => {
                const now = ticks[ticks.length - 1]?.timestamp || 0;
                return (now - tick.timestamp) <= CHART_CONFIG.historyDuration;
            });
            
            this.render();
        }

        getChartArea() {
            return {
                left: CHART_CONFIG.padding.left,
                right: this.width - CHART_CONFIG.padding.right,
                top: CHART_CONFIG.padding.top,
                bottom: this.height - CHART_CONFIG.padding.bottom,
                width: this.width - CHART_CONFIG.padding.left - CHART_CONFIG.padding.right,
                height: this.height - CHART_CONFIG.padding.top - CHART_CONFIG.padding.bottom
            };
        }

        getPriceRange() {
            if (this.priceHistory.length === 0) {
                return { min: 0, max: 100 };
            }

            const prices = this.priceHistory.map(t => t.price);
            const min = Math.min(...prices);
            const max = Math.max(...prices);
            
            // Add 10% padding to top and bottom
            const padding = (max - min) * 0.1 || 1;
            
            return {
                min: min - padding,
                max: max + padding
            };
        }

        getPointCoordinates(tick, index, chartArea) {
            const priceRange = this.getPriceRange();
            const timeRange = this.priceHistory.length > 1 
                ? this.priceHistory.length - 1 
                : 1;

            const x = chartArea.left + (index / timeRange) * chartArea.width;
            const y = chartArea.bottom - 
                ((tick.price - priceRange.min) / (priceRange.max - priceRange.min)) * chartArea.height;

            return { x, y };
        }

        render() {
            if (!this.ctx) return;

            // Clear canvas
            this.ctx.fillStyle = CHART_CONFIG.backgroundColor;
            this.ctx.fillRect(0, 0, this.width, this.height);

            if (this.priceHistory.length === 0) {
                this.renderEmptyState();
                return;
            }

            const chartArea = this.getChartArea();
            const priceRange = this.getPriceRange();

            // Draw grid and axes
            this.drawGrid(chartArea, priceRange);
            this.drawAxes(chartArea, priceRange);

            // Draw price line
            this.drawPriceLine(chartArea);

            // Draw points
            this.drawPoints(chartArea);
        }

        renderEmptyState() {
            this.ctx.fillStyle = CHART_CONFIG.textColor;
            this.ctx.font = '16px sans-serif';
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.fillText(
                'Waiting for price data...',
                this.width / 2,
                this.height / 2
            );
        }

        drawGrid(chartArea, priceRange) {
            this.ctx.strokeStyle = CHART_CONFIG.gridColor;
            this.ctx.lineWidth = 1;

            // Horizontal grid lines (price levels)
            const gridLines = 5;
            for (let i = 0; i <= gridLines; i++) {
                const y = chartArea.top + (chartArea.height / gridLines) * i;
                
                this.ctx.beginPath();
                this.ctx.moveTo(chartArea.left, y);
                this.ctx.lineTo(chartArea.right, y);
                this.ctx.stroke();
            }

            // Vertical grid lines (time)
            const timeLines = 4;
            for (let i = 0; i <= timeLines; i++) {
                const x = chartArea.left + (chartArea.width / timeLines) * i;
                
                this.ctx.beginPath();
                this.ctx.moveTo(x, chartArea.top);
                this.ctx.lineTo(x, chartArea.bottom);
                this.ctx.stroke();
            }
        }

        drawAxes(chartArea, priceRange) {
            this.ctx.fillStyle = CHART_CONFIG.textColor;
            this.ctx.font = '12px sans-serif';

            // Y-axis labels (prices)
            const priceSteps = 5;
            for (let i = 0; i <= priceSteps; i++) {
                const price = priceRange.min + 
                    ((priceRange.max - priceRange.min) / priceSteps) * i;
                const y = chartArea.bottom - (chartArea.height / priceSteps) * i;

                this.ctx.textAlign = 'right';
                this.ctx.textBaseline = 'middle';
                this.ctx.fillText(
                    '$' + price.toFixed(2),
                    chartArea.left - 10,
                    y
                );
            }

            // X-axis labels (time)
            if (this.priceHistory.length > 0) {
                const timeSteps = 4;
                for (let i = 0; i <= timeSteps; i++) {
                    const index = Math.floor((this.priceHistory.length - 1) * (i / timeSteps));
                    const tick = this.priceHistory[index];
                    const x = chartArea.left + (chartArea.width / timeSteps) * i;

                    if (tick) {
                        this.ctx.textAlign = 'center';
                        this.ctx.textBaseline = 'top';
                        this.ctx.fillText(
                            this.formatTimestamp(tick.timestamp),
                            x,
                            chartArea.bottom + 10
                        );
                    }
                }
            }

            // Axis lines
            this.ctx.strokeStyle = CHART_CONFIG.axisColor;
            this.ctx.lineWidth = 2;
            
            // Y-axis
            this.ctx.beginPath();
            this.ctx.moveTo(chartArea.left, chartArea.top);
            this.ctx.lineTo(chartArea.left, chartArea.bottom);
            this.ctx.stroke();

            // X-axis
            this.ctx.beginPath();
            this.ctx.moveTo(chartArea.left, chartArea.bottom);
            this.ctx.lineTo(chartArea.right, chartArea.bottom);
            this.ctx.stroke();
        }

        drawPriceLine(chartArea) {
            if (this.priceHistory.length < 2) return;

            this.ctx.strokeStyle = CHART_CONFIG.lineColor;
            this.ctx.lineWidth = CHART_CONFIG.lineWidth;
            this.ctx.lineJoin = 'round';
            this.ctx.lineCap = 'round';

            this.ctx.beginPath();
            
            this.priceHistory.forEach((tick, index) => {
                const point = this.getPointCoordinates(tick, index, chartArea);
                
                if (index === 0) {
                    this.ctx.moveTo(point.x, point.y);
                } else {
                    this.ctx.lineTo(point.x, point.y);
                }
            });

            this.ctx.stroke();
        }

        drawPoints(chartArea) {
            this.priceHistory.forEach((tick, index) => {
                const point = this.getPointCoordinates(tick, index, chartArea);
                
                this.ctx.fillStyle = CHART_CONFIG.pointColor;
                this.ctx.beginPath();
                this.ctx.arc(
                    point.x,
                    point.y,
                    CHART_CONFIG.pointRadius,
                    0,
                    Math.PI * 2
                );
                this.ctx.fill();
            });

            // Highlight latest point
            if (this.priceHistory.length > 0) {
                const latestTick = this.priceHistory[this.priceHistory.length - 1];
                const latestPoint = this.getPointCoordinates(
                    latestTick,
                    this.priceHistory.length - 1,
                    chartArea
                );

                this.ctx.fillStyle = CHART_CONFIG.pointColor;
                this.ctx.beginPath();
                this.ctx.arc(
                    latestPoint.x,
                    latestPoint.y,
                    CHART_CONFIG.pointHoverRadius,
                    0,
                    Math.PI * 2
                );
                this.ctx.fill();

                // White inner circle
                this.ctx.fillStyle = '#ffffff';
                this.ctx.beginPath();
                this.ctx.arc(
                    latestPoint.x,
                    latestPoint.y,
                    CHART_CONFIG.pointRadius - 1,
                    0,
                    Math.PI * 2
                );
                this.ctx.fill();
            }
        }

        clear() {
            this.priceHistory = [];
            this.render();
        }
    }

    // Export to global scope
    window.ChartRenderer = ChartRenderer;

})(window);
