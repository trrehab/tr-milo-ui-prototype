import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { TradingSessionProvider } from './contexts/TradingSessionContext'
import './index.css'

createRoot(document.getElementById("root")!).render(
  <TradingSessionProvider>
    <App />
  </TradingSessionProvider>
);
