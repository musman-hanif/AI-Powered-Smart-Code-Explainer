/**
 * Main extension entry point
 */

import * as vscode from 'vscode';
import { CodeExplainer } from './explainer';
import { ExplanationPanel } from './panel';

let explainer: CodeExplainer;

/**
 * Extension activation
 */
export function activate(context: vscode.ExtensionContext) {
  console.log('Smart Code Explainer is now active!');

  // Initialize the explainer
  explainer = new CodeExplainer();

  // Register the explain command
  const explainCommand = vscode.commands.registerCommand(
    'smartCodeExplainer.explain',
    () => handleExplainCommand(context)
  );

  context.subscriptions.push(explainCommand);
}

/**
 * Handle the explain command
 */
async function handleExplainCommand(context: vscode.ExtensionContext) {
  try {
    // Get the active text editor
    const editor = vscode.window.activeTextEditor;
    
    if (!editor) {
      vscode.window.showErrorMessage('No active editor found. Please open a file first.');
      return;
    }

    // Get the selected text
    const selection = editor.selection;
    const selectedText = editor.document.getText(selection);

    if (!selectedText || selectedText.trim().length === 0) {
      vscode.window.showWarningMessage('Please select some code to explain.');
      return;
    }

    // Show progress indicator
    await vscode.window.withProgress(
      {
        location: vscode.ProgressLocation.Notification,
        title: 'Explaining code...',
        cancellable: false
      },
      async () => {
        // Get configuration
        const config = vscode.workspace.getConfiguration('smartCodeExplainer');
        const detailLevel = config.get<'simple' | 'detailed'>('detailLevel', 'simple');

        // Explain the code
        const result = explainer.explain(selectedText, detailLevel);

        // Create or show the panel
        const panel = ExplanationPanel.createOrShow(context.extensionUri);

        if (result.success && result.explanation) {
          // Show the explanation
          panel.updateExplanation(result.explanation, selectedText);
        } else {
          // Show error
          panel.showError(result.error || 'Unknown error occurred');
          vscode.window.showErrorMessage(result.error || 'Failed to explain code');
        }
      }
    );
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    vscode.window.showErrorMessage(`Error: ${errorMessage}`);
    console.error('Smart Code Explainer error:', error);
  }
}

/**
 * Extension deactivation
 */
export function deactivate() {
  console.log('Smart Code Explainer is now deactivated');
}

// Made with Bob
