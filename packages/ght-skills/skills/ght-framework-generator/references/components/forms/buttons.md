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
| `.ght-btn-error` | Red outlined style — destructive or error action |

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

## Error Button

Red outlined style. Used for destructive or error-state actions.

### Small
```html
<button type="button" class="ght-btn ght-btn-error ght-btn-small">
  <i class="ght-icons ght-icons-save"></i>
  <span class="ght-btn-text">Button</span>
  <i class="ght-icons ght-icons-arrow-d-down"></i>
</button>
```

### Medium
```html
<button type="button" class="ght-btn ght-btn-error ght-btn-medium">
  <i class="ght-icons ght-icons-save"></i>
  <span class="ght-btn-text">Button</span>
  <i class="ght-icons ght-icons-arrow-d-down"></i>
</button>
```

### Large
```html
<button type="button" class="ght-btn ght-btn-error ght-btn-large">
  <i class="ght-icons ght-icons-save"></i>
  <span class="ght-btn-text">Button</span>
  <i class="ght-icons ght-icons-arrow-d-down"></i>
</button>
```

### Disabled
```html
<button type="button" class="ght-btn ght-btn-error ght-disabled ght-btn-small">
  <i class="ght-icons ght-icons-save"></i>
  <span class="ght-btn-text">Button</span>
  <i class="ght-icons ght-icons-arrow-d-down"></i>
</button>
```

### Loading
```html
<button type="button" class="ght-btn ght-btn-error ght-btn-loading ght-btn-small">
  <i class="ght-icons ght-icons-save"></i>
  <span class="ght-btn-text">Button</span>
  <i class="ght-icons ght-icons-arrow-d-down"></i>
</button>
```

---

## Button Group

Button groups are used to group multiple buttons together. They are used to group buttons that are related to each other. You can only include **two buttons per group**.

### Primary Group
```html
<div class="ght-btn-group">
  <button type="button" class="ght-btn ght-btn-primary ght-btn-small">Button 1</button>
  <button type="button" class="ght-btn ght-btn-primary ght-btn-small">
    <i class="ght-icons ght-icons-settings"></i>
  </button>
</div>
```

### Secondary Group
```html
<div class="ght-btn-group">
  <button type="button" class="ght-btn ght-btn-secondary ght-btn-small">Button 1</button>
  <button type="button" class="ght-btn ght-btn-secondary ght-btn-small">
    <i class="ght-icons ght-icons-settings"></i>
  </button>
</div>
```

### Disabled Group
```html
<div class="ght-btn-group">
  <button type="button" class="ght-btn ght-btn-primary ght-btn-small ght-disabled">Button 1</button>
  <button type="button" class="ght-btn ght-btn-primary ght-btn-small ght-disabled">
    <i class="ght-icons ght-icons-settings"></i>
  </button>
</div>
```

---

## FAB Button

Floating Action Button. Circular button used for prominent actions. Comes in two variants: **Icon FAB** and **Text FAB**.

### Icon FAB

#### Small
```html
<button type="button" class="ght-fab-btn ght-fab-btn-small">
  <i class="ght-icons ght-icons-save"></i>
</button>
```

#### Medium
```html
<button type="button" class="ght-fab-btn ght-btn-medium">
  <i class="ght-icons ght-icons-save"></i>
</button>
```

#### Large
```html
<button type="button" class="ght-fab-btn ght-btn-large">
  <i class="ght-icons ght-icons-save"></i>
</button>
```

#### Disabled
```html
<button type="button" disabled class="ght-fab-btn ght-disabled ght-fab-btn-small">
  <i class="ght-icons ght-icons-save"></i>
</button>
```

---

### Text FAB

#### Small
```html
<button type="button" class="ght-fab-btn ght-fab-btn-small">
  Save
</button>
```

#### Medium
```html
<button type="button" class="ght-fab-btn ght-btn-medium">
  Save
</button>
```

#### Large
```html
<button type="button" class="ght-fab-btn ght-btn-large">
  Save
</button>
```

#### Disabled
```html
<button type="button" disabled class="ght-fab-btn ght-disabled ght-fab-btn-small">
  Save
</button>
```

---

## FAB Options (Floating)

Using the classes `ght-top`, `ght-right`, `ght-bottom`, `ght-left`, you can position the options of the FAB button in any of the four corners of the button.

```html
<div class="ght-fab-btn-options-wrapper">

  <button type="button" class="ght-fab-btn ght-fab-btn-small ght-fab-btn-options">
    <i class="ght-icons ght-icons-plus-more"></i>
  </button>

  <div class="ght-fab-btn-options-container ght-right">

    <div class="ght-fab-btn-option">
      <button type="button" class="ght-fab-btn ght-fab-btn-small ght-bg-informative-blue-700">
        <i class="ght-icons ght-icons-save"></i>
      </button>
    </div>

    <div class="ght-fab-btn-option">
      <button type="button" class="ght-fab-btn ght-disabled ght-fab-btn-small">
        <i class="ght-icons ght-icons-delete"></i>
      </button>
    </div>

    <div class="ght-fab-btn-option">
      <button type="button" class="ght-fab-btn ght-fab-btn-small ght-bg-informative-blue-700">
        <i class="ght-icons ght-icons-print"></i>
      </button>
    </div>

  </div>

</div>
```

---

## Rules

- ❌ Do not create custom button classes
- ❌ Do not use inline styles (`style=""`)
- ❌ Do not use external libraries
- ❌ Do not make buttons full width
- ❌ Do not use the HTML `disabled` attribute — use `.ght-disabled` instead (except FAB buttons)
- ✔ Always use `.ght-btn` as the base class for standard buttons
- ✔ Always combine with a type class and a size class
- ✔ Always place buttons inside layout columns (`.ght-col-2` or `.ght-col-3` maximum)
- ✔ Always wrap button text in `<span class="ght-btn-text">`
- ✔ Always use `.ght-icons` classes for icons
- ✔ Button groups must use `.ght-btn-group` wrapper and contain exactly two buttons

---

## AI NOTE

```txt
- Base class: .ght-btn (always required for standard buttons)
- Type class: .ght-btn-primary | .ght-btn-secondary | .ght-btn-tertiary | .ght-btn-error
- Size class: .ght-btn-small | .ght-btn-medium | .ght-btn-large
- State class: .ght-disabled | .ght-btn-loading
- Icons are optional but must use .ght-icons classes
- Button text must be wrapped in <span class="ght-btn-text">
- NEVER render buttons at full width
- ALWAYS place buttons in .ght-col-2 or .ght-col-3 columns maximum
- Do NOT use the HTML disabled attribute for standard buttons, use .ght-disabled class instead
- Button groups use .ght-btn-group wrapper with exactly two buttons
- FAB buttons use .ght-fab-btn base class (not .ght-btn)
- FAB options use .ght-fab-btn-options-wrapper > .ght-fab-btn-options-container with position class (ght-top | ght-right | ght-bottom | ght-left)
```