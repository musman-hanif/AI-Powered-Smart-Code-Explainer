/**
 * Templates for generating code explanations
 */

import { ParsedFunction, ParsedClass, ParsedVariable, Parameter } from './parser';

export class ExplanationTemplates {
  /**
   * Generate explanation for a function
   */
  generateFunctionExplanation(func: ParsedFunction, detailLevel: 'simple' | 'detailed' = 'simple'): string {
    const lines: string[] = [];

    // Header
    lines.push(`## ${func.type === 'arrow' ? 'Arrow Function' : 'Function'}: ${func.name}`);
    lines.push('');

    // Purpose (inferred from name and body)
    const purpose = this.inferPurpose(func);
    lines.push(`**Purpose**: ${purpose}`);
    lines.push('');

    // Parameters
    if (func.parameters.length > 0) {
      lines.push('**Parameters**:');
      func.parameters.forEach(param => {
        const paramDesc = this.describeParameter(param);
        lines.push(`- \`${param.name}\`${param.type ? ` (${param.type})` : ''}: ${paramDesc}`);
      });
      lines.push('');
    } else {
      lines.push('**Parameters**: None');
      lines.push('');
    }

    // Return value
    const returnInfo = this.inferReturnValue(func);
    lines.push(`**Returns**: ${returnInfo}`);
    lines.push('');

    // Async indicator
    if (func.isAsync) {
      lines.push('**Note**: This is an async function that returns a Promise');
      lines.push('');
    }

    // Logic flow (detailed level)
    if (detailLevel === 'detailed') {
      const steps = this.extractLogicSteps(func.body);
      if (steps.length > 0) {
        lines.push('**How it works**:');
        steps.forEach((step, index) => {
          lines.push(`${index + 1}. ${step}`);
        });
        lines.push('');
      }
    }

    // Complexity indicator
    const complexity = this.estimateComplexity(func.body);
    lines.push(`**Complexity**: ${complexity}`);

    return lines.join('\n');
  }

  /**
   * Generate explanation for a class
   */
  generateClassExplanation(cls: ParsedClass, detailLevel: 'simple' | 'detailed' = 'simple'): string {
    const lines: string[] = [];

    lines.push(`## Class: ${cls.name}`);
    lines.push('');

    if (cls.extends) {
      lines.push(`**Extends**: ${cls.extends}`);
      lines.push('');
    }

    lines.push(`**Purpose**: A class that ${this.inferClassPurpose(cls.name)}`);
    lines.push('');

    if (cls.properties.length > 0) {
      lines.push('**Properties**:');
      cls.properties.forEach(prop => {
        lines.push(`- \`${prop}\``);
      });
      lines.push('');
    }

    if (cls.methods.length > 0) {
      lines.push('**Methods**:');
      cls.methods.forEach(method => {
        lines.push(`- \`${method}()\`: ${this.inferMethodPurpose(method)}`);
      });
      lines.push('');
    }

    return lines.join('\n');
  }

  /**
   * Generate explanation for a variable
   */
  generateVariableExplanation(variable: ParsedVariable): string {
    const lines: string[] = [];

    lines.push(`## Variable: ${variable.name}`);
    lines.push('');

    lines.push(`**Declaration**: \`${variable.varType}\``);
    lines.push('');

    if (variable.value) {
      const valueType = this.inferValueType(variable.value);
      lines.push(`**Value**: ${valueType}`);
      lines.push('');
    }

    const mutability = variable.varType === 'const' ? 'immutable (cannot be reassigned)' : 'mutable (can be reassigned)';
    lines.push(`**Mutability**: This variable is ${mutability}`);

    return lines.join('\n');
  }

  /**
   * Infer the purpose of a function from its name and body
   */
  private inferPurpose(func: ParsedFunction): string {
    const name = func.name.toLowerCase();

    // Common patterns
    if (name.startsWith('get')) {
      return `Retrieves or returns ${this.humanizeName(name.substring(3))}`;
    }
    if (name.startsWith('set')) {
      return `Sets or updates ${this.humanizeName(name.substring(3))}`;
    }
    if (name.startsWith('calculate')) {
      return `Calculates ${this.humanizeName(name.substring(9))}`;
    }
    if (name.startsWith('create')) {
      return `Creates a new ${this.humanizeName(name.substring(6))}`;
    }
    if (name.startsWith('delete') || name.startsWith('remove')) {
      return `Deletes or removes ${this.humanizeName(name.substring(6))}`;
    }
    if (name.startsWith('update')) {
      return `Updates ${this.humanizeName(name.substring(6))}`;
    }
    if (name.startsWith('is') || name.startsWith('has')) {
      return `Checks if ${this.humanizeName(name.substring(2))}`;
    }
    if (name.startsWith('validate')) {
      return `Validates ${this.humanizeName(name.substring(8))}`;
    }
    if (name.startsWith('handle')) {
      return `Handles ${this.humanizeName(name.substring(6))}`;
    }

    // Default
    return `Performs operations related to ${this.humanizeName(name)}`;
  }

