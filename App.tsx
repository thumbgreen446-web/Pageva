import React, { useState, useEffect, useCallback } from 'react';
import JSZip from 'jszip';
import FileSaver from 'file-saver';

import type { FileNode, Commit } from './types';
import { generateCode } from './services/geminiService';

import Sidebar from './components/Sidebar';
import ChatPanel from './components/PromptInput';
import OutputView from './components/OutputView';
import HistoryPanel from './components/HistoryPanel';
import AboutPanel from './components/AboutPanel';
import Notification from './components/Notification';
import TopBar from './components/Header';

// --- Initial State for Demo ---
const initialPrompt = "build me a ai which can code a whole website as per prompt with extreame accuracy";

const initialHtmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pageva - AI Website Generator</title>
    <link rel="stylesheet" href="css/style.css">
    <script defer src="js/script.js"></script>
</head>
<body>
    <header class="header">
        <div class="container">
            <div class="logo">Pageva</div>
            <nav>
                <a href="#features">Features</a>
                <a href="#how-it-works">How It Works</a>
            </nav>
        </div>
    </header>

    <main>
        <section class="hero">
            <div class="container">
                <h1 class="animate-on-scroll">From Prompt to Production, Instantly</h1>
                <p class="animate-on-scroll">Describe your vision in plain English. Our AI will generate a complete, production-ready website with pixel-perfect accuracy.</p>
                <div class="prompt-box animate-on-scroll">
                    <textarea placeholder="e.g., A modern portfolio for a freelance photographer..."></textarea>
                    <button>Generate Website</button>
                </div>
            </div>
        </section>

        <section id="features" class="features">
            <div class="container">
                <h2 class="section-title animate-on-scroll">Unmatched Accuracy and Completeness</h2>
                <div class="features-grid">
                    <div class="feature-card animate-on-scroll">
                        <div class="icon">💻</div>
                        <h3>Full-Stack Code</h3>
                        <p>Generates everything from frontend HTML, CSS, and JS to backend logic and server configuration.</p>
                    </div>
                    <div class="feature-card animate-on-scroll">
                        <div class="icon">✅</div>
                        <h3>Production-Ready</h3>
                        <p>Get clean, documented, linted, and tested code that's ready for deployment.</p>
                    </div>
                    <div class="feature-card animate-on-scroll">
                        <div class="icon">🎨</div>
                        <h3>Pixel-Perfect UI</h3>
                        <p>The AI meticulously implements your design brief, ensuring a responsive, accessible (WCAG AA) result.</p>
                    </div>
                </div>
            </div>
        </section>

        <section id="how-it-works" class="how-it-works">
            <div class="container">
                <h2 class="section-title animate-on-scroll">Three Simple Steps to Launch</h2>
                <div class="steps-container">
                    <div class="step animate-on-scroll">
                        <span>1</span>
                        <h3>Write Your Brief</h3>
                        <p>Describe your product or design in natural language. The more detail, the better.</p>
                    </div>
                    <div class="step-arrow">→</div>
                    <div class="step animate-on-scroll">
                        <span>2</span>
                        <h3>Generate Repository</h3>
                        <p>Our AI processes your brief and generates a complete Git repository with a README and deploy instructions.</p>
                    </div>
                     <div class="step-arrow">→</div>
                    <div class="step animate-on-scroll">
                        <span>3</span>
                        <h3>Deploy Your Site</h3>
                        <p>Follow the simple instructions to deploy your new, fully-functional website to the world.</p>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <footer class="footer">
        <div class="container">
            <p>&copy; 2024 Pageva. All rights reserved.</p>
        </div>
    </footer>
