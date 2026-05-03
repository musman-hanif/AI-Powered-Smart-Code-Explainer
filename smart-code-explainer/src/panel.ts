/**
 * Webview panel for displaying code explanations
 */

import * as vscode from 'vscode';

export class ExplanationPanel {
  private static currentPanel: ExplanationPanel | undefined;
  private readonly panel: vscode.WebviewPanel;
  private disposables: vscode.Disposable[] = [];

  private constructor(panel: vscode.WebviewPanel) {
    this.panel = panel;

    // Handle panel disposal
    this.panel.onDidDispose(() => this.dispose(), null, this.disposables);
  }

  /**
   * Create or show the explanation panel
   */
  public static createOrShow(extensionUri: vscode.Uri): ExplanationPanel {
    const column = vscode.ViewColumn.Two;

    // If panel already exists, show it
    if (ExplanationPanel.currentPanel) {
      ExplanationPanel.currentPanel.panel.reveal(column);
      return ExplanationPanel.currentPanel;
    }

    // Create new panel
    const panel = vscode.window.createWebviewPanel(
      'codeExplanation',
      'Code Explanation',
      column,
      {
        enableScripts: true,
        retainContextWhenHidden: true,
        localResourceRoots: [extensionUri]
      }
    );

    ExplanationPanel.currentPanel = new ExplanationPanel(panel);
    return ExplanationPanel.currentPanel;
  }

  /**
   * Update the panel with new explanation
   */
  public updateExplanation(explanation: string, codePreview?: string) {
    this.panel.webview.html = this.getWebviewContent(explanation, codePreview);
  }

  /**
   * Show error message in panel
   */
  public showError(error: string) {
    this.panel.webview.html = this.getErrorContent(error);
  }

  /**
   * Dispose of the panel
   */
  public dispose() {
    ExplanationPanel.currentPanel = undefined;

    this.panel.dispose();

    while (this.disposables.length) {
      const disposable = this.disposables.pop();
      if (disposable) {
        disposable.dispose();
      }
    }
  }

  /**
   * Generate HTML content for the webview
   */
  private getWebviewContent(explanation: string, codePreview?: string): string {
    // Convert markdown-style explanation to HTML
    const htmlExplanation = this.markdownToHtml(explanation);

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Code Explanation</title>
  <style>
    body {
      font-family: var(--vscode-font-family);
      font-size: var(--vscode-font-size);
      color: var(--vscode-foreground);
      background-color: var(--vscode-editor-background);
      padding: 20px;
      line-height: 1.6;
    }
    
    h1, h2, h3 {
      color: var(--vscode-editor-foreground);
      border-bottom: 1px solid var(--vscode-panel-border);
      padding-bottom: 8px;
      margin-top: 24px;
      margin-bottom: 16px;
    }
    
    h2 {
      font-size: 1.5em;
    }
    
    code {
      background-color: var(--vscode-textCodeBlock-background);
      color: var(--vscode-textPreformat-foreground);
      padding: 2px 6px;
      border-radius: 3px;
      font-family: var(--vscode-editor-font-family);
      font-size: 0.9em;
    }
    
    pre {
      background-color: var(--vscode-textCodeBlock-background);
      padding: 12px;
      border-radius: 4px;
      overflow-x: auto;
      border: 1px solid var(--vscode-panel-border);
    }
    
    pre code {
      background-color: transparent;
      padding: 0;
    }
    
    ul, ol {
      padding-left: 24px;
      margin: 12px 0;
    }
    
    li {
      margin: 6px 0;
    }
    
    strong {
      color: var(--vscode-editor-foreground);
      font-weight: 600;
    }
    
    .code-preview {
      background-color: var(--vscode-textCodeBlock-background);
      padding: 16px;
      border-radius: 4px;
      margin-bottom: 24px;
      border-left: 4px solid var(--vscode-focusBorder);
    }
    
    .code-preview-title {
      font-weight: 600;
      margin-bottom: 8px;
      color: var(--vscode-focusBorder);
    }
    
    .explanation-content {
      margin-top: 20px;
    }
    
    .footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid var(--vscode-panel-border);
      font-size: 0.9em;
      color: var(--vscode-descriptionForeground);
      text-align: center;
    }
  </style>
</head>
<body>
  ${codePreview ? `
    <div class="code-preview">
      <div class="code-preview-title">📝 Selected Code:</div>
      <pre><code>${this.escapeHtml(codePreview)}</code></pre>
    </div>
  ` : ''}
  
  <div class="explanation-content">
    ${htmlExplanation}
  </div>
  
  <div class="footer">
    💡 Smart Code Explainer - Making code easier to understand
  </div>
</body>
</html>`;
  }

  /**
   * Generate error content
   */
  private getErrorContent(error: string): string {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Error</title>
  <style>
    body {
      font-family: var(--vscode-font-family);
      color: var(--vscode-foreground);
      background-color: var(--vscode-editor-background);
      padding: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
    }
    
    .error-container {
      background-color: var(--vscode-inputValidation-errorBackground);
      border: 1px solid var(--vscode-inputValidation-errorBorder);
      border-radius: 4px;
      padding: 24px;
      max-width: 600px;
    }
    
    .error-icon {
      font-size: 48px;
      margin-bottom: 16px;
    }
    
    .error-title {
      font-size: 1.5em;
      font-weight: 600;
      margin-bottom: 12px;
      color: var(--vscode-errorForeground);
    }
    
    .error-message {
      line-height: 1.6;
    }
  </style>
</head>
<body>
  <div class="error-container">
    <div class="error-icon">⚠️</div>
    <div class="error-title">Unable to Explain Code</div>
    <div class="error-message">${this.escapeHtml(error)}</div>
  </div>
</body>
</html>`;
  }

  /**
   * Convert simple markdown to HTML
   */
  private markdownToHtml(markdown: string): string {
    let html = markdown;

    // Headers
    html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
    html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');

    // Bold
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

    // Lists
    html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
    html = html.replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>');

    // Wrap consecutive list items in ul/ol
    html = html.replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>');

    // Line breaks
    html = html.replace(/\n\n/g, '<br><br>');
    html = html.replace(/\n/g, '<br>');

    return html;
  }

  /**
   * Escape HTML special characters
   */
  private escapeHtml(text: string): string {
    const map: { [key: string]: string } = {
      '&': '&',
      '<': '<',
      '>': '>',
      '"': '"',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
  }
}

// Made with Bob
