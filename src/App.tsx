/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Activity, Search, Clock, Database, TrendingUp, AlertTriangle, 
  Target, BarChart2, CheckCircle2, XCircle, ShieldAlert, Zap, Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import TradingViewWidget from './components/TradingViewWidget';
import { Card, CardHeader, CardContent } from './components/Card';
import { Table, TableRow, TableCell } from './components/Table';
import { getSentimentBadge, Badge } from './components/Badge';
import { IndicatorModal } from './components/IndicatorModal';
import { AnalysisData, IndicatorValidation } from './types';

export default function App() {
  const [tickerInput, setTickerInput] = useState('MU');
  const [activeTicker, setActiveTicker] = useState('MU');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedIndicator, setSelectedIndicator] = useState<IndicatorValidation | null>(null);
  const [data, setData] = useState<AnalysisData | null>(null);

  useEffect(() => {
    // Initial load
    handleAnalyze();
  }, []);

  const handleAnalyze = async () => {
    if (!tickerInput.trim()) return;
    setIsAnalyzing(true);
    setErrorMessage(null);
    const targetTicker = tickerInput.trim().toUpperCase();
    setActiveTicker(targetTicker);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ticker: targetTicker })
      });
      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error || `Failed to fetch market data for ${targetTicker}`);
      }
      const result: AnalysisData = await response.json();
      setData(result);
      setErrorMessage(null);
    } catch (error: any) {
      console.error("Market analysis error:", error);
      setErrorMessage(error?.message || 'Error fetching market data. Please check ticker symbol and try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (!data && isAnalyzing) {
    return (
      <div className="h-screen w-full bg-[#0B0E11] text-gray-300 flex flex-col items-center justify-center font-mono text-sm gap-3">
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
          <Activity className="w-8 h-8 text-[#00C076]" />
        </motion.div>
        <span>CALCULATING QUANT METRICS FOR {activeTicker}...</span>
      </div>
    );
  }

  if (!data && errorMessage) {
    return (
      <div className="h-screen w-full bg-[#0B0E11] text-gray-300 flex flex-col items-center justify-center p-4">
        <div className="bg-[#151921] border border-red-900/50 rounded-lg p-6 max-w-md w-full text-center space-y-4">
          <AlertTriangle className="w-10 h-10 text-red-500 mx-auto" />
          <h2 className="text-lg font-bold text-white">Analysis Request Failed</h2>
          <p className="text-xs text-gray-400 font-mono">{errorMessage}</p>
          <div className="flex items-center gap-2 pt-2">
            <input
              type="text"
              value={tickerInput}
              onChange={(e) => setTickerInput(e.target.value.toUpperCase())}
              onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
              placeholder="ENTER TICKER (e.g. AAPL, NVDA)"
              className="flex-1 px-3 py-2 border border-gray-700 rounded bg-[#0B0E11] text-white text-xs font-mono uppercase"
            />
            <button
              onClick={handleAnalyze}
              className="px-4 py-2 bg-[#00C076] hover:bg-[#00A062] text-black font-bold text-xs rounded uppercase"
            >
              Analyze
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!data) return <div className="h-screen w-full bg-[#0B0E11] text-gray-300 flex items-center justify-center font-mono text-sm">Loading...</div>;

  return (
    <div className="h-screen w-full bg-[#0B0E11] text-gray-300 font-sans p-2 sm:p-3 flex flex-col gap-3 overflow-hidden selection:bg-[#00C07644]">
      {/* Header */}
      <header className="flex justify-between items-center bg-[#151921] border border-gray-800 rounded-lg p-2 sm:p-3 px-3 sm:px-5 flex-shrink-0 z-50">
        <div className="flex items-center gap-3 sm:gap-6">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Platform</span>
            <span className="text-sm sm:text-lg font-bold text-white tracking-tight flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#00C076]" /> QuantTrade
            </span>
          </div>
          
          <div className="hidden sm:block h-8 w-[1px] bg-gray-800"></div>
          
          <div className="flex items-center gap-2">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                <Search className="h-3 w-3 text-gray-500" />
              </div>
              <input
                type="text"
                value={tickerInput}
                onChange={(e) => setTickerInput(e.target.value.toUpperCase())}
                onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
                placeholder="TICKER"
                className="block w-28 sm:w-36 pl-8 pr-2 py-1.5 border border-gray-700 rounded bg-[#0B0E11] text-white placeholder-gray-600 focus:outline-none focus:border-[#00C076] text-xs font-mono transition-all uppercase"
              />
            </div>
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="px-3 py-1.5 bg-[#1C212B] border border-gray-700 hover:bg-gray-800 text-white rounded text-[10px] font-bold uppercase tracking-wider transition-colors disabled:opacity-50 flex items-center gap-1.5"
            >
              {isAnalyzing ? (
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                  <Activity className="w-3 h-3 text-[#FFB000]" />
                </motion.div>
              ) : (
                <Zap className="w-3 h-3 text-[#FFB000]" />
              )}
              <span className="hidden sm:inline">{isAnalyzing ? 'SYNCING...' : 'ANALYZE'}</span>
            </button>
          </div>
        </div>

        {data && (
          <div className="text-right hidden md:block">
            <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Last Sync</div>
            <div className="text-xs font-mono text-white">{data.timestamp}</div>
          </div>
        )}
      </header>

      <main className="flex-grow overflow-y-auto w-full space-y-3 px-1 pb-4">
        
        {errorMessage && (
          <div className="bg-red-950/80 border border-red-800 text-red-200 text-xs px-3 py-2 rounded flex items-center justify-between font-mono">
            <span>⚠️ {errorMessage}</span>
            <button onClick={() => setErrorMessage(null)} className="text-red-400 hover:text-white font-bold text-sm ml-2">×</button>
          </div>
        )}

        {/* Status Bar */}
        <div className="flex justify-between items-center bg-[#151921] border border-gray-800 rounded-lg p-2 px-3">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Asset</span>
              <span className="text-sm font-bold text-white">${data.ticker}</span>
            </div>
            <div className="h-4 w-[1px] bg-gray-800 hidden sm:block"></div>
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Data Quality</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#00C07622] text-[#00C076] border border-[#00C07644] font-bold uppercase">{data.finalSynthesis.dataQuality.split(' ')[0]}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
             <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest md:hidden">{data.timestamp}</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTicker}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="space-y-3"
          >
            {/* Top Grid: Chart & Final Synthesis */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
              <div className="lg:col-span-8 h-[400px]">
                <TradingViewWidget symbol={activeTicker} />
              </div>
              
              <div className="lg:col-span-4 h-full">
                <Card className="h-full">
                  <CardHeader title="Final Synthesis" icon={Target} />
                  <CardContent className="flex-1 flex flex-col gap-2">
                    <div className="flex justify-between items-center pb-2 border-b border-gray-800">
                      <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Overall Bias</span>
                      {getSentimentBadge(data.finalSynthesis.bias)}
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-gray-800">
                      <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Best Trade</span>
                      <span className="text-[11px] font-bold text-white uppercase">{data.finalSynthesis.bestTradeType}</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-gray-800">
                      <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Timeframe</span>
                      <span className="text-[11px] font-mono text-gray-300 uppercase">{data.finalSynthesis.preferredTimeframe}</span>
                    </div>
                    <div className="pb-2 flex-grow">
                      <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-1">Main Thesis</span>
                      <p className="text-[11px] text-gray-300 leading-relaxed italic">{data.finalSynthesis.mainThesis}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 mt-auto">
                      <div className="bg-[#0B0E11] p-2 rounded border border-gray-800">
                        <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block">Entry</span>
                        <span className="text-[11px] font-mono font-bold text-blue-400 mt-0.5 block truncate" title={data.finalSynthesis.bestEntryCondition}>{data.finalSynthesis.bestEntryCondition}</span>
                      </div>
                      <div className="bg-[#0B0E11] p-2 rounded border border-gray-800">
                        <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block">Stop</span>
                        <span className="text-[11px] font-mono font-bold text-[#FF4D4D] mt-0.5 block truncate" title={data.finalSynthesis.stopLoss}>{data.finalSynthesis.stopLoss}</span>
                      </div>
                      <div className="bg-[#0B0E11] p-2 rounded border border-gray-800">
                        <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block">Target 1</span>
                        <span className="text-[11px] font-mono font-bold text-[#00C076] mt-0.5 block truncate">{data.finalSynthesis.target1}</span>
                      </div>
                      <div className="bg-[#0B0E11] p-2 rounded border border-gray-800">
                        <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block">Risk/Reward</span>
                        <span className="text-[11px] font-mono font-bold text-[#FFB000] mt-0.5 block">{data.finalSynthesis.rr}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Section 1 & 2: Data Extraction & Indicators */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
              <Card>
                <CardHeader title="1. Data Extraction & Verification" icon={Database} />
                <CardContent className="p-0">
                  <Table headers={['Field', 'Provided', 'Verified', 'Source', 'Match']}>
                    {data.dataExtraction.map((row, idx) => (
                      <TableRow key={idx}>
                        <TableCell className="text-white font-bold">{row.field}</TableCell>
                        <TableCell className="text-gray-400 text-[10px]">{row.providedValue}</TableCell>
                        <TableCell className="text-blue-400 font-bold">{row.verifiedValue}</TableCell>
                        <TableCell><span className="text-[9px] bg-[#1C212B] px-1.5 py-0.5 rounded text-gray-400 uppercase tracking-wider border border-gray-700">{row.source}</span></TableCell>
                        <TableCell>
                          {row.match === 'Yes' ? <CheckCircle2 className="w-3 h-3 text-[#00C076]" /> : <XCircle className="w-3 h-3 text-[#FF4D4D]" />}
                        </TableCell>
                      </TableRow>
                    ))}
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader title="2. Indicator Validation" icon={Activity} />
                <CardContent className="p-0">
                  <Table headers={['Indicator', 'Verified', 'Interpretation', 'Sentiment', '']}>
                    {data.indicatorValidation.map((row, idx) => (
                      <TableRow key={idx}>
                        <TableCell className="text-white font-bold">{row.indicator}</TableCell>
                        <TableCell className="font-bold text-gray-300">{row.verifiedValue}</TableCell>
                        <TableCell className="text-[10px] text-gray-400 max-w-xs truncate" title={row.interpretation}>{row.interpretation}</TableCell>
                        <TableCell>{getSentimentBadge(row.sentiment)}</TableCell>
                        <TableCell>
                          <button
                            onClick={() => setSelectedIndicator(row)}
                            className="p-1.5 bg-[#1C212B] hover:bg-[#282E3D] text-[#00C076] border border-gray-700 hover:border-[#00C076] rounded transition-all group cursor-pointer"
                            title={`View detailed breakdown for ${row.indicator}`}
                            aria-label={`View detailed breakdown for ${row.indicator}`}
                          >
                            <Eye className="w-3.5 h-3.5 text-[#00C076] group-hover:scale-110 transition-transform" />
                          </button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </Table>
                </CardContent>
              </Card>
            </div>

            {/* Section 3: Timeframes & S/R */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
              <Card>
                <CardHeader title="3a. Top-Down Timeframe Analysis" icon={TrendingUp} />
                <CardContent className="p-0">
                  <Table headers={['Timeframe', 'Trend', 'Evidence', 'Signal']}>
                    {data.timeframeAnalysis.map((row, idx) => (
                      <TableRow key={idx}>
                        <TableCell className="text-white font-bold">{row.timeframe}</TableCell>
                        <TableCell>{getSentimentBadge(row.trend)}</TableCell>
                        <TableCell className="text-[10px] text-gray-400">{row.evidence}</TableCell>
                        <TableCell className="text-[10px] text-gray-300">{row.timingSignal}</TableCell>
                      </TableRow>
                    ))}
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader title="3b. Support & Resistance" icon={BarChart2} />
                <CardContent className="p-0">
                  <Table headers={['Level', 'Price', 'Basis', 'Strength', 'Status']}>
                    {data.supportResistance.map((row, idx) => (
                      <TableRow key={idx}>
                        <TableCell>
                          <Badge variant={row.levelType === 'Support' ? 'success' : 'danger'}>{row.levelType}</Badge>
                        </TableCell>
                        <TableCell className="font-bold text-white">{row.price}</TableCell>
                        <TableCell className="text-[10px] text-gray-400">{row.basis}</TableCell>
                        <TableCell>{getSentimentBadge(row.strength)}</TableCell>
                        <TableCell className="text-[10px] text-gray-500 uppercase">{row.status}</TableCell>
                      </TableRow>
                    ))}
                  </Table>
                </CardContent>
              </Card>
            </div>

            {/* Section 4: Strategies */}
            <Card>
              <CardHeader title="4. Strategy-Based Analysis" icon={Target} />
              <CardContent className="p-0">
                <Table headers={['Strategy', 'Dir', 'Signal', 'Entry Zone', 'Stop', 'Target 1', 'R:R', 'Thesis']}>
                  {data.strategyAnalysis.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="text-white font-bold whitespace-nowrap">{row.strategy}</TableCell>
                      <TableCell>{getSentimentBadge(row.direction)}</TableCell>
                      <TableCell>{getSentimentBadge(row.signal)}</TableCell>
                      <TableCell className="text-blue-400 font-bold text-[10px]">{row.entryZone}</TableCell>
                      <TableCell className="text-[#FF4D4D] font-bold text-[10px]">{row.stop}</TableCell>
                      <TableCell className="text-[#00C076] font-bold text-[10px]">{row.target1}</TableCell>
                      <TableCell className="text-[#FFB000] font-bold text-[10px]">{row.rr}</TableCell>
                      <TableCell className="text-[10px] text-gray-400 max-w-[200px] truncate" title={row.thesis}>{row.thesis}</TableCell>
                    </TableRow>
                  ))}
                </Table>
              </CardContent>
            </Card>

            {/* Section 5: Risk Analysis */}
            <Card className="border-[#FF4D4D44]">
              <CardHeader 
                title="5. Risk Analysis" 
                icon={ShieldAlert} 
                action={<span className="text-[9px] text-[#FF4D4D] flex items-center gap-1 bg-[#FF4D4D11] px-1.5 py-0.5 rounded border border-[#FF4D4D44] uppercase font-bold tracking-wider"><AlertTriangle className="w-3 h-3"/> Review</span>}
              />
              <CardContent className="p-0">
                <Table headers={['Risk Factor', 'Impact', 'Details', 'Mitigation']}>
                  {data.riskAnalysis.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="text-white font-bold">{row.riskFactor}</TableCell>
                      <TableCell>{getSentimentBadge(row.impact)}</TableCell>
                      <TableCell className="text-[11px] text-gray-300">{row.details}</TableCell>
                      <TableCell className="text-[10px] text-gray-400 bg-[#1C212B]/30">{row.mitigation}</TableCell>
                    </TableRow>
                  ))}
                </Table>
              </CardContent>
            </Card>

            {/* Footer Disclaimer */}
            <div className="text-center text-[10px] text-gray-600 uppercase font-mono tracking-widest italic pt-4 pb-2">
              <p>Educational analysis only — not financial advice. Data may be delayed or inferred.</p>
            </div>

          </motion.div>
        </AnimatePresence>
      </main>

      {/* Indicator Educational Modal */}
      <AnimatePresence>
        {selectedIndicator && (
          <IndicatorModal
            indicator={selectedIndicator}
            ticker={activeTicker}
            onClose={() => setSelectedIndicator(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

