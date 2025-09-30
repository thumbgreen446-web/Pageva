import React, { useState, useEffect, useMemo } from 'react';
import type { FileNode } from '../types';
import CodeViewer from './CodeViewer';

import DesktopIcon from './icons/DesktopIcon';
import TabletIcon from './icons/TabletIcon';
import MobileIcon from './icons/MobileIcon';
import Spinner from './Spinner';

interface OutputViewProps {
  files: FileNode[];
  isLoading: boolean;
  viewMode: 'preview' | 'code';
  selectedFile: FileNode | null;
  setSelectedFile: (file: FileNode | null) => void;
}

type Viewport = 'desktop' | 'tablet' | 'mobile';

const OutputView: React.FC<OutputViewProps> = ({ files, isLoading, viewMode, selectedFile }) => {
  const [previewSrc, setPreviewSrc] = useState('');
  const [viewport, setViewport] = useState<Viewport>('desktop');

  const findFileByPath = (nodes: FileNode[], path: string): FileNode | null => {
    const parts = path.split('/').filter(p => p);
    let currentNodeList: FileNode[] | undefined = nodes;
    let foundNode: FileNode | null = null;
    
    for(let i = 0; i < parts.length; i++) {
        const part = parts[i];
        if (!currentNodeList) return null;
        const nextNode = currentNodeList.find(n => n.name === part);
        if(!nextNode) return null;
        
        if (i === parts.length - 1) {
            foundNode = nextNode;
        } else if (nextNode.children) {
            currentNodeList = nextNode.children;
        } else {
            return null;
        }
    }
    return foundNode;
  };

  const htmlContent = useMemo(() => {
    if (!files || files.length === 0) return '';
    
    const htmlFile = findFileByPath(files, 'index.html');
    if (!htmlFile || typeof htmlFile.content !== 'string') return '';

    let content = htmlFile.content;

    const findAsset = (path: string): string | null => {
      const cleanedPath = path.startsWith('./') ? path.substring(2) : path;
      const file = findFileByPath(files, cleanedPath);
      return file ? file.content || '' : null;
    }

    content = content.replace(/<link\s+.*?href="([^"]+)"[^>]*>/g, (match, path) => {
      if (path.endsWith('.css')) {
        const cssContent = findAsset(path);
        if (cssContent !== null) return `<style>${cssContent}</style>`;
      }
      return match;
    });

    content = content.replace(/<script\s+.*?src="([^"]+)"[^>]*><\/script>/g, (match, path) => {
      const jsContent = findAsset(path);
      if (jsContent !== null) return `<script>${jsContent}</script>`;
      return match;
    });
    
    return content;
  }, [files]);
  
  useEffect(() => {
    if (htmlContent) {
      const blob = new Blob([htmlContent], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      setPreviewSrc(url);
      
      return () => URL.revokeObjectURL(url);
    }
  }, [htmlContent]);
  

  const renderLoadingOrEmpty = (context: 'preview' | 'code') => {
    if (isLoading) {
      return (
        <div className="flex-grow flex items-center justify-center h-full">
            <div className="text-center text-light-text-secondary dark:text-dark-text-secondary">
                <Spinner/>
                <p className="text-lg font-medium mt-4">Generating your website...</p>
                <p className="text-sm">This might take a moment.</p>
            </div>
        </div>
      );
    }
    if (files.length === 0) {
        return (
            <div className="flex-grow flex items-center justify-center h-full">
               <div className="text-center text-light-text-secondary dark:text-dark-text-secondary p-8">
                  <h3 className="text-xl font-semibold text-light-text-primary dark:text-dark-text-primary">Welcome to Pageva</h3>
                  <p className="mt-2 max-w-md mx-auto">
                    Start by describing the website you want to create in the chat panel.
                  </p>
               </div>
           </div>
        );
    }
     if (context === 'code' && !selectedFile) {
        return (
            <div className="flex-grow flex items-center justify-center h-full text-light-text-secondary dark:text-dark-text-secondary">
                Select a file from the sidebar to view its code.
            </div>
        )
    }
    return null;
  }

  const emptyOrLoadingPreview = renderLoadingOrEmpty('preview');
  const emptyOrLoadingCode = renderLoadingOrEmpty('code');
  
  const viewportClasses: Record<Viewport, string> = {
    desktop: 'w-full',
    tablet: 'w-[768px]',
    mobile: 'w-[375px]',
  }

  if (viewMode === 'preview') {
      return (
        <div className="h-full flex flex-col">
            {emptyOrLoadingPreview || (
                <>
                <div className="flex-shrink-0 flex items-center justify-center gap-2 p-2 bg-light-panel dark:bg-dark-panel border-b border-light-border dark:border-dark-border rounded-t-lg">
                    {(['desktop', 'tablet', 'mobile'] as Viewport[]).map(v => (
                        <button key={v} onClick={() => setViewport(v)} className={`p-2 rounded-md ${viewport === v ? 'bg-brand text-white' : 'text-light-text-secondary dark:text-dark-text-secondary hover:bg-light-bg dark:hover:bg-dark-bg'}`}>
                            {v === 'desktop' && <DesktopIcon className="w-5 h-5"/>}
                            {v === 'tablet' && <TabletIcon className="w-5 h-5"/>}
                            {v === 'mobile' && <MobileIcon className="w-5 h-5"/>}
                        </button>
                    ))}
                </div>
                <div className="flex-1 flex justify-center items-start p-4 overflow-auto bg-gray-200 dark:bg-gray-800 rounded-b-lg">
                     <div className={`${viewportClasses[viewport]} h-full shadow-2xl transition-all duration-300`}>
                        <iframe
                            src={previewSrc}
                            title="Website Preview"
                            className="w-full h-full border-none bg-white"
                            sandbox="allow-scripts allow-same-origin"
                        />
                    </div>
                </div>
                </>
            )}
        </div>
      )
  }

  return (
    <div className="h-full">
        {emptyOrLoadingCode || <CodeViewer file={selectedFile} />}
    </div>
  );
};

export default OutputView;