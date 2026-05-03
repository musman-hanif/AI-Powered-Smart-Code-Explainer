// Simplified parser and explainer for web demo
// Based on the TypeScript implementation

class CodeParser {
  parse(code) {
    const trimmedCode = code.trim();

    if (this.isFunctionCode(trimmedCode)) {
      return this.parseFunction(trimmedCode);
    }

    if (this.isClassCode(trimmedCode)) {
      return this.parseClass(trimmedCode);
    }

    if (this.isVariableCode(trimmedCode)) {
      return this.parseVariable(trimmedCode);
    }

    return null;
  }

  isFunctionCode(code) {
    return /^(async\s+)?(function\s+\w+|const\s+\w+\s*=\s*(async\s+)?\(|(\w+)\s*\()/m.test(code);
  }

  isClassCode(code) {
    return /^class\s+\w+/.test(code);
  }

  isVariableCode(code) {
    return /^(const|let|var)\s+\w+/.test(code);
  }

  parseFunction(code) {
    const isAsync = /^async\s+/.test(code);
    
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

    const parameters = this.extractParameters(code);
    const bodyMatch = code.match(/{([\s\S]*)}/);
    const body = bodyMatch ? bodyMatch[1].trim() : '';

    let type = 'function';
    if (code.includes('=>')) {
      type = 'arrow';
    } else if (!code.includes('function')) {
      type = 'method';
    }

    return {
      type,
      name,
      parameters,
      body,
      isAsync
    };
  }

  extractParameters(code) {
    const paramMatch = code.match(/\(([^)]*)\)/);
    if (!paramMatch || !paramMatch[1].trim()) {
      return [];
    }

    const paramString = paramMatch[1];
    const params = paramString.split(',').map(p => p.trim());

    return params.map(param => {
      const isOptional = param.includes('?') || param.includes('=');
      let name = param.split(/[?:=]/)[0].trim();
      
      let type;
      const typeMatch = param.match(/:\s*([^=]+)/);
      if (typeMatch) {
        type = typeMatch[1].trim();
      }

      let defaultValue;
      const defaultMatch = param.match(/=\s*(.+)/);
      if (defaultMatch) {
        defaultValue = defaultMatch[1].trim();
      }

      return { name, type, defaultValue, isOptional };
    });
  }

  parseClass(code) {
    const nameMatch = code.match(/class\s+(\w+)/);
    const name = nameMatch ? nameMatch[1] : 'UnknownClass';

    const extendsMatch = code.match(/extends\s+(\w+)/);
    const extendsClass = extendsMatch ? extendsMatch[1] : undefined;

    const methodMatches = code.matchAll(/(\w+)\s*\([^)]*\)\s*{/g);
    const methods = Array.from(methodMatches).map(m => m[1]);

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

  parseVariable(code) {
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
      varType: match[1],
      value: match[3]?.trim()
    };
  }
}

class ExplanationTemplates {
  generateFunctionExplanation(func) {
    let html = `<h3>${func.type === 'arrow' ? 'Arrow Function' : 'Function'}: ${func.name}</h3>`;
    
    const purpose = this.inferPurpose(func);
    html += `<p><strong>Purpose:</strong> ${purpose}</p>`;

    if (func.parameters.length > 0) {
      html += '<p><strong>Parameters:</strong></p><ul>';
      func.parameters.forEach(param => {
        const paramDesc = this.describeParameter(param);
        html += `<li><code>${param.name}</code>${param.type ? ` (${param.type})` : ''}: ${paramDesc}</li>`;
      });
      html += '</ul>';
    } else {
      html += '<p><strong>Parameters:</strong> None</p>';
    }

    const returnInfo = this.inferReturnValue(func);
    html += `<p><strong>Returns:</strong> ${returnInfo}</p>`;

    if (func.isAsync) {
      html += '<p><strong>Note:</strong> This is an async function that returns a Promise</p>';
    }

    const complexity = this.estimateComplexity(func.body);
    html += `<p><strong>Complexity:</strong> ${complexity}</p>`;

    return html;
  }

