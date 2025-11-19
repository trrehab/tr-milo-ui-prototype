import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Target, TrendingUp, TrendingDown, Shield, Zap, Clock } from 'lucide-react';

interface TradeRecommendation {
  id: string;
  type: 'BUY' | 'SELL';
  confidence: number;
  entry: number;
  stopLoss: number;
  takeProfit1: number;
  takeProfit2: number;
  riskReward: number;
  timeframe: string;
  reasoning: string[];
  technicalIndicators: {
    rsi: number;
    macd: string;
    ema: string;
    support: number;
    resistance: number;
  };
}

interface EntryRecommendationsProps {
  symbol: string;
}

const EntryRecommendations: React.FC<EntryRecommendationsProps> = ({ symbol }) => {
  const [recommendation, setRecommendation] = useState<TradeRecommendation | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  // Mock data generator - replace with real AI analysis
  const generateRecommendation = (ticker: string): TradeRecommendation => {
    const isBuy = Math.random() > 0.5;
    const basePrice = symbol.includes('JPY') ? 150.25 : 1.0856;
    const pips = symbol.includes('JPY') ? 0.01 : 0.0001;
    
    return {
      id: '1',
      type: isBuy ? 'BUY' : 'SELL',
      confidence: Math.floor(Math.random() * 30) + 70, // 70-100%
      entry: basePrice,
      stopLoss: isBuy ? basePrice - (25 * pips) : basePrice + (25 * pips),
      takeProfit1: isBuy ? basePrice + (40 * pips) : basePrice - (40 * pips),
      takeProfit2: isBuy ? basePrice + (80 * pips) : basePrice - (80 * pips),
      riskReward: 1.6,
      timeframe: '15M - 1H',
      reasoning: [
        'Strong momentum breakout above key resistance level',
        'RSI showing healthy momentum without overbought conditions',
        'MACD histogram showing increasing bullish momentum',
        'Price action confirms institutional buying interest',
        'Economic fundamentals support directional bias'
      ],
      technicalIndicators: {
        rsi: 67.3,
        macd: 'Bullish Crossover',
        ema: '20 EMA > 50 EMA (Bullish Alignment)',
        support: isBuy ? basePrice - (30 * pips) : basePrice - (50 * pips),
        resistance: isBuy ? basePrice + (50 * pips) : basePrice + (30 * pips)
      }
    };
  };

  useEffect(() => {
    const analyzeEntry = () => {
      setIsAnalyzing(true);
      setTimeout(() => {
        const rec = generateRecommendation(symbol);
        setRecommendation(rec);
        setLastUpdated(new Date());
        setIsAnalyzing(false);
      }, 2000);
    };

    analyzeEntry();
    const interval = setInterval(analyzeEntry, 30000); // Refresh every 30 seconds

    return () => clearInterval(interval);
  }, [symbol]);

  const formatPrice = (price: number) => {
    return symbol.includes('JPY') ? price.toFixed(2) : price.toFixed(4);
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 85) return 'bg-green-100 text-green-800 border-green-200';
    if (confidence >= 70) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    return 'bg-red-100 text-red-800 border-red-200';
  };

  if (isAnalyzing) {
    return (
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            AI Entry Analysis for {symbol}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <span className="ml-3 text-muted-foreground">Analyzing optimal entry points...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!recommendation) return null;

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            AI Entry Recommendation for {symbol}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge className={getConfidenceColor(recommendation.confidence)}>
              {recommendation.confidence}% Confidence
            </Badge>
            <Badge variant="outline" className="text-xs">
              <Clock className="h-3 w-3 mr-1" />
              {lastUpdated.toLocaleTimeString()}
            </Badge>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Trade Direction & Entry */}
        <div className={`rounded-xl p-6 border-2 ${
          recommendation.type === 'BUY' 
            ? 'bg-green-50 border-green-200' 
            : 'bg-red-50 border-red-200'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              {recommendation.type === 'BUY' ? (
                <TrendingUp className="h-8 w-8 text-green-600" />
              ) : (
                <TrendingDown className="h-8 w-8 text-red-600" />
              )}
              <div>
                <h3 className="text-2xl font-bold text-slate-800">
                  {recommendation.type} {symbol}
                </h3>
                <p className="text-sm text-muted-foreground">
                  Timeframe: {recommendation.timeframe}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Entry Price</p>
              <p className="text-2xl font-bold text-slate-800">
                {formatPrice(recommendation.entry)}
              </p>
            </div>
          </div>
        </div>

        {/* Risk Management */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border border-red-200 bg-red-50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="h-4 w-4 text-red-600" />
                <span className="font-semibold text-red-800">Stop Loss</span>
              </div>
              <p className="text-lg font-bold text-red-800">
                {formatPrice(recommendation.stopLoss)}
              </p>
            </CardContent>
          </Card>

          <Card className="border border-green-200 bg-green-50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Target className="h-4 w-4 text-green-600" />
                <span className="font-semibold text-green-800">Take Profit 1</span>
              </div>
              <p className="text-lg font-bold text-green-800">
                {formatPrice(recommendation.takeProfit1)}
              </p>
            </CardContent>
          </Card>

          <Card className="border border-blue-200 bg-blue-50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="h-4 w-4 text-blue-600" />
                <span className="font-semibold text-blue-800">Take Profit 2</span>
              </div>
              <p className="text-lg font-bold text-blue-800">
                {formatPrice(recommendation.takeProfit2)}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Technical Analysis */}
        <div className="space-y-4">
          <h4 className="font-semibold text-slate-800 flex items-center gap-2">
            <Zap className="h-4 w-4 text-blue-600" />
            Technical Analysis
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-lg">
            <div>
              <p className="text-xs text-muted-foreground mb-1">RSI (14)</p>
              <p className="font-semibold">{recommendation.technicalIndicators.rsi}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">MACD</p>
              <p className="font-semibold text-sm">{recommendation.technicalIndicators.macd}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Support</p>
              <p className="font-semibold">{formatPrice(recommendation.technicalIndicators.support)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Resistance</p>
              <p className="font-semibold">{formatPrice(recommendation.technicalIndicators.resistance)}</p>
            </div>
          </div>
        </div>

        {/* AI Reasoning */}
        <div className="space-y-3">
          <h4 className="font-semibold text-slate-800">AI Analysis Reasoning</h4>
          <div className="space-y-2">
            {recommendation.reasoning.map((reason, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                  {index + 1}
                </div>
                <p className="text-sm text-blue-900 font-medium">{reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 pt-4 border-t">
          <Button variant="outline" className="flex-1">
            Save to Watchlist
          </Button>
          <Button 
            className={`flex-1 ${
              recommendation.type === 'BUY' 
                ? 'bg-green-600 hover:bg-green-700' 
                : 'bg-red-600 hover:bg-red-700'
            } text-white`}
          >
            Execute {recommendation.type} Order
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default EntryRecommendations;