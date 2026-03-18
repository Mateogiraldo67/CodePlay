# 🔘 Buttons — GHTFramework

## Overview

This document defines the **official specification of the button system** for GHTFramework. Any AI agent generating buttons must follow this contract strictly.

This code defines a base class for buttons (`.ght-btn`) and specific variations (`.ght-btn-small`, `.ght-btn-medium`, `.ght-btn-large`, `.ght-btn-primary`, among others). It provides consistent styles and dynamic behavior for buttons in a web interface, with support for different states and sizes.

---

## Component Identifier

```txt
Component-ID: GHT-BTN-SYSTEM
Component-Name: Button
Framework: GHTFramework
Versioning: Compatible V3.0 / V4.0
```

---

## Mandatory Base Class

Every button **must always** include the base class `.ght-btn`.

```txt
.ght-btn (always required)
```

---

## Class System

### Type Classes (required — pick one)

| Class | Description |
|---|---|
| `.ght-btn-primary` | Dark filled background — main action |
| `.ght-btn-secondary` | Outlined style — secondary action |
| `.ght-btn-tertiary` | No border, no background — ghost action |

### Size Classes (required — pick one)

| Class | Description |
|---|---|
| `.ght-btn-small` | Small size |
| `.ght-btn-medium` | Medium size |
| `.ght-btn-large` | Large size |

### State Classes (optional)

| Class | Description |
|---|---|
| `.ght-disabled` | Disabled state — not interactive |
| `.ght-btn-loading` | Loading state — shows spinner |

---

## Mandatory Structure

**BUTTON WITH ICON AND TEXT:**
```html
<button type="button" class="ght-btn [type] [size]">
  <i class="ght-icons ght-icons-[icon-name]"></i>
  <span class="ght-btn-text">Button Text</span>
</button>
```

**BUTTON WITH ONLY TEXT (most common):**
```html
<button type="button" class="ght-btn [type] [size]">
  <span class="ght-btn-text">Button Text</span>
</button>
```

**RULES:**
- Always use both classes: `ght-icons ght-icons-[icon-name]` (verify icon exists in icons.md)
- The base `ght-icons` class is required for proper styling within buttons
- When uncertain about icon, omit it entirely
- The `<span class="ght-btn-text">` is always required for text

---

## ⚠️ Width Rule

> Buttons must **NEVER** take full width.
> Always place buttons inside columns of 2 or 3 using the layout system.

```html
<!-- ✅ Correct — buttons in limited columns -->
<div class="ght-row">
  <div class="ght-col-2">
    <button type="button" class="ght-btn ght-btn-primary ght-btn-small">
      <span class="ght-btn-text">Save</span>
    </button>
  </div>
  <div class="ght-col-2">
    <button type="button" class="ght-btn ght-btn-secondary ght-btn-small">
      <span class="ght-btn-text">Cancel</span>
    </button>
  </div>
</div>
```

---

## Primary Button

Dark filled background. Used for the main action on a page.

### Small
```html
<button type="button" class="ght-btn ght-btn-primary ght-btn-small">
  <i class="ght-icons ght-icons-save"></i>
  <span class="ght-btn-text">Save</span>
</button>
```

### Medium
```html
<button type="button" class="ght-btn ght-btn-primary ght-btn-medium">
  <i class="ght-icons ght-icons-save"></i>
  <span class="ght-btn-text">Save</span>
</button>
```

### Large
```html
<button type="button" class="ght-btn ght-btn-primary ght-btn-large">
  <i class="ght-icons ght-icons-save"></i>
  <span class="ght-btn-text">Save</span>
</button>
```

### Disabled
```html
<button type="button" class="ght-btn ght-btn-primary ght-disabled ght-btn-small">
  <i class="ght-icons ght-icons-save"></i>
  <span class="ght-btn-text">Save</span>
</button>
```

### Loading
```html
<button type="button" class="ght-btn ght-btn-primary ght-btn-loading ght-btn-small">
  <i class="ght-icons ght-icons-save"></i>
  <span class="ght-btn-text">Save</span>
</button>
```

---

## Secondary Button

Outlined style. Used for secondary or alternative actions.

