# Financial Analysis App - Local Deployment Guide

This full-stack application performs real-time technical analysis using live Yahoo Finance market feeds and Gemini AI synthesis.

---

## Data Source & API Integrations

1. **Live Market Data (Yahoo Finance API)**
   - **Endpoint**: `https://query1.finance.yahoo.com/v8/finance/chart/{TICKER}?interval=1d&range=1y`
   - **Data Retrieved**:
     - Live market price, day high/low range, 52-week extremes, volume.
     - 14-period RSI (Relative Strength Index).
     - MACD(12,26,9) Line & Signal Line.
     - ADX(14) (Average Directional Index).
     - SMA20, SMA50, SMA100, SMA200 (Simple Moving Averages).
     - Volume Weighted Average Price (VWAP).
     - Pivot Points (Pivot, S1, R1, S2, R2).

2. **Google Gemini AI API**
   - Synthesizes market structure and performs automated multi-strategy trade evaluation.
   - **Key**: Configured via `GEMINI_API_KEY` in `.env`.

---

## Local Deployment Instructions

### Prerequisites
- Node.js (v18+ or v20+)
- npm (v9+)
- (Optional) Docker & Docker Compose

---

### Option 1: Run natively with Node.js

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Create or edit `.env` in the project root:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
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

1. **Set your API Key** in `.env`:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

2. **Build and Launch Container**:
   ```bash
   docker compose up --build -d
   ```

3. **Access Application**:
   Navigate to `http://localhost:3000`.

4. **Stop Container**:
   ```bash
   docker compose down
   ```
