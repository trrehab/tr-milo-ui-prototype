
// This service provides comprehensive trader emotion analysis using AI insights
// In a real application, you would integrate with an actual AI/NLP API

interface AIInsightResponse {
  emotion: string;
  behaviorPattern: string;
  tradingReadiness: string;
  recommendation: string[];
  actionable: string;
  sentimentData: { [key: string]: number };
}

export const analyzeSentiment = async (text: string): Promise<{ [key: string]: number }> => {
  // Generate comprehensive AI insights based on the trader's assessment
  const aiInsights = await generateAIInsights(text);
  return aiInsights.sentimentData;
};

export const generateAIInsights = async (traderAssessment: string): Promise<AIInsightResponse> => {
  // In a real app, this would call an actual AI API
  // For now, we'll simulate the response based on the assessment
  
  // Analyze the text for keywords and patterns
  const textLower = traderAssessment.toLowerCase();
  
  // Extract emotions with percentages
  const emotions = analyzeEmotions(textLower);
  const emotionString = Object.entries(emotions)
    .filter(([_, score]) => score > 20)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([emotion, score]) => `${emotion.charAt(0).toUpperCase() + emotion.slice(1)}: ${Math.round(score)}%`)
    .join(', ');

  // Identify behavior patterns
  const behaviorPatterns = identifyBehaviorPatterns(textLower);
  
  // Calculate trading readiness
  const readiness = calculateTradingReadiness(emotions, textLower);
  
  // Generate recommendations
  const recommendations = generateRecommendations(emotions, textLower);
  
  // Generate actionable item
  const actionable = generateActionableItem(emotions, textLower);

  return new Promise((resolve) => {
    setTimeout(() => resolve({
      emotion: emotionString,
      behaviorPattern: behaviorPatterns,
      tradingReadiness: `${readiness}%`,
      recommendation: recommendations,
      actionable: actionable,
      sentimentData: emotions
    }), 800);
  });
};

const analyzeEmotions = (text: string): { [key: string]: number } => {
  const keywords = {
    anxiety: ["anxious", "nervous", "worried", "concern", "stress", "panic", "uncertain", "uneasy", "pressure"],
    confidence: ["confident", "certain", "sure", "positive", "conviction", "believe", "trust", "strong", "great", "good"],
    calm: ["calm", "peaceful", "relaxed", "composed", "steady", "balanced", "tranquil", "serene"],
    fear: ["afraid", "scared", "terrified", "dread", "frightened", "sick", "covid", "health"],
    frustration: ["frustrated", "annoyed", "irritated", "stuck", "trapped", "difficult", "hard"],
    patience: ["patient", "wait", "disciplined", "plan", "strategy", "limited", "manage"],
    excitement: ["excited", "thrilled", "anticipation", "eager", "optimistic"],
    doubt: ["unsure", "question", "hesitate", "doubt", "mistakes", "remember"],
  };
  
  const results: { [key: string]: number } = {};
  
  // Initialize with base values
  Object.keys(keywords).forEach(emotion => {
    results[emotion] = Math.random() * 15 + 5;
  });
  
  // Score based on keyword presence
  Object.entries(keywords).forEach(([emotion, words]) => {
    let score = 0;
    words.forEach(word => {
      if (text.includes(word)) {
        score += 25;
      }
    });
    if (score > 0) {
      results[emotion] = Math.min(95, results[emotion] + score);
    }
  });
  
  return results;
};

const identifyBehaviorPatterns = (text: string): string => {
  const patterns = [];
  
  if (text.includes('pressure') || text.includes('stress')) {
    patterns.push('{ category: "Stress Trading", icon: "warning", color: "orange" }');
  }
  
  if (text.includes('mistakes') || text.includes('remember')) {
    patterns.push('{ category: "Loss Aversion", icon: "trending_down", color: "red" }');
  }
  
  if (text.includes('limited') || text.includes('max') || text.includes('plan')) {
    patterns.push('{ category: "Disciplined Trading", icon: "rule", color: "green" }');
  }
  
  if (patterns.length === 0) {
    patterns.push('{ category: "Balanced Approach", icon: "balance", color: "blue" }');
  }
  
  return patterns.join(', ');
};

const calculateTradingReadiness = (emotions: { [key: string]: number }, text: string): number => {
  let readiness = 50;
  
  // Positive factors
  if (emotions.calm > 50) readiness += 20;
  if (emotions.confidence > 60) readiness += 15;
  if (emotions.patience > 60) readiness += 15;
  if (text.includes('plan') || text.includes('manage')) readiness += 10;
  if (text.includes('sleep') && text.includes('yes')) readiness += 5;
  
  // Negative factors
  if (emotions.anxiety > 70) readiness -= 25;
  if (emotions.fear > 60) readiness -= 20;
  if (emotions.frustration > 70) readiness -= 15;
  if (text.includes('sick') || text.includes('covid')) readiness -= 10;
  if (text.includes('pressure')) readiness -= 10;
  
  return Math.max(10, Math.min(95, readiness));
};

const generateRecommendations = (emotions: { [key: string]: number }, text: string): string[] => {
  const recommendations = [];
  
  if (emotions.anxiety > 50 || text.includes('pressure')) {
    recommendations.push("Consider implementing stress-reduction techniques before trading. Try the 4-7-8 breathing exercise: inhale for 4, hold for 7, exhale for 8. Resource: https://www.healthline.com/health/4-7-8-breathing");
  }
  
  if (text.includes('sick') || text.includes('covid')) {
    recommendations.push("Physical health impacts mental clarity. Consider reducing position sizes today and avoid complex trades while recovering. Focus on paper trading or market observation instead.");
  }
  
  if (emotions.patience > 60 && text.includes('limited')) {
    recommendations.push("Your disciplined approach with trade limits is excellent. This shows strong risk management. Continue this practice and consider journaling your emotions before each trade decision.");
  }
  
  if (text.includes('mistakes')) {
    recommendations.push("Learning from past mistakes is crucial for growth. Create a trading journal to document what went wrong and your emotional state during those trades. Resource: https://www.investopedia.com/articles/trading/11/trading-journal.asp");
  }
  
  if (emotions.calm > 50) {
    recommendations.push("Your calm state is ideal for trading. Use this mental clarity to review your trading plan and ensure all setups meet your criteria before execution.");
  }
  
  return recommendations.slice(0, 5);
};

const generateActionableItem = (emotions: { [key: string]: number }, text: string): string => {
  if (emotions.anxiety > 60 || text.includes('pressure')) {
    return "Take 5 minutes for deep breathing before opening any positions today.";
  }
  
  if (text.includes('sick') || text.includes('covid')) {
    return "Reduce position sizes by 50% and stick to familiar setups only.";
  }
  
  if (emotions.patience > 60) {
    return "Review your trading plan checklist before each trade entry.";
  }
  
  return "Set clear profit targets and stop losses before entering any trades.";
};
