import React from 'react';
import type { ActiveView } from '../App';
import DownloadIcon from './icons/DownloadIcon';

interface TopBarProps {
  activeView: ActiveView;
  onDownload: () => void;
  canDownload: boolean;
}

const TopBar: React.FC<TopBarProps> = ({ activeView, onDownload, canDownload }) => {
  const viewTitles: Record<ActiveView, string> = {
    chat: 'Chat with AI',
    code: 'Code Explorer',
    preview: 'Live Preview',
    history: 'Version History',
    about: 'About Pageva',
  };

  return (
    <header className="flex-shrink-0 h-14 flex items-center justify-between px-4 lg:px-6 bg-light-panel dark:bg-dark-panel border-b border-light-border dark:border-dark-border">
      <h1 className="text-lg font-semibold capitalize text-light-text-primary dark:text-dark-text-primary">
        {viewTitles[activeView]}
      </h1>
      <div className="flex items-center gap-2">
        {canDownload && (
          <button
            onClick={onDownload}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-white bg-brand rounded-md hover:bg-brand-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand focus:ring-offset-light-panel dark:focus:ring-offset-dark-panel transition-colors"
          >
            <DownloadIcon className="w-4 h-4" />
            <span>Download ZIP</span>
          </button>
        )}
      </div>
    </header>
  );
};

export default TopBar;