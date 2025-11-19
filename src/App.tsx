
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import Analytics from "./pages/Analytics";
import GuardianAI from "./pages/GuardianAI";

const App = () => (
  <ThemeProvider defaultTheme="system" storageKey="tradingrehab-theme">
    <TooltipProvider>
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/analytics" replace />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/guardian-ai" element={<GuardianAI />} />
          <Route path="*" element={<Navigate to="/analytics" replace />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </ThemeProvider>
);

export default App;
