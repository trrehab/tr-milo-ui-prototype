
import React, { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChatMessage as ChatMessageType, MessageRole } from '@/types';
import { ChatMessage } from '@/components/ChatMessage';
import { analyzeSentiment } from '@/services/SentimentAnalysis';
import { useToast } from '@/components/ui/use-toast';

interface ChatInterfaceProps {
  onSentimentAnalyzed: (sentiment: { [key: string]: number }) => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ onSentimentAnalyzed }) => {
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversationContext, setConversationContext] = useState<string>('initial');
  const [showSuggestions, setShowSuggestions] = useState<boolean>(true);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const { toast } = useToast();

  const suggestedQuestions = [
    "I just lost a trade and I'm feeling defeated",
    "I think I'm overtrading today",
    "I'm tempted to revenge trade after my loss",
    "I'm experiencing FOMO on this market move",
    "I'm feeling stressed and anxious about trading",
    "I broke my trading rules today",
    "I'm having trouble sticking to my plan",
    "I want to quit trading after today's losses"
  ];

  // Initial message from system
  useEffect(() => {
    const today = new Date();
    const formattedDate = today.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'numeric', 
      day: 'numeric' 
    });

    // System welcome message
    const initialMessage: ChatMessageType = {
      id: 'system-welcome',
      role: 'system',
      content: `Today, ${formattedDate}`,
      timestamp: today
    };

    // AI first message
    const welcomeMessage: ChatMessageType = {
      id: 'welcome',
      role: 'assistant',
      content: "Hi there! I'm your trading companion. How are you feeling about the markets today? Any specific trades or patterns on your mind?",
      timestamp: new Date()
    };

    setMessages([initialMessage, welcomeMessage]);
  }, []);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Generate AI response based on conversation context and user input
  const generateAIResponse = async (userInput: string, context: string): Promise<string> => {
    const input = userInput.toLowerCase();
    
    // Sentiment influences response tone
    const sentiment = await analyzeSentiment(userInput);
    const dominantEmotion = Object.entries(sentiment).reduce(
      (max, [emotion, score]) => score > max.score ? {emotion, score} : max,
      {emotion: '', score: 0}
    ).emotion;

    // Check for specific trading issues first
    if (input.includes('overtrad') || input.includes('over trad')) {
      setConversationContext('overtrading');
      return "I understand you overtraded. That's a common struggle - the urge to keep going after a loss or win can be overwhelming. Let's pause for a moment. What triggered you to take more trades than planned? Was it emotion, boredom, or something else?";
    }
    
    if (input.includes('revenge') || input.includes('reveng')) {
      setConversationContext('revenge_trading');
      return "Revenge trading is one of the most dangerous patterns. I'm glad you're recognizing it. The market didn't personally wrong you - it's just being the market. Take a deep breath. What was the original loss that made you want to 'get even' with the market?";
    }
    
    if (input.includes('lost') || input.includes('loss') || input.includes('losing')) {
      setConversationContext('loss_processing');
      return "Losses hurt, especially when they feel unfair or unexpected. But every professional trader faces them. What's important is how we respond. Can you tell me what happened with this loss? Was it due to your plan or did you deviate from it?";
    }
    
    if (input.includes('defeated') || input.includes('discouraged') || input.includes('hopeless')) {
      setConversationContext('emotional_support');
      return "Feeling defeated is part of the trading journey, but it doesn't define you as a trader. Even the best traders have these moments. You reached out instead of making more emotional decisions - that's actually a sign of growth. What made this particular experience feel so defeating?";
    }
    
    if (input.includes('fomo') || input.includes('fear of missing')) {
      setConversationContext('fomo_help');
      return "FOMO can drive us to chase trades that weren't part of our plan. Remember, there's always another opportunity. The market will be here tomorrow, next week, next year. What setup made you feel like you had to jump in?";
    }
    
    if (input.includes('stress') || input.includes('anxious') || input.includes('anxiety')) {
      setConversationContext('stress_management');
      return "Trading stress is real and can cloud our judgment. Your nervous system might be in fight-or-flight mode. Before we analyze what happened, let's get you centered. Take three deep breaths with me. What's the main source of stress right now?";
    }

    // Context-based responses
    switch(context) {
      case 'overtrading':
        return "Overtrading often stems from emotional needs rather than market opportunities. Are you trading because you see genuine setups, or because you feel like you need to 'do something'? Let's identify what your trading plan actually says about position sizing and frequency.";
      
      case 'revenge_trading':
        return "The market owes you nothing, and trying to force it to give you back what you lost usually leads to bigger losses. What would it look like to walk away right now and come back tomorrow with fresh eyes?";
      
      case 'loss_processing':
        return "Every loss teaches us something. Was this loss within your acceptable risk parameters? If yes, then it's just the cost of doing business. If no, what rule did you break and how can we prevent it next time?";
      
      case 'emotional_support':
        return "Your feelings are valid, but they don't have to drive your next trading decision. What would the most successful version of yourself do right now? Sometimes the best trade is no trade.";
      
      case 'fomo_help':
        return "Missing a move doesn't mean missing THE move. There are thousands of opportunities every year. What matters more - catching every move or being consistent with your proven strategy?";
      
      case 'stress_management':
        return "When we're stressed, we make worse decisions. Consider stepping away from the charts for 15-30 minutes. Go for a walk, do some breathing exercises. The market will still be there when you return with a clearer mind.";
      
      case 'initial':
        if (input.includes('good') || input.includes('great') || input.includes('confident')) {
          setConversationContext('positive');
          return "That's great to hear! Confidence is important, but so is staying grounded. What's working well for you in your trading right now?";
        } else if (input.includes('bad') || input.includes('terrible') || input.includes('awful')) {
          setConversationContext('support');
          return "I'm sorry you're having a tough time. Trading can be mentally challenging. What specific situation is weighing on you today?";
        } else {
          setConversationContext('neutral');
          return "I'm here to listen and help you navigate whatever's on your trading mind. What's the most pressing thing you're dealing with right now?";
        }
      
      case 'positive':
        return "It's great that things are going well! How are you managing the psychological side of winning? Sometimes success can lead to overconfidence. What's your plan for staying disciplined?";

      case 'support':
        return "Thank you for sharing that with me. You're not alone in facing these challenges. What's one small step you could take right now to feel more in control of your trading?";

      case 'neutral':
      default:
        // Contextual responses based on common trading themes
        const responses = [
          "What's your biggest challenge in trading right now?",
          "How did your last trading session go? Any lessons learned?",
          "Are you following your trading plan consistently?",
          "What emotions come up most when you're trading?",
          "How do you handle losses when they happen?"
        ];
        
        return responses[Math.floor(Math.random() * responses.length)];
    }
  };

  const handleSend = async () => {
    if (input.trim() === '') return;
    
    setIsLoading(true);
    setShowSuggestions(false); // Hide suggestions after first message
    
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
      // Analyze sentiment
      const sentiment = await analyzeSentiment(input);
      onSentimentAnalyzed(sentiment);
      
      // Generate context-aware AI response
      const aiResponse = await generateAIResponse(input, conversationContext);
      
      // Add AI message with delay to feel more natural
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
      console.error('Error processing message:', error);
      toast({
        title: "Error",
        description: "There was a problem processing your message.",
        variant: "destructive"
      });
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
    setShowSuggestions(false);
    // Auto-send the suggestion
    setTimeout(() => {
      const event = { target: { value: suggestion } } as React.ChangeEvent<HTMLInputElement>;
      setInput(suggestion);
      handleSend();
    }, 100);
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 rounded-xl overflow-hidden border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
        <div className="flex items-center">
          <div className="h-10 w-10 rounded-full bg-tradingrehab-purple flex items-center justify-center">
            <span className="text-white font-bold text-sm">AI</span>
          </div>
          <div className="ml-3">
            <h3 className="font-medium text-gray-900">Trading Therapist</h3>
            <p className="text-xs text-gray-500">Daily Emotional Check-in</p>
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        
        {showSuggestions && messages.length <= 2 && (
          <div className="space-y-3">
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-3">Or choose from these common situations:</p>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {suggestedQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(question)}
                  className="text-left p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-primary/20 transition-colors text-sm text-gray-700"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}
        
        {isLoading && (
          <div className="flex items-center space-x-2 opacity-70">
            <div className="h-3 w-3 bg-tradingrehab-purple rounded-full animate-bounce"></div>
            <div className="h-3 w-3 bg-tradingrehab-purple rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <div className="h-3 w-3 bg-tradingrehab-purple rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="p-4 border-t border-gray-200 bg-white">
        <div className="flex space-x-2">
          <Input
            className="flex-1"
            placeholder="Type your response..."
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
    </div>
  );
};

export default ChatInterface;
