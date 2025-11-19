
import React from 'react';
import { ChatMessage as ChatMessageType } from '@/types';
import { cn } from '@/lib/utils';

interface ChatMessageProps {
  message: ChatMessageType;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isSystem = message.role === 'system';
  const isUser = message.role === 'user';
  const isAssistant = message.role === 'assistant';
  
  if (isSystem) {
    return (
      <div className="flex justify-center my-2">
        <div className="bg-gray-50 text-gray-500 text-xs px-3 py-1 rounded-full">
          {message.content}
        </div>
      </div>
    );
  }

  const formattedTime = message.timestamp.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className={cn(
      "flex w-full",
      isUser ? "justify-end" : "justify-start",
    )}>
      <div className={cn(
        "max-w-[80%] flex items-end gap-2",
        isUser ? "flex-row-reverse" : "flex-row"
      )}>
        {isAssistant && (
          <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
            <span className="text-white font-medium text-xs">AI</span>
          </div>
        )}
        
        <div className={cn(
          "rounded-2xl px-4 py-3 break-words",
          isUser ? "bg-primary text-white rounded-br-none" : "bg-gray-50 text-gray-900 rounded-bl-none"
        )}>
          <p className="text-sm leading-relaxed">
            {message.content}
          </p>
          <div className={cn(
            "text-[10px] mt-1",
            isUser ? "text-white/70" : "text-gray-400"
          )}>
            {formattedTime}
          </div>
        </div>
        
        {isUser && (
          <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
            <span className="text-gray-600 font-medium text-xs">You</span>
          </div>
        )}
      </div>
    </div>
  );
};
