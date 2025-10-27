#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool,
} from '@modelcontextprotocol/sdk/types.js';
import { spawn } from 'child_process';
import { promises as fs } from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

interface BeamerDocument {
  documentClass: 'beamer' | 'beamerposter';
  theme?: string;
  colorTheme?: string;
  title?: string;
  author?: string;
  date?: string;
  institute?: string;
  content: string[];
  preamble?: string[];
}

class BeamerMCPServer {
  private server: Server;
  private documents: Map<string, BeamerDocument>;
  private outputDir: string;

  constructor() {
    this.server = new Server(
      {
        name: 'beamer-mcp-server',
        version: '1.0.0',
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.documents = new Map();
    this.outputDir = process.env.BEAMER_OUTPUT_DIR || process.cwd();

    this.setupHandlers();
  }

  private setupHandlers(): void {
    this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: this.getTools(),
    }));

    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      try {
        switch (name) {
          case 'create_presentation':
            return await this.createPresentation(args);
          case 'create_poster':
            return await this.createPoster(args);
          case 'add_slide':
            return await this.addSlide(args);
          case 'add_section':
            return await this.addSection(args);
          case 'add_frame':
            return await this.addFrame(args);
          case 'compile_latex':
            return await this.compileLatex(args);
          case 'save_document':
            return await this.saveDocument(args);
          case 'list_themes':
            return await this.listThemes();
          case 'add_image':
            return await this.addImage(args);
          case 'add_columns':
            return await this.addColumns(args);
          default:
            throw new Error(`Unknown tool: ${name}`);
        }
      } catch (error) {
        return {
          content: [
            {
              type: 'text',
              text: `Error: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
        };
      }
    });
  }

  private getTools(): Tool[] {
    return [
      {
        name: 'create_presentation',
        description: 'Create a new Beamer presentation document with specified theme and metadata',
        inputSchema: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              description: 'Unique identifier for this presentation',
            },
            title: {
              type: 'string',
              description: 'Presentation title',
            },
            author: {
              type: 'string',
              description: 'Author name',
            },
            date: {
              type: 'string',
              description: 'Date (default: \\today)',
            },
            institute: {
              type: 'string',
              description: 'Institution name',
            },
            theme: {
              type: 'string',
              description: 'Beamer theme (e.g., Madrid, Berlin, Copenhagen)',
              default: 'Madrid',
            },
            colorTheme: {
              type: 'string',
              description: 'Color theme (e.g., default, beaver, dolphin)',
            },
          },
          required: ['id', 'title'],
        },
      },
      {
        name: 'create_poster',
        description: 'Create a new Beamer poster document',
        inputSchema: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              description: 'Unique identifier for this poster',
            },
            title: {
              type: 'string',
              description: 'Poster title',
            },
            author: {
              type: 'string',
              description: 'Author name',
            },
            institute: {
              type: 'string',
              description: 'Institution name',
            },
            size: {
              type: 'string',
              description: 'Poster size (e.g., a0paper, a1paper)',
              default: 'a0paper',
            },
            orientation: {
              type: 'string',
              description: 'Orientation: portrait or landscape',
              default: 'portrait',
            },
          },
          required: ['id', 'title'],
        },
      },
      {
        name: 'add_slide',
        description: 'Add a simple slide with title and content to the presentation',
        inputSchema: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              description: 'Document identifier',
            },
            title: {
              type: 'string',
              description: 'Slide title',
            },
            content: {
              type: 'string',
              description: 'Slide content (LaTeX markup)',
            },
          },
          required: ['id', 'title', 'content'],
        },
      },
      {
        name: 'add_section',
        description: 'Add a section divider to the presentation',
        inputSchema: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              description: 'Document identifier',
            },
            title: {
              type: 'string',
              description: 'Section title',
            },
          },
          required: ['id', 'title'],
        },
      },
      {
        name: 'add_frame',
        description: 'Add a custom frame with full LaTeX control',
        inputSchema: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              description: 'Document identifier',
            },
            content: {
              type: 'string',
              description: 'Full frame content in LaTeX',
            },
          },
          required: ['id', 'content'],
        },
      },
      {
        name: 'add_columns',
        description: 'Add a slide with multiple columns',
        inputSchema: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              description: 'Document identifier',
            },
            title: {
              type: 'string',
              description: 'Slide title',
            },
            columns: {
              type: 'array',
              description: 'Array of column definitions',
              items: {
                type: 'object',
                properties: {
                  width: {
                    type: 'string',
                    description: 'Column width (e.g., 0.5\\textwidth)',
                  },
                  content: {
                    type: 'string',
                    description: 'Column content',
                  },
                },
              },
            },
          },
          required: ['id', 'title', 'columns'],
        },
      },
      {
        name: 'add_image',
        description: 'Add a slide with an image',
        inputSchema: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              description: 'Document identifier',
            },
            title: {
              type: 'string',
              description: 'Slide title',
            },
            imagePath: {
              type: 'string',
              description: 'Path to the image file',
            },
            width: {
              type: 'string',
              description: 'Image width (e.g., 0.8\\textwidth)',
              default: '0.8\\textwidth',
            },
            caption: {
              type: 'string',
              description: 'Image caption (optional)',
            },
          },
          required: ['id', 'title', 'imagePath'],
        },
      },
      {
        name: 'save_document',
        description: 'Save the document to a .tex file',
        inputSchema: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              description: 'Document identifier',
            },
            filename: {
              type: 'string',
              description: 'Output filename (without extension)',
            },
          },
          required: ['id', 'filename'],
        },
      },
      {
        name: 'compile_latex',
        description: 'Compile the LaTeX document to PDF using pdflatex',
        inputSchema: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              description: 'Document identifier',
            },
            filename: {
              type: 'string',
              description: 'Filename to compile (without extension)',
            },
          },
          required: ['id', 'filename'],
        },
      },
      {
        name: 'list_themes',
        description: 'List available Beamer themes and color themes',
        inputSchema: {
          type: 'object',
          properties: {},
        },
      },
    ];
  }

  private async createPresentation(args: any) {
    const { id, title, author, date, institute, theme, colorTheme } = args;

    const doc: BeamerDocument = {
      documentClass: 'beamer',
      theme: theme || 'Madrid',
      colorTheme,
      title,
      author,
      date: date || '\\today',
      institute,
      content: [],
      preamble: [],
    };

    this.documents.set(id, doc);

    return {
      content: [
        {
          type: 'text',
          text: `Created presentation "${title}" with ID: ${id}\nTheme: ${doc.theme}${colorTheme ? `\nColor Theme: ${colorTheme}` : ''}`,
        },
      ],
    };
  }

  private async createPoster(args: any) {
    const { id, title, author, institute, size, orientation } = args;

    const doc: BeamerDocument = {
      documentClass: 'beamerposter',
      title,
      author,
      institute,
      content: [],
      preamble: [
        `\\usepackage[size=${size || 'a0paper'},orientation=${orientation || 'portrait'},scale=1.4]{beamerposter}`,
      ],
    };

    this.documents.set(id, doc);

    return {
      content: [
        {
          type: 'text',
          text: `Created poster "${title}" with ID: ${id}\nSize: ${size || 'a0paper'}, Orientation: ${orientation || 'portrait'}`,
        },
      ],
    };
  }

  private async addSlide(args: any) {
    const { id, title, content } = args;
    const doc = this.documents.get(id);

    if (!doc) {
      throw new Error(`Document with ID ${id} not found`);
    }

    const frame = `
\\begin{frame}{${title}}
${content}
\\end{frame}
`;

    doc.content.push(frame);

    return {
      content: [
        {
          type: 'text',
          text: `Added slide "${title}" to document ${id}`,
        },
      ],
    };
  }

  private async addSection(args: any) {
    const { id, title } = args;
    const doc = this.documents.get(id);

    if (!doc) {
      throw new Error(`Document with ID ${id} not found`);
    }

    doc.content.push(`\\section{${title}}\n`);

    return {
      content: [
        {
          type: 'text',
          text: `Added section "${title}" to document ${id}`,
        },
      ],
    };
  }

  private async addFrame(args: any) {
    const { id, content } = args;
    const doc = this.documents.get(id);

    if (!doc) {
      throw new Error(`Document with ID ${id} not found`);
    }

    doc.content.push(content);

    return {
      content: [
        {
          type: 'text',
          text: `Added custom frame to document ${id}`,
        },
      ],
    };
  }

  private async addColumns(args: any) {
    const { id, title, columns } = args;
    const doc = this.documents.get(id);

    if (!doc) {
      throw new Error(`Document with ID ${id} not found`);
    }

    let frame = `\\begin{frame}{${title}}\n\\begin{columns}\n`;

    for (const col of columns) {
      frame += `  \\begin{column}{${col.width}}\n`;
      frame += `    ${col.content}\n`;
      frame += `  \\end{column}\n`;
    }

    frame += `\\end{columns}\n\\end{frame}\n`;

    doc.content.push(frame);

    return {
      content: [
        {
          type: 'text',
          text: `Added ${columns.length}-column slide "${title}" to document ${id}`,
        },
      ],
    };
  }

  private async addImage(args: any) {
    const { id, title, imagePath, width, caption } = args;
    const doc = this.documents.get(id);

    if (!doc) {
      throw new Error(`Document with ID ${id} not found`);
    }

    let frame = `\\begin{frame}{${title}}\n`;
    frame += `  \\begin{center}\n`;
    frame += `    \\includegraphics[width=${width || '0.8\\textwidth'}]{${imagePath}}\n`;
    if (caption) {
      frame += `    \\\\\n    ${caption}\n`;
    }
    frame += `  \\end{center}\n`;
    frame += `\\end{frame}\n`;

    doc.content.push(frame);

    return {
      content: [
        {
          type: 'text',
          text: `Added image slide "${title}" to document ${id}`,
        },
      ],
    };
  }

  private async saveDocument(args: any) {
    const { id, filename } = args;
    const doc = this.documents.get(id);

    if (!doc) {
      throw new Error(`Document with ID ${id} not found`);
    }

    const latex = this.generateLatex(doc);
    const filepath = path.join(this.outputDir, `${filename}.tex`);

    await fs.writeFile(filepath, latex, 'utf-8');

    return {
      content: [
        {
          type: 'text',
          text: `Document saved to: ${filepath}`,
        },
      ],
    };
  }

  private generateLatex(doc: BeamerDocument): string {
    let latex = '';

    if (doc.documentClass === 'beamer') {
      latex += `\\documentclass{beamer}\n`;
      if (doc.theme) {
        latex += `\\usetheme{${doc.theme}}\n`;
      }
      if (doc.colorTheme) {
        latex += `\\usecolortheme{${doc.colorTheme}}\n`;
      }
    } else if (doc.documentClass === 'beamerposter') {
      latex += `\\documentclass[final]{beamer}\n`;
      latex += `\\usepackage{beamerposter}\n`;
    }

    latex += `\\usepackage{graphicx}\n`;
    latex += `\\usepackage{tikz}\n`;
    latex += `\\usepackage{amsmath}\n`;
    latex += `\\usepackage{amssymb}\n`;

    if (doc.preamble) {
      latex += doc.preamble.join('\n') + '\n';
    }

    if (doc.title) {
      latex += `\\title{${doc.title}}\n`;
    }
    if (doc.author) {
      latex += `\\author{${doc.author}}\n`;
    }
    if (doc.date) {
      latex += `\\date{${doc.date}}\n`;
    }
    if (doc.institute) {
      latex += `\\institute{${doc.institute}}\n`;
    }

    latex += `\n\\begin{document}\n\n`;

    if (doc.documentClass === 'beamer') {
      latex += `\\frame{\\titlepage}\n\n`;
    }

    latex += doc.content.join('\n');

    latex += `\n\\end{document}\n`;

    return latex;
  }

  private async compileLatex(args: any) {
    const { id, filename } = args;
    const doc = this.documents.get(id);

    if (!doc) {
      throw new Error(`Document with ID ${id} not found`);
    }

    const texFile = path.join(this.outputDir, `${filename}.tex`);

    // Check if .tex file exists
    try {
      await fs.access(texFile);
    } catch {
      // If file doesn't exist, save it first
      await this.saveDocument({ id, filename });
    }

    return new Promise((resolve) => {
      const pdflatex = spawn('pdflatex', ['-interaction=nonstopmode', `${filename}.tex`], {
        cwd: this.outputDir,
      });

      let output = '';
      let errorOutput = '';

      pdflatex.stdout.on('data', (data) => {
        output += data.toString();
      });

      pdflatex.stderr.on('data', (data) => {
        errorOutput += data.toString();
      });

      pdflatex.on('close', (code) => {
        if (code === 0) {
          resolve({
            content: [
              {
                type: 'text',
                text: `Successfully compiled ${filename}.tex to PDF\nOutput: ${path.join(this.outputDir, filename + '.pdf')}`,
              },
            ],
          });
        } else {
          resolve({
            content: [
              {
                type: 'text',
                text: `Compilation failed with code ${code}\nError: ${errorOutput}\n\nNote: Make sure pdflatex is installed on your system.`,
              },
            ],
          });
        }
      });
    });
  }

  private async listThemes() {
    const themes = {
      presentations: [
        'Madrid',
        'Berlin',
        'Copenhagen',
        'Darmstadt',
        'Frankfurt',
        'Hannover',
        'Ilmenau',
        'Luebeck',
        'Malmoe',
        'Marburg',
        'Montpellier',
        'PaloAlto',
        'Pittsburgh',
        'Rochester',
        'Singapore',
        'Szeged',
        'Warsaw',
        'Antibes',
        'Bergen',
        'Berkeley',
        'Boadilla',
        'CambridgeUS',
        'Dresden',
        'Goettingen',
        'JuanLesPins',
      ],
      colorThemes: [
        'default',
        'albatross',
        'beaver',
        'beetle',
        'crane',
        'dolphin',
        'dove',
        'fly',
        'lily',
        'orchid',
        'rose',
        'seagull',
        'seahorse',
        'whale',
        'wolverine',
      ],
    };

    return {
      content: [
        {
          type: 'text',
          text: `Available Beamer Themes:\n${themes.presentations.join(', ')}\n\nAvailable Color Themes:\n${themes.colorThemes.join(', ')}`,
        },
      ],
    };
  }

  async run(): Promise<void> {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('Beamer MCP Server running on stdio');
  }
}

const server = new BeamerMCPServer();
server.run().catch(console.error);
