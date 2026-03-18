# GHT Panel — Component Reference

## Overview

The panel is a container that can be used to group and organize content. It can be used to display information in a structured way, such as a form or a list of items. The panel appears at the right side of the screen (or bottom, configurable). No HTML markup is required — the panel is fully JS-driven.

---

## Key Concepts

- **No HTML required** — the panel is injected into the DOM by the JS class automatically.
- **One global instance** — declare `var ghtPanel = null` at the top of `index.js` and initialize inside `DOMContentLoaded`.
- **Content is HTML** — both `contentHTML` and `footerHTML` accept HTML strings or `HTMLElement` instances.
- **Always appears on the right side** by default; can be changed to `"bottom"` via the `position` parameter.

---

## Usage — JavaScript

```javascript
var ghtPanel = null;

document.addEventListener("DOMContentLoaded", () => {

  ghtPanel = new GHTPanel({
    width: "300px",               // Panel width (CSS value)
    title: "Panel Title",         // Panel header title
    contentHTML: "My Panel Body", // Panel body — HTML string or HTMLElement instance
    footerHTML: "My Panel Footer",// Panel footer — HTML string or HTMLElement instance
    blockUserInteraction: false,  // If true, shows an overlay to block page interaction
    position: "right",            // Panel position: "right" (default) or "bottom"
    keyboard: true,               // If true, pressing Escape closes the panel
    onClosed: () => {
      console.log("Panel closed");
    },
  });

});
```

### Constructor Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `width` | `string` | — | Panel width as a CSS value (e.g. `"300px"`, `"50%"`) |
| `title` | `string` | — | Text displayed in the panel header |
| `contentHTML` | `string \| HTMLElement` | — | HTML content for the panel body |
| `footerHTML` | `string \| HTMLElement` | — | HTML content for the panel footer |
| `blockUserInteraction` | `boolean` | `false` | If `true`, shows a semi-transparent overlay to block interaction with the rest of the page |
| `position` | `string` | `"right"` | Panel position on screen: `"right"` or `"bottom"` |
| `keyboard` | `boolean` | `false` | If `true`, pressing Escape closes the panel |
| `onClosed` | `function` | — | Callback fired when the panel is closed |

---

## Instance Methods

### `show()`
Opens and displays the panel.

```javascript
ghtPanel.show();
```

### `hide()`
Hides the panel.

```javascript
ghtPanel.hide();
```

### `toggle()`
Toggles the panel visibility — shows it if hidden, hides it if visible.

```javascript
ghtPanel.toggle();
```

### `setTitle(title)`
Updates the panel header title dynamically.

```javascript
ghtPanel.setTitle("New Title");
```

### `setContentHTML(html)`
Replaces the panel body content dynamically. Accepts an HTML string or `HTMLElement`.

```javascript
ghtPanel.setContentHTML("<p>Updated content</p>");
```

### `setFooterHTML(html)`
Replaces the panel footer content dynamically. Accepts an HTML string or `HTMLElement`.

```javascript
ghtPanel.setFooterHTML("<button>Save</button>");
```

### `setWidth(width)`
Updates the panel width dynamically. Accepts any valid CSS width value.

```javascript
ghtPanel.setWidth("400px");
```

---

## 🤖 Agent Rules

1. **No HTML needed in `index.html`** — the panel is 100% JS-driven. Never add panel markup manually.
2. **Declare `var ghtPanel = null` at the top of `index.js`**, outside `DOMContentLoaded`, so it is accessible from any scope.
3. **Initialize with `new GHTPanel({...})` inside `DOMContentLoaded`** — never before it.
4. **One instance per panel** — if multiple panels are needed, create multiple instances with different variable names.
5. **`contentHTML` and `footerHTML` accept HTML strings** — use them to inject GHTFramework components (buttons, inputs, etc.) as strings.
6. **Use `setContentHTML()` to update content dynamically** after the panel is already open — do not destroy and recreate the instance.
7. **Use `blockUserInteraction: true`** for panels that require the user's full attention before returning to the page (e.g. detail forms).
8. **Use `toggle()`** when wiring a single button that opens and closes the panel — avoids managing open/closed state manually.
9. **Set `keyboard: true`** by default to allow users to dismiss the panel with Escape — omit only for panels that must not be accidentally closed.
10. **Always initialize in `index.js`** inside `DOMContentLoaded` — never inline in HTML.