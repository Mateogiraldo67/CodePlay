# Quickfill Component

## Overview

The **Quickfill** component is built using the GHT UI dropdown menu. It allows users to select a column and provide a value to apply a bulk fill action. It combines the `ght-dropdown-menu` with form elements (select, text input, and a submit button) inside a structured layout.

---

## Usage

```html
<!-- Trigger button -->
<button
  type="button"
  class="ght-btn ght-btn-primary ght-btn-small"
  data-ght-toggle="ght-dropdown-menu"
>
  <span class="ght-btn-text">Quickfill</span>
  <i class="ght-icons ght-icons-arrow-s-down"></i>
</button>

<!-- Dropdown container -->
<div class="ght-dropdown-menu">
  <div class="ght-display-flex ght-display-direction-column ght-pt-4 ght-pb-4 ght-pr-8 ght-pl-8 ght-gap-12">

    <!-- Column select -->
    <div class="ght-select-wrapper">
      <label class="ght-select-label">
        <i class="ght-icons ght-icons-composition"></i>
        Column
      </label>
      <select class="ght-select">
        <option value="1">Option 1</option>
        <option value="2">Option 2</option>
        <option value="3">Option 3</option>
        <option value="4">Option 4</option>
      </select>
    </div>

    <!-- Value text input -->
    <div class="ght-textfield-container">
      <label class="ght-textfield-label">
        <i class="ght-icons ght-icons-composition"></i>
        Value
      </label>
      <div class="ght-textfield-wrapper ght-medium">
        <input type="text" class="ght-textfield" placeholder="Value">
      </div>
    </div>

    <!-- Apply button -->
    <div class="ght-display-flex ght-pt-4 ght-pb-4 ght-pr-8 ght-pl-8 ght-mt-8">
      <button type="button" class="ght-btn ght-btn-primary ght-btn-small">
        <span class="ght-btn-text">Apply</span>
      </button>
    </div>

  </div>
</div>
```

---

## API Reference

### Trigger Attributes

| Attribute | Value | Required | Description |
|---|---|---|---|
| `data-ght-toggle` | `"ght-dropdown-menu"` | ✅ Yes | Opens/closes the dropdown |
| `data-ght-dropwdown-target` | `"string"` (unique ID) | ⚠️ Optional | Required when multiple dropdowns exist on the same page |

### CSS Classes

#### Trigger Button

| Class | Description |
|---|---|
| `ght-btn` | Base button class |
| `ght-btn-primary` | Primary color variant |
| `ght-btn-small` | Small size variant |
| `ght-btn-text` | Inner text wrapper |
| `ght-icons-arrow-s-down` | Down arrow icon displayed next to the label |

#### Dropdown Layout

| Class | Description |
|---|---|
| `ght-dropdown-menu` | Base dropdown container |
| `ght-display-flex` | Sets display to flex |
| `ght-display-direction-column` | Sets flex direction to column |
| `ght-gap-12` | 12px gap between flex children |
| `ght-pt-4` / `ght-pb-4` | 4px top / bottom padding |
| `ght-pr-8` / `ght-pl-8` | 8px right / left padding |
| `ght-mt-8` | 8px top margin |

#### Select Field

| Class | Description |
|---|---|
| `ght-select-wrapper` | Wrapper for the select field and its label |
| `ght-select-label` | Styles the label above the select |
| `ght-select` | Styles the `<select>` element |

#### Text Field

| Class | Description |
|---|---|
| `ght-textfield-container` | Wrapper for the text input and its label |
| `ght-textfield-label` | Styles the label above the input |
| `ght-textfield-wrapper` | Inner wrapper for sizing control |
| `ght-medium` | Sets medium size variant for the input |
| `ght-textfield` | Styles the `<input>` element |

#### Icon

| Class | Description |
|---|---|
| `ght-icons` | Base class for all icons |
| `ght-icons-composition` | Composition/column icon used in field labels |
| `ght-icons-arrow-s-down` | Small down arrow icon used in the trigger button |

---

## Rules & Best Practices

- The trigger button uses `data-ght-toggle="ght-dropdown-menu"` without a target when there is only one dropdown on the page.
- When multiple dropdowns exist on the same page, add `data-ght-dropwdown-target="uniqueId"` to the trigger and `id="uniqueId"` to the dropdown container.
- Always wrap form fields inside a `ght-display-flex ght-display-direction-column` container with `ght-gap-12` to maintain consistent spacing between fields.
- Use `ght-icons ght-icons-composition` inside labels to visually identify field type.
- The **Apply** button should be placed inside a `ght-display-flex` wrapper with padding classes to align it correctly within the dropdown.