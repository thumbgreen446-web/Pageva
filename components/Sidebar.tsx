import React from 'react';
import type { ActiveView } from '../App';
import type { FileNode } from '../types';
import ThemeToggle from './ThemeToggle';
import FileExplorer from './FileExplorer';

import ChatIcon from './icons/ChatIcon';
import CodeIcon from './icons/CodeIcon';
import EyeIcon from './icons/EyeIcon';
import HistoryIcon from './icons/HistoryIcon';
import InfoIcon from './icons/InfoIcon';

interface SidebarProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  files: FileNode[];
  selectedFile: FileNode | null;
  onSelectFile: (file: FileNode | null) => void;
}

const NavItem: React.FC<{
  label: string;
  isActive: boolean;
  onClick: () => void;
  children: React.ReactNode;
}> = ({ label, isActive, onClick, children }) => (
    <button
        onClick={onClick}
        title={label}
        className={`w-12 h-12 flex items-center justify-center rounded-lg transition-colors duration-200 ${
        isActive
            ? 'bg-brand text-white'
            : 'text-light-text-secondary dark:text-dark-text-secondary hover:bg-light-bg dark:hover:bg-dark-border'
        }`}
    >
        {children}
    </button>
)

const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  setActiveView,
  theme,
  toggleTheme,
  files,
  onSelectFile,
  selectedFile
}) => {
  return (
    <div className="flex h-full">
      <div className="w-20 bg-light-panel dark:bg-dark-panel border-r border-light-border dark:border-dark-border flex flex-col items-center justify-between py-4">
        <div className="space-y-4">
          <NavItem label="Chat" isActive={activeView === 'chat'} onClick={() => setActiveView('chat')}>
            <ChatIcon className="w-6 h-6" />
          </NavItem>
          <NavItem label="Code" isActive={activeView === 'code'} onClick={() => setActiveView('code')}>
            <CodeIcon className="w-6 h-6" />
          </NavItem>
          <NavItem label="Preview" isActive={activeView === 'preview'} onClick={() => setActiveView('preview')}>
            <EyeIcon className="w-6 h-6" />
          </NavItem>
          <NavItem label="History" isActive={activeView === 'history'} onClick={() => setActiveView('history')}>
            <HistoryIcon className="w-6 h-6" />
          </NavItem>
        </div>
        <div className="space-y-4">
           <NavItem label="About" isActive={activeView === 'about'} onClick={() => setActiveView('about')}>
            <InfoIcon className="w-6 h-6" />
          </NavItem>
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>
      </div>
      {activeView === 'code' && (
         <div className="w-64 bg-light-panel dark:bg-dark-panel border-r border-light-border dark:border-dark-border overflow-y-auto">
            <div className="p-4 border-b border-light-border dark:border-dark-border">
                <h2 className="text-sm font-semibold text-light-text-primary dark:text-dark-text-primary">File Explorer</h2>
            </div>
            <FileExplorer files={files} onSelectFile={onSelectFile} selectedFile={selectedFile} />
        </div>
      )}
    </div>
  );
};

export default Sidebar;