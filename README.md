# Financial Analysis App - Pure Quant Engine Guide

This full-stack quantitative application performs real-time technical analysis using live Yahoo Finance market feeds and a deterministic, pure mathematical quantitative analysis engine (`/src/lib/quant.ts`).

No external LLM tokens or API keys are required.

---

## Data Source & Quantitative Engine

1. **Live Market Data (Yahoo Finance API)**
   - **Endpoint**: `https://query1.finance.yahoo.com/v8/finance/chart/{TICKER}?interval=1d&range=1y`
   - **Data Retrieved**:
     - Live market price, day high/low range, 52-week extremes, volume history.

2. **Technical Indicators & Mathematical Calculations**
   - **Relative Strength Index (RSI 14)**: Calculated using Wilder's Smoothing formula to detect overbought (>70) and oversold (<30) conditions.
   - **Moving Average Convergence Divergence (MACD 12, 26, 9)**: Difference between 12-period EMA and 26-period EMA with 9-period Signal line and Histogram.
   - **Average Directional Index (ADX 14)**: Trend strength index derived from +DI and -DI directional indicators (ADX >= 25 indicates strong trend).
   - **Volume Weighted Average Price (VWAP)**: Session benchmark price weighted by volume executed at each price level (`∑(Typical Price × Vol) / ∑Vol`).
   - **Simple Moving Averages (SMA20, SMA50, SMA100, SMA200)**: Short, medium, intermediate, and secular bull/bear regime trend baselines.
   - **Standard Pivot Points (Pivot, S1, R1, S2, R2)**: Intraday support and resistance levels derived from daily high, low, and close prices.
   - **Day's Range Position & 52-Week Extremes**: Exact position percentage within session range and percentage relative to 52-week high/low.

3. **Multi-Strategy Evaluation & Synthesis**
   - **Trend Following Strategy**: Evaluates breakout/retest signals based on SMA alignment and ADX trend conviction.
   - **Mean Reversion Strategy**: Evaluates RSI oversold/overbought reversal setups relative to pivot levels.
   - **Risk Management & Risk/Reward Ratios**: Mathematical entry, stop-loss, target 1, target 2, and R:R calculations.
   - **Interactive Modal Explanations**: Clickable eye icon (`👁`) on any indicator row opens full mathematical formula, concept, institutional trader context, and actionable insight.

---

## Local Deployment Instructions

### Prerequisites
- Node.js (v18+ or v20+)
- npm (v9+)
- (Optional) Docker & Docker Compose

---

### Running Unit Tests

To execute the mathematical unit test suite for the quantitative engine:
```bash
npx tsx tests/quant.test.ts
```

---

### Option 1: Run natively with Node.js

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables** (Optional):
   Create or edit `.env` in the project root:
   ```env
   PORT=3000
   ```

3. **Start in Development Mode**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

4. **Build & Run in Production Mode**:
   ```bash
   npm run build
   npm start
   ```

---

### Option 2: Run with Docker Compose

1. **Build and Launch Container**:
   ```bash
   docker compose up --build -d
   ```

2. **Access Application**:
   Navigate to `http://localhost:3000`.

3. **Stop Container**:
   ```bash
   docker compose down
   ```

