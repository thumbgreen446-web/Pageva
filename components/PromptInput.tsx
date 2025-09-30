import React, { useState, useRef, useEffect } from 'react';
import Spinner from './Spinner';

interface ChatPanelProps {
  onSend: (prompt: string) => void;
  isLoading: boolean;
  history: string[];
}

const ChatPanel: React.FC<ChatPanelProps> = ({ onSend, isLoading, history }) => {
  const [prompt, setPrompt] = useState<string>('');
  const historyEndRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onSend(prompt);
      setPrompt('');
    }
  };
  
  useEffect(() => {
    historyEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  return (
    <div className="bg-light-panel dark:bg-dark-panel rounded-lg flex flex-col h-full">
      <div className="flex-grow p-4 overflow-y-auto space-y-6">
        {history.map((msg, index) => (
          <div key={index} className="flex justify-end">
            <div className="bg-brand text-white rounded-lg rounded-br-none p-3 max-w-xl shadow-sm">
              <p className="text-sm leading-relaxed">{msg}</p>
            </div>
          </div>
        ))}
        {isLoading && history.length > 0 && (
          <div className="flex justify-start">
            <div className="bg-light-bg dark:bg-dark-bg text-light-text-secondary dark:text-dark-text-secondary rounded-lg p-3 max-w-sm animate-pulse">
                <p>Generating changes...</p>
            </div>
          </div>
        )}
        <div ref={historyEndRef} />
      </div>

      <div className="p-4 border-t border-light-border dark:border-dark-border bg-light-panel dark:bg-dark-panel rounded-b-lg">
        <form onSubmit={handleSubmit} className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSubmit(e);
                  }
              }}
              placeholder={history.length === 0 
                ? "e.g., A modern portfolio for a photographer..."
                : "e.g., Change the primary color to green."
              }
              className="w-full p-3 pr-14 bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border rounded-md focus:ring-2 focus:ring-brand focus:outline-none resize-none text-sm text-light-text-primary dark:text-dark-text-primary placeholder-light-text-secondary dark:placeholder-dark-text-secondary transition-shadow"
              rows={3}
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !prompt.trim()}
              className="absolute bottom-3 right-3 bg-brand hover:bg-brand-hover text-white font-bold p-2 rounded-md flex items-center justify-center transition-all duration-300 disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed"
              aria-label="Send prompt"
            >
              {isLoading ? <Spinner /> : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              )}
            </button>
        </form>
      </div>
    </div>
  );
};

export default ChatPanel;