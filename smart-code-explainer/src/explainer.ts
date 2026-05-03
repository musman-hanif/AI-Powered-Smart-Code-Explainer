/**
 * Main explainer logic - combines parser and templates
 */

import { CodeParser, ParsedCode } from './parser';
import { ExplanationTemplates } from './templates';

export interface ExplanationResult {
  success: boolean;
  explanation?: string;
  error?: string;
}

export class CodeExplainer {
  private parser: CodeParser;
  private templates: ExplanationTemplates;

  constructor() {
    this.parser = new CodeParser();
    this.templates = new ExplanationTemplates();
  }

  /**
   * Main method to explain code
   */
  explain(code: string, detailLevel: 'simple' | 'detailed' = 'simple'): ExplanationResult {
    try {
      // Validate input
      if (!code || code.trim().length === 0) {
        return {
          success: false,
          error: 'No code provided to explain'
        };
      }

      // Parse the code
      const parsed = this.parser.parse(code);

      if (!parsed) {
        return {
          success: false,
          error: 'Unable to parse the selected code. Please select a complete function, class, or variable declaration.'
        };
      }

      // Generate explanation based on type
      const explanation = this.generateExplanation(parsed, detailLevel);

      return {
        success: true,
        explanation
      };
    } catch (error) {
      return {
        success: false,
        error: `Error explaining code: ${error instanceof Error ? error.message : 'Unknown error'}`
      };
    }
  }

  /**
   * Generate explanation based on parsed code type
   */
  private generateExplanation(parsed: ParsedCode, detailLevel: 'simple' | 'detailed'): string {
    switch (parsed.type) {
      case 'function':
      case 'arrow':
      case 'method':
        return this.templates.generateFunctionExplanation(parsed, detailLevel);
      
      case 'class':
        return this.templates.generateClassExplanation(parsed, detailLevel);
      
      case 'variable':
        return this.templates.generateVariableExplanation(parsed);
      
      default:
        return 'Unable to generate explanation for this code type.';
    }
  }

  /**
   * Quick validation to check if code is explainable
   */
  canExplain(code: string): boolean {
    if (!code || code.trim().length === 0) {
      return false;
    }

    const parsed = this.parser.parse(code);
    return parsed !== null;
  }

  /**
   * Get a preview of what will be explained (just the type and name)
   */
  getPreview(code: string): string {
    const parsed = this.parser.parse(code);
    
    if (!parsed) {
      return 'Unknown code structure';
    }

    switch (parsed.type) {
      case 'function':
      case 'arrow':
      case 'method':
        return `Function: ${parsed.name}`;
      
      case 'class':
        return `Class: ${parsed.name}`;
      
      case 'variable':
        return `Variable: ${parsed.name}`;
      
      default:
        return 'Code structure';
    }
  }
}

// Made with Bob
