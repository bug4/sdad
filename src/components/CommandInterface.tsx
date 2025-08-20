import React, { useState } from 'react';
import { Send, Terminal } from 'lucide-react';

interface CommandInterfaceProps {
  onCommand: (command: string) => void;
}

const CommandInterface: React.FC<CommandInterfaceProps> = ({ onCommand }) => {
  const [input, setInput] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onCommand(input.trim());
      setCommandHistory(prev => [...prev, input.trim()]);
      setInput('');
    }
  };

  const suggestedCommands = [
    'pray --for-wisdom',
    'scripture --random',
    'divine --message',
    'faith --status',
    'heaven --access'
  ];

  return (
    <div className="bg-black/90 border border-yellow-500/30 rounded-lg p-4 shadow-2xl shadow-yellow-500/20">
      <div className="flex items-center gap-2 mb-4">
        <Terminal className="w-5 h-5 text-yellow-400" />
        <span className="text-yellow-300 font-mono">DIVINE COMMAND INTERFACE</span>
      </div>
      
      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <div className="flex-1 flex items-center bg-black/50 border border-yellow-500/50 rounded px-3 py-2">
          <span className="text-yellow-400 font-mono mr-2">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-transparent text-yellow-300 font-mono outline-none placeholder-yellow-500/50"
            placeholder="Enter divine command..."
          />
        </div>
        <button
          type="submit"
          className="bg-yellow-500/20 hover:bg-yellow-500/30 border border-yellow-500/50 rounded px-4 py-2 text-yellow-300 transition-all duration-200 hover:shadow-lg hover:shadow-yellow-500/20"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
      
      <div className="space-y-2">
        <div className="text-yellow-400/80 font-mono text-xs mb-2">SUGGESTED COMMANDS:</div>
        <div className="flex flex-wrap gap-2">
          {suggestedCommands.map((cmd, index) => (
            <button
              key={index}
              onClick={() => setInput(cmd)}
              className="bg-yellow-500/10 hover:bg-yellow-500/20 border border-yellow-500/30 rounded px-3 py-1 text-xs font-mono text-yellow-300 transition-all duration-200"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
      
      {commandHistory.length > 0 && (
        <div className="mt-4 pt-4 border-t border-yellow-500/20">
          <div className="text-yellow-400/80 font-mono text-xs mb-2">COMMAND HISTORY:</div>
          <div className="space-y-1 max-h-24 overflow-y-auto scrollbar-thin scrollbar-track-black scrollbar-thumb-yellow-500/30">
            {commandHistory.slice(-5).map((cmd, index) => (
              <div key={index} className="text-yellow-300/60 font-mono text-xs">
                <span className="text-yellow-500/40">$</span> {cmd}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CommandInterface;