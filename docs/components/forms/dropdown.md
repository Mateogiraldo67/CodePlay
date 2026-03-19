# Dropdown Menu Component

## Overview

The dropdown menu is a container that holds a list of items or custom HTML. It is triggered by clicking any element that has:
- `data-ght-toggle="ght-dropdown-menu"` — activates the dropdown behavior
- `data-ght-dropwdown-target="element_id"` — points to the target dropdown container by its unique ID

---

## Usage

### Basic Structure

```html
<!-- Trigger button -->
<button
  type="button"
  class="ght-btn ght-btn-primary ght-btn-small"
  data-ght-dropwdown-target="dropdownExample"
  data-ght-toggle="ght-dropdown-menu"
>
  <span class="ght-btn-text">Show dropdown menu</span>
</button>

<!-- Dropdown container -->
<div id="dropdownExample" class="ght-dropdown-menu">
  <div class="ght-dropdown-item">Item 1</div>
  <div class="ght-dropdown-item">Item 2</div>
  <div class="ght-dropdown-item">Item 3</div>
  <div class="ght-dropdown-item">Item 4</div>
</div>
```

### Custom HTML

The dropdown can contain any custom HTML, such as tables, buttons, labels, etc.

```html
<!-- Trigger button -->
<button
  type="button"
  class="ght-btn ght-btn-primary ght-btn-small"
  data-ght-dropwdown-target="dropdownCustomExample"
  data-ght-toggle="ght-dropdown-menu"
>
  <span class="ght-btn-text">Show dropdown menu</span>
</button>

<!-- Dropdown container with custom HTML -->
<div id="dropdownCustomExample" class="ght-dropdown-menu ght-spacing-8">
  <span class="ght-mb-8">Custom</span>

  <table class="ght-table">
    <thead>
      <tr>
        <th>Header 1</th>
        <th>Header 2</th>
        <th>Header 3</th>
        <th>Header 4</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Row 1, Cell 1</td>
        <td>Row 1, Cell 2</td>
        <td>Row 1, Cell 3</td>
        <td>Row 1, Cell 4</td>
      </tr>
      <tr>
        <td>Row 2, Cell 1</td>
        <td>Row 2, Cell 2</td>
        <td>Row 2, Cell 3</td>
        <td>Row 2, Cell 4</td>
      </tr>
      <tr>
        <td>Row 3, Cell 1</td>
        <td>Row 3, Cell 2</td>
        <td>Row 3, Cell 3</td>
        <td>Row 3, Cell 4</td>
      </tr>
    </tbody>
  </table>

  <button type="button" class="ght-btn ght-btn-primary ght-btn-small ght-mt-8">
    <span class="ght-btn-text">Button</span>
  </button>
</div>
```

---

## API Reference

### Trigger Attributes

| Attribute | Value | Required | Description |
|---|---|---|---|
| `data-ght-toggle` | `"ght-dropdown-menu"` | ✅ Yes | Enables dropdown toggle behavior |
| `data-ght-dropwdown-target` | `"string"` (unique ID) | ✅ Yes | ID of the dropdown container to show/hide |

### CSS Classes

#### Button

| Class | Description |
|---|---|
| `ght-btn` | Base button class |
| `ght-btn-primary` | Primary color variant |
| `ght-btn-small` | Small size variant |
| `ght-btn-text` | Inner text wrapper for the button label |

#### Dropdown Container

| Class | Description |
|---|---|
| `ght-dropdown-menu` | Base class for the dropdown container |
| `ght-dropdown-item` | Styles each item inside the basic dropdown |
| `ght-spacing-8` | Adds 8px internal padding to the dropdown |

#### Utility (spacing)

| Class | Description |
|---|---|
| `ght-mb-8` | Adds 8px margin bottom |
| `ght-mt-8` | Adds 8px margin top |

#### Table

| Class | Description |
|---|---|
| `ght-table` | Applies default table styles |

---

## Rules & Best Practices

- The `id` on the dropdown container must match the value of `data-ght-dropwdown-target` on the trigger.
- The dropdown can be triggered by **any HTML element** (button, div, span, etc.) as long as it has both required data attributes.
- Use `ght-dropdown-item` for simple list-style dropdowns.
- Use `ght-spacing-8` when placing custom HTML inside the dropdown to ensure proper internal padding.
- Multiple dropdowns can exist on the same page as long as each has a **unique ID**.