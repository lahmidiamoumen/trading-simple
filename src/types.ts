export interface DataExtraction {
  field: string;
  providedValue: string;
  verifiedValue: string;
  source: string;
  timestamp?: string;
  match: string;
  notes: string;
}

export interface IndicatorValidation {
  indicator: string;
  providedValue: string;
  verifiedValue: string;
  crossCheck: string;
  interpretation: string;
  sentiment: 'Bullish' | 'Bearish' | 'Neutral';
}

export interface TimeframeAnalysis {
  timeframe: string;
  trend: string;
  evidence: string;
  agreesWithHigher: string;
  timingSignal: string;
  notes: string;
}

export interface SupportResistance {
  levelType: string;
  price: string;
  basis: string;
  strength: string;
  status: 'Confirmed' | 'Inferred';
}

export interface StrategyAnalysis {
  strategy: string;
  direction: 'Long' | 'Short' | 'Wait' | 'No trade' | 'Scalp';
  signal: string;
  confidence: 'Low' | 'Medium' | 'High';
  entryZone: string;
  stop: string;
  target1: string;
  target2: string;
  rr: string;
  invalidation: string;
  thesis: string;
}

export interface RiskAnalysis {
  riskFactor: string;
  details: string;
  impact: 'Low' | 'Medium' | 'High';
  mitigation: string;
}

export interface FinalSynthesis {
  bias: 'Bullish' | 'Bearish' | 'Neutral';
  bestTradeType: string;
  preferredTimeframe: string;
  mainThesis: string;
  bestEntryCondition: string;
  stopLoss: string;
  target1: string;
  target2: string;
  rr: string;
  confidence: 'Low' | 'Medium' | 'High';
  invalidation: string;
  dataQuality: string;
  sourcesUsed: string;
}

export interface AnalysisData {
  ticker: string;
  timestamp: string;
  dataExtraction: DataExtraction[];
  indicatorValidation: IndicatorValidation[];
  timeframeAnalysis: TimeframeAnalysis[];
  supportResistance: SupportResistance[];
  strategyAnalysis: StrategyAnalysis[];
  riskAnalysis: RiskAnalysis[];
  finalSynthesis: FinalSynthesis;
}