  generateClassExplanation(cls) {
    let html = `<h3>Class: ${cls.name}</h3>`;

    if (cls.extends) {
      html += `<p><strong>Extends:</strong> ${cls.extends}</p>`;
    }

    html += `<p><strong>Purpose:</strong> A class that ${this.inferClassPurpose(cls.name)}</p>`;

    if (cls.properties.length > 0) {
      html += '<p><strong>Properties:</strong></p><ul>';
      cls.properties.forEach(prop => {
        html += `<li><code>${prop}</code></li>`;
      });
      html += '</ul>';
    }

    if (cls.methods.length > 0) {
      html += '<p><strong>Methods:</strong></p><ul>';
      cls.methods.forEach(method => {
        html += `<li><code>${method}()</code>: ${this.inferMethodPurpose(method)}</li>`;
      });
      html += '</ul>';
    }

    return html;
  }

  generateVariableExplanation(variable) {
    let html = `<h3>Variable: ${variable.name}</h3>`;
    html += `<p><strong>Declaration:</strong> <code>${variable.varType}</code></p>`;

    if (variable.value) {
      const valueType = this.inferValueType(variable.value);
      html += `<p><strong>Value:</strong> ${valueType}</p>`;
    }

    const mutability = variable.varType === 'const' ? 'immutable (cannot be reassigned)' : 'mutable (can be reassigned)';
    html += `<p><strong>Mutability:</strong> This variable is ${mutability}</p>`;

    return html;
  }

  inferPurpose(func) {
    const name = func.name.toLowerCase();

    if (name.startsWith('get')) return `Retrieves or returns ${this.humanizeName(name.substring(3))}`;
    if (name.startsWith('set')) return `Sets or updates ${this.humanizeName(name.substring(3))}`;
    if (name.startsWith('calculate')) return `Calculates ${this.humanizeName(name.substring(9))}`;
    if (name.startsWith('create')) return `Creates a new ${this.humanizeName(name.substring(6))}`;
    if (name.startsWith('delete') || name.startsWith('remove')) return `Deletes or removes ${this.humanizeName(name.substring(6))}`;
    if (name.startsWith('update')) return `Updates ${this.humanizeName(name.substring(6))}`;
    if (name.startsWith('is') || name.startsWith('has')) return `Checks if ${this.humanizeName(name.substring(2))}`;
    if (name.startsWith('validate')) return `Validates ${this.humanizeName(name.substring(8))}`;
    if (name.startsWith('handle')) return `Handles ${this.humanizeName(name.substring(6))}`;

    return `Performs operations related to ${this.humanizeName(name)}`;
  }

  describeParameter(param) {
    const name = param.name.toLowerCase();
    
    if (param.defaultValue) {
      return `${this.humanizeName(name)} (optional, default: ${param.defaultValue})`;
    }
    if (param.isOptional) {
      return `${this.humanizeName(name)} (optional)`;
    }

    if (name.includes('id')) return 'Unique identifier';
    if (name.includes('name')) return 'Name or label';
    if (name.includes('count') || name.includes('num')) return 'Numeric value or count';
    if (name.includes('list') || name.includes('array') || name.includes('items')) return 'Array or list of items';
    if (name.includes('callback') || name.includes('handler')) return 'Callback function';
    if (name.includes('config') || name.includes('options')) return 'Configuration object';

    return this.humanizeName(name);
  }

  inferReturnValue(func) {
    const body = func.body.toLowerCase();

    if (body.includes('return true') || body.includes('return false')) return 'Boolean value';
    if (body.includes('return null')) return 'Null or the result';
    if (body.includes('return []') || body.includes('return [')) return 'Array';
    if (body.includes('return {}') || body.includes('return {')) return 'Object';
    if (body.includes('return')) return 'Computed result';

    return 'No explicit return value (undefined)';
  }

