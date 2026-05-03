# Quick Start Guide

Get started with Smart Code Explainer in 3 easy steps!

## 🚀 Installation

### Option 1: From VS Code Marketplace (Recommended)
1. Open VS Code
2. Press `Ctrl+Shift+X` to open Extensions
3. Search for "Smart Code Explainer"
4. Click **Install**

### Option 2: From Source
```bash
cd smart-code-explainer
npm install
npm run compile
```

Then press `F5` in VS Code to launch the extension in debug mode.

## 📝 First Use

### Step 1: Open a JavaScript/TypeScript File
Open any `.js` or `.ts` file, or use the included `test-samples.js` file.

### Step 2: Select Code
Select a function, class, or variable. For example:
```javascript
function calculateTotal(items, tax) {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  return subtotal * (1 + tax);
}
```

### Step 3: Explain It!
Use any of these methods:
- **Right-click** → "Explain This Code"
- Press **`Ctrl+Shift+E`** (Windows/Linux) or **`Cmd+Shift+E`** (Mac)
- **Command Palette** (`Ctrl+Shift+P`) → "Explain This Code"

### Step 4: View Explanation
The explanation appears in a side panel showing:
- What the code does
- Parameters and their purposes
- Return value
- Complexity level

## 🎯 Try These Examples

Open `test-samples.js` and try explaining:

1. **Simple Function** (Line 5-8)
   ```javascript
   function calculateTotal(items, tax) { ... }
   ```

2. **Async Function** (Line 11-15)
   ```javascript
   async function fetchUserData(userId) { ... }
   ```

3. **Class** (Line 43-57)
   ```javascript
   class UserManager { ... }
   ```

## ⚙️ Customize Settings

1. Open Settings: `File` → `Preferences` → `Settings`
2. Search for "Smart Code Explainer"
3. Adjust:
   - **Detail Level**: Choose `simple` or `detailed`
   - **Enable/Disable**: Toggle the extension on/off

## 💡 Tips

- ✅ Select **complete** functions or classes
- ✅ Works best with **well-formatted** code
- ✅ Use on **JavaScript/TypeScript** files
- ❌ Don't select partial code snippets
- ❌ Avoid code with syntax errors

## 🆘 Need Help?

- **Documentation**: See `USAGE_GUIDE.md` for detailed instructions
- **Examples**: Check `test-samples.js` for more examples
- **Issues**: Report bugs on GitHub

## 🎉 You're Ready!

Start explaining code and boost your productivity!

---

**Next Steps:**
- Read the full [Usage Guide](USAGE_GUIDE.md)
- Check the [Changelog](CHANGELOG.md) for updates
- Explore all features in the [README](README.md)