</body>
</html>
`;

const initialCssContent = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap');

:root {
    --bg-color: #0b1120;
    --panel-color: #171f2e;
    --text-color: #e2e8f0;
    --text-secondary: #94a3b8;
    --brand-color: #4f46e5;
    --brand-hover: #4338ca;
    --border-color: #334155;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Inter', sans-serif;
    background-color: var(--bg-color);
    color: var(--text-color);
    line-height: 1.6;
}

.container {
    max-width: 1100px;
    margin: 0 auto;
    padding: 0 20px;
}

/* Header */
.header {
    padding: 20px 0;
    border-bottom: 1px solid var(--border-color);
}

.header .container {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--brand-color);
}

.header nav a {
    color: var(--text-secondary);
    text-decoration: none;
    margin-left: 20px;
    transition: color 0.3s;
}

.header nav a:hover {
    color: var(--brand-color);
}

/* Hero Section */
.hero {
    padding: 100px 0;
    text-align: center;
}

.hero h1 {
    font-size: 3.5rem;
    font-weight: 700;
    margin-bottom: 20px;
    line-height: 1.2;
}

.hero p {
    font-size: 1.2rem;
    color: var(--text-secondary);
    max-width: 600px;
    margin: 0 auto 40px;
}

.prompt-box {
    background: var(--panel-color);
    border-radius: 8px;
    padding: 10px;
    display: flex;
    max-width: 700px;
    margin: 0 auto;
    border: 1px solid var(--border-color);
}

.prompt-box textarea {
    flex-grow: 1;
    background: transparent;
    border: none;
    color: var(--text-color);
    font-family: 'Inter', sans-serif;
    font-size: 1rem;
    resize: none;
    padding: 10px;
    outline: none;
}

.prompt-box button {
    background: var(--brand-color);
    color: white;
    border: none;
    border-radius: 6px;
    padding: 10px 20px;
    font-size: 1rem;
    cursor: pointer;
    transition: background-color 0.3s;
}

.prompt-box button:hover {
    background: var(--brand-hover);
}

/* Features Section */
.features {
    padding: 80px 0;
    background: var(--panel-color);
}

.section-title {
    text-align: center;
    font-size: 2.5rem;
    margin-bottom: 50px;
}

.features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 30px;
}

.feature-card {
    background: var(--bg-color);
    padding: 30px;
    border-radius: 8px;
    border: 1px solid var(--border-color);
    text-align: center;
}

.feature-card .icon {
    font-size: 2.5rem;
    margin-bottom: 20px;
}

.feature-card h3 {
    font-size: 1.5rem;
    margin-bottom: 10px;
}

.feature-card p {
    color: var(--text-secondary);
}

/* How It Works Section */
.how-it-works {
    padding: 80px 0;
}
.steps-container {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 30px;
}
.step {
    flex: 1;
    text-align: center;
}
.step span {
    display: inline-block;
    width: 50px;
    height: 50px;
    line-height: 50px;
    border-radius: 50%;
    background: var(--panel-color);
    border: 1px solid var(--border-color);
    font-size: 1.5rem;
    font-weight: 700;
    margin-bottom: 20px;
}
.step h3 {
    font-size: 1.5rem;
    margin-bottom: 10px;
}
.step p {
    color: var(--text-secondary);
}
.step-arrow {
    font-size: 2rem;
    color: var(--brand-color);
    margin-top: 60px;
}

/* Footer */
.footer {
    text-align: center;
    padding: 20px 0;
    border-top: 1px solid var(--border-color);
    color: var(--text-secondary);
    font-size: 0.9rem;
}

/* Animations */
.animate-on-scroll {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}

.animate-on-scroll.is-visible {
    opacity: 1;
    transform: translateY(0);
}

/* Responsive */
@media (max-width: 768px) {
    .hero h1 {
        font-size: 2.5rem;
    }
    .steps-container {
        flex-direction: column;
        align-items: center;
    }
    .step-arrow {
        transform: rotate(90deg);
        margin: 10px 0;
    }
}
`;

const initialJsContent = `
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    animatedElements.forEach(el => {
        observer.observe(el);
    });
});
`;

const initialFiles: FileNode[] = [
  { name: 'index.html', content: initialHtmlContent },
  { 
    name: 'css', 
    children: [{ name: 'style.css', content: initialCssContent }]
  },
  {
    name: 'js',
    children: [{ name: 'script.js', content: initialJsContent }]
  }
];

const initialCommit: Commit = {
  id: '2024-01-01T00:00:00.000Z',
  prompt: initialPrompt,
  files: initialFiles,
  timestamp: new Date('2024-01-01T00:00:00.000Z'),
};
// --- End Initial State ---

export type ActiveView = 'chat' | 'code' | 'preview' | 'history' | 'about';
type NotificationState = {
  message: string;
  type: 'success' | 'error';
} | null;

function App() {
  // State management
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      return 'dark';
    }
    return 'light';
  });

  const [activeView, setActiveView] = useState<ActiveView>('preview'); // Start in preview
  
  const [files, setFiles] = useState<FileNode[]>(initialFiles);
  const [commits, setCommits] = useState<Commit[]>([initialCommit]);
  const [promptHistory, setPromptHistory] = useState<string[]>([initialPrompt]);
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState<NotificationState>(null);
  const [selectedFile, setSelectedFile] = useState<FileNode | null>(initialFiles[0]); // Select index.html

  // Theme handling
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const findInitialFile = (nodes: FileNode[]): FileNode | null => {
    const htmlFile = nodes.find(n => n.name === 'index.html');
    if (htmlFile) return htmlFile;
    if (nodes.length > 0) {
      if(nodes[0].children) return findInitialFile(nodes[0].children);
      return nodes[0];
    }
    return null;
  }

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const showNotification = (message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ message, type });
  };
  
  const handleSendPrompt = async (prompt: string) => {
    setIsLoading(true);
    setPromptHistory(prev => [...prev, prompt]);
    
    try {
      const currentFiles = commits.length > 0 ? commits[0].files : [];
      const newFiles = await generateCode(prompt, currentFiles);
      
      const newCommit: Commit = {
        id: new Date().toISOString(),
        prompt,
        files: newFiles,
        timestamp: new Date(),
      };

      setFiles(newFiles);
      setCommits(prev => [newCommit, ...prev]);
      setSelectedFile(currentSelected => {
        if(currentSelected) {
          // Attempt to re-select the same file path in the new tree
          const path = findFilePath(currentSelected, files);
          if(path) return findFileByPath(newFiles, path);
        }
        return findInitialFile(newFiles);
      })
      showNotification("Website updated successfully!", 'success');
      setActiveView('preview');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      showNotification(errorMessage, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePreviewCommit = (commit: Commit) => {
    setFiles(commit.files);
    setSelectedFile(findInitialFile(commit.files));
    setActiveView('preview');
    showNotification(`Previewing version from: ${commit.timestamp.toLocaleString()}`, 'success');
  };

  const handleRestoreCommit = (commit: Commit) => {
    const restoreCommit: Commit = {
      id: new Date().toISOString(),
      prompt: `Restored from: "${commit.prompt}"`,
      files: commit.files,
      timestamp: new Date()
    };
    setFiles(commit.files);
    setSelectedFile(findInitialFile(commit.files));
    setCommits(prev => [restoreCommit, ...prev]);
    setPromptHistory(prev => [...prev, restoreCommit.prompt]);
    setActiveView('chat');
    showNotification(`Restored version from: ${commit.timestamp.toLocaleString()}`, 'success');
  };
  
  const findFilePath = (fileToFind: FileNode, nodes: FileNode[], currentPath: string[] = []): string[] | null => {
    for (const node of nodes) {
      const newPath = [...currentPath, node.name];
      if (node === fileToFind) {
        return newPath;
      }
      if (node.children) {
        const foundPath = findFilePath(fileToFind, node.children, newPath);
        if (foundPath) return foundPath;
      }
    }
    return null;
  }

  const findFileByPath = (nodes: FileNode[], path: string[]): FileNode | null => {
    if (path.length === 0) return null;
    let currentNodeList: FileNode[] | undefined = nodes;
    let foundNode: FileNode | null = null;

    for(const part of path) {
        if (!currentNodeList) return null;
        const nextNode = currentNodeList.find(n => n.name === part);
        if(!nextNode) return null;
        foundNode = nextNode;
        currentNodeList = nextNode.children;
    }
    return foundNode;
  }

  const handleDownload = async () => {
    if (files.length === 0) {
      showNotification("There are no files to download.", "error");
      return;
    }
    
    const zip = new JSZip();

    function addFilesToZip(folder: JSZip, fileNodes: FileNode[]) {
        fileNodes.forEach(node => {
            if (node.children) {
                const childFolder = folder.folder(node.name);
                if(childFolder) addFilesToZip(childFolder, node.children);
            } else if (typeof node.content === 'string') {
                folder.file(node.name, node.content);
            }
        });
    }

    addFilesToZip(zip, files);

    try {
        const blob = await zip.generateAsync({ type: 'blob' });
        FileSaver.saveAs(blob, 'website.zip');
        showNotification("Project download started!", "success");
    } catch(err) {
        const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred while zipping files.';
        showNotification(errorMessage, "error");
    }
  };
  
  const renderMainContent = () => {
    switch (activeView) {
      case 'chat':
        return <ChatPanel onSend={handleSendPrompt} isLoading={isLoading} history={promptHistory} />;
      case 'preview':
      case 'code':
        return <OutputView files={files} isLoading={isLoading} viewMode={activeView} selectedFile={selectedFile} setSelectedFile={setSelectedFile} />;
      case 'history':
        return <HistoryPanel commits={commits} onPreview={handlePreviewCommit} onRestore={handleRestoreCommit} />;
      case 'about':
        return <AboutPanel />;
      default:
        return <ChatPanel onSend={handleSendPrompt} isLoading={isLoading} history={promptHistory} />;
    }
  };

  return (
    <div className={`flex h-screen font-sans bg-light-bg dark:bg-dark-bg text-light-text-primary dark:text-dark-text-primary`}>
      <Sidebar 
        activeView={activeView} 
        setActiveView={setActiveView} 
        theme={theme}
        toggleTheme={toggleTheme}
        files={files}
        onSelectFile={setSelectedFile}
        selectedFile={selectedFile}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar activeView={activeView} onDownload={handleDownload} canDownload={files.length > 0} />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {renderMainContent()}
        </main>
      </div>
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
    </div>
  );
}

export default App;