  estimateComplexity(body) {
    const lines = body.split('\n').length;
    const conditions = (body.match(/if|switch|case/g) || []).length;
    const loops = (body.match(/for|while|forEach|map|filter|reduce/g) || []).length;

    const score = lines + (conditions * 2) + (loops * 3);

    if (score < 10) return 'Low (simple logic)';
    if (score < 30) return 'Medium (moderate logic)';
    return 'High (complex logic)';
  }

  inferClassPurpose(name) {
    const lower = name.toLowerCase();
    
    if (lower.includes('service')) return 'provides services or business logic';
    if (lower.includes('controller')) return 'handles requests and coordinates operations';
    if (lower.includes('model')) return 'represents data structure';
    if (lower.includes('manager')) return 'manages resources or operations';
    if (lower.includes('handler')) return 'handles specific events or operations';

    return `manages ${this.humanizeName(name)} functionality`;
  }

  inferMethodPurpose(name) {
    return this.inferPurpose({ name, type: 'method' });
  }

  inferValueType(value) {
    if (value.startsWith('[')) return 'Array';
    if (value.startsWith('{')) return 'Object';
    if (value.startsWith('"') || value.startsWith("'")) return 'String';
    if (value === 'true' || value === 'false') return 'Boolean';
    if (!isNaN(Number(value))) return 'Number';
    if (value.startsWith('new ')) return `Instance of ${value.substring(4).split('(')[0]}`;
    
    return 'Computed value';
  }

  humanizeName(name) {
    return name
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toLowerCase())
      .trim();
  }
}

// Main functions
const parser = new CodeParser();
const templates = new ExplanationTemplates();

function explainCode() {
  const codeInput = document.getElementById('codeInput').value;
  const output = document.getElementById('output');
  const loading = document.getElementById('loading');

  if (!codeInput.trim()) {
    output.innerHTML = '<div class="error">⚠️ Please enter some code to explain.</div>';
    return;
  }

  loading.classList.add('active');
  output.innerHTML = '';

  setTimeout(() => {
    try {
      const parsed = parser.parse(codeInput);

      if (!parsed) {
        output.innerHTML = '<div class="error">⚠️ Unable to parse the code. Please make sure it\'s a complete function, class, or variable declaration.</div>';
        loading.classList.remove('active');
        return;
      }

      let explanation = '';
      switch (parsed.type) {
        case 'function':
        case 'arrow':
        case 'method':
          explanation = templates.generateFunctionExplanation(parsed);
          break;
        case 'class':
          explanation = templates.generateClassExplanation(parsed);
          break;
        case 'variable':
          explanation = templates.generateVariableExplanation(parsed);
          break;
      }

      output.innerHTML = explanation;
    } catch (error) {
      output.innerHTML = `<div class="error">⚠️ Error: ${error.message}</div>`;
    }

    loading.classList.remove('active');
  }, 300);
}

function clearAll() {
  document.getElementById('codeInput').value = '';
  document.getElementById('output').innerHTML = '<p style="color: #999; text-align: center; padding: 50px 20px;">Select or paste code on the left and click "Explain Code" to see the explanation here.</p>';
}

function loadExample(num) {
  const examples = {
    1: `function calculateTotal(items, tax) {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  return subtotal * (1 + tax);
}`,
    2: `async function fetchUserData(userId) {
  const response = await fetch(\`/api/users/\${userId}\`);
  const data = await response.json();
  return data;
}`,
    3: `const getUserName = (user) => {
  return user.firstName + ' ' + user.lastName;
};`,
    4: `class UserManager {
  constructor() {
    this.users = [];
  }
  
  addUser(user) {
    this.users.push(user);
  }
  
  getUserById(id) {
    return this.users.find(user => user.id === id);
  }
}`,
    5: `function validateEmail(email) {
  if (!email) {
    return false;
  }
  
  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  
  if (!emailRegex.test(email)) {
    return false;
  }
  
  return true;
}`,
    6: `const API_URL = 'https://api.example.com';`
  };

  document.getElementById('codeInput').value = examples[num];
  explainCode();
}

// Allow Enter key to explain
document.getElementById('codeInput').addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.key === 'Enter') {
    explainCode();
  }
});

// Made with Bob
