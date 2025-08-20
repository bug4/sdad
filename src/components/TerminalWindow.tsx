import React, { useState, useEffect } from 'react';
import { Minus, Square, X } from 'lucide-react';

interface TerminalWindowProps {
  title: string;
  content: string[];
  className?: string;
}

const TerminalWindow: React.FC<TerminalWindowProps> = ({ title, content, className = '' }) => {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);

  useEffect(() => {
    if (currentLineIndex < content.length) {
      const currentLine = content[currentLineIndex];
      if (currentCharIndex < currentLine.length) {
        const timer = setTimeout(() => {
          setDisplayedLines(prev => {
            const newLines = [...prev];
            newLines[currentLineIndex] = currentLine.substring(0, currentCharIndex + 1);
            return newLines;
          });
          setCurrentCharIndex(prev => prev + 1);
        }, 50);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => {
          setCurrentLineIndex(prev => prev + 1);
          setCurrentCharIndex(0);
        }, 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [currentLineIndex, currentCharIndex, content]);

  return (
    <div className={`bg-black/90 border border-yellow-500/30 rounded-lg overflow-hidden shadow-2xl shadow-yellow-500/20 ${className}`}>
      {/* Terminal Header */}
      <div className="bg-gradient-to-r from-yellow-900/50 to-yellow-800/50 px-4 py-2 flex items-center justify-between border-b border-yellow-500/30">
        <span className="text-yellow-300 font-mono text-sm">{title}</span>
        <div className="flex gap-2">
          <Minus className="w-3 h-3 text-yellow-400/60 hover:text-yellow-400 cursor-pointer" />
          <Square className="w-3 h-3 text-yellow-400/60 hover:text-yellow-400 cursor-pointer" />
          <X className="w-3 h-3 text-yellow-400/60 hover:text-yellow-400 cursor-pointer" />
        </div>
      </div>
      
      {/* Terminal Content */}
      <div className="p-4 min-h-[200px] max-h-[400px] overflow-y-auto scrollbar-thin scrollbar-track-black scrollbar-thumb-yellow-500/30">
        <div className="font-mono text-sm space-y-1">
          {displayedLines.map((line, index) => (
            <div key={index} className="text-yellow-300">
              <span className="text-yellow-500/60 mr-2">{String(index + 1).padStart(3, '0')}:</span>
              {line}
              {index === currentLineIndex && currentCharIndex < content[currentLineIndex]?.length && (
                <span className="animate-ping text-yellow-400">|</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TerminalWindow;