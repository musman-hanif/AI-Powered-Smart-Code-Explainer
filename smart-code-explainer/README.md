# Smart Code Explainer

A lightweight VS Code extension that helps developers understand code quickly by generating simple, plain-English explanations for selected code snippets.

## Features

- **Instant Code Explanations**: Select any function or code block and get a clear explanation
- **Simple & Fast**: No complex setup, just right-click and explain
- **Keyboard Shortcut**: Use `Ctrl+Shift+E` (or `Cmd+Shift+E` on Mac) for quick access

## Usage

1. Select a code snippet in your editor
2. Right-click and choose "Explain This Code" (or use `Ctrl+Shift+E`)
3. View the explanation in the side panel

## Example

**Input:**
```javascript
function calculateTotal(items, tax) {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  return subtotal * (1 + tax);
}
```

**Output:**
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

## Supported Languages

Currently supports:
- JavaScript
- TypeScript

More languages coming soon!

## Extension Settings

This extension contributes the following settings:

* `smartCodeExplainer.enabled`: Enable/disable the extension
* `smartCodeExplainer.detailLevel`: Choose between 'simple' or 'detailed' explanations

## Requirements

- VS Code 1.80.0 or higher

## Known Issues

This is an MVP release. Please report any issues on our GitHub repository.

## Release Notes

### 0.1.0

Initial release of Smart Code Explainer
- Basic code explanation for JavaScript/TypeScript
- Right-click context menu integration
- Keyboard shortcut support

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT

---

**Enjoy explaining code!** 🚀