# GHT Hotkeys — Component Reference

## Overview

Native hotkeys are implemented in the GHT framework. The hotkeys modal is activated by pressing `shift + ?` by default. Any custom hotkey can be added with its respective callback. No HTML markup is required — fully JS-driven.

> ⚠️ **Be careful not to generate keyboard shortcut combos that interfere with the browser's native shortcuts** (e.g. `ctrl+w`, `ctrl+t`, `ctrl+r`, `ctrl+l`, `alt+F4`, etc.).

---

## Key Concepts

- **No HTML required** — the hotkeys modal is injected by the JS class automatically.
- **One global instance** — declare `var ghtHotkeys = null` at the top of `index.js` and initialize inside `DOMContentLoaded`.
- **Default modal trigger** — `shift + ?` opens/closes the hotkeys reference modal.
- **Custom hotkeys** are registered via `ghtHotkeys.bind({...})` after initialization.

---

## Usage — JavaScript

```javascript
var ghtHotkeys = null;

document.addEventListener("DOMContentLoaded", () => {

  ghtHotkeys = new GHTHotkeys({
    hotKeyModalTitle: "Keyboard Shortcuts",            // Title displayed in the hotkeys modal
    modalShortcut: "shift+?",                          // Shortcut to show/hide the modal
    modalShortcutDescription: "Show/Hide hotkeys modal", // Description shown for the modal shortcut
    toggleFeedbackShortCut: "shift+/",                 // Shortcut to toggle the feedback panel
  });

  // Bind a custom hotkey
  ghtHotkeys.bind({
    combo: "shift+q",                 // Keyboard combo string
    description: "shift+q hotkey",   // Description shown in the hotkeys modal
    callback: (event, hotkey) => {   // Callback fired when the combo is pressed
      console.log("shift+q hotkey pressed");
    },
  });

  // Programmatically open the hotkeys modal
  ghtHotkeys.showHotkeysModal();

});
```

---

## Constructor Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `hotKeyModalTitle` | `string` | Title displayed at the top of the hotkeys reference modal |
| `modalShortcut` | `string` | Keyboard combo to toggle the hotkeys modal (default: `"shift+?"`) |
| `modalShortcutDescription` | `string` | Description of the modal toggle shortcut shown in the modal |
| `toggleFeedbackShortCut` | `string` | Keyboard combo to open/close the feedback panel (default: `"shift+/"`) |

---

## `bind()` Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `combo` | `string` | Keyboard shortcut combo (e.g. `"shift+q"`, `"ctrl+s"`) |
| `description` | `string` | Human-readable description shown in the hotkeys modal |
| `callback` | `function(event, hotkey)` | Function fired when the combo is pressed. Receives the DOM event and hotkey info |

---

## Instance Methods

### `bind(options)`
Registers a new hotkey with its callback.

```javascript
ghtHotkeys.bind({
  combo: "shift+s",
  description: "Save current form",
  callback: (event, hotkey) => {
    saveForm();
  },
});
```

### `showHotkeysModal()`
Programmatically opens the hotkeys reference modal.

```javascript
ghtHotkeys.showHotkeysModal();
```

---

## 🤖 Agent Rules

1. **No HTML needed** — the hotkeys modal is 100% JS-driven. Never add markup to `index.html`.
2. **Declare `var ghtHotkeys = null` at the top of `index.js`** outside `DOMContentLoaded` for global scope access.
3. **Initialize with `new GHTHotkeys({...})` inside `DOMContentLoaded`** — never before it.
4. **One instance per page is enough** — do not create multiple `GHTHotkeys` instances.
5. **Always call `bind()` after initialization**, inside the same `DOMContentLoaded` block.
6. **Always provide a `description`** in every `bind()` call — it is displayed in the modal and helps users understand available shortcuts.
7. **Never use browser-native combos** such as `ctrl+w`, `ctrl+t`, `ctrl+r`, `ctrl+l`, `ctrl+n`, `alt+F4`, `ctrl+shift+j` — they will either be blocked by the browser or cause unexpected behavior.
8. **Use `shift+` prefix for application-level shortcuts** to minimize conflicts with browser and OS defaults.
9. **Use `showHotkeysModal()` sparingly** — typically only needed when wiring a dedicated "Keyboard Shortcuts" help button in the UI.