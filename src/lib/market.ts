import { MarketHistory } from "./quant";

export async function fetchYahooFinanceData(symbol: string): Promise<MarketHistory | null> {
  try {
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=1d&range=1y`;
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });

    if (!res.ok) {
      console.warn(`Yahoo Finance HTTP ${res.status} for ${symbol}`);
      return null;
    }

    const json = await res.json();
    const result = json.chart?.result?.[0];
    if (!result) {
      return null;
    }

    const meta = result.meta;
    const quotes = result.indicators?.quote?.[0] || {};
    const rawCloses: number[] = quotes.close || [];
    const rawHighs: number[] = quotes.high || [];
    const rawLows: number[] = quotes.low || [];
    const rawVolumes: number[] = quotes.volume || [];

    const closes: number[] = [];
    const highs: number[] = [];
    const lows: number[] = [];
    const volumes: number[] = [];

    // Filter out null/invalid candles
    for (let i = 0; i < rawCloses.length; i++) {
      if (typeof rawCloses[i] === 'number' && !isNaN(rawCloses[i])) {
        closes.push(rawCloses[i]);
        highs.push(typeof rawHighs[i] === 'number' && !isNaN(rawHighs[i]) ? rawHighs[i] : rawCloses[i]);
        lows.push(typeof rawLows[i] === 'number' && !isNaN(rawLows[i]) ? rawLows[i] : rawCloses[i]);
        volumes.push(typeof rawVolumes[i] === 'number' && !isNaN(rawVolumes[i]) ? rawVolumes[i] : 0);
      }
    }

    if (closes.length === 0) {
      return null;
    }

    const currentPrice = meta.regularMarketPrice || closes[closes.length - 1];
    const prevClose = meta.chartPreviousClose || meta.previousClose || (closes.length > 1 ? closes[closes.length - 2] : currentPrice);
    const regularMarketHigh = meta.regularMarketDayHigh || Math.max(...highs.slice(-1), currentPrice);
    const regularMarketLow = meta.regularMarketDayLow || Math.min(...lows.slice(-1), currentPrice);
    const fiftyTwoWeekHigh = meta.fiftyTwoWeekHigh || Math.max(...highs, currentPrice);
    const fiftyTwoWeekLow = meta.fiftyTwoWeekLow || Math.min(...lows, currentPrice);

    return {
      ticker: symbol.toUpperCase(),
      closes,
      highs,
      lows,
      volumes,
      currentPrice,
      prevClose,
      regularMarketHigh,
      regularMarketLow,
      fiftyTwoWeekHigh,
      fiftyTwoWeekLow,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC'
    };
  } catch (err: any) {
    console.warn("Error fetching Yahoo Finance data:", err.message);
    return null;
  }
}
