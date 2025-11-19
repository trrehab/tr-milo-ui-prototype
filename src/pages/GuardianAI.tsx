import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import ChatInterface from '@/components/ChatInterface';
import TradingViewChart from '@/components/TradingViewChart';
import NewsAISummary from '@/components/NewsAISummary';
import EntryRecommendations from '@/components/EntryRecommendations';
import CurrencyPairSelector from '@/components/CurrencyPairSelector';
import { 
  Shield, 
  CheckCircle, 
  Clock, 
  Heart, 
  Brain, 
  Target,
  Coffee,
  BookOpen,
  TrendingUp,
  AlertCircle,
  Calendar,
  PlayCircle,
  AlertTriangle,
  Zap,
  MessageCircle
} from 'lucide-react';
import { useTradingSession } from '@/contexts/TradingSessionContext';

interface GuardianAlert {
  type: 'warning' | 'danger' | 'info';
  title: string;
  message: string;
  recommendations: string[];
  actionableInsights: string[];
  severity: 'low' | 'medium' | 'high';
  category: 'behavioral' | 'emotional' | 'performance' | 'session';
  impact: string;
  preventionTips: string[];
}

const AlertAnalysisSection = () => {
  const { isSessionActive, sessionDuration } = useTradingSession();
  const [currentAlert, setCurrentAlert] = useState<GuardianAlert | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(true);

  useEffect(() => {
    // Simulate analysis of user data
    const analyzeUserData = () => {
      setIsAnalyzing(true);
      
      setTimeout(() => {
        // Mock analysis based on user patterns
        const alerts = generateAlerts();
        if (alerts.length > 0) {
          setCurrentAlert(alerts[0]); // Show highest priority alert
        }
        setIsAnalyzing(false);
      }, 2000);
    };

    analyzeUserData();
  }, [isSessionActive, sessionDuration]);

  const generateAlerts = (): GuardianAlert[] => {
    // Mock data analysis - in real app, this would analyze actual user data
    const todayTradeCount = getTodayTradeCount();
    const emotionalState = getEmotionalState();
    const consecutiveLosses = getConsecutiveLosses();
    const timeSpentTrading = Math.floor(sessionDuration / 60); // Convert to hours
    
    const alerts: GuardianAlert[] = [];

    // Overtrading analysis
    if (todayTradeCount >= 5) {
      alerts.push({
        type: 'danger',
        title: 'Overtrading Risk Detected',
        message: `You've executed ${todayTradeCount} trades today. Statistical analysis shows 73% increased loss probability after your 4th trade.`,
        recommendations: [
          'Stop trading immediately to preserve capital',
          'Review your trading rules and risk management',
          'Set daily trade limits in your strategy settings',
          'Take a mandatory 24-hour cooling-off period'
        ],
        actionableInsights: [
          'Your win rate drops from 62% to 27% after trade #4 based on historical data',
          'Average loss per trade increases by 45% when overtrading',
          'Emotional decision-making peaks at this point'
        ],
        category: 'behavioral',
        severity: 'high',
        impact: 'High risk of significant capital loss and emotional burnout',
        preventionTips: [
          'Set hard limits: Max 3 trades per day initially',
          'Use position sizing: Never risk more than 2% per trade',
          'Create trading rules checklist before each session'
        ]
      });
    }

    return alerts.sort((a, b) => {
      const severityOrder = { high: 3, medium: 2, low: 1 };
      return severityOrder[b.severity] - severityOrder[a.severity];
    });
  };

  // Mock data functions - replace with real data analysis
  const getTodayTradeCount = () => 5; // Force showing the alert
  const getEmotionalState = () => ({ anxiety: Math.random(), fomo: Math.random() });
  const getConsecutiveLosses = () => Math.floor(Math.random() * 5);

  const getAlertColors = (type: string) => {
    switch (type) {
      case 'danger':
        return {
          bg: 'bg-red-50',
          border: 'border-red-200',
          text: 'text-red-900',
          icon: 'bg-red-100',
          badge: 'bg-red-600'
        };
      case 'warning':
        return {
          bg: 'bg-amber-50',
          border: 'border-amber-200', 
          text: 'text-amber-900',
          icon: 'bg-amber-100',
          badge: 'bg-amber-600'
        };
      default:
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          text: 'text-blue-900',
          icon: 'bg-blue-100',
          badge: 'bg-blue-600'
        };
    }
  };

  if (isAnalyzing) {
    return (
      <Card className="border-0 shadow-xl bg-gradient-to-r from-blue-50 to-indigo-50">
        <CardContent className="p-8">
          <div className="flex items-center justify-center space-x-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <div className="text-center">
              <h3 className="font-semibold text-slate-800 text-lg">Guardian AI is analyzing your data...</h3>
              <p className="text-sm text-slate-600 mt-1">Reviewing your trading patterns, emotional state, and behavioral indicators</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!currentAlert) {
    return (
      <Card className="border-0 shadow-xl bg-gradient-to-r from-emerald-50 to-green-50">
        <CardContent className="p-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-3 rounded-full bg-emerald-100">
                <Shield className="h-6 w-6 text-emerald-600" />
              </div>
              <div>
                <h3 className="font-semibold text-emerald-900 text-lg">Guardian AI Protection Active</h3>
                <p className="text-sm text-emerald-700">All systems optimal - No immediate risks detected</p>
              </div>
            </div>
            <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 px-4 py-2">
              Protected
            </Badge>
          </div>
        </CardContent>
      </Card>
    );
  }

  const colors = getAlertColors(currentAlert.type);

  return (
    <Card className={`border-0 shadow-2xl ${colors.bg} ${colors.border} border-2`}>
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className={`p-3 rounded-full ${colors.icon}`}>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">{currentAlert.title}</h2>
              <Badge 
                variant={currentAlert.severity === 'high' ? 'destructive' : 'secondary'}
                className="mt-2 text-sm px-3 py-1"
              >
                {currentAlert.severity.toUpperCase()} RISK
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-8">
        {/* Alert Message */}
        <div className="bg-white/70 rounded-xl p-6 border border-red-300">
          <p className="text-lg text-slate-800 leading-relaxed">
            {currentAlert.message}
          </p>
        </div>

        {/* Impact Analysis */}
        <div className="space-y-4">
          <h3 className="font-bold text-slate-900 flex items-center gap-3 text-lg">
            <AlertTriangle className="h-5 w-5 text-amber-600" />
            Potential Impact
          </h3>
          <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
            <p className="text-amber-800 font-medium">{currentAlert.impact}</p>
          </div>
        </div>

        {/* Immediate Recommendations */}
        <div className="space-y-4">
          <h3 className="font-bold text-slate-900 flex items-center gap-3 text-lg">
            <Target className="h-5 w-5 text-blue-600" />
            Immediate Recommendations
          </h3>
          <div className="grid gap-4">
            {currentAlert.recommendations.map((rec, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                  {index + 1}
                </div>
                <p className="text-blue-900 font-semibold text-base">{rec}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Data-Driven Insights */}
        <div className="space-y-4">
          <h3 className="font-bold text-slate-900 flex items-center gap-3 text-lg">
            <Brain className="h-5 w-5 text-purple-600" />
            Data-Driven Insights
          </h3>
          <div className="grid gap-4">
            {currentAlert.actionableInsights.map((insight, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-purple-50 rounded-lg border border-purple-200">
                <Zap className="h-5 w-5 text-purple-600 mt-0.5 flex-shrink-0" />
                <p className="text-purple-900 font-medium">{insight}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Prevention Tips */}
        <div className="space-y-4">
          <h3 className="font-bold text-slate-900 flex items-center gap-3 text-lg">
            <Shield className="h-5 w-5 text-emerald-600" />
            Prevention Strategies for Future
          </h3>
          <div className="grid gap-3">
            {currentAlert.preventionTips.map((tip, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                <CheckCircle className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                <p className="text-emerald-900 font-medium">{tip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 pt-6 border-t border-slate-200">
          <Button 
            onClick={() => setCurrentAlert(null)}
            variant="outline"
            className="flex-1 text-base py-6"
          >
            I Understand & Acknowledge
          </Button>
          <Button 
            onClick={() => setCurrentAlert(null)}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white text-base py-6"
          >
            Take Recommended Action
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

const GuardianAI = () => {
  const navigate = useNavigate();
  const [currentTime] = useState(new Date());
  const [showChat, setShowChat] = useState(false);
  const [sentiment, setSentiment] = useState<{ [key: string]: number }>({});
  const [selectedSymbol, setSelectedSymbol] = useState('NQ1!');
  const [dailyProgress, setDailyProgress] = useState({
    checkIn: false,
    meditation: false,
    journaling: false,
    trading: false
  });

  const getTimeOfDay = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'morning';
    if (hour < 17) return 'afternoon';
    return 'evening';
  };

  const getDailyGuidance = () => {
    const timeOfDay = getTimeOfDay();
    const completedTasks = Object.values(dailyProgress).filter(Boolean).length;
    
    if (timeOfDay === 'morning' && !dailyProgress.checkIn) {
      return {
        title: "Good Morning, Trader! 🌅",
        message: "Start your day right with your daily check-in. This helps me understand your emotional state and provide better guidance throughout the day.",
        action: "Complete Daily Check-In",
        actionUrl: "/guardian-ai",
        priority: "high",
        nextSteps: [
          "Complete emotional state assessment",
          "Review your trading goals for today",
          "Set your risk parameters",
          "Plan your trading session timing"
        ]
      };
    }

    if (dailyProgress.checkIn && !dailyProgress.meditation) {
      return {
        title: "Great! Now Let's Center Your Mind 🧘",
        message: "You've completed your check-in. Before trading, let's prepare your mind with a brief meditation session.",
        action: "Start Meditation Session",
        actionUrl: "/guardian-ai",
        priority: "medium",
        nextSteps: [
          "5-minute mindfulness meditation",
          "Breathing exercises",
          "Mental preparation for trading",
          "Set emotional boundaries"
        ]
      };
    }

    if (dailyProgress.checkIn && dailyProgress.meditation && !dailyProgress.journaling) {
      return {
        title: "Perfect! Time for Strategic Planning 📝",
        message: "Your mind is prepared. Now let's plan your trades strategically with your pre-trade journal.",
        action: "Open Pre-Trade Journal",
        actionUrl: "/guardian-ai",
        priority: "medium",
        nextSteps: [
          "Analyze market conditions",
          "Define entry and exit strategies",
          "Set position sizes",
          "Document your trading thesis"
        ]
      };
    }

    if (completedTasks === 3) {
      return {
        title: "Excellent Preparation! You're Ready to Trade 🚀",
        message: "You've completed all preparation steps. You're in the optimal state for professional trading.",
        action: "Start Trading Session",
        actionUrl: "/analytics",
        priority: "low",
        nextSteps: [
          "Execute planned trades only",
          "Monitor emotional state",
          "Stick to your strategy",
          "Take breaks every 2 hours"
        ]
      };
    }

    return {
      title: "Your Daily Trading Journey Continues",
      message: "Keep following your professional routine for optimal trading performance.",
      action: "Review Progress",
      actionUrl: "/analytics",
      priority: "low",
      nextSteps: []
    };
  };

  const guidance = getDailyGuidance();
  const progressPercentage = (Object.values(dailyProgress).filter(Boolean).length / 4) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-light text-slate-800 tracking-tight">
            Guardian AI
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Your intelligent trading companion, guiding you through each day with personalized insights and behavioral analysis.
          </p>
        </div>

        {/* Symbol Selection */}
        <Card className="border-0 shadow-lg bg-gradient-to-r from-indigo-50 to-purple-50">
          <CardContent className="p-6">
            <CurrencyPairSelector 
              value={selectedSymbol} 
              onChange={setSelectedSymbol}
            />
          </CardContent>
        </Card>

        {/* Real-Time Chart */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl font-light text-slate-800">
              Real-Time Chart - {selectedSymbol}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <TradingViewChart symbol={selectedSymbol} height={500} />
          </CardContent>
        </Card>

        {/* AI Analysis Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <NewsAISummary symbol={selectedSymbol} />
          <EntryRecommendations symbol={selectedSymbol} />
        </div>

        {/* Interactive Chat Section */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl font-light text-slate-800 flex items-center gap-3">
              <MessageCircle className="h-5 w-5 text-blue-600" />
              Ask Guardian AI
            </CardTitle>
            <CardDescription className="text-slate-600">
              Ask questions about the market summary, news analysis, or get personalized trading insights for {selectedSymbol}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChatInterface 
              onSentimentAnalyzed={(sentiment) => setSentiment(sentiment)}
            />
          </CardContent>
        </Card>

        {/* Alert Analysis Section */}
        <AlertAnalysisSection />

        {/* Daily Guidance Section */}
        <Card className="border-0 shadow-xl bg-gradient-to-r from-blue-50 to-indigo-50">
          <CardHeader className="pb-6">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl font-light text-slate-800">
                  Daily Guidance
                </CardTitle>
                <CardDescription className="text-slate-600 mt-2">
                  Follow your personalized daily routine for optimal trading performance
                </CardDescription>
              </div>
              <Badge 
                variant={guidance.priority === 'high' ? 'destructive' : guidance.priority === 'medium' ? 'default' : 'secondary'}
                className="text-sm px-3 py-1"
              >
                {guidance.priority.toUpperCase()} PRIORITY
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Progress Bar */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">Daily Progress</span>
                <span className="text-sm text-slate-600">{Math.round(progressPercentage)}% Complete</span>
              </div>
              <Progress value={progressPercentage} className="h-2" />
            </div>

            {/* Current Guidance */}
            <div className="bg-white/70 rounded-xl p-6 border border-blue-200">
              <h3 className="text-xl font-semibold text-slate-800 mb-3">
                {guidance.title}
              </h3>
              <p className="text-slate-600 mb-4 leading-relaxed">
                {guidance.message}
              </p>
              <Button 
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white"
                onClick={() => navigate(guidance.actionUrl)}
              >
                <PlayCircle className="mr-2 h-4 w-4" />
                {guidance.action}
              </Button>
            </div>

            {/* Next Steps */}
            {guidance.nextSteps.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-800 flex items-center gap-2">
                  <Target className="h-4 w-4 text-blue-600" />
                  Recommended Next Steps
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {guidance.nextSteps.map((step, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                        {index + 1}
                      </div>
                      <p className="text-sm text-blue-900 font-medium">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Daily Routine Checklist */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className={`border-0 shadow-lg transition-all duration-300 ${dailyProgress.checkIn ? 'bg-emerald-50 border-emerald-200' : 'bg-white'}`}>
            <CardContent className="p-6 text-center">
              <div className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-4 ${dailyProgress.checkIn ? 'bg-emerald-100' : 'bg-gray-100'}`}>
                <Heart className={`h-6 w-6 ${dailyProgress.checkIn ? 'text-emerald-600' : 'text-gray-400'}`} />
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">Daily Check-In</h3>
              <div className="flex items-center justify-center">
                {dailyProgress.checkIn ? (
                  <CheckCircle className="h-5 w-5 text-emerald-600" />
                ) : (
                  <Clock className="h-5 w-5 text-gray-400" />
                )}
              </div>
            </CardContent>
          </Card>

          <Card className={`border-0 shadow-lg transition-all duration-300 ${dailyProgress.meditation ? 'bg-purple-50 border-purple-200' : 'bg-white'}`}>
            <CardContent className="p-6 text-center">
              <div className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-4 ${dailyProgress.meditation ? 'bg-purple-100' : 'bg-gray-100'}`}>
                <Brain className={`h-6 w-6 ${dailyProgress.meditation ? 'text-purple-600' : 'text-gray-400'}`} />
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">Meditation</h3>
              <div className="flex items-center justify-center">
                {dailyProgress.meditation ? (
                  <CheckCircle className="h-5 w-5 text-purple-600" />
                ) : (
                  <Clock className="h-5 w-5 text-gray-400" />
                )}
              </div>
            </CardContent>
          </Card>

          <Card className={`border-0 shadow-lg transition-all duration-300 ${dailyProgress.journaling ? 'bg-orange-50 border-orange-200' : 'bg-white'}`}>
            <CardContent className="p-6 text-center">
              <div className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-4 ${dailyProgress.journaling ? 'bg-orange-100' : 'bg-gray-100'}`}>
                <BookOpen className={`h-6 w-6 ${dailyProgress.journaling ? 'text-orange-600' : 'text-gray-400'}`} />
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">Pre-Trade Journal</h3>
              <div className="flex items-center justify-center">
                {dailyProgress.journaling ? (
                  <CheckCircle className="h-5 w-5 text-orange-600" />
                ) : (
                  <Clock className="h-5 w-5 text-gray-400" />
                )}
              </div>
            </CardContent>
          </Card>

          <Card className={`border-0 shadow-lg transition-all duration-300 ${dailyProgress.trading ? 'bg-blue-50 border-blue-200' : 'bg-white'}`}>
            <CardContent className="p-6 text-center">
              <div className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-4 ${dailyProgress.trading ? 'bg-blue-100' : 'bg-gray-100'}`}>
                <TrendingUp className={`h-6 w-6 ${dailyProgress.trading ? 'text-blue-600' : 'text-gray-400'}`} />
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">Trading Session</h3>
              <div className="flex items-center justify-center">
                {dailyProgress.trading ? (
                  <CheckCircle className="h-5 w-5 text-blue-600" />
                ) : (
                  <Clock className="h-5 w-5 text-gray-400" />
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Today's Insights */}
        <Card className="border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-xl font-light text-slate-800">
              <div className="p-2 rounded-xl bg-indigo-100">
                <AlertCircle className="text-indigo-700" size={20} />
              </div>
              Today's Key Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-200">
                <h4 className="font-semibold text-blue-900 mb-2">Emotional State</h4>
                <p className="text-sm text-blue-700">Your morning check-in indicates optimal emotional balance for trading.</p>
              </div>
              <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-4 rounded-xl border border-emerald-200">
                <h4 className="font-semibold text-emerald-900 mb-2">Risk Assessment</h4>
                <p className="text-sm text-emerald-700">Current market volatility suggests conservative position sizing today.</p>
              </div>
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-4 rounded-xl border border-amber-200">
                <h4 className="font-semibold text-amber-900 mb-2">Performance Trend</h4>
                <p className="text-sm text-amber-700">Your consistency score has improved 15% this week. Keep it up!</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default GuardianAI;
