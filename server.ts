import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { fetchYahooFinanceData } from "./src/lib/market";
import { analyzeMarketData, MarketHistory } from "./src/lib/quant";
import 'dotenv/config';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Quantitative Financial Analysis API Endpoint
  app.post("/api/analyze", async (req, res) => {
    try {
      const { ticker } = req.body;
      if (!ticker) {
        return res.status(400).json({ error: "Ticker is required" });
      }

      // Fetch 1-year historical prices, highs, lows, volumes from Yahoo Finance API
      const marketData = await fetchYahooFinanceData(ticker);

      if (!marketData) {
        return res.status(404).json({ error: `Unable to fetch market data for symbol '${ticker.toUpperCase()}'. Please check the ticker symbol.` });
      }

      // Execute pure mathematical and conditional analysis
      const analysisResult = analyzeMarketData(marketData);

      return res.json(analysisResult);
    } catch (error: any) {
      console.error("Analysis Error:", error);
      res.status(500).json({ error: error.message || "Failed to analyze market data" });
    }
  });

  // Vite middleware for development vs static production server
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:3000`);
  });
}

startServer();
