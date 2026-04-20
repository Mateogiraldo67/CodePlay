# GHT Collapsible — Component Reference

## Overview

The collapsible component is used to show or hide content. It can be used to show or hide a list of items, a table, or any type of content. No JavaScript initialization is required — the component is fully HTML-driven.

---

## Modifier Classes

Applied on the `ght-collapsible` root container.

| Class | Description |
|-------|-------------|
| `ght-multi-expand` | Allows multiple items to be expanded at the same time |
| `ght-compact` | Applies a compact visual style to the collapsible |

Applied on individual `ght-collapsible-item` elements.

| Class | Description |
|-------|-------------|
| `ght-expanded` | Sets the item as expanded (open) on initial render |

---

## HTML Structure

The collapsible content area (`ght-collapsible-content`) can hold any HTML — text, tables, buttons, forms, etc.

```html
<div class="ght-collapsible">

  <div class="ght-collapsible-item">
    <div class="ght-collapsible-header">
      <div class="ght-collapsible-title">
        <span>Item #1</span>
      </div>
      <i class="ght-icons ght-icons-arrow-d-down"></i>
    </div>
    <div class="ght-collapsible-content">
      Lorem ipsum dolor
    </div>
  </div>

  <div class="ght-collapsible-item">
    <div class="ght-collapsible-header">
      <div class="ght-collapsible-title">
        <span>Item #2</span>
      </div>
      <i class="ght-icons ght-icons-arrow-d-down"></i>
    </div>
    <div class="ght-collapsible-content">
      <!-- Any HTML content: tables, buttons, forms, etc. -->
      <table class="ght-table">
        <thead>
          <tr>
            <th>Header 1</th>
            <th>Header 2</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Row 1, Cell 1</td>
            <td>Row 1, Cell 2</td>
          </tr>
        </tbody>
      </table>
      <button type="button" class="ght-btn ght-btn-primary ght-btn-small">
        <i class="ght-icons ght-icons-save"></i>
        <span class="ght-btn-text">Button</span>
      </button>
    </div>
  </div>

  <div class="ght-collapsible-item">
    <div class="ght-collapsible-header">
      <div class="ght-collapsible-title">
        <span>Item #3</span>
      </div>
      <i class="ght-icons ght-icons-arrow-d-down"></i>
    </div>
    <div class="ght-collapsible-content">
      Lorem ipsum dolor sit amet consectetur.
    </div>
  </div>

  <!-- Pre-expanded item -->
  <div class="ght-collapsible-item ght-expanded">
    <div class="ght-collapsible-header">
      <div class="ght-collapsible-title">
        <span>Item #4 (expanded by default)</span>
      </div>
      <i class="ght-icons ght-icons-arrow-d-down"></i>
    </div>
    <div class="ght-collapsible-content">
      Lorem ipsum dolor
    </div>
  </div>

</div>
```

### With Multi-Expand

```html
<!-- Multiple items can be open at the same time -->
<div class="ght-collapsible ght-multi-expand">
  <!-- collapsible items here -->
</div>
```

### Compact Style

```html
<div class="ght-collapsible ght-compact">
  <!-- collapsible items here -->
</div>
```

---

## Classes Summary

| Class | Element | Purpose |
|-------|---------|---------|
| `ght-collapsible` | `div` | Root container — required |
| `ght-multi-expand` | modifier on `ght-collapsible` | Allows multiple items open simultaneously |
| `ght-compact` | modifier on `ght-collapsible` | Compact visual style |
| `ght-collapsible-item` | `div` | Individual collapsible item |
| `ght-expanded` | modifier on `ght-collapsible-item` | Opens the item on initial render |
| `ght-collapsible-header` | `div` | Clickable header row — triggers expand/collapse |
| `ght-collapsible-title` | `div` | Title area inside the header |
| `ght-collapsible-content` | `div` | Collapsible body — any HTML content allowed |

---

## 🤖 Agent Rules

1. **No JavaScript initialization needed** — the collapsible is fully HTML-driven. No JS instance required.
2. **Always include `ght-icons-arrow-d-down`** inside `ght-collapsible-header` — it is the toggle indicator icon.
3. **`ght-collapsible-content` accepts any HTML** — tables, buttons, forms, images, other components.
4. **Use `ght-expanded` on `ght-collapsible-item`** to pre-open a specific item on page load.
5. **By default only one item can be open at a time** — add `ght-multi-expand` to the root to allow multiple open items.
6. **`ght-compact` and `ght-multi-expand` can be combined** on the same `ght-collapsible` root.
7. **Never put the toggle icon inside `ght-collapsible-title`** — it must be a direct child of `ght-collapsible-header`, after the title div.
8. **Do not add click event listeners** to manage open/close state — the framework handles it automatically.