# GHT Toast — Component Reference

## Overview

Component to display messages in real time on the screen, with the possibility of them being static, temporary, and displayed in different locations. It has a modular class which requires parameters for its correct operation.

---

## Toast Types

| Type | Description |
|------|-------------|
| `success` | Green — confirms a successful action |
| `info` | Blue — provides informational feedback |
| `warning` | Yellow — warns about a potential issue |
| `error` | Red — reports a failure or error |

---

## Position Options

| Value | Location |
|-------|----------|
| `ght-top-right` | Top right corner of the screen |
| `ght-top-left` | Top left corner of the screen |
| `ght-bottom-right` | Bottom right corner of the screen |
| `ght-bottom-left` | Bottom left corner of the screen |

---

## HTML Structure

The toast container is **optional but recommended**. Adding it to `index.html` improves rendering consistency and facilitates component use.

```html
<div id="ght-toast-container" class="ght-toast-container"></div>
```

> Place this element inside `<body>`, typically just before `<script src="index.js"></script>`. Leave it empty — toasts are injected by the JS instance.

---

## Usage — JavaScript

An instance of `GHTToast` must be created once and reused throughout the page.

```javascript
var ghtToast = null;

document.addEventListener("DOMContentLoaded", () => {

  ghtToast = new GHTToast();

  ghtToast.showToast({
    type: "success",            // success | warning | info | error
    message: "This is a toast message", // text only — custom HTML not supported
    position: "ght-top-right", // ght-top-right | ght-bottom-right | ght-bottom-left | ght-top-left
    duration: 0,               // 0 = static (manual dismiss) | ms value = auto-dismiss (e.g. 3000 = 3s)
  });

});
```

### `showToast()` Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `type` | `string` | Toast variant: `"success"`, `"warning"`, `"info"`, or `"error"` |
| `message` | `string` | Text message to display. **Plain text only — custom HTML is not supported** |
| `position` | `string` | Screen position for the toast. See position options table above |
| `duration` | `number` | Duration in milliseconds before auto-dismiss. `0` = static (stays until manually closed) |

---

## Duration Reference

| Value | Behavior |
|-------|----------|
| `0` | Static — toast remains visible until the user closes it |
| `3000` | Auto-dismiss after 3 seconds |
| `5000` | Auto-dismiss after 5 seconds |

---

## 🤖 Agent Rules

1. **Add the toast container to `index.html`** — place `<div id="ght-toast-container" class="ght-toast-container"></div>` inside `<body>` before `<script src="index.js"></script>`. It is optional but always recommended.
2. **Leave the container empty in HTML** — toasts are injected by the JS instance, never hardcoded.
3. **Declare `var ghtToast = null` at the top of `index.js`**, outside `DOMContentLoaded`, so it is accessible from any scope.
4. **Initialize with `new GHTToast()` inside `DOMContentLoaded`** — never before it.
5. **One `GHTToast` instance per page is enough** — reuse it by calling `ghtToast.showToast({...})` from any event handler or callback.
6. **`message` is plain text only** — never pass HTML strings. For rich content use `GHTAlert` with the `body` parameter instead.
7. **Always specify `type`** — never call `showToast()` without it or the toast will render without styling.
8. **Use `duration: 0` for critical messages** that must not auto-dismiss (errors, important warnings).
9. **Use `duration: 3000` or higher for success and info toasts** that are transient confirmations.
10. **Do not confuse `GHTToast` with `GHTAlert`** — toasts are non-blocking, lightweight notifications; alerts are modal dialogs that require user interaction.
11. **Use 'ght-{## Position Options}'** — ALways use pseudo class `ght` to infer the positioning