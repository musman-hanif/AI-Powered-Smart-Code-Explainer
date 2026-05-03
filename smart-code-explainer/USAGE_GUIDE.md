# Smart Code Explainer - Usage Guide

## 🚀 Getting Started

### Installation

1. Open VS Code
2. Go to Extensions (Ctrl+Shift+X)
3. Search for "Smart Code Explainer"
4. Click Install

Or install from VSIX:
```bash
code --install-extension smart-code-explainer-0.1.0.vsix
```

## 📖 How to Use

### Method 1: Context Menu (Right-Click)

1. Select the code you want to explain
2. Right-click on the selection
3. Choose "Explain This Code"
4. View the explanation in the side panel

### Method 2: Keyboard Shortcut

1. Select the code you want to explain
2. Press `Ctrl+Shift+E` (Windows/Linux) or `Cmd+Shift+E` (Mac)
3. View the explanation in the side panel

### Method 3: Command Palette

1. Select the code you want to explain
2. Press `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (Mac)
3. Type "Explain This Code"
4. Press Enter
5. View the explanation in the side panel

## 💡 What Can Be Explained?

The extension can explain:

### ✅ Functions
```javascript
function calculateTotal(items, tax) {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  return subtotal * (1 + tax);
}
```

### ✅ Arrow Functions
```javascript
const getUserName = (user) => {
  return user.firstName + ' ' + user.lastName;
};
```

### ✅ Async Functions
```javascript
async function fetchUserData(userId) {
  const response = await fetch(`/api/users/${userId}`);
  return await response.json();
}
```

### ✅ Classes
```javascript
class UserManager {
  constructor() {
    this.users = [];
  }
  
  addUser(user) {
    this.users.push(user);
  }
}
```

### ✅ Variables
```javascript
const API_URL = 'https://api.example.com';
let currentUser = null;
```

## ⚙️ Configuration

### Settings

Access settings via: File → Preferences → Settings → Search "Smart Code Explainer"

#### Available Settings:

**smartCodeExplainer.enabled**
- Type: `boolean`
- Default: `true`
- Description: Enable or disable the extension

**smartCodeExplainer.detailLevel**
- Type: `string`
- Options: `"simple"` or `"detailed"`
- Default: `"simple"`
- Description: Choose the level of detail in explanations

### Example Configuration

Add to your `settings.json`:

```json
{
  "smartCodeExplainer.enabled": true,
  "smartCodeExplainer.detailLevel": "detailed"
}
```

## 📊 Understanding the Explanation

Each explanation includes:

### 1. **Function/Class Name**
The name of the code element being explained

### 2. **Purpose**
A plain-English description of what the code does

### 3. **Parameters** (for functions)
- Parameter names
- Types (if available)
- Descriptions
- Default values (if any)

### 4. **Return Value** (for functions)
What the function returns

### 5. **Complexity**
An estimate of the code's complexity:
- **Low**: Simple, straightforward logic
- **Medium**: Moderate complexity with some conditionals/loops
- **High**: Complex logic with multiple branches and iterations

### 6. **How It Works** (detailed mode only)
Step-by-step breakdown of the logic flow

## 🎯 Tips for Best Results

### ✅ DO:
- Select complete functions or classes
- Include the entire function body
- Select one code element at a time
- Use on well-formatted code

### ❌ DON'T:
- Select partial code snippets
- Select multiple unrelated functions
- Select code with syntax errors
- Expect explanations for non-JavaScript/TypeScript code (in this version)

## 🔧 Troubleshooting

### Issue: "No active editor found"
**Solution**: Make sure you have a file open in the editor

### Issue: "Please select some code to explain"
**Solution**: Select the code you want to explain before running the command

### Issue: "Unable to parse the selected code"
**Solution**: 
- Ensure the code is complete (includes opening and closing braces)
- Check for syntax errors
- Make sure you're selecting a function, class, or variable declaration

### Issue: Extension not working
**Solution**:
1. Reload VS Code (Ctrl+Shift+P → "Reload Window")
2. Check if the extension is enabled in settings
3. Check the Output panel for errors (View → Output → Select "Smart Code Explainer")

## 📝 Examples

### Example 1: Simple Function

**Input:**
```javascript
function greet(name) {
  return `Hello, ${name}!`;
}
```

**Output:**
```
Function: greet

Purpose: Performs operations related to greet

Parameters:
- name: Name or label

Returns: Computed result

Complexity: Low (simple logic)
```

### Example 2: Complex Function

**Input:**
```javascript
function validateEmail(email) {
  if (!email) {
    return false;
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!emailRegex.test(email)) {
    return false;
  }
  
  return true;
}
```

**Output:**
```
Function: validateEmail

Purpose: Validates email

Parameters:
- email: email

Returns: Boolean value

Complexity: Medium (moderate logic)
```

## 🆘 Getting Help

- **Issues**: Report bugs on GitHub
- **Questions**: Check the FAQ in README.md
- **Feature Requests**: Submit on GitHub Issues

## 🔄 Updates

The extension will automatically update when new versions are available. Check the changelog for new features and improvements.

## 📄 License

MIT License - See LICENSE file for details

---

**Happy Coding!** 🎉