  /**
   * Describe a parameter based on its name and type
   */
  private describeParameter(param: Parameter): string {
    const name = param.name.toLowerCase();
    
    if (param.defaultValue) {
      return `${this.humanizeName(name)} (optional, default: ${param.defaultValue})`;
    }
    if (param.isOptional) {
      return `${this.humanizeName(name)} (optional)`;
    }

    // Infer from name
    if (name.includes('id')) {
      return 'Unique identifier';
    }
    if (name.includes('name')) {
      return 'Name or label';
    }
    if (name.includes('count') || name.includes('num')) {
      return 'Numeric value or count';
    }
    if (name.includes('list') || name.includes('array') || name.includes('items')) {
      return 'Array or list of items';
    }
    if (name.includes('callback') || name.includes('handler')) {
      return 'Callback function';
    }
    if (name.includes('config') || name.includes('options')) {
      return 'Configuration object';
    }

    return this.humanizeName(name);
  }

  /**
   * Infer return value from function body
   */
  private inferReturnValue(func: ParsedFunction): string {
    if (func.returnType) {
      return func.returnType;
    }

    const body = func.body.toLowerCase();

    if (body.includes('return true') || body.includes('return false')) {
      return 'Boolean value';
    }
    if (body.includes('return null')) {
      return 'Null or the result';
    }
    if (body.includes('return []') || body.includes('return [')) {
      return 'Array';
    }
    if (body.includes('return {}') || body.includes('return {')) {
      return 'Object';
    }
    if (body.includes('return')) {
      return 'Computed result';
    }

    return 'No explicit return value (undefined)';
  }

  /**
   * Extract logic steps from function body
   */
  private extractLogicSteps(body: string): string[] {
    const steps: string[] = [];
    const lines = body.split('\n').map(l => l.trim()).filter(l => l.length > 0);

    for (const line of lines) {
      if (line.startsWith('//')) {
        // Use comments as steps
        steps.push(line.substring(2).trim());
      } else if (line.includes('if')) {
        steps.push('Checks a condition');
      } else if (line.includes('for') || line.includes('while')) {
        steps.push('Iterates through items');
      } else if (line.includes('return')) {
        steps.push('Returns the result');
      } else if (line.includes('=') && !line.includes('==')) {
        steps.push('Assigns or calculates a value');
      }
    }

    // Limit to 5 steps for simplicity
    return steps.slice(0, 5);
  }

  /**
   * Estimate code complexity
   */
  private estimateComplexity(body: string): string {
    const lines = body.split('\n').length;
    const conditions = (body.match(/if|switch|case/g) || []).length;
    const loops = (body.match(/for|while|forEach|map|filter|reduce/g) || []).length;

    const score = lines + (conditions * 2) + (loops * 3);

    if (score < 10) return 'Low (simple logic)';
    if (score < 30) return 'Medium (moderate logic)';
    return 'High (complex logic)';
  }

  /**
   * Infer class purpose from name
   */
  private inferClassPurpose(name: string): string {
    const lower = name.toLowerCase();
    
    if (lower.includes('service')) {
      return 'provides services or business logic';
    }
    if (lower.includes('controller')) {
      return 'handles requests and coordinates operations';
    }
    if (lower.includes('model')) {
      return 'represents data structure';
    }
    if (lower.includes('manager')) {
      return 'manages resources or operations';
    }
    if (lower.includes('handler')) {
      return 'handles specific events or operations';
    }

    return `manages ${this.humanizeName(name)} functionality`;
  }

  /**
   * Infer method purpose from name
   */
  private inferMethodPurpose(name: string): string {
    return this.inferPurpose({ name, type: 'method' } as ParsedFunction);
  }

  /**
   * Infer value type from variable value
   */
  private inferValueType(value: string): string {
    if (value.startsWith('[')) return 'Array';
    if (value.startsWith('{')) return 'Object';
    if (value.startsWith('"') || value.startsWith("'")) return 'String';
    if (value === 'true' || value === 'false') return 'Boolean';
    if (!isNaN(Number(value))) return 'Number';
    if (value.startsWith('new ')) return `Instance of ${value.substring(4).split('(')[0]}`;
    
    return 'Computed value';
  }

  /**
   * Convert camelCase or PascalCase to human-readable text
   */
  private humanizeName(name: string): string {
    return name
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toLowerCase())
      .trim();
  }
}

// Made with Bob
