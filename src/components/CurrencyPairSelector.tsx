
import React, { useState, useEffect } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

const FOREX_PAIRS = [
  "EUR/USD", "USD/JPY", "GBP/USD", "USD/CHF", 
  "AUD/USD", "USD/CAD", "NZD/USD", "EUR/GBP",
  "EUR/JPY", "GBP/JPY", "AUD/JPY", "CAD/JPY",
  "CHF/JPY", "EUR/AUD", "EUR/CAD", "EUR/CHF",
  "GBP/AUD", "GBP/CAD", "GBP/CHF", "AUD/CAD",
  "AUD/CHF", "AUD/NZD", "CAD/CHF", "NZD/CAD",
  "NZD/CHF", "NZD/JPY"
];

const COMMODITIES = [
  "XAUUSD", "XAGUSD", "USOIL", "UKOIL", "NATGAS",
  "COPPER", "PLATINUM", "PALLADIUM", "WHEAT", "CORN",
  "SOYBEANS", "SUGAR", "COFFEE", "COCOA", "COTTON"
];

const FUTURES = [
  "NQ1!", "ES1!"
];

const ALL_INSTRUMENTS = [
  ...FOREX_PAIRS.map(pair => ({ symbol: pair, category: 'Forex' })),
  ...COMMODITIES.map(commodity => ({ symbol: commodity, category: 'Commodities' })),
  ...FUTURES.map(future => ({ symbol: future, category: 'Futures' }))
];

interface CurrencyPairSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

const CurrencyPairSelector: React.FC<CurrencyPairSelectorProps> = ({ value, onChange }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [instruments, setInstruments] = useState<Array<{symbol: string, category: string}>>(ALL_INSTRUMENTS);
  
  // In the future, you could add real API fetching here
  useEffect(() => {
    // For now we use the static list, but later this could be replaced with
    // a real API call to get the latest forex pairs and commodities
    setIsLoading(true);
    setTimeout(() => {
      setInstruments(ALL_INSTRUMENTS);
      setIsLoading(false);
    }, 500);
  }, []);

  const forexInstruments = instruments.filter(item => item.category === 'Forex');
  const commodityInstruments = instruments.filter(item => item.category === 'Commodities');
  const futuresInstruments = instruments.filter(item => item.category === 'Futures');

  return (
    <div>
      <Label htmlFor="currencyPair">Trading Instrument</Label>
      <Select 
        value={value} 
        onValueChange={onChange} 
        disabled={isLoading}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder={isLoading ? "Loading instruments..." : "Select a trading instrument"} />
        </SelectTrigger>
        <SelectContent>
          <div className="px-2 py-1 text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Forex Pairs
          </div>
          {forexInstruments.map((instrument) => (
            <SelectItem key={instrument.symbol} value={instrument.symbol}>
              {instrument.symbol}
            </SelectItem>
          ))}
          <div className="px-2 py-1 text-xs font-semibold text-gray-500 uppercase tracking-wide border-t mt-2 pt-2">
            Commodities
          </div>
          {commodityInstruments.map((instrument) => (
            <SelectItem key={instrument.symbol} value={instrument.symbol}>
              {instrument.symbol}
            </SelectItem>
          ))}
          <div className="px-2 py-1 text-xs font-semibold text-gray-500 uppercase tracking-wide border-t mt-2 pt-2">
            Futures
          </div>
          {futuresInstruments.map((instrument) => (
            <SelectItem key={instrument.symbol} value={instrument.symbol}>
              {instrument.symbol}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default CurrencyPairSelector;
