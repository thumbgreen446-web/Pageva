// Fix: Correct import according to guidelines
import { GoogleGenAI, Type } from '@google/genai';
import { FileNode } from '../types';

interface ApiFile {
  path: string;
  content: string;
}

// Helper to convert flat API file list to a tree structure
function apiFilesToTree(files: ApiFile[]): FileNode[] {
    const root: { [key: string]: any } = {};

    files.forEach(file => {
        const parts = file.path.split('/').filter(p => p);
        let currentLevel = root;
        parts.forEach((part, index) => {
            if (!currentLevel[part]) {
                currentLevel[part] = {};
            }
            if (index === parts.length - 1) {
                currentLevel[part].__content = file.content;
            }
            currentLevel = currentLevel[part];
        });
    });

    function buildTree(node: { [key: string]: any }): FileNode[] {
        return Object.keys(node).filter(key => key !== '__content').map(key => {
            const fileNode: FileNode = { name: key };
            const children = Object.keys(node[key]).filter(k => k !== '__content');
            
            if (node[key].__content !== undefined) {
                 fileNode.content = node[key].__content;
            }
            if (children.length > 0) {
                fileNode.children = buildTree(node[key]);
            }
            return fileNode;
        });
    }

    return buildTree(root);
}


// Helper to convert tree structure back to flat API file list
function treeToApiFiles(nodes: FileNode[], pathPrefix = ''): ApiFile[] {
    let files: ApiFile[] = [];
    for (const node of nodes) {
        const currentPath = pathPrefix ? `${pathPrefix}/${node.name}` : node.name;
        if (node.children) {
            files = files.concat(treeToApiFiles(node.children, currentPath));
        } else if (typeof node.content === 'string') {
            files.push({ path: currentPath, content: node.content });
        }
    }
    return files;
}
// Fix: Correct initialization according to guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileSystemSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        path: { type: Type.STRING, description: 'The full path of the file, e.g., "index.html" or "src/components/Button.js". Use forward slashes for paths.' },
        content: { type: Type.STRING, description: 'The full source code or content of the file.' },
      },
      required: ['path', 'content'],
    },
};

export async function generateCode(prompt: string, previousFiles?: FileNode[]): Promise<FileNode[]> {
  // Fix: Use correct model name per guidelines
  const model = 'gemini-2.5-flash';
  let fullPrompt = '';

  const systemInstruction = `You are an expert full-stack web developer. Your task is to create or modify a website based on the user's request.
You MUST ALWAYS respond with a JSON array of file objects. Each object must have a "path" (string) and "content" (string) property.
Example: [{"path": "index.html", "content": "<!DOCTYPE html>..."}, {"path": "css/style.css", "content": "body { ... }"}]
All CSS and JavaScript must be in separate files (e.g., css/style.css, js/script.js) and linked correctly from the main index.html file. Do not use inline styles or scripts unless absolutely necessary.
Generate a complete, runnable website. Ensure all file paths in the HTML (like <link href="..."> or <script src="...">) are correct relative to the root.
If the user asks for a feature that implies a backend (like a contact form), create a simple Node.js/Express backend, a package.json, and a README.md with setup instructions.`;

  if (previousFiles && previousFiles.length > 0) {
    const fileListString = treeToApiFiles(previousFiles)
      .map(f => `// File: ${f.path}\n${f.content}`)
      .join('\n\n---\n\n');
      
    fullPrompt = `The user wants to modify their existing website.
    
Current project files:
\`\`\`
${fileListString}
\`\`\`

User's change request: "${prompt}"

Based on this request, generate the complete, updated set of all project files in the specified JSON array format. You must return ALL files, not just the changed ones.`;
  } else {
    fullPrompt = `The user wants a new website.
    
User's request: "${prompt}"

Based on this request, generate the complete file structure for the new website in the specified JSON array format. Create at least an index.html, a CSS file in a 'css' folder, and a JavaScript file in a 'js' folder.`;
  }

  try {
    // Fix: Use correct API call structure per guidelines
    const response = await ai.models.generateContent({
      model,
      contents: fullPrompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: fileSystemSchema,
      }
    });

    // Fix: Correctly access text output and parse JSON
    const jsonText = response.text.trim();
    // The model sometimes wraps the JSON in markdown, so we strip it.
    const parsableText = jsonText.replace(/^```(json)?\s*|```\s*$/g, '');

    const generatedFiles = JSON.parse(parsableText) as ApiFile[];
    if(!Array.isArray(generatedFiles)) {
        throw new Error("Model returned an invalid format. Expected an array of files.");
    }
    return apiFilesToTree(generatedFiles);
  } catch (error) {
    console.error("Error generating code:", error);
    throw new Error("Failed to generate code from the model. The response may not be valid JSON.");
  }
}