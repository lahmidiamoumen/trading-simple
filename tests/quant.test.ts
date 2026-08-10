import { 
  calculateSMA, 
  calculateEMA, 
  calculateRSI, 
  calculateMACD, 
  calculateADX, 
  calculateVWAP, 
  calculatePivotPoints,
  analyzeMarketData,
  MarketHistory 
} from "../src/lib/quant";

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ TEST FAILED: ${message}`);
    process.exit(1);
  } else {
    console.log(`✅ TEST PASSED: ${message}`);
  }
}

function assertCloseTo(actual: number, expected: number, delta: number, message: string) {
  if (Math.abs(actual - expected) > delta) {
    console.error(`❌ TEST FAILED: ${message} (Expected ~${expected}, got ${actual})`);
    process.exit(1);
  } else {
    console.log(`✅ TEST PASSED: ${message}`);
  }
}

console.log("=== RUNNING QUANT ENGINE MATHEMATICAL UNIT TESTS ===");

// Test 1: SMA Calculation
const sampleCloses = [10, 12, 14, 16, 18, 20, 22, 24, 26, 28];
const sma5 = calculateSMA(5, sampleCloses);
assertCloseTo(sma5, 24, 0.001, "SMA(5) calculation should be 24");

// Test 2: EMA Calculation
const emaResult = calculateEMA(5, sampleCloses);
assert(emaResult.series.length > 0, "EMA series should be generated");
assert(emaResult.last > 20, "EMA last value should reflect recent higher prices");

// Test 3: RSI Calculation
// Steadily rising prices should produce high RSI (>70)
const risingPrices = Array.from({ length: 30 }, (_, i) => 100 + i * 2);
const highRSI = calculateRSI(risingPrices, 14);
assert(highRSI > 70, `RSI for consistently rising prices should be >70 (Got ${highRSI.toFixed(1)})`);

// Steadily falling prices should produce low RSI (<30)
const fallingPrices = Array.from({ length: 30 }, (_, i) => 200 - i * 2);
const lowRSI = calculateRSI(fallingPrices, 14);
assert(lowRSI < 30, `RSI for consistently falling prices should be <30 (Got ${lowRSI.toFixed(1)})`);

// Test 4: MACD Calculation
const macdObj = calculateMACD(risingPrices);
assert(macdObj.macdLine > 0, "MACD line should be positive in an uptrend");
assert(typeof macdObj.signalLine === "number", "MACD signal line should be a number");
assert(typeof macdObj.histogram === "number", "MACD histogram should be a number");

// Test 5: ADX Calculation
const highs = Array.from({ length: 40 }, (_, i) => 105 + i * 2);
const lows = Array.from({ length: 40 }, (_, i) => 95 + i * 2);
const adxValue = calculateADX(highs, lows, risingPrices, 14);
assert(adxValue >= 0 && adxValue <= 100, `ADX should be bounded between 0 and 100 (Got ${adxValue.toFixed(1)})`);

// Test 6: VWAP Calculation
const volumes = Array.from({ length: 30 }, () => 100000);
const vwapVal = calculateVWAP(risingPrices, highs.slice(0, 30), lows.slice(0, 30), volumes, 30);
assert(vwapVal > 0, "VWAP value should be greater than 0");

// Test 7: Pivot Points
const pivotRes = calculatePivotPoints(150, 140, 145);
assertCloseTo(pivotRes.pivot, 145, 0.01, "Pivot should be (150+140+145)/3 = 145");
assertCloseTo(pivotRes.r1, 150, 0.01, "R1 should be 2*145 - 140 = 150");
assertCloseTo(pivotRes.s1, 140, 0.01, "S1 should be 2*145 - 150 = 140");

// Test 8: Full Market Analysis Synthesis
const mockMarketHistory: MarketHistory = {
  ticker: "NVDA",
  closes: sampleCloses.concat(Array.from({ length: 30 }, (_, i) => 30 + i * 3)),
  highs: Array.from({ length: 40 }, (_, i) => 35 + i * 3),
  lows: Array.from({ length: 40 }, (_, i) => 25 + i * 3),
  volumes: Array.from({ length: 40 }, () => 5000000),
  currentPrice: 120.50,
  prevClose: 118.00,
  regularMarketHigh: 122.00,
  regularMarketLow: 117.50,
  fiftyTwoWeekHigh: 140.00,
  fiftyTwoWeekLow: 45.00,
  timestamp: "2026-08-09 17:00:00 UTC"
};

const fullAnalysis = analyzeMarketData(mockMarketHistory);
assert(fullAnalysis.ticker === "NVDA", "Analysis ticker should match NVDA");
assert(fullAnalysis.indicatorValidation.length === 10, "Indicator validation should contain all 10 required indicators");
assert(fullAnalysis.dataExtraction.length === 4, "Data extraction should contain 4 records");
assert(fullAnalysis.strategyAnalysis.length === 2, "Strategy analysis should evaluate 2 core strategies");
assert(fullAnalysis.finalSynthesis.bias === "Bullish" || fullAnalysis.finalSynthesis.bias === "Bearish" || fullAnalysis.finalSynthesis.bias === "Neutral", "Synthesis bias must be Bullish, Bearish, or Neutral");

console.log("=== ALL MATHEMATICAL QUANT TESTS PASSED SUCCESSFULLY! ===");
