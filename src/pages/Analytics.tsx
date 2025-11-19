import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, ArrowUp, ArrowDown, CalendarIcon, Filter, ThumbsUp, ThumbsDown } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import AIInsights from '@/components/AIInsights';
import TradingBuddyChat from '@/components/TradingBuddyChat';
import TradingProfitCalendar from '@/components/TradingProfitCalendar';

const Analytics = () => {
  // Sample data - in a real app, this would come from an API or context
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');
  
  // Filter states
  const [selectedAccount, setSelectedAccount] = useState<string>('all');
  const [dateFrom, setDateFrom] = useState<Date>();
  const [dateTo, setDateTo] = useState<Date>();
  const [emotionalFilter, setEmotionalFilter] = useState<string>('all');
  const [insightFilter, setInsightFilter] = useState<string>('all');

  // Sample trading accounts
  const tradingAccounts = [
    { id: 'all', name: 'All Accounts' },
    { id: 'mt4-demo', name: 'MT4 Demo' },
    { id: 'mt5-live', name: 'MT5 Live' },
    { id: 'prop-firm', name: 'Prop Firm Account' },
  ];

  // Sample emotional states
  const emotionalStates = [
    { id: 'all', name: 'All Emotions' },
    { id: 'confident', name: 'Confident' },
    { id: 'anxious', name: 'Anxious' },
    { id: 'fomo', name: 'FOMO' },
    { id: 'patient', name: 'Patient' },
    { id: 'fearful', name: 'Fearful' },
  ];

  // Sample insights
  const insightTypes = [
    { id: 'all', name: 'All Insights' },
    { id: 'good', name: 'Good Insights' },
    { id: 'bad', name: 'Bad Insights' },
  ];

  const monthlyPerfData = [
    { date: '2025-05-01', profit: 250, trades: 3, emotions: { anxiety: 40, confidence: 60 } },
    { date: '2025-05-02', profit: -150, trades: 2, emotions: { anxiety: 55, confidence: 45 } },
    { date: '2025-05-03', profit: 0, trades: 0, emotions: { anxiety: 50, confidence: 50 } },
    { date: '2025-05-04', profit: 0, trades: 0, emotions: { anxiety: 48, confidence: 52 } },
    { date: '2025-05-05', profit: 300, trades: 4, emotions: { anxiety: 35, confidence: 65 } },
    { date: '2025-05-06', profit: 180, trades: 3, emotions: { anxiety: 30, confidence: 70 } },
    { date: '2025-05-07', profit: -200, trades: 2, emotions: { anxiety: 60, confidence: 40 } },
    { date: '2025-05-08', profit: 400, trades: 5, emotions: { anxiety: 25, confidence: 75 } },
    { date: '2025-05-09', profit: -120, trades: 2, emotions: { anxiety: 58, confidence: 42 } },
    { date: '2025-05-10', profit: 220, trades: 3, emotions: { anxiety: 32, confidence: 68 } },
    { date: '2025-05-11', profit: 0, trades: 0, emotions: { anxiety: 45, confidence: 55 } },
    { date: '2025-05-12', profit: -350, trades: 4, emotions: { anxiety: 70, confidence: 30 } },
    { date: '2025-05-13', profit: 280, trades: 3, emotions: { anxiety: 38, confidence: 62 } },
    { date: '2025-05-14', profit: 150, trades: 2, emotions: { anxiety: 40, confidence: 60 } },
    { date: '2025-05-15', profit: 200, trades: 3, emotions: { anxiety: 35, confidence: 65 } },
  ];
  
  const emotionData = [
    { name: 'Anxiety', value: 35, color: '#FF6B00' },
    { name: 'Confidence', value: 50, color: '#10B981' },
    { name: 'FOMO', value: 40, color: '#7C3AED' },
    { name: 'Patience', value: 60, color: '#10B981' },
    { name: 'Fear', value: 30, color: '#EF4444' },
  ];
  
  const revengeTradingData = [
    { name: 'Normal Trades', value: 70, color: '#10B981' },
    { name: 'Revenge Trading', value: 30, color: '#EF4444' },
  ];

  const tradeWinLossData = [
    { name: 'Wins', value: 60, color: '#10B981' },
    { name: 'Losses', value: 40, color: '#EF4444' },
  ];

  const tradesByTimeData = [
    { time: '9AM-11AM', trades: 12, profit: 450 },
    { time: '11AM-1PM', trades: 8, profit: -120 },
    { time: '1PM-3PM', trades: 15, profit: 280 },
    { time: '3PM-5PM', trades: 10, profit: 200 },
  ];
  
  // Calculate if trade performance is correlated with emotional state
  const emotionTradeCorrelation = calculateEmotionTradeCorrelation(monthlyPerfData);

  const clearFilters = () => {
    setSelectedAccount('all');
    setDateFrom(undefined);
    setDateTo(undefined);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (selectedAccount !== 'all') count++;
    if (dateFrom || dateTo) count++;
    return count;
  };
  
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <div className="h-10 w-10 rounded-full bg-tradingrehab-purple flex items-center justify-center">
              <span className="text-white font-bold text-lg">TR</span>
            </div>
            <h1 className="ml-3 text-xl font-bold text-gray-900">Trading Rehab AI</h1>
          </div>
          <nav className="flex items-center space-x-4">
            <Link to="/analytics" className="text-tradingrehab-purple font-medium">Analytics</Link>
            <Link to="/guardian-ai" className="text-gray-600 hover:text-tradingrehab-purple">Guardian AI</Link>
          </nav>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-light text-slate-800 mb-4 tracking-tight">Trading Analytics</h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-slate-400 to-slate-600 mx-auto mb-6"></div>
        </div>

        {/* Trading Discipline Affirmations */}
        <Card className="mb-8 border-0 shadow-lg bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-50 backdrop-blur-sm">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-xl font-light text-slate-800 mb-2">
              Mindful Trading Principles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Identity Reinforcement */}
              <div className="p-4 rounded-lg bg-white/70 backdrop-blur-sm border border-violet-100 text-center">
                <p className="text-slate-700 font-medium italic text-sm leading-relaxed">
                  "I am a disciplined trader. My discipline creates my wins, not my intuition."
                </p>
              </div>

              {/* Win Attribution */}
              <div className="p-4 rounded-lg bg-white/70 backdrop-blur-sm border border-emerald-100 text-center">
                <p className="text-slate-700 font-medium italic text-sm leading-relaxed">
                  "I won because I followed my rules, not because I'm naturally gifted."
                </p>
              </div>

              {/* Success Triggers */}
              <div className="p-4 rounded-lg bg-white/70 backdrop-blur-sm border border-amber-100 text-center">
                <p className="text-slate-700 font-medium italic text-sm leading-relaxed">
                  "Am I still the same disciplined trader, or am I becoming the reckless trader?"
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Filters Section */}
        <Card className="mb-6">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filters
                {getActiveFiltersCount() > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {getActiveFiltersCount()} active
                  </Badge>
                )}
              </CardTitle>
              {getActiveFiltersCount() > 0 && (
                <Button variant="outline" size="sm" onClick={clearFilters}>
                  Clear All
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Trading Account Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Trading Account</label>
                <Select value={selectedAccount} onValueChange={setSelectedAccount}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select account" />
                  </SelectTrigger>
                  <SelectContent>
                    {tradingAccounts.map((account) => (
                      <SelectItem key={account.id} value={account.id}>
                        {account.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Date From Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium">From Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !dateFrom && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dateFrom ? format(dateFrom, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={dateFrom}
                      onSelect={setDateFrom}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Date To Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium">To Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !dateTo && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dateTo ? format(dateTo, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={dateTo}
                      onSelect={setDateTo}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end mb-6">
          <Tabs defaultValue="month" className="w-[400px]">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="week" onClick={() => setTimeRange('week')}>Week</TabsTrigger>
              <TabsTrigger value="month" onClick={() => setTimeRange('month')}>Month</TabsTrigger>
              <TabsTrigger value="year" onClick={() => setTimeRange('year')}>Year</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Trading Profit Calendar */}
        <div className="mb-6">
          <TradingProfitCalendar />
        </div>
        
        {/* Top row cards - Profit/Loss, Emotional State, Revenge Trading */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-medium">Profit/Loss</CardTitle>
              <div className={`p-1 rounded-full ${getPerformanceColor(getTotalProfitLoss(monthlyPerfData))}`}>
                {getTotalProfitLoss(monthlyPerfData) >= 0 ? <TrendingUp className="h-5 w-5 text-white" /> : <TrendingDown className="h-5 w-5 text-white" />}
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                ${getTotalProfitLoss(monthlyPerfData).toFixed(2)}
              </div>
              <p className="text-xs text-muted-foreground">
                {timeRange === 'week' ? 'Last 7 days' : timeRange === 'month' ? 'Last 30 days' : 'Last 12 months'}
              </p>
              <div className="h-[150px] mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyPerfData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" tickFormatter={(value) => new Date(value).getDate().toString()} />
                    <YAxis />
                    <Tooltip 
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="bg-background border p-2 rounded-md shadow-sm">
                              <p className="text-sm font-medium">{new Date(payload[0].payload.date).toLocaleDateString()}</p>
                              <p className="text-sm text-foreground">${payload[0].value}</p>
                            </div>
                          );
                        }
                        return null;
                      }} 
                    />
                    <Line type="monotone" dataKey="profit" stroke="#7C3AED" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          
          
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-medium">Emotional State</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={emotionData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={70}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {emotionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center mt-4">
                <div className="grid grid-cols-3 gap-2">
                  {emotionData.map((emotion) => (
                    <div key={emotion.name} className="flex items-center space-x-1">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: emotion.color }}></div>
                      <span className="text-xs">{emotion.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-medium">Revenge Trading Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={revengeTradingData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={70}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {revengeTradingData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 space-y-2">
                <p className="text-sm text-center font-medium">Revenge Trading Impact</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">Loss Rate</span>
                  <span className="text-xs font-medium text-red-500">+35%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">Average Loss</span>
                  <span className="text-xs font-medium text-red-500">+42%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* AI Insights Section */}
        <div className="mb-6">
          <AIInsights />
        </div>
        
        
        
        
        {/* Middle row charts - Emotion & Performance Correlation, Trade Win/Loss by Time of Day */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Emotion & Performance Correlation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyPerfData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" tickFormatter={(value) => new Date(value).getDate().toString()} />
                    <YAxis yAxisId="left" orientation="left" />
                    <YAxis yAxisId="right" orientation="right" domain={[0, 100]} />
                    <Tooltip 
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="bg-background border p-2 rounded-md shadow-sm">
                              <p className="text-sm font-medium">{new Date(payload[0].payload.date).toLocaleDateString()}</p>
                              <p className="text-sm">Profit: ${payload[0].value}</p>
                              <p className="text-sm">Anxiety: {payload[1].value}%</p>
                              <p className="text-sm">Confidence: {payload[2].value}%</p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="profit" stroke="#7C3AED" strokeWidth={2} yAxisId="left" />
                    <Line type="monotone" dataKey="emotions.anxiety" name="Anxiety" stroke="#FF6B00" yAxisId="right" />
                    <Line type="monotone" dataKey="emotions.confidence" name="Confidence" stroke="#10B981" yAxisId="right" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4">
                <p className="text-sm">
                  <strong>Insight:</strong> {emotionTradeCorrelation}
                </p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Trade Win/Loss by Time of Day</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={tradesByTimeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="trades" name="Number of Trades" fill="#7C3AED" />
                    <Bar dataKey="profit" name="Profit/Loss" fill="#10B981" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 flex justify-between">
                <div>
                  <p className="text-sm font-medium">Best Time to Trade</p>
                  <p className="text-xs text-muted-foreground">9AM-11AM</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Worst Time to Trade</p>
                  <p className="text-xs text-muted-foreground">11AM-1PM</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Bottom row cards - Win/Loss Ratio, Avg Hold Time, Risk Reward, Trading Streak */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Win/Loss Ratio</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <div className="w-16 h-16 rounded-full border-4 border-tradingrehab-green flex items-center justify-center">
                  <span className="text-xl font-bold">1.5</span>
                </div>
                <div className="ml-4">
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-tradingrehab-green"></div>
                    <span className="text-sm ml-1">15 Wins</span>
                  </div>
                  <div className="flex items-center mt-1">
                    <div className="w-3 h-3 rounded-full bg-tradingrehab-red"></div>
                    <span className="text-sm ml-1">10 Losses</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Avg Hold Time</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">34m</div>
              <div className="flex justify-between mt-2">
                <div>
                  <p className="text-xs text-muted-foreground">Winners</p>
                  <p className="text-sm font-medium">41m <ArrowUp className="inline h-3 w-3 text-tradingrehab-green" /></p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Losers</p>
                  <p className="text-sm font-medium">26m <ArrowDown className="inline h-3 w-3 text-tradingrehab-red" /></p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Risk Reward</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">1:1.8</div>
              <div className="mt-2">
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-tradingrehab-green h-2.5 rounded-full" style={{ width: '64%' }}></div>
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-xs text-muted-foreground">Target</span>
                  <span className="text-xs text-muted-foreground">1:2.5</span>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Trading Streak</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs text-muted-foreground">Current</p>
                  <div className="flex items-center">
                    <p className="text-xl font-bold">3</p>
                    <ArrowUp className="ml-1 h-4 w-4 text-tradingrehab-green" />
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Best</p>
                  <p className="text-xl font-bold">7</p>
                </div>
              </div>
              <div className="mt-4 flex space-x-1">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div 
                    key={i}
                    className={`h-2 w-full rounded-full ${i < 3 ? 'bg-tradingrehab-green' : 'bg-gray-200'}`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      
      {/* Trading Buddy Chat */}
      <TradingBuddyChat />
      
      <footer className="bg-white border-t border-gray-200 py-6">
        <div className="container mx-auto px-4">
          <div className="text-center text-gray-500 text-sm">
            © 2025 Trading Rehab AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

// Helper functions
function getTotalProfitLoss(data: any[]) {
  return data.reduce((sum, day) => sum + day.profit, 0);
}

function getPerformanceColor(value: number) {
  return value >= 0 ? 'bg-tradingrehab-green' : 'bg-tradingrehab-red';
}

function calculateEmotionTradeCorrelation(data: any[]) {
  // This would be a more complex calculation in a real app
  // Simple example for demo purposes
  const anxietyLossCorrelation = data.some(day => day.profit < 0 && day.emotions.anxiety > 50);
  const confidenceProfitCorrelation = data.some(day => day.profit > 0 && day.emotions.confidence > 60);
  
  if (anxietyLossCorrelation && confidenceProfitCorrelation) {
    return "Higher anxiety levels correlate with trading losses, while higher confidence correlates with profitable trades.";
  } else if (anxietyLossCorrelation) {
    return "Higher anxiety levels appear to correlate with trading losses.";
  } else if (confidenceProfitCorrelation) {
    return "Higher confidence levels appear to correlate with profitable trades.";
  } else {
    return "No strong correlation between emotional states and trading performance detected.";
  }
}

export default Analytics;
