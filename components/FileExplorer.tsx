import React, { useState } from 'react';
import type { FileNode } from '../types';
import FileIcon from './icons/FileIcon';

interface FileExplorerProps {
  files: FileNode[];
  onSelectFile: (file: FileNode) => void;
  selectedFile: FileNode | null;
}

const FolderIcon: React.FC<{isOpen: boolean}> = ({isOpen}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d={isOpen 
            ? "M3.75 9.776c.112-.017.227-.026.344-.026h15.812c.117 0 .232.009.344.026m-16.5 0a2.25 2.25 0 0 0-1.883 2.542l.857 6a2.25 2.25 0 0 0 2.227 1.932H19.05a2.25 2.25 0 0 0 2.227-1.932l.857-6a2.25 2.25 0 0 0-1.883-2.542m-16.5 0V6.226c0-1.03.842-1.874 1.875-1.874h4.5c.345 0 .68.12.938.34l2.12 2.12a.75.75 0 0 0 .531.22h3.375c1.033 0 1.875.844 1.875 1.874v1.518"
            : "M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z" 
        } />
    </svg>
)

const FileTree: React.FC<{
  nodes: FileNode[];
  onSelectFile: (file: FileNode) => void;
  selectedFile: FileNode | null;
  level?: number;
}> = ({ nodes, onSelectFile, selectedFile, level = 0 }) => {
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({});

  const toggleFolder = (name: string) => {
      setOpenFolders(prev => ({...prev, [name]: !prev[name]}));
  }

  return (
    <>
      {nodes.sort((a,b) => {
          if (a.children && !b.children) return -1;
          if (!a.children && b.children) return 1;
          return a.name.localeCompare(b.name);
      }).map((node) => {
        const isFolder = !!node.children;
        const isOpen = openFolders[node.name] !== false; // Default to open
        const isSelected = selectedFile && selectedFile.name === node.name && selectedFile.content === node.content;

        return (
            <React.Fragment key={node.name + level}>
            <div
                onClick={() => (isFolder ? toggleFolder(node.name) : onSelectFile(node))}
                className={`flex items-center py-1 rounded-md text-sm text-dark-text-secondary ${
                isFolder ? 'cursor-pointer' : 'cursor-pointer hover:bg-dark-border'
                } ${isSelected ? 'bg-brand text-white' : ''}`}
                style={{ paddingLeft: `${level * 1 + 0.5}rem` }}
            >
                <div className="w-5 h-5 mr-2 flex-shrink-0">
                    {isFolder ? <FolderIcon isOpen={isOpen} /> : <FileIcon className="w-5 h-5" />}
                </div>
                <span className="truncate">{node.name}</span>
            </div>
            {isFolder && isOpen && <FileTree nodes={node.children} onSelectFile={onSelectFile} selectedFile={selectedFile} level={level + 1} />}
            </React.Fragment>
        )
      })}
    </>
  );
};

const FileExplorer: React.FC<FileExplorerProps> = ({ files, onSelectFile, selectedFile }) => {
  return (
    <div className="flex flex-col h-full text-dark-text-secondary">
        <div className="p-2">
            {files && files.length > 0 ? (
                <FileTree nodes={files} onSelectFile={onSelectFile} selectedFile={selectedFile} />
            ) : (
                <div className="text-center p-4 text-xs">
                    Generate a website to see files here.
                </div>
            )}
        </div>
    </div>
  );
};

export default FileExplorer;