# Smart Code Explainer - Simplified Project Plan

## 📋 Overview

A lightweight Bob IDE extension that helps developers understand code quickly by generating simple explanations for selected code snippets.

**Core Goal**: Select code → Get plain-English explanation

---

## 🎯 What It Does

**Single Feature**: Explain selected code in simple terms

When you select a function or code block:
1. Right-click → "Explain This Code"
2. Get a simple explanation showing:
   - What the code does
   - Input parameters
   - Return value
   - Basic logic flow

**That's it!** No complex features, no overwhelming options.

---

## 🏗️ Simple Architecture

```
User selects code
    ↓
Bob IDE Command
    ↓
Code Parser (basic regex + patterns)
    ↓
Simple Template Generator
    ↓
Show explanation in panel
```

**No complex AST parsing, no multi-language support initially, no caching, no flow diagrams.**

---

## 📦 Minimal Project Structure

```
smart-code-explainer/
├── src/
│   ├── explainer.ts          # Main logic
│   ├── parser.ts             # Simple code parsing
│   ├── templates.ts          # Explanation templates
│   ├── panel.ts              # UI panel
│   └── extension.ts          # Entry point
├── package.json
├── tsconfig.json
└── README.md
```

**5 files total!**

---

## 🚀 Implementation Plan

### Phase 1: Basic Setup (Week 1)
- [ ] Create Bob IDE extension project
- [ ] Set up TypeScript configuration
- [ ] Create basic command registration

### Phase 2: Core Feature (Week 2)
- [ ] Implement simple JavaScript/TypeScript parser
- [ ] Create explanation templates
- [ ] Build basic explanation generator

### Phase 3: UI (Week 3)
- [ ] Create side panel for explanations
- [ ] Add right-click context menu
- [ ] Style the output

### Phase 4: Polish (Week 4)
- [ ] Test with real code examples
- [ ] Fix bugs
- [ ] Write basic documentation

**Total Time: 4 weeks for 1 developer**

---

## 🎨 How It Works

### Example Usage

**Input Code:**
```javascript
function calculateTotal(items, tax) {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  return subtotal * (1 + tax);
}
```

**Output Explanation:**
```
Function: calculateTotal

Purpose: Calculates the total price including tax

Parameters:
- items: Array of items with prices
- tax: Tax rate (e.g., 0.1 for 10%)

Returns: Total price with tax applied

How it works:
1. Adds up all item prices
2. Applies tax to the subtotal
3. Returns the final total
```

---

## 🔧 Technical Details

### Language Support
- **Phase 1**: JavaScript/TypeScript only
- **Future**: Add more languages later if needed

### Parsing Strategy
- Use simple regex patterns to identify:
  - Function names
  - Parameters
  - Return statements
  - Basic logic structure
- No complex AST parsing needed for MVP

### Templates
Simple text templates for:
- Functions
- Classes (basic)
- Variables

---

## ⚙️ Configuration

**Minimal settings:**
```json
{
  "smartCodeExplainer.enabled": true,
  "smartCodeExplainer.detailLevel": "simple"
}
```

---

## 🎯 Success Criteria

- [ ] Can explain simple JavaScript functions
- [ ] Works in Bob IDE
- [ ] Generates explanations in under 1 second
- [ ] Easy to use (right-click → explain)

---

## 🚫 What We're NOT Building

To keep it simple, we're explicitly NOT including:

- ❌ Multi-language support (start with JS only)
- ❌ Flow diagrams
- ❌ Documentation generation
- ❌ Q&A features
- ❌ Caching system
- ❌ Complex AST parsing
- ❌ Dependency analysis
- ❌ Complexity metrics

**These can be added later if the MVP is successful!**

---

## 📝 File Breakdown

### 1. `extension.ts` (~50 lines)
- Register command
- Activate extension

### 2. `parser.ts` (~100 lines)
- Extract function name
- Get parameters
- Find return statements
- Identify basic logic

### 3. `templates.ts` (~80 lines)
- Function template
- Class template
- Format output

### 4. `explainer.ts` (~120 lines)
- Main logic
- Combine parser + templates
- Generate explanation

### 5. `panel.ts` (~100 lines)
- Create side panel
- Display explanation
- Basic styling

**Total: ~450 lines of code**

---

## 🔌 Bob IDE Integration

### Single Command
```typescript
{
  "command": "smartCodeExplainer.explain",
  "title": "Explain This Code"
}
```

### Context Menu
- Right-click on selected code → "Explain This Code"

### Keybinding
- `Ctrl+Shift+E` (Windows/Linux)
- `Cmd+Shift+E` (Mac)

---

## 📅 Timeline

```
Week 1: Setup & Structure
Week 2: Core Parser & Templates
Week 3: UI & Integration
Week 4: Testing & Polish
```

**Total: 1 month**

---

## 💡 Future Enhancements (Maybe)

If the MVP works well, consider adding:
1. Python support
2. Better parsing
3. More detailed explanations
4. Simple flow visualization
5. Save explanations

**But only after the MVP is working!**

---

## ✅ Next Steps

1. Create basic extension structure
2. Implement simple function parser
3. Create explanation template
4. Test with real code
5. Deploy to Bob IDE

---

## 📝 Summary

**Keep it simple:**
- One feature: Explain code
- One language: JavaScript/TypeScript
- One month: 4 weeks
- One developer: You!

Start small, make it work, then expand if needed.

---

*Document Version: 2.0 (Simplified)*  
*Last Updated: 2026-05-03*  
*Status: Ready to Start*