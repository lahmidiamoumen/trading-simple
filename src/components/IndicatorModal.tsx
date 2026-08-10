import React from 'react';
import { Eye, X, BookOpen, Activity, CheckCircle2, TrendingUp, TrendingDown, HelpCircle, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { getSentimentBadge } from './Badge';

export interface IndicatorModalProps {
  indicator: {
    indicator: string;
    providedValue: string;
    verifiedValue: string;
    crossCheck: string;
    interpretation: string;
    sentiment: 'Bullish' | 'Bearish' | 'Neutral';
  };
  ticker: string;
  onClose: () => void;
}

export function IndicatorModal({ indicator, ticker, onClose }: IndicatorModalProps) {
  const name = indicator.indicator;
  const val = indicator.verifiedValue;
  const interp = indicator.interpretation;
  const sentiment = indicator.sentiment;

  // Detailed quantitative breakdown generator
  const getExplanation = () => {
    const nameUpper = name.toUpperCase();

    if (nameUpper.includes('VWAP')) {
      const isBelow = interp.toLowerCase().includes('below');
      return {
        title: 'Volume Weighted Average Price (VWAP)',
        concept: 'VWAP is the true benchmark price of a security throughout the trading session, weighted by volume executed at each price level.',
        formula: 'VWAP = ∑ (Typical Price × Volume) / ∑ Total Volume',
        whatItMeans: isBelow
          ? `Price is currently below VWAP (${val}). This indicates that seller volume is driving the intraday session and the average buyer today is currently underwater (at a loss).`
          : `Price is currently above VWAP (${val}). This indicates that buyers are controlling intraday volume flow and average intraday buyers are in profit.`,
        institutionalImpact: isBelow
          ? 'Institutional execution desks treat prices below VWAP as a "discount" zone for gradual long accumulation, or as confirmation of an active intraday downtrend for momentum shorts.'
          : 'Institutional algos benchmark long positions against VWAP. Trading above VWAP signals strong intraday buying demand.',
        actionableAdvice: isBelow
          ? 'Look for a potential reclaim and volume breakout above VWAP before taking aggressive long setups.'
          : 'VWAP acts as dynamic trailing support. Holds above VWAP favor long trend continuation.'
      };
    }

    if (nameUpper.includes('RSI')) {
      const numVal = parseFloat(val);
      const isOversold = numVal < 30 || interp.toLowerCase().includes('oversold');
      const isOverbought = numVal > 70 || interp.toLowerCase().includes('overbought');
      return {
        title: 'Relative Strength Index (RSI - 14 Period)',
        concept: 'RSI measures the velocity and magnitude of directional price movements on a normalized 0 to 100 oscillator scale.',
        formula: 'RSI = 100 - [100 / (1 + (Avg Gain / Avg Loss))]',
        whatItMeans: isOversold
          ? `RSI reading is ${val} (< 30). The stock has experienced intense selling pressure and is mathematically in an oversold state where selling momentum may be exhausting.`
          : isOverbought
          ? `RSI reading is ${val} (> 70). The stock has experienced aggressive buying and is in an overbought state, increasing probability of consolidation or profit taking.`
          : `RSI reading is ${val} (30–70 range). Momentum is balanced within normal trading parameters without extreme overbought or oversold distortions.`,
        institutionalImpact: 'Quants watch RSI extremes (<30 and >70) for mean-reversion signals and divergence patterns against price action.',
        actionableAdvice: isOversold
          ? 'Watch for a bullish reversal candle confirmation before entering a mean-reversion long position.'
          : isOverbought
          ? 'Avoid chasing long entries at peak momentum; wait for a pullback toward support MAs.'
          : 'Trade in direction of the primary trend using Moving Average crossovers.'
      };
    }

    if (nameUpper.includes('MACD')) {
      const isPositive = sentiment === 'Bullish' || interp.toLowerCase().includes('positive') || interp.toLowerCase().includes('bullish');
      return {
        title: 'Moving Average Convergence Divergence (MACD 12, 26, 9)',
        concept: 'MACD tracks the relationship between two exponential moving averages (12-day and 26-day) overlaid with a 9-day signal line.',
        formula: 'MACD Line = EMA(12) - EMA(26) | Signal Line = EMA(9) of MACD Line',
        whatItMeans: isPositive
          ? `MACD is bullish (${val}). The fast 12-day EMA is above the slow 26-day EMA, confirming positive short-term momentum acceleration.`
          : `MACD is bearish (${val}). The fast EMA is below the slow EMA, signaling negative momentum divergence or momentum consolidation.`,
        institutionalImpact: 'MACD signal line crossovers and histogram expansion/contraction are heavily used by algorithmic momentum strategies.',
        actionableAdvice: isPositive
          ? 'Bullish momentum is active. Look for buying pullbacks that hold above key moving averages.'
          : 'Bearish or neutral momentum. Wait for a positive MACD histogram crossover before opening long positions.'
      };
    }

    if (nameUpper.includes('ADX')) {
      const numVal = parseFloat(val);
      const isStrong = numVal >= 25;
      return {
        title: 'Average Directional Index (ADX - 14 Period)',
        concept: 'ADX measures the overall strength and velocity of a trend regardless of whether it is going up or down.',
        formula: 'ADX = Smoothed Moving Average of Directional Index (DX)',
        whatItMeans: isStrong
          ? `ADX reading is ${val} (≥ 25). This confirms a high-conviction directional trend is active in ${ticker}.`
          : `ADX reading is ${val} (< 25). The trend is weak, indicating choppy or rangebound consolidation.`,
        institutionalImpact: 'Trend-following strategies use ADX ≥ 25 to filter out false breakouts during range-bound regimes.',
        actionableAdvice: isStrong
          ? 'High trend strength confirmed. Focus on trend-following breakout and pullback strategies.'
          : 'Low trend strength. Prefer mean-reversion range trading (buying S1/S2 support, selling R1/R2 resistance).'
      };
    }

    if (nameUpper.includes('SMA20')) {
      const isAbove = interp.toLowerCase().includes('above');
      return {
        title: '20-Day Simple Moving Average (SMA20)',
        concept: 'SMA20 represents the short-term 1-month average price equilibrium.',
        formula: 'SMA20 = Sum of last 20 closing prices / 20',
        whatItMeans: isAbove
          ? `Price is above SMA20 (${val}). Short-term market structure favors buyers, keeping immediate price trend bullish.`
          : `Price is below SMA20 (${val}). Short-term sellers are in control, placing the stock under minor pressure.`,
        institutionalImpact: 'Short-term swing traders use SMA20 as trailing dynamic support or resistance.',
        actionableAdvice: isAbove
          ? 'Use SMA20 as a dynamic trailing stop for short-term swing trades.'
          : 'A reclaim of SMA20 is required to flip short-term momentum back to bullish.'
      };
    }

    if (nameUpper.includes('SMA50')) {
      const isAbove = interp.toLowerCase().includes('above');
      return {
        title: '50-Day Simple Moving Average (SMA50)',
        concept: 'SMA50 is the primary medium-term institutional benchmark (approx. 10 weeks of trading).',
        formula: 'SMA50 = Sum of last 50 closing prices / 50',
        whatItMeans: isAbove
          ? `Price is above SMA50 (${val}). Medium-term trend structure is healthy and institutional buying is supported.`
          : `Price is below SMA50 (${val}). Medium-term trend is broken or consolidating under institutional distribution.`,
        institutionalImpact: 'Hedge funds and mutual funds benchmark medium-term trend health against the 50-day moving average.',
        actionableAdvice: isAbove
          ? 'Medium-term uptrend intact. Dips near SMA50 are frequently bought by institutional desks.'
          : 'SMA50 acts as major overhead dynamic resistance until decisively reclaimed on high volume.'
      };
    }

    if (nameUpper.includes('SMA100')) {
      const isAbove = interp.toLowerCase().includes('above');
      return {
        title: '100-Day Simple Moving Average (SMA100)',
        concept: 'SMA100 measures intermediate trend balance over roughly 5 months.',
        formula: 'SMA100 = Sum of last 100 closing prices / 100',
        whatItMeans: isAbove
          ? `Price is above SMA100 (${val}). Intermediate term price trajectory remains higher.`
          : `Price is below SMA100 (${val}). Intermediate term price trajectory is under downward bias.`,
        institutionalImpact: 'Intermediate baseline used in trend-filtering models.',
        actionableAdvice: isAbove ? 'Sustained hold above SMA100 supports multi-month bullish bias.' : 'Caution advised until price reclaims SMA100.'
      };
    }

    if (nameUpper.includes('SMA200')) {
      const isAbove = interp.toLowerCase().includes('above');
      return {
        title: '200-Day Simple Moving Average (SMA200)',
        concept: 'SMA200 is the ultimate long-term secular bull/bear regime boundary in technical analysis.',
        formula: 'SMA200 = Sum of last 200 closing prices / 200',
        whatItMeans: isAbove
          ? `Price is above SMA200 (${val}). ${ticker} is in a secular long-term bull regime.`
          : `Price is below SMA200 (${val}). ${ticker} is in a secular long-term bear regime.`,
        institutionalImpact: 'Major portfolio managers and index funds buy assets in SMA200 bull regimes and hedge or underweight assets below SMA200.',
        actionableAdvice: isAbove
          ? 'Macro bull regime intact. Favor long-side trade setups.'
          : 'Macro bear regime. Exercise risk controls and look for solid accumulation base before entering.'
      };
    }

    if (nameUpper.includes("DAY'S RANGE")) {
      return {
        title: "Day's High/Low Range",
        concept: "Measures intraday price volatility and where the closing price settled relative to session extremes.",
        formula: "Range Position % = [(Current Price - Low) / (High - Low)] × 100",
        whatItMeans: `${interp}. Showing session buying or selling dominance.`,
        institutionalImpact: "Closing near the high of the day indicates strong institutional accumulation into the market close.",
        actionableAdvice: "Closes in top 30% of day's range favor bullish gap-and-go continuation next session."
      };
    }

    if (nameUpper.includes("52-WK RANGE")) {
      return {
        title: "52-Week Trailing High/Low Range",
        concept: "Evaluates long-term price location relative to 1-year historical extremes.",
        formula: "ATH Difference % = [(Current Price - 52w High) / 52w High] × 100",
        whatItMeans: `${interp}.`,
        institutionalImpact: "Stocks trading near 52-week highs show strong relative strength and institutional sponsorship.",
        actionableAdvice: "Breakouts out of 52-week high consolidation often lead to powerful unoverhead-resistance rallies."
      };
    }

    // Default Fallback
    return {
      title: `${name} Analysis`,
      concept: `${name} is a key quantitative technical metric used to evaluate market structure.`,
      formula: indicator.crossCheck || 'Quantitative Formula',
      whatItMeans: interp,
      institutionalImpact: 'Monitored by market participants for systematic edge and risk management.',
      actionableAdvice: `Evaluate in combination with Pivot Support/Resistance levels and overall market bias (${sentiment}).`
    };
  };

  const exp = getExplanation();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="bg-[#151921] border border-gray-800 rounded-xl max-w-lg w-full overflow-hidden shadow-2xl text-gray-200 font-sans"
      >
        {/* Modal Header */}
        <div className="p-4 bg-[#1C212B] border-b border-gray-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#00C076]" />
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">{exp.title}</h3>
              <span className="text-[10px] text-gray-400 font-mono">{ticker} • Current Value: {val}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4 max-h-[80vh] overflow-y-auto text-xs">
          
          {/* Quick Status Pill */}
          <div className="bg-[#0B0E11] p-3 rounded-lg border border-gray-800 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono block">Current Reading</span>
              <span className="text-sm font-mono font-bold text-white">{val}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono block mb-0.5">Signal Bias</span>
              {getSentimentBadge(sentiment)}
            </div>
          </div>

          {/* What does this mean? */}
          <div className="bg-[#1C212B]/60 p-3.5 rounded-lg border border-gray-800 space-y-1.5">
            <div className="flex items-center gap-1.5 text-[#00C076] font-bold text-xs uppercase tracking-wide">
              <HelpCircle className="w-4 h-4" />
              <span>What Does This Mean?</span>
            </div>
            <p className="text-gray-200 text-xs leading-relaxed font-medium">
              {exp.whatItMeans}
            </p>
          </div>

          {/* Concept & Formula */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">Concept & Formula</span>
            <p className="text-gray-300 leading-relaxed">{exp.concept}</p>
            <div className="bg-[#0B0E11] px-3 py-1.5 rounded font-mono text-[11px] text-blue-400 border border-gray-800">
              {exp.formula}
            </div>
          </div>

          {/* Institutional Execution Impact */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">Institutional Trader Context</span>
            <p className="text-gray-300 leading-relaxed">{exp.institutionalImpact}</p>
          </div>

          {/* Actionable Strategy */}
          <div className="bg-[#0B0E11] p-3 rounded-lg border border-gray-800 space-y-1">
            <span className="text-[10px] font-mono text-[#00C076] uppercase tracking-widest block">Quant Actionable Insight</span>
            <p className="text-gray-300 text-xs leading-relaxed">{exp.actionableAdvice}</p>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-[#0B0E11] border-t border-gray-800 flex justify-between items-center text-[10px] text-gray-500 font-mono">
          <span>Verified Market Math</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#00C076] hover:bg-[#00A062] text-black font-bold rounded uppercase tracking-wider"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
}
