import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, addMonths, subMonths, startOfWeek, endOfWeek, eachWeekOfInterval, getWeek } from 'date-fns';

// Mock trading data with individual trades
const mockTradingData = {
  '2025-05-12': { 
    pnl: -1382, 
    wins: 1, 
    losses: 4,
    trades: [
      { ticker: 'NQ', pnl: 667.2 },
      { ticker: 'NQ', pnl: -377.8 },
      { ticker: 'NQ', pnl: 297.2 },
      { ticker: 'NQ', pnl: -342.2 },
      { ticker: 'NQ', pnl: -1627.0 }
    ]
  },
  '2025-05-13': { 
    pnl: 928.8, 
    wins: 3, 
    losses: 1,
    trades: [
      { ticker: 'NQ', pnl: 445.2 },
      { ticker: 'NQ', pnl: -125.4 },
      { ticker: 'NQ', pnl: 334.0 },
      { ticker: 'NQ', pnl: 275.0 }
    ]
  },
  '2025-05-15': { 
    pnl: 722.2, 
    wins: 1, 
    losses: 0,
    trades: [
      { ticker: 'NQ', pnl: 722.2 }
    ]
  },
};

type WeekData = {
  totalPnL: number;
  winRate: number;
  profitFactor: number;
  totalTrades: number;
};

const TradingProfitCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 4, 1)); // May 2025
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  
  // Get all weeks in the month
  const weeks = eachWeekOfInterval(
    { start: monthStart, end: monthEnd },
    { weekStartsOn: 1 } // Start week on Monday
  );

  const navigateMonth = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      setCurrentDate(subMonths(currentDate, 1));
    } else {
      setCurrentDate(addMonths(currentDate, 1));
    }
  };

  const getTradingData = (date: Date) => {
    const dateKey = format(date, 'yyyy-MM-dd');
    return mockTradingData[dateKey];
  };

  const calculateWeekData = (weekStart: Date): WeekData => {
    const weekEnd = endOfWeek(weekStart, { weekStartsOn: 1 });
    const daysInWeek = eachDayOfInterval({ start: weekStart, end: weekEnd })
      .filter(date => [1, 2, 3, 4, 5].includes(date.getDay())); // Only weekdays

    let totalPnL = 0;
    let wins = 0;
    let losses = 0;
    let totalGains = 0;
    let totalLosses = 0;

    daysInWeek.forEach(day => {
      const data = getTradingData(day);
      if (data) {
        totalPnL += data.pnl;
        wins += data.wins;
        losses += data.losses;
        if (data.pnl > 0) totalGains += data.pnl;
        if (data.pnl < 0) totalLosses += Math.abs(data.pnl);
      }
    });

    const totalTrades = wins + losses;
    const winRate = totalTrades > 0 ? (wins / totalTrades) * 100 : 0;
    const profitFactor = totalLosses > 0 ? totalGains / totalLosses : totalGains > 0 ? Infinity : 0;

    return { totalPnL, winRate, profitFactor, totalTrades };
  };

  const formatPnL = (pnl: number) => {
    return pnl >= 0 ? `$${pnl.toFixed(1)}` : `-$${Math.abs(pnl).toFixed(1)}`;
  };

  const getPnLColor = (pnl: number) => {
    return pnl >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400';
  };

  const getWinLossText = (wins: number, losses: number) => {
    return `${wins}W ${losses}L`;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Trading Profit Calendar</CardTitle>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigateMonth('prev')}
              className="h-9 w-9"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Select
              value={format(currentDate, 'MMMM')}
              onValueChange={(value) => {
                const monthIndex = new Date(`${value} 1, ${currentDate.getFullYear()}`).getMonth();
                setCurrentDate(new Date(currentDate.getFullYear(), monthIndex, 1));
              }}
            >
              <SelectTrigger className="w-[120px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 12 }, (_, i) => {
                  const date = new Date(currentDate.getFullYear(), i, 1);
                  return (
                    <SelectItem key={i} value={format(date, 'MMMM')}>
                      {format(date, 'MMMM')}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigateMonth('next')}
              className="h-9 w-9"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Select
              value={currentDate.getFullYear().toString()}
              onValueChange={(value) => {
                setCurrentDate(new Date(parseInt(value), currentDate.getMonth(), 1));
              }}
            >
              <SelectTrigger className="w-[100px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 5 }, (_, i) => {
                  const year = 2023 + i;
                  return (
                    <SelectItem key={year} value={year.toString()}>
                      {year}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Day headers */}
        <div className="grid grid-cols-8 gap-2 mb-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day) => (
            <div key={day} className="text-center text-sm font-semibold text-muted-foreground py-2">
              {day}
            </div>
          ))}
          <div className="col-span-3"></div>
        </div>
        
        {/* Calendar grid with weeks */}
        <div className="space-y-2">
          {weeks.map((weekStart) => {
            const weekEnd = endOfWeek(weekStart, { weekStartsOn: 1 });
            const daysInWeek = eachDayOfInterval({ start: weekStart, end: weekEnd })
              .filter(date => [1, 2, 3, 4, 5].includes(date.getDay())); // Only weekdays
            
            const weekData = calculateWeekData(weekStart);
            
            return (
              <div key={format(weekStart, 'yyyy-MM-dd')} className="grid grid-cols-8 gap-2">
                {/* Days */}
                {daysInWeek.map((date) => {
                  const dayNumber = format(date, 'd');
                  const tradingData = getTradingData(date);
                  const isCurrentMonth = isSameMonth(date, currentDate);
                  const dateKey = format(date, 'yyyy-MM-dd');
                  
                  return (
                    <Popover key={dateKey} open={selectedDay === dateKey} onOpenChange={(open) => setSelectedDay(open ? dateKey : null)}>
                      <PopoverTrigger asChild>
                        <button
                          className={`
                            relative min-h-[90px] p-3 border rounded-lg text-left transition-colors
                            ${isCurrentMonth ? 'bg-card border-border' : 'bg-muted/30 border-border/50'}
                            ${tradingData ? 'hover:bg-accent cursor-pointer' : 'cursor-default'}
                          `}
                        >
                          <div className="text-base font-semibold text-foreground mb-2">
                            {dayNumber}
                          </div>
                          
                          {tradingData && (
                            <div className="space-y-1">
                              <div className={`text-sm font-bold ${getPnLColor(tradingData.pnl)}`}>
                                {formatPnL(tradingData.pnl)}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {getWinLossText(tradingData.wins, tradingData.losses)}
                              </div>
                            </div>
                          )}
                        </button>
                      </PopoverTrigger>
                      {tradingData && (
                        <PopoverContent className="w-[300px] p-0" align="start">
                          <div className="bg-muted/50 dark:bg-muted/30 px-4 py-3 border-b">
                            <h4 className="font-semibold text-sm">{format(date, 'MMMM d, yyyy')}</h4>
                          </div>
                          <div className="p-4">
                            <div className="flex justify-between items-center mb-3 pb-2 border-b">
                              <span className="text-xs font-medium text-muted-foreground">Ticker</span>
                              <span className="text-xs font-medium text-muted-foreground">PnL</span>
                            </div>
                            <div className="space-y-2">
                              {tradingData.trades.map((trade, idx) => (
                                <div key={idx} className="flex justify-between items-center">
                                  <span className="text-sm font-medium">{trade.ticker}</span>
                                  <span className={`text-sm font-semibold ${getPnLColor(trade.pnl)}`}>
                                    {formatPnL(trade.pnl)}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </PopoverContent>
                      )}
                    </Popover>
                  );
                })}
                
                {/* Weekly Summary */}
                <div className="col-span-3 flex items-center justify-between px-4 py-2 bg-muted/20 dark:bg-muted/10 rounded-lg border border-border/50">
                  <div className="text-center flex-1">
                    <div className={`text-lg font-bold ${getPnLColor(weekData.totalPnL)}`}>
                      {formatPnL(weekData.totalPnL)}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">Total</div>
                  </div>
                  <div className="text-center flex-1">
                    <div className="text-lg font-bold text-foreground">
                      {weekData.totalTrades > 0 ? `${weekData.winRate.toFixed(0)}%` : '0%'}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">Win Rate</div>
                  </div>
                  <div className="text-center flex-1">
                    <div className="text-lg font-bold text-foreground">
                      {weekData.profitFactor === Infinity ? '∞' : weekData.profitFactor.toFixed(2)}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">Profit Factor</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default TradingProfitCalendar;
