import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Newspaper, TrendingUp, TrendingDown, Clock, RefreshCw } from 'lucide-react';

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  sentiment: 'bullish' | 'bearish' | 'neutral';
  impact: 'high' | 'medium' | 'low';
  time: string;
  source: string;
}

interface NewsAISummaryProps {
  symbol: string;
}

const NewsAISummary: React.FC<NewsAISummaryProps> = ({ symbol }) => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [overallSentiment, setOverallSentiment] = useState<'bullish' | 'bearish' | 'neutral'>('neutral');

  // Mock data generator - replace with real API
  const generateMockNews = (ticker: string): NewsItem[] => {
    const mockNews = [
      {
        id: '1',
        title: `${ticker} Shows Strong Technical Breakout Above Key Resistance`,
        summary: 'AI Analysis: Price action indicates bullish momentum with volume confirmation. RSI showing healthy levels at 65. Institutional buying detected in recent sessions.',
        sentiment: 'bullish' as const,
        impact: 'high' as const,
        time: '5 min ago',
        source: 'Market Intelligence'
      },
      {
        id: '2', 
        title: 'Federal Reserve Policy Impact on Major Currency Pairs',
        summary: 'AI Analysis: Recent Fed statements suggest dovish stance affecting USD strength. This could benefit EUR/USD and other major pairs in the short term.',
        sentiment: symbol.includes('USD') ? 'bearish' as const : 'bullish' as const,
        impact: 'high' as const,
        time: '15 min ago',
        source: 'Economic Calendar'
      },
      {
        id: '3',
        title: `${ticker} Experiencing Increased Volatility Due to Economic Data`,
        summary: 'AI Analysis: Recent economic indicators showing mixed signals. Volatility expected to continue for next 2-4 hours. Consider tighter stop losses.',
        sentiment: 'neutral' as const,
        impact: 'medium' as const,
        time: '32 min ago',
        source: 'Economic Analysis'
      },
      {
        id: '4',
        title: 'Institutional Flow Analysis Shows Heavy Buying Interest',
        summary: 'AI Analysis: Large institutional orders detected in the order book. This suggests potential upward pressure on price in the coming sessions.',
        sentiment: 'bullish' as const,
        impact: 'medium' as const,
        time: '1 hour ago',
        source: 'Flow Analysis'
      }
    ];
    return mockNews;
  };

  useEffect(() => {
    const fetchNews = () => {
      setIsLoading(true);
      setTimeout(() => {
        const newsData = generateMockNews(symbol);
        setNews(newsData);
        
        // Calculate overall sentiment
        const bullishCount = newsData.filter(n => n.sentiment === 'bullish').length;
        const bearishCount = newsData.filter(n => n.sentiment === 'bearish').length;
        
        if (bullishCount > bearishCount) {
          setOverallSentiment('bullish');
        } else if (bearishCount > bullishCount) {
          setOverallSentiment('bearish');
        } else {
          setOverallSentiment('neutral');
        }
        
        setIsLoading(false);
      }, 1500);
    };

    fetchNews();
    const interval = setInterval(fetchNews, 60000); // Refresh every minute

    return () => clearInterval(interval);
  }, [symbol]);

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'bullish':
        return <TrendingUp className="h-4 w-4 text-green-600" />;
      case 'bearish':
        return <TrendingDown className="h-4 w-4 text-red-600" />;
      default:
        return <TrendingUp className="h-4 w-4 text-gray-600" />;
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'bullish':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'bearish':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  if (isLoading) {
    return (
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Newspaper className="h-5 w-5" />
            AI News Summary for {symbol}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <span className="ml-3 text-muted-foreground">Analyzing latest news...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Newspaper className="h-5 w-5" />
            AI News Summary for {symbol}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge className={getSentimentColor(overallSentiment)}>
              {getSentimentIcon(overallSentiment)}
              Overall: {overallSentiment.toUpperCase()}
            </Badge>
            <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {news.map((item) => (
          <div key={item.id} className="border rounded-lg p-4 space-y-3 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <h3 className="font-semibold text-sm leading-tight pr-2">{item.title}</h3>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Badge variant="outline" className={getSentimentColor(item.sentiment)}>
                  {getSentimentIcon(item.sentiment)}
                  {item.sentiment}
                </Badge>
                <Badge variant="outline" className={getImpactColor(item.impact)}>
                  {item.impact}
                </Badge>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {item.summary}
            </p>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {item.time}
              </span>
              <span>{item.source}</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default NewsAISummary;