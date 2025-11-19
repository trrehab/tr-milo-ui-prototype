
export type MessageRole = 'system' | 'assistant' | 'user';

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
}

export interface Emotion {
  name: string;
  score: number;
  change?: number;
  color: string;
}

export interface EmotionalAnalytics {
  streak: number;
  emotions: Emotion[];
  lastCheckIn: Date | null;
}

export interface TradingNote {
  id: string;
  title: string;
  content: string;
  date: Date;
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  type: 'meditation' | 'article' | 'exercise';
  link?: string;
}

export const EmotionColors = {
  anxiety: 'tradingrehab-orange',
  confidence: 'tradingrehab-green',
  fomo: 'tradingrehab-purple',
  patience: 'tradingrehab-green',
  fear: 'tradingrehab-red',
  greed: 'tradingrehab-orange',
}
