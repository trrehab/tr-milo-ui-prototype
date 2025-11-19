import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface TradingSessionContextType {
  isSessionActive: boolean;
  sessionDuration: number; // in minutes
  startSession: () => void;
  endSession: () => void;
  toggleSession: () => void;
}

const TradingSessionContext = createContext<TradingSessionContextType | undefined>(undefined);

export const useTradingSession = () => {
  const context = useContext(TradingSessionContext);
  if (!context) {
    throw new Error('useTradingSession must be used within a TradingSessionProvider');
  }
  return context;
};

interface TradingSessionProviderProps {
  children: ReactNode;
}

export const TradingSessionProvider: React.FC<TradingSessionProviderProps> = ({ children }) => {
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [sessionDuration, setSessionDuration] = useState(0);
  const [showReminderDialog, setShowReminderDialog] = useState(false);
  const [lastReminderTime, setLastReminderTime] = useState<Date | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isSessionActive) {
      interval = setInterval(() => {
        setSessionDuration(prev => {
          const newDuration = prev + 1;
          
          // Check if 2 hours (120 minutes) have passed since last reminder
          const now = new Date();
          if (!lastReminderTime || (now.getTime() - lastReminderTime.getTime()) >= 120 * 60 * 1000) {
            if (newDuration >= 120 && newDuration % 120 === 0) {
              setShowReminderDialog(true);
              setLastReminderTime(now);
            }
          }
          
          return newDuration;
        });
      }, 60000); // Update every minute
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isSessionActive, lastReminderTime]);

  const startSession = () => {
    setIsSessionActive(true);
    setSessionDuration(0);
    setLastReminderTime(new Date());
  };

  const endSession = () => {
    setIsSessionActive(false);
    setSessionDuration(0);
    setLastReminderTime(null);
  };

  const toggleSession = () => {
    if (isSessionActive) {
      endSession();
    } else {
      startSession();
    }
  };

  const handleStillTrading = () => {
    setShowReminderDialog(false);
    setLastReminderTime(new Date());
  };

  const handleStopTrading = () => {
    setShowReminderDialog(false);
    endSession();
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  return (
    <TradingSessionContext.Provider
      value={{
        isSessionActive,
        sessionDuration,
        startSession,
        endSession,
        toggleSession,
      }}
    >
      {children}
      
      {/* 2-hour reminder dialog */}
      <Dialog open={showReminderDialog} onOpenChange={setShowReminderDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              ⏰ Trading Session Check
            </DialogTitle>
            <DialogDescription className="text-base leading-relaxed mt-4">
              You've been trading for {formatDuration(sessionDuration)}. Are you still actively trading?
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex gap-3 mt-6">
            <Button
              onClick={handleStopTrading}
              variant="outline"
              className="flex-1"
            >
              End Session
            </Button>
            <Button
              onClick={handleStillTrading}
              className="flex-1"
            >
              Continue Trading
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </TradingSessionContext.Provider>
  );
};