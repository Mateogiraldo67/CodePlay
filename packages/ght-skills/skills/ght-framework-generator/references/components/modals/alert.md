# GHT Alert — Component Reference

## Overview

The Alert component is used to display messages in real time on the screen, with the possibility of them being static. It has no HTML structure — it is fully JavaScript-driven and requires no markup in `index.html`.

---

## Key Concepts

- **No HTML required** — the alert is injected into the DOM by the JS class automatically.
- **One global instance** — declare `var ghtAlert = null` at the top of `index.js` and initialize inside `DOMContentLoaded`.
- **Reusable** — call `ghtAlert.show({...})` as many times as needed from anywhere in your page logic.
- **Three modes:** Basic (text only), Custom (full options + callbacks), HTML Body (custom DOM content inside the alert).

---

## Usage — JavaScript

### 1. Basic Alert

Displays a simple message with no title, icon, or buttons.

```javascript
var ghtAlert = null;

document.addEventListener("DOMContentLoaded", () => {
  ghtAlert = new GHTAlert();

  ghtAlert.show({
    text: "This is a basic alert", // message to display
  });
});
```

---

### 2. Custom Alert

Full-featured alert with title, icon, confirm/cancel buttons, and callbacks.

```javascript
var ghtAlert = null;

document.addEventListener("DOMContentLoaded", () => {
  ghtAlert = new GHTAlert();

  ghtAlert.show({
    title: "Are you sure?",                          // title to display
    text: "lore ipsum dolor sit amet consectetur",   // message to display
    icon: "success",                                 // icon name from the GHT Icon Library
    iconColor: "#3d8b40",                            // color of the icon
    closeBtn: true,                                  // show close (X) button
    confirmBtn: true,                                // show confirm button
    cancelBtn: true,                                 // show cancel button
    confirmBtnText: "Yes",                           // confirm button label
    cancelBtnText: "Cancel",                         // cancel button label
    clickOutside: true,                              // close alert when clicking outside
    keyboard: true,                                  // close alert on Escape key
    onConfirm: () => {
      ghtAlert.show({ title: "success", text: "lore ipsum dolor" });
    },
    onCancel: () => {
      console.log("Canceled");
    },
  });
});
```

---

### 3. HTML Body Alert

Same as Custom Alert but adds a `body` parameter to inject custom HTML, DOM elements, or dynamic content inside the alert. The `onConfirm` callback receives `{ body }` — a reference to the body container — allowing you to read values from it (e.g. form inputs).

```javascript
var ghtAlert = null;

document.addEventListener("DOMContentLoaded", () => {
  ghtAlert = new GHTAlert();

  ghtAlert.show({
    title: "Are you sure?",
    text: "lore ipsum dolor sit amet consectetur",
    icon: "success",
    body: "",   // string HTML | HTMLElement | DocumentFragment | function(container, ctx)
    iconColor: "#3d8b40",
    closeBtn: true,
    confirmBtn: true,
    cancelBtn: true,
    confirmBtnText: "Yes",
    cancelBtnText: "Cancel",
    clickOutside: true,
    keyboard: true,
    onConfirm: ({ body }) => {   // body = reference to the body container element
      console.log(body);
      ghtAlert.show({ title: "success", text: "lore ipsum dolor" });
    },
    onCancel: () => {
      console.log("Canceled");
    },
  });
});
```

---

## `show()` Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `text` | `string` | Message body to display — required in all modes |
| `title` | `string` | Title shown above the message |
| `icon` | `string` | Icon name from the GHT Icon Library (e.g. `"success"`, `"error"`, `"alert"`) |
| `iconColor` | `string` | CSS color value for the icon (e.g. `"#3d8b40"`) |
| `body` | `string \| HTMLElement \| DocumentFragment \| function(container, ctx)` | Custom content injected into the alert body. Enables HTML Body mode |
| `closeBtn` | `boolean` | Show the close (✕) button in the top-right corner |
| `confirmBtn` | `boolean` | Show the confirm action button |
| `cancelBtn` | `boolean` | Show the cancel action button |
| `confirmBtnText` | `string` | Label for the confirm button (default: `"Ok"`) |
| `cancelBtnText` | `string` | Label for the cancel button (default: `"Cancel"`) |
| `clickOutside` | `boolean` | If `true`, clicking outside the alert dismisses it |
| `keyboard` | `boolean` | If `true`, pressing Escape dismisses the alert |
| `onConfirm` | `function` | Callback fired when the confirm button is clicked. In HTML Body mode, receives `{ body }` |
| `onCancel` | `function` | Callback fired when the cancel button is clicked or the alert is dismissed |

---

## Icon Values

The `icon` parameter accepts icon names from the GHT Icon Library without the `ght-icons-` prefix:

| Icon value | Suggested use |
|-----------|--------------|
| `"success"` | Confirmation, completed actions |
| `"error"` | Errors, failures |
| `"alert"` | Warnings |
| `"information"` | Info messages |
| `"question"` | Confirmation prompts |

---

## 🤖 Agent Rules

1. **No HTML needed** — never add alert markup to `index.html`. The alert is 100% JS-driven.
2. **Declare `var ghtAlert = null` at the top of `index.js`**, outside `DOMContentLoaded`, so it is accessible from any scope in the file.
3. **Initialize with `new GHTAlert()` inside `DOMContentLoaded`** — never before it.
4. **One `GHTAlert` instance per page is enough** — reuse it by calling `ghtAlert.show({...})` multiple times.
5. **`text` is always required** — never call `show()` without it.
6. **Use `onConfirm` and `onCancel`** to handle user decisions — do not rely on polling or DOM inspection.
7. **For alerts with form inputs or custom DOM content**, use the `body` parameter and read values from `{ body }` inside `onConfirm`.
8. **Icon names must not include the `ght-icons-` prefix** — pass only the suffix (e.g. `"success"`, not `"ght-icons-success"`).
9. **Set `clickOutside: false` and `keyboard: false`** for critical confirmation alerts that must not be accidentally dismissed.
10. **Chain alerts** by calling `ghtAlert.show({...})` inside `onConfirm` or `onCancel` to show a follow-up message after user action.