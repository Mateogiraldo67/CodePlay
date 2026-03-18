# GHT Modal — Component Reference

## Overview

Component to display a modal in real time on the screen, with the possibility of being static, scrollable, customizable and of different sizes. The component has a modular class with its respective methods and properties.

---

## Size Classes

These classes go on the `ght-modal-dialog` element to control the modal width and position.

| Class | Description |
|-------|-------------|
| `ght-modal-centered` | Centers the modal vertically and horizontally on the screen |
| `ght-modal-small` | Sets modal width to **300px** |
| `ght-modal-medium` | Sets modal width to **600px** |
| `ght-modal-large` | Sets modal width to **900px** |

> Size and position classes can be combined freely on `ght-modal-dialog` (e.g. `ght-modal-centered ght-modal-medium`).

---

## HTML Structure

The modal has the basic structure of `content → header → body → footer`, encapsulated within a container with the `ght-modal` class and `ght-modal-dialog` subclass.

> **Note:** Any element with the `ght-modal-close` class inside a `ght-modal` context will automatically close the modal on click — no JS wiring needed.

```html
<div id="GHTModal-basic" class="ght-modal" tabindex="-1">
  <div class="ght-modal-dialog ght-modal-centered ght-modal-medium">
    <div class="ght-modal-content">

      <!-- Header -->
      <div class="ght-modal-header">
        <div class="ght-modal-header-title">
          <span class="ght-modal-title">Modal Title</span>
        </div>
        <div class="ght-modal-header-buttons">
          <i class="ght-icons ght-icons-close ght-modal-close"></i>
        </div>
      </div>

      <!-- Body -->
      <div class="ght-modal-body">
        <p>Modal body</p>
      </div>

      <!-- Footer -->
      <div class="ght-modal-footer">
        <div class="ght-display-flex ght-width-100 ght-gap-16">
          <button type="button" class="ght-btn ght-btn-primary ght-btn-small">
            <span class="ght-btn-text">Save</span>
          </button>
          <button type="button" class="ght-btn ght-btn-secondary ght-btn-small ght-modal-close">
            <span class="ght-btn-text">Cancel</span>
          </button>
        </div>
      </div>

    </div>
  </div>
</div>
```

### Classes Summary

| Class | Element | Purpose |
|-------|---------|---------|
| `ght-modal` | `div` | Root modal container — requires a unique `id` and `tabindex="-1"` |
| `ght-modal-dialog` | `div` | Dialog box wrapper — receives size and position classes |
| `ght-modal-centered` | modifier on `ght-modal-dialog` | Centers the modal on screen |
| `ght-modal-small` | modifier on `ght-modal-dialog` | 300px width |
| `ght-modal-medium` | modifier on `ght-modal-dialog` | 600px width |
| `ght-modal-large` | modifier on `ght-modal-dialog` | 900px width |
| `ght-modal-content` | `div` | Inner content container |
| `ght-modal-header` | `div` | Header section — contains title and action buttons |
| `ght-modal-header-title` | `div` | Left side of the header — holds the title |
| `ght-modal-title` | `span` | Modal title text |
| `ght-modal-header-buttons` | `div` | Right side of the header — holds close and action icons |
| `ght-modal-body` | `div` | Main content area — put page-specific content here |
| `ght-modal-footer` | `div` | Footer section — typically holds action buttons |
| `ght-modal-close` | modifier on any element | Closes the modal automatically on click — no JS needed |

---

## Usage — JavaScript (V4.0+)

An instance of `GHTModal` must be created for each modal. In V4.0 the `selector` parameter replaces `target` and accepts any valid CSS selector.

```javascript
const modal = new GHTModal({
  selector: "#GHTModal-basic",  // CSS selector targeting the modal's id
  isDraggable: true,            // Allow the user to drag the modal around the screen
  keyboard: true,               // Close modal when Escape key is pressed
  outsideClick: true,           // Close modal when clicking outside it
  minimize: true,               // Enable minimize button (sets isDraggable to false automatically)
  onClose: () => {
    console.log("Modal closed");
  },
});
```

### Constructor Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `selector` | `string` | CSS selector targeting the `ght-modal` root element (e.g. `"#GHTModal-basic"`) |
| `isDraggable` | `boolean` | If `true`, the user can drag and reposition the modal. Disabled automatically when `minimize: true` |
| `keyboard` | `boolean` | If `true`, the Escape key closes the modal |
| `outsideClick` | `boolean` | If `true`, clicking outside the modal dialog closes it |
| `minimize` | `boolean` | If `true`, adds a minimize button. Setting this to `true` automatically disables `isDraggable` |
| `onClose` | `function` | Callback fired when the modal is closed by any means |

---

## Instance Methods

### `show()`
Opens and displays the modal.

```javascript
modal.show();
```

### `close()`
Hides and closes the modal programmatically.

```javascript
modal.close();
```

---

## 🤖 Agent Rules

1. **Always assign a unique `id`** to the `ght-modal` root element — the JS instance binds via `selector`.
2. **Always add `tabindex="-1"`** to the `ght-modal` root — it is required for keyboard accessibility.
3. **Size and position classes go on `ght-modal-dialog`**, never on `ght-modal` or `ght-modal-content`.
4. **`ght-modal-close` auto-closes the modal** on click — add it to the close icon and any cancel button without needing extra JS event listeners.
5. **`minimize: true` disables `isDraggable` automatically** — never set both to `true` expecting them to coexist.
6. **Use `modal.show()` to open** and `modal.close()` to programmatically close — never toggle CSS classes manually.
7. **Multiple modals are supported** — create a separate `GHTModal` instance per modal element on the page.
8. **Put all dynamic or form content inside `ght-modal-body`** — never put it in the header or footer.
9. **Footer buttons should always include a `ght-modal-close` cancel action** so the user can dismiss the modal without confirming.
10. **Always initialize in `index.js`** inside `DOMContentLoaded` — never inline in HTML.