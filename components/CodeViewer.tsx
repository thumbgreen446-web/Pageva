import React, { useState, useEffect } from 'react';
import type { FileNode } from '../types';
import CopyIcon from './icons/CopyIcon';
import CheckIcon from './icons/CheckIcon';

interface CodeViewerProps {
    file: FileNode | null;
}

const CodeViewer: React.FC<CodeViewerProps> = ({ file }) => {
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (copied) {
            const timer = setTimeout(() => setCopied(false), 2000);
            return () => clearTimeout(timer);
        }
    }, [copied]);

    const handleCopy = () => {
        if (file?.content) {
            navigator.clipboard.writeText(file.content);
            setCopied(true);
        }
    };

    if (!file) {
        return (
             <div className="flex-grow flex items-center justify-center h-full text-light-text-secondary dark:text-dark-text-secondary">
                Select a file from the sidebar to view its code.
            </div>
        )
    }

    return (
        <div className="bg-light-panel dark:bg-dark-panel rounded-lg flex flex-col h-full overflow-hidden">
            <div className="flex justify-between items-center p-3 border-b border-light-border dark:border-dark-border flex-shrink-0">
                <p className="text-sm font-medium text-light-text-primary dark:text-dark-text-primary">{file.name}</p>
                <button onClick={handleCopy} title="Copy Code" className="p-1.5 rounded-md hover:bg-light-bg dark:hover:bg-dark-bg text-light-text-secondary dark:text-dark-text-secondary">
                    {copied ? <CheckIcon className="w-5 h-5 text-green-500" /> : <CopyIcon className="w-5 h-5" />}
                </button>
            </div>
            <div className="flex-1 overflow-auto p-4">
                <pre className="text-sm whitespace-pre-wrap break-words text-light-text-primary dark:text-dark-text-primary">
                    <code>{file.content}</code>
                </pre>
            </div>
        </div>
    )
}

export default CodeViewer;
