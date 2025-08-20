import React from 'react';
import { Cross, Sparkles, Zap } from 'lucide-react';

const TerminalHeader = () => {
  return (
    <div className="text-center mb-8 relative">
      <div className="absolute inset-0 bg-gradient-radial from-yellow-500/10 to-transparent blur-xl"></div>
      <div className="relative">
        <div className="flex items-center justify-center gap-4 mb-4">
          <Cross className="w-8 h-8 text-yellow-400 animate-pulse" />
          <Sparkles className="w-6 h-6 text-yellow-300 animate-bounce" />
          <Zap className="w-8 h-8 text-yellow-400 animate-pulse" />
        </div>
        
        <h1 className="text-6xl md:text-8xl font-mono font-bold tracking-wider mb-4 bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-600 bg-clip-text text-transparent animate-pulse">
          FAITH TERMINAL
        </h1>
        
        <div className="text-yellow-400/80 text-lg font-mono tracking-wide">
          <span className="animate-pulse">&gt;</span> CONNECTING TO DIVINE NETWORK...
          <span className="animate-ping ml-2">|</span>
        </div>
      </div>
    </div>
  );
};

export default TerminalHeader;