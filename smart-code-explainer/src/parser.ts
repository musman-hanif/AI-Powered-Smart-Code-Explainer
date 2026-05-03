/**
 * Simple code parser for JavaScript/TypeScript
 * Uses regex patterns to extract code structure
 */

export interface ParsedFunction {
  type: 'function' | 'arrow' | 'method';
  name: string;
  parameters: Parameter[];
  returnType?: string;
  body: string;
  isAsync: boolean;
}

export interface Parameter {
  name: string;
  type?: string;
  defaultValue?: string;
  isOptional: boolean;
}

export interface ParsedClass {
  type: 'class';
  name: string;
  methods: string[];
  properties: string[];
  extends?: string;
}

export interface ParsedVariable {
  type: 'variable';
  name: string;
  varType: 'const' | 'let' | 'var';
  value?: string;
}

export type ParsedCode = ParsedFunction | ParsedClass | ParsedVariable;

export class CodeParser {
  /**
   * Main parse method - determines code type and parses accordingly
   */
  parse(code: string): ParsedCode | null {
    const trimmedCode = code.trim();

    // Try to parse as function
    if (this.isFunctionCode(trimmedCode)) {
      return this.parseFunction(trimmedCode);
    }

    // Try to parse as class
    if (this.isClassCode(trimmedCode)) {
      return this.parseClass(trimmedCode);
    }

    // Try to parse as variable
    if (this.isVariableCode(trimmedCode)) {
      return this.parseVariable(trimmedCode);
    }

    return null;
  }

  private isFunctionCode(code: string): boolean {
    return /^(async\s+)?(function\s+\w+|const\s+\w+\s*=\s*(async\s+)?\(|(\w+)\s*\()/m.test(code);
  }

  private isClassCode(code: string): boolean {
    return /^class\s+\w+/.test(code);
  }

  private isVariableCode(code: string): boolean {
    return /^(const|let|var)\s+\w+/.test(code);
  }

  /**
   * Parse function declaration
   */
  private parseFunction(code: string): ParsedFunction {
    const isAsync = /^async\s+/.test(code);
    
    // Extract function name
    let name = 'anonymous';
    const functionNameMatch = code.match(/function\s+(\w+)/);
    const arrowNameMatch = code.match(/(?:const|let|var)\s+(\w+)\s*=/);
    const methodNameMatch = code.match(/^(\w+)\s*\(/);

    if (functionNameMatch) {
      name = functionNameMatch[1];
    } else if (arrowNameMatch) {
      name = arrowNameMatch[1];
    } else if (methodNameMatch) {
      name = methodNameMatch[1];
    }

    // Extract parameters
    const parameters = this.extractParameters(code);

    // Extract return type (TypeScript)
    const returnTypeMatch = code.match(/\):\s*([^{]+)\s*{/);
    const returnType = returnTypeMatch ? returnTypeMatch[1].trim() : undefined;

    // Extract body
    const bodyMatch = code.match(/{([\s\S]*)}/);
    const body = bodyMatch ? bodyMatch[1].trim() : '';

    // Determine function type
    let type: 'function' | 'arrow' | 'method' = 'function';
    if (code.includes('=>')) {
      type = 'arrow';
    } else if (!code.includes('function')) {
      type = 'method';
    }

    return {
      type,
      name,
      parameters,
      returnType,
      body,
      isAsync
    };
  }

  /**
   * Extract function parameters
   */
  private extractParameters(code: string): Parameter[] {
    const paramMatch = code.match(/\(([^)]*)\)/);
    if (!paramMatch || !paramMatch[1].trim()) {
      return [];
    }

    const paramString = paramMatch[1];
    const params = paramString.split(',').map(p => p.trim());

    return params.map(param => {
      const isOptional = param.includes('?');
      const hasDefault = param.includes('=');

      // Extract name
      let name = param.split(/[?:=]/)[0].trim();
      
      // Extract type (TypeScript)
      let type: string | undefined;
      const typeMatch = param.match(/:\s*([^=]+)/);
      if (typeMatch) {
        type = typeMatch[1].trim();
      }

      // Extract default value
      let defaultValue: string | undefined;
      const defaultMatch = param.match(/=\s*(.+)/);
      if (defaultMatch) {
        defaultValue = defaultMatch[1].trim();
      }

      return {
        name,
        type,
        defaultValue,
        isOptional: isOptional || hasDefault
      };
    });
  }

  /**
   * Parse class declaration
   */
  private parseClass(code: string): ParsedClass {
    // Extract class name
    const nameMatch = code.match(/class\s+(\w+)/);
    const name = nameMatch ? nameMatch[1] : 'UnknownClass';

    // Extract extends
    const extendsMatch = code.match(/extends\s+(\w+)/);
    const extendsClass = extendsMatch ? extendsMatch[1] : undefined;

    // Extract methods
    const methodMatches = code.matchAll(/(\w+)\s*\([^)]*\)\s*{/g);
    const methods = Array.from(methodMatches).map(m => m[1]);

    // Extract properties
    const propertyMatches = code.matchAll(/(?:public|private|protected)?\s*(\w+)(?:\?)?:\s*[^;]+;/g);
    const properties = Array.from(propertyMatches).map(m => m[1]);

    return {
      type: 'class',
      name,
      methods,
      properties,
      extends: extendsClass
    };
  }

  /**
   * Parse variable declaration
   */
  private parseVariable(code: string): ParsedVariable {
    const match = code.match(/^(const|let|var)\s+(\w+)(?:\s*=\s*(.+))?/);
    
    if (!match) {
      return {
        type: 'variable',
        name: 'unknown',
        varType: 'const'
      };
    }

    return {
      type: 'variable',
      name: match[2],
      varType: match[1] as 'const' | 'let' | 'var',
      value: match[3]?.trim()
    };
  }
}

// Made with Bob