### Small
```html
<button type="button" class="ght-btn ght-btn-secondary ght-btn-small">
  <span class="ght-btn-text">Cancel</span>
</button>
```

### Medium
```html
<button type="button" class="ght-btn ght-btn-secondary ght-btn-medium">
  <i class="ght-icons ght-icons-save"></i>
  <span class="ght-btn-text">Button</span>
  <i class="ght-icons ght-icons-arrow-d-down"></i>
</button>
```

### Large
```html
<button type="button" class="ght-btn ght-btn-secondary ght-btn-large">
  <i class="ght-icons ght-icons-save"></i>
  <span class="ght-btn-text">Button</span>
  <i class="ght-icons ght-icons-arrow-d-down"></i>
</button>
```

### Disabled
```html
<button type="button" class="ght-btn ght-btn-secondary ght-disabled ght-btn-small">
  <i class="ght-icons ght-icons-save"></i>
  <span class="ght-btn-text">Button</span>
  <i class="ght-icons ght-icons-arrow-d-down"></i>
</button>
```

### Loading
```html
<button type="button" class="ght-btn ght-btn-secondary ght-btn-loading ght-btn-small">
  <i class="ght-icons ght-icons-save"></i>
  <span class="ght-btn-text">Button</span>
  <i class="ght-icons ght-icons-arrow-d-down"></i>
</button>
```

---

## Tertiary Button

No border, no background. Used for low-priority or ghost actions.

### Small
```html
<button type="button" class="ght-btn ght-btn-tertiary ght-btn-small">
  <i class="ght-icons ght-icons-save"></i>
  <span class="ght-btn-text">Button</span>
  <i class="ght-icons ght-icons-arrow-d-down"></i>
</button>
```

### Medium
```html
<button type="button" class="ght-btn ght-btn-tertiary ght-btn-medium">
  <i class="ght-icons ght-icons-save"></i>
  <span class="ght-btn-text">Button</span>
  <i class="ght-icons ght-icons-arrow-d-down"></i>
</button>
```

### Large
```html
<button type="button" class="ght-btn ght-btn-tertiary ght-btn-large">
  <i class="ght-icons ght-icons-save"></i>
  <span class="ght-btn-text">Button</span>
  <i class="ght-icons ght-icons-arrow-d-down"></i>
</button>
```

### Disabled
```html
<button type="button" class="ght-btn ght-btn-tertiary ght-disabled ght-btn-small">
  <i class="ght-icons ght-icons-save"></i>
  <span class="ght-btn-text">Button</span>
  <i class="ght-icons ght-icons-arrow-d-down"></i>
</button>
```

### Loading
```html
<button type="button" class="ght-btn ght-btn-tertiary ght-btn-loading ght-btn-small">
  <i class="ght-icons ght-icons-save"></i>
  <span class="ght-btn-text">Button</span>
  <i class="ght-icons ght-icons-arrow-d-down"></i>
</button>
```

---

## Rules

- ❌ Do not create custom button classes
- ❌ Do not use inline styles (`style=""`)
- ❌ Do not use external libraries
- ❌ Do not make buttons full width
- ❌ Do not use the HTML `disabled` attribute — use `.ght-disabled` instead
- ✔ Always use `.ght-btn` as the base class
- ✔ Always combine with a type class and a size class
- ✔ Always place buttons inside layout columns (`.ght-col-2` or `.ght-col-3` maximum)
- ✔ Always wrap button text in `<span class="ght-btn-text">`
- ✔ Always use `.ght-icons` classes for icons

---

## AI NOTE

```txt
- Base class: .ght-btn (always required)
- Type class: .ght-btn-primary | .ght-btn-secondary | .ght-btn-tertiary
- Size class: .ght-btn-small | .ght-btn-medium | .ght-btn-large
- State class: .ght-disabled | .ght-btn-loading
- Icons are optional but must use .ght-icons classes
- Button text must be wrapped in <span class="ght-btn-text">
- NEVER render buttons at full width
- ALWAYS place buttons in .ght-col-2 or .ght-col-3 columns maximum
- Do NOT use the HTML disabled attribute, use .ght-disabled class instead
```