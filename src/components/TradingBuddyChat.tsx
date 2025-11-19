import React, { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChatMessage as ChatMessageType, MessageRole } from '@/types';
import { ChatMessage } from '@/components/ChatMessage';
import { MessageCircle, X, Minimize2, Maximize2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const TradingBuddyChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Initialize with welcome message
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage: ChatMessageType = {
        id: 'welcome',
        role: 'assistant',
        content: "Hi! I'm Trading Buddy 1.0. I analyze your trading performance based on your emotional check-ins, pre/post trade data, and analytics. Ask me about patterns in your trading behavior, emotional correlations, or what situations make you most profitable!",
        timestamp: new Date()
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen, messages.length]);

  // Auto-scroll to bottom
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Mock trade data with timestamps and entry points for revenge trading detection
  const mockTradeData = [
    { id: 1, timestamp: '2025-01-15T10:30:00Z', entryPrice: 1.2050, exitPrice: 1.2080, profit: 30, pair: 'EURUSD' },
    { id: 2, timestamp: '2025-01-15T10:32:15Z', entryPrice: 1.2048, exitPrice: 1.2020, profit: -28, pair: 'EURUSD' }, // Revenge trade
    { id: 3, timestamp: '2025-01-15T10:33:45Z', entryPrice: 1.2052, exitPrice: 1.2010, profit: -42, pair: 'EURUSD' }, // Another revenge trade
    { id: 4, timestamp: '2025-01-15T14:15:00Z', entryPrice: 1.2100, exitPrice: 1.2130, profit: 30, pair: 'EURUSD' },
    { id: 5, timestamp: '2025-01-16T09:00:00Z', entryPrice: 1.2200, exitPrice: 1.2250, profit: 50, pair: 'EURUSD' },
    { id: 6, timestamp: '2025-01-16T09:01:30Z', entryPrice: 1.2195, exitPrice: 1.2170, profit: -25, pair: 'EURUSD' }, // Quick revenge
  ];

  // Sophisticated revenge trading detection
  const detectRevengeTrades = (trades: any[]) => {
    const revengeTrades = [];
    const timeThreshold = 10 * 60 * 1000; // 10 minutes in milliseconds
    const priceThreshold = 0.0010; // 10 pips for major pairs
    
    for (let i = 1; i < trades.length; i++) {
      const currentTrade = trades[i];
      const previousTrade = trades[i - 1];
      
      const timeDiff = new Date(currentTrade.timestamp).getTime() - new Date(previousTrade.timestamp).getTime();
      const priceDiff = Math.abs(currentTrade.entryPrice - previousTrade.entryPrice);
      
      // Revenge trade criteria:
      // 1. Within 10 minutes of previous trade
      // 2. Similar entry price (within 10 pips)
      // 3. Previous trade was a loss
      // 4. Same currency pair
      if (timeDiff <= timeThreshold && 
          priceDiff <= priceThreshold && 
          previousTrade.profit < 0 && 
          currentTrade.pair === previousTrade.pair) {
        revengeTrades.push({
          ...currentTrade,
          revengeOf: previousTrade.id,
          timeDiffMinutes: Math.round(timeDiff / (1000 * 60)),
          timeDiffSeconds: Math.round(timeDiff / 1000),
          priceDiffPips: Math.round(priceDiff * 10000)
        });
      }
    }
    
    return revengeTrades;
  };

  // Analyze trader performance based on emotional and trading data
  const generateTradingInsight = async (userInput: string): Promise<string> => {
    const inputLower = userInput.toLowerCase();
    
    // Detect revenge trades
    const revengeTrades = detectRevengeTrades(mockTradeData);
    const totalTrades = mockTradeData.length;
    const revengeTradePercentage = ((revengeTrades.length / totalTrades) * 100).toFixed(1);
    
    // Calculate revenge trading statistics
    const revengeTradeStats = {
      frequency: revengeTrades.length,
      percentage: revengeTradePercentage,
      avgTimeBetween: revengeTrades.reduce((sum, trade) => sum + trade.timeDiffMinutes, 0) / revengeTrades.length || 0,
      avgLoss: revengeTrades.reduce((sum, trade) => sum + trade.profit, 0) / revengeTrades.length || 0,
      totalLoss: revengeTrades.reduce((sum, trade) => sum + trade.profit, 0)
    };
    
    // Mock data analysis - in real app, this would query actual user data
    const mockAnalysis = {
      emotionalStates: {
        confident: { trades: 15, winRate: 73, avgProfit: 185 },
        anxious: { trades: 8, winRate: 25, avgProfit: -120 },
        happy: { trades: 12, winRate: 67, avgProfit: 160 },
        sad: { trades: 6, winRate: 33, avgProfit: -95 },
        fearful: { trades: 4, winRate: 0, avgProfit: -200 }
      },
      timeAnalysis: {
        morningTrades: { winRate: 65, avgProfit: 145 },
        afternoonTrades: { winRate: 55, avgProfit: 85 },
        eveningTrades: { winRate: 40, avgProfit: -50 }
      },
      patterns: {
        revengeTradingStats: revengeTradeStats,
        patientTrades: { frequency: 70, avgProfit: 180 }
      }
    };

    // Analyze user input for specific queries
    if (inputLower.includes('revenge') || inputLower.includes('quick') || inputLower.includes('rapid')) {
      const revengeDetails = revengeTrades.map(trade => 
        `Trade #${trade.id}: Entered ${trade.timeDiffSeconds} seconds after loss, ${trade.priceDiffPips} pips from previous entry`
      ).join('\n');
      
      return `I detected ${revengeTrades.length} revenge trades out of ${totalTrades} total trades (${revengeTradePercentage}%). 

Revenge Trading Pattern Analysis:
- Average time between trades: ${revengeTradeStats.avgTimeBetween.toFixed(1)} minutes
- Average loss per revenge trade: $${Math.abs(revengeTradeStats.avgLoss).toFixed(2)}
- Total loss from revenge trading: $${Math.abs(revengeTradeStats.totalLoss).toFixed(2)}

Detected Revenge Trades:
${revengeDetails}

Revenge trades are identified when you enter a new position within 10 minutes of a losing trade, at a similar price level (within 10 pips). This emotional response typically amplifies losses.`;
    }
    
    if (inputLower.includes('confident') || inputLower.includes('confidence')) {
      return `Based on your data, when you reported feeling confident in your daily check-ins, you had a ${mockAnalysis.emotionalStates.confident.winRate}% win rate with an average profit of $${mockAnalysis.emotionalStates.confident.avgProfit} per trade. This is significantly better than your overall performance. Confidence appears to be a strong predictor of your trading success!`;
    }
    
    if (inputLower.includes('anxious') || inputLower.includes('anxiety') || inputLower.includes('nervous')) {
      return `Your trading data shows that on days when you felt anxious, your win rate dropped to ${mockAnalysis.emotionalStates.anxious.winRate}% with average losses of $${Math.abs(mockAnalysis.emotionalStates.anxious.avgProfit)}. I recommend taking a break or doing meditation exercises when you notice anxiety before trading.`;
    }
    
    if (inputLower.includes('happy') || inputLower.includes('good mood') || inputLower.includes('positive')) {
      return `When you're in a happy mood, your performance improves significantly! You achieve a ${mockAnalysis.emotionalStates.happy.winRate}% win rate with average profits of $${mockAnalysis.emotionalStates.happy.avgProfit}. Happy traders tend to make more rational decisions.`;
    }
    
    if (inputLower.includes('sad') || inputLower.includes('depressed') || inputLower.includes('down')) {
      return `On days when you felt sad, your trading performance declined with only a ${mockAnalysis.emotionalStates.sad.winRate}% win rate. Emotional trading often leads to poor decisions. Consider avoiding trading when you're feeling down.`;
    }
    
    if (inputLower.includes('fear') || inputLower.includes('fearful') || inputLower.includes('scared')) {
      return `Fear appears to be your biggest enemy in trading. When you reported feeling fearful, you had a 0% win rate with average losses of $${Math.abs(mockAnalysis.emotionalStates.fearful.avgProfit)}. Fear-based decisions typically lead to poor outcomes.`;
    }
    
    if (inputLower.includes('profitable') || inputLower.includes('profit') || inputLower.includes('money')) {
      return `You're most profitable when: 1) You feel confident (${mockAnalysis.emotionalStates.confident.winRate}% win rate), 2) You trade in the morning (${mockAnalysis.timeAnalysis.morningTrades.winRate}% win rate), and 3) You avoid revenge trading. Your patient trades have a 70% success rate with $180 average profit!`;
    }
    
    if (inputLower.includes('time') || inputLower.includes('when') || inputLower.includes('schedule')) {
      return `Your trading performance varies by time: Morning trades: ${mockAnalysis.timeAnalysis.morningTrades.winRate}% win rate ($${mockAnalysis.timeAnalysis.morningTrades.avgProfit} avg), Afternoon: ${mockAnalysis.timeAnalysis.afternoonTrades.winRate}% ($${mockAnalysis.timeAnalysis.afternoonTrades.avgProfit} avg), Evening: ${mockAnalysis.timeAnalysis.eveningTrades.winRate}% ($${mockAnalysis.timeAnalysis.eveningTrades.avgProfit} avg). Stick to morning sessions!`;
    }
    
    if (inputLower.includes('emotional') || inputLower.includes('bad') || inputLower.includes('losing')) {
      return `Based on my analysis, emotional trading (including ${revengeTrades.length} detected revenge trades) is costing you $${Math.abs(revengeTradeStats.totalLoss).toFixed(2)}. When you trade patiently and stick to your plan, you average $${mockAnalysis.patterns.patientTrades.avgProfit} profit. The key is waiting at least 10-15 minutes between trades and avoiding similar entry points after losses.`;
    }
    
    // Default response with general insights including revenge trading stats
    return `Based on your complete trading history, here are your key patterns: 

📊 **Revenge Trading Analysis**: I detected ${revengeTrades.length} revenge trades (${revengeTradePercentage}% of total trades) where you entered new positions within minutes of losses at similar price levels.

🎯 **Performance Insights**: Your best emotional state for trading is confidence, your optimal trading time is mornings, and patient trading yields much better results than emotional decisions. 

What specific aspect would you like me to analyze deeper?`;
  };

  const handleSend = async () => {
    if (input.trim() === '') return;
    
    setIsLoading(true);
    
    // Add user message
    const userMessage: ChatMessageType = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: input,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    
    try {
      // Generate AI response based on trading data analysis
      const aiResponse = await generateTradingInsight(input);
      
      // Add AI message with delay
      setTimeout(() => {
        const aiMessage: ChatMessageType = {
          id: `ai-${Date.now()}`,
          role: 'assistant',
          content: aiResponse,
          timestamp: new Date()
        };
        
        setMessages(prev => [...prev, aiMessage]);
        setIsLoading(false);
      }, 1000);
      
    } catch (error) {
      console.error('Error generating insight:', error);
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="rounded-full w-14 h-14 bg-tradingrehab-purple hover:bg-tradingrehab-purple-dark shadow-lg"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Card className={cn(
        "w-96 shadow-2xl border-2 border-tradingrehab-purple/20",
        isMinimized ? "h-16" : "h-[500px]"
      )}>
        <CardHeader className="p-4 bg-tradingrehab-purple text-white rounded-t-lg">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold">Trading Buddy 1.0</CardTitle>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(!isMinimized)}
                className="text-white hover:bg-white/20 p-1 h-8 w-8"
              >
                {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 p-1 h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        
        {!isMinimized && (
          <CardContent className="p-0 flex flex-col h-[calc(500px-80px)]">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
              {isLoading && (
                <div className="flex items-center space-x-2 opacity-70">
                  <div className="h-3 w-3 bg-tradingrehab-purple rounded-full animate-bounce"></div>
                  <div className="h-3 w-3 bg-tradingrehab-purple rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="h-3 w-3 bg-tradingrehab-purple rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            
            <div className="p-4 border-t border-gray-200">
              <div className="flex space-x-2">
                <Input
                  className="flex-1"
                  placeholder="Ask about your trading patterns..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  disabled={isLoading}
                />
                <Button 
                  onClick={handleSend} 
                  disabled={isLoading || input.trim() === ''}
                  variant="default" 
                  className="bg-tradingrehab-purple hover:bg-tradingrehab-purple-dark"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                </Button>
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
};

export default TradingBuddyChat;
