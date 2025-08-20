import React, { useState, useEffect } from 'react';
import TerminalHeader from './components/TerminalHeader';
import TerminalWindow from './components/TerminalWindow';
import CommandInterface from './components/CommandInterface';
import MatrixBackground from './components/MatrixBackground';
import { divineMessages, scriptures, prayers, commandResponses } from './data/religiousContent';
import { useTypewriter } from './hooks/useTypewriter';

function App() {
  const [commandOutput, setCommandOutput] = useState<string[]>([]);
  const statusText = 'SYSTEM ONLINE > DIVINE NETWORK CONNECTED > FAITH PROTOCOLS ACTIVE';
  const { displayText } = useTypewriter(statusText, 100, 1000);

  const handleCommand = (command: string) => {
    const baseCommand = command.split(' ')[0].toLowerCase();
    const response = commandResponses[baseCommand] || [
      'COMMAND NOT RECOGNIZED',
      'Try: pray, scripture, divine, faith, or heaven',
      'Type "help" for more commands'
    ];
    
    setCommandOutput([
      `$ ${command}`,
      ...response,
      ''
    ]);
  };

  useEffect(() => {
    // Initialize with a welcome message
    setCommandOutput([
      'WELCOME TO FAITH TERMINAL v2.0',
      'Connecting to divine frequencies...',
      'Authentication: Soul verified ✓',
      'Access granted to heavenly database',
      '',
      'Type commands below to explore sacred knowledge',
      ''
    ]);
  }, []);

  return (
    <div className="min-h-screen bg-black text-yellow-300 relative overflow-hidden">
      <MatrixBackground />
      
      {/* Glow effects */}
      <div className="fixed inset-0 bg-gradient-radial from-yellow-500/5 via-transparent to-transparent pointer-events-none" />
      
      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 py-8 max-w-6xl">
        <TerminalHeader />
        
        {/* Status bar */}
        <div className="mb-8 p-4 bg-black/80 border border-yellow-500/30 rounded-lg font-mono text-sm">
          <div className="text-yellow-400">
            STATUS: <span className="text-green-400">CONNECTED</span> | 
            TIME: {new Date().toLocaleTimeString()} | 
            LOCATION: EARTH.REALM
          </div>
          <div className="text-yellow-300 mt-1">
            {displayText}<span className="animate-ping">|</span>
          </div>
        </div>

        {/* Main terminal layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <TerminalWindow
            title="DIVINE_MESSAGES.LOG"
            content={divineMessages}
            className="lg:col-span-1"
          />
          
          <div className="space-y-4">
            <TerminalWindow
              title="SCRIPTURES.DB"
              content={scriptures}
              className="h-48"
            />
            <TerminalWindow
              title="PRAYERS.QUEUE"
              content={prayers}
              className="h-48"
            />
          </div>
        </div>

        {/* Command interface */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <CommandInterface onCommand={handleCommand} />
          </div>
          
          <div className="bg-black/90 border border-yellow-500/30 rounded-lg p-4 shadow-2xl shadow-yellow-500/20">
            <h3 className="text-yellow-400 font-mono mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              COMMAND OUTPUT
            </h3>
            <div className="font-mono text-xs space-y-1 max-h-64 overflow-y-auto scrollbar-thin scrollbar-track-black scrollbar-thumb-yellow-500/30">
              {commandOutput.map((line, index) => (
                <div key={index} className={line.startsWith('$') ? 'text-yellow-400' : 'text-yellow-300/80'}>
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <div className="inline-block bg-black/80 border border-yellow-500/20 rounded-lg px-6 py-3">
            <div className="text-yellow-400/60 font-mono text-sm">
              FAITH TERMINAL © 2025 | HEAVEN.NET INFRASTRUCTURE
            </div>
            <div className="text-yellow-300/40 font-mono text-xs mt-1">
              "In the beginning was the Word, and the Word was with God" - John 1:1
            </div>
          </div>
        </div>
      </div>
      
      {/* Scanline effect */}
      <div className="fixed inset-0 pointer-events-none bg-gradient-to-b from-transparent via-yellow-500/5 to-transparent animate-pulse" 
           style={{ 
             background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255, 215, 0, 0.03) 2px, rgba(255, 215, 0, 0.03) 4px)' 
           }} 
      />
    </div>
  );
}

export default App;