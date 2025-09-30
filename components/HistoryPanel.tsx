import React from 'react';
import type { Commit } from '../types';
import EyeIcon from './icons/EyeIcon';
import RestoreIcon from './icons/RestoreIcon';

const timeAgo = (date: Date): string => {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  if (seconds < 5) return "just now";
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + " years ago";
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + " months ago";
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + " days ago";
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + " hours ago";
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + " minutes ago";
  return Math.floor(seconds) + " seconds ago";
};

interface HistoryPanelProps {
  commits: Commit[];
  onPreview: (commit: Commit) => void;
  onRestore: (commit: Commit) => void;
}

const HistoryPanel: React.FC<HistoryPanelProps> = ({ commits, onPreview, onRestore }) => {
  if (commits.length === 0) {
    return (
      <div className="bg-light-panel dark:bg-dark-panel rounded-lg flex flex-col items-center justify-center h-full text-center p-8">
        <h3 className="text-xl font-semibold text-light-text-primary dark:text-dark-text-primary">No History Yet</h3>
        <p className="text-light-text-secondary dark:text-dark-text-secondary mt-2">
          Your generated website versions will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-light-panel dark:bg-dark-panel rounded-lg flex flex-col h-full overflow-hidden">
      <div className="p-4 border-b border-light-border dark:border-dark-border flex-shrink-0">
        <h2 className="text-lg font-semibold text-light-text-primary dark:text-dark-text-primary">
          Commit History
        </h2>
        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
          Review and restore previous versions of your website.
        </p>
      </div>
      <div className="flex-grow overflow-y-auto">
        <ul className="divide-y divide-light-border dark:divide-dark-border">
          {commits.map((commit) => (
            <li key={commit.id} className="p-4 hover:bg-light-bg dark:hover:bg-dark-bg transition-colors duration-150">
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-light-text-primary dark:text-dark-text-primary truncate" title={commit.prompt}>
                    {commit.prompt}
                  </p>
                  <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mt-1">
                    {commit.timestamp.toLocaleString()} ({timeAgo(commit.timestamp)})
                  </p>
                </div>
                <div className="flex items-center space-x-1 ml-4 flex-shrink-0">
                  <button 
                    onClick={() => onPreview(commit)} 
                    className="p-2 text-light-text-secondary dark:text-dark-text-secondary hover:bg-light-border dark:hover:bg-dark-border rounded-md transition-colors" 
                    aria-label="Preview this version"
                    title="Preview this version"
                  >
                     <EyeIcon className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => onRestore(commit)} 
                    className="p-2 text-light-text-secondary dark:text-dark-text-secondary hover:bg-light-border dark:hover:bg-dark-border rounded-md transition-colors" 
                    aria-label="Restore this version"
                    title="Restore this version"
                  >
                     <RestoreIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default HistoryPanel;