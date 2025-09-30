export interface FileNode {
  name: string;
  content?: string;
  children?: FileNode[];
}

export interface Commit {
  id: string;
  prompt: string;
  files: FileNode[];
  timestamp: Date;
}
