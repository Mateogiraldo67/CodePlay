# 📝 Inputs — GHTFramework

## Overview

This document defines the **official specification of all input components** for GHTFramework. Any AI agent generating form elements must follow these exact structures.

**CRITICAL:** Every input component has a SPECIFIC structure that must be followed exactly. Never simplify or modify these structures.

---

## 🎯 Agent Instructions  

**MANDATORY:** Use these exact structures. Do not create simplified versions or modify the wrapper hierarchy.

---

## 📄 Text Input

**Mandatory Structure:**
```html
<div class="ght-textfield-container">
  <label class="ght-textfield-label">Label *</label>
  <div class="ght-textfield-wrapper ght-medium">
    <input type="text" class="ght-textfield" placeholder="Placeholder">
    <i class="ght-icons ght-icons-search"></i>
  </div>
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
</div>
```

**Required Elements:**
- `ght-textfield-container` (outer wrapper)
- `ght-textfield-label` (label)
- `ght-textfield-wrapper ght-medium` (input wrapper with size)
- `ght-textfield` (input element)
- Icon is optional but must use valid icons from icons.md
- `ght-info-text` is optional

---

## 📏 Text Input with Unit

**Mandatory Structure:**
```html
<div class="ght-textfield-container">
  <label class="ght-textfield-label">Measure</label>
  <div class="ght-textfield-wrapper ght-medium">
    <input type="text" class="ght-textfield" placeholder="Placeholder">
    <span class="ght-textfield-text">m²</span>
  </div>
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
</div>
```

---

## ☑️ Checkbox

**Mandatory Structure:**
```html
<label class="ght-checkbox-wrapper">
  <input type="checkbox" class="ght-checkbox">
  <span class="ght-checkbox-label">Checkbox</span>
</label>
```

---

## 🔘 Radio Button

**Mandatory Structure:**
```html
<label class="ght-radio-wrapper">
  <input type="radio" class="ght-radio">
  <span class="ght-radio-label">Radio</span>
</label>
```

---

## 📋 Select Dropdown

**Mandatory Structure:**
```html
<div class="ght-select-wrapper">
  <label class="ght-select-label">Label</label>
  <select class="ght-select">
    <option value="1">Option 1</option>
    <option value="2">Option 2</option>
    <option value="3">Option 3</option>
    <option value="4">Option 4</option>
  </select>
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
</div>
```

---

## 📅 Date Input

**Mandatory Structure:**
```html
<div class="ght-date-wrapper">
  <label class="ght-date-label">Date</label>
  <input type="date" class="ght-date">
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
</div>
```

---

## 📝 TextArea

**Mandatory Structure:**
```html
<div class="ght-textarea-wrapper">
  <label class="ght-textarea-label">Label</label>
  <textarea maxlength="200" class="ght-textarea" placeholder="Placeholder"></textarea>
  <div class="ght-display-flex ght-justify-between">
    <div class="ght-display-flex ght-justify-right">
      <span class="ght-info-text">If you need help <a href="#">click here</a></span>
    </div>
    <div class="ght-display-flex ght-justify-right">
      <label class="ght-textarea-counter">0/200</label>
    </div>
  </div>
</div>
```

---

## 📎 File Input

**Mandatory Structure:**
```html
<div class="ght-input-file-wrapper ght-disabled">
  <label class="ght-input-file-label">Label</label>
  <input type="file" class="ght-input-file">
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
</div>
```

---

## 🔢 Number Input

**Mandatory Structure:**
```html
<div class="ght-number-wrapper">
  <label class="ght-number-label">Label</label>
  <div class="ght-number-container">
    <i class="ght-icons ght-icons-less ght-minus"></i>
    <input type="number" class="ght-number" value="0" step="5" min="0" max="20" placeholder="Placeholder">
    <i class="ght-icons ght-icons-more ght-plus"></i>
  </div>
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
</div>
```

---

## 🚫 CRITICAL Agent Rules

1. **NEVER simplify input structures** - always use the complete wrapper hierarchy
2. **NEVER use `<div class="ght-textfield-wrapper">` directly** - it must be inside `ght-textfield-container`
3. **ALWAYS include `ght-medium` size class** in textfield wrappers
4. **VALIDATE icons exist** in icons.md before using in inputs
5. **`ght-info-text` is optional** - only include if help text is needed
6. **Follow the exact class names** - no variations or shortcuts
7. **Use the complete container hierarchy** for each component type

---

## 1. Radio

The native HTML radio input is modified by adding the `ght-radio` base class, which must be inside a `ght-radio-wrapper` label element to correctly add a label or descriptive text (optional).

### Visual States

| State | How to Apply |
|-------|-------------|
| Default | `ght-radio-wrapper` only |
| Checked | Add `checked` attribute to the `<input>` |
| Disabled (CSS) | Add `ght-disabled` modifier to `ght-radio-wrapper` |
| Disabled (native) | Add `disabled` attribute to the `<input>` |
| Error | Add `ght-error` modifier to `ght-radio-wrapper` |

### HTML Structure

```html
<!-- Default -->
<label class="ght-radio-wrapper">
  <input type="radio" class="ght-radio">
  <span class="ght-radio-label">Radio</span>
</label>

<!-- Checked -->
<label class="ght-radio-wrapper">
  <input type="radio" class="ght-radio" checked>
  <span class="ght-radio-label">Checked</span>
</label>

<!-- Disabled (CSS class) -->
<label class="ght-radio-wrapper ght-disabled">
  <input type="radio" class="ght-radio">
  <span class="ght-radio-label">Disabled</span>
</label>

<!-- Disabled (native attribute) -->
<label class="ght-radio-wrapper">
  <input type="radio" class="ght-radio" disabled>
  <span class="ght-radio-label">Disabled</span>
</label>

<!-- Error -->
<label class="ght-radio-wrapper ght-error">
  <input type="radio" class="ght-radio" checked>
  <span class="ght-radio-label">Error</span>
</label>
```

### Classes Summary

| Class | Element | Purpose |
|-------|---------|---------|
| `ght-radio-wrapper` | `label` | Outer wrapper — required |
| `ght-radio` | `input[type="radio"]` | Styles the radio input |
| `ght-radio-label` | `span` | Styles the label text |
| `ght-disabled` | modifier on wrapper | CSS disabled visual state |
| `ght-error` | modifier on wrapper | Red error visual state |

---

## 2. Select

The native HTML select input is modified by adding the `ght-select` base class, which must be inside a wrapper container to correctly add a label or descriptive text (optional).

### Visual States

| State | How to Apply |
|-------|-------------|
| Default | `ght-select-wrapper` only |
| Disabled (CSS) | Add `ght-disabled` modifier to `ght-select-wrapper` |
| Error | Add `ght-error` modifier to `ght-select-wrapper` |
| Large | Add `ght-large` modifier to `ght-select-wrapper` |

### HTML Structure

```html
<!-- Default -->
<div class="ght-select-wrapper">
  <label class="ght-select-label">Label</label>
  <select class="ght-select">
    <option value="1">Option 1</option>
    <option value="2">Option 2</option>
    <option value="3">Option 3</option>
    <option value="4">Option 4</option>
  </select>
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
</div>

<!-- Disabled (CSS class) -->
<div class="ght-select-wrapper ght-disabled">
  <label class="ght-select-label">Label</label>
  <select class="ght-select">
    <option value="1">Option 1</option>
    <option value="2">Option 2</option>
    <option value="3">Option 3</option>
    <option value="4">Option 4</option>
  </select>
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
</div>

<!-- Error -->
<div class="ght-select-wrapper ght-error">
  <label class="ght-select-label">Label</label>
  <select class="ght-select">
    <option value="1">Option 1</option>
    <option value="2">Option 2</option>
    <option value="3">Option 3</option>
    <option value="4">Option 4</option>
  </select>
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
</div>

<!-- Large (with native disabled) -->
<div class="ght-select-wrapper ght-large">
  <label class="ght-select-label">Label</label>
  <select class="ght-select" disabled>
    <option value="1">Option 1</option>
    <option value="2">Option 2</option>
    <option value="3">Option 3</option>
    <option value="4">Option 4</option>
  </select>
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
</div>
```

### Classes Summary

| Class | Element | Purpose |
|-------|---------|---------|
| `ght-select-wrapper` | `div` | Outer wrapper — required |
| `ght-select` | `select` | Styles the select element |
| `ght-select-label` | `label` | Styles the label above |
| `ght-info-text` | `span` | Helper/info text below the select |
| `ght-disabled` | modifier on wrapper | CSS disabled visual state |
| `ght-error` | modifier on wrapper | Red error visual state |
| `ght-large` | modifier on wrapper | Larger size variant |

---

## 3. Date Picker

The native HTML date input is modified by adding the base class `ght-date`, which must be inside a wrapper container to correctly add a label which will show the increment of the element (optional).

### Input Type Variants

| Type | `input type` | Suggested Use |
|------|-------------|--------------|
| Date | `date` | Single date selection |
| Time | `time` | Time of day selection |
| Month | `month` | Month and year selection |
| Week | `week` | Week number selection |

### Visual States

| State | How to Apply |
|-------|-------------|
| Default | `ght-date-wrapper` only |
| Disabled (CSS) | Add `ght-disabled` modifier to `ght-date-wrapper` |
| Error | Add `ght-error` modifier to `ght-date-wrapper` |
| Large | Add `ght-large` modifier to `ght-date-wrapper` |

### HTML Structure

```html
<!-- Date -->
<div class="ght-date-wrapper">
  <label class="ght-date-label">Date</label>
  <input type="date" class="ght-date">
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
</div>

<!-- Disabled (CSS class) -->
<div class="ght-date-wrapper ght-disabled">
  <label class="ght-date-label">Date</label>
  <input type="date" class="ght-date">
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
</div>

<!-- Time -->
<div class="ght-date-wrapper">
  <label class="ght-date-label">Time</label>
  <input type="time" class="ght-date">
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
</div>

<!-- Month -->
<div class="ght-date-wrapper">
  <label class="ght-date-label">Month</label>
  <input type="month" class="ght-date">
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
</div>

<!-- Week -->
<div class="ght-date-wrapper">
  <label class="ght-date-label">Week</label>
  <input type="week" class="ght-date">
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
</div>

<!-- Error -->
<div class="ght-date-wrapper ght-error">
  <label class="ght-date-label">Date</label>
  <input type="date" class="ght-date">
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
</div>

<!-- Large (with native disabled) -->
<div class="ght-date-wrapper ght-large">
  <label class="ght-date-label">Date</label>
  <input type="date" class="ght-date" disabled>
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
</div>
```

### Classes Summary

| Class | Element | Purpose |
|-------|---------|---------|
| `ght-date-wrapper` | `div` | Outer wrapper — required |
| `ght-date` | `input` | Styles the date/time input |
| `ght-date-label` | `label` | Styles the label above |
| `ght-info-text` | `span` | Helper/info text below the input |
| `ght-disabled` | modifier on wrapper | CSS disabled visual state |
| `ght-error` | modifier on wrapper | Red error visual state |
| `ght-large` | modifier on wrapper | Larger size variant |

---

## State Modifiers — Cross-Component Reference

All GHT form components share the same state modifier pattern. Modifiers are always applied to the **wrapper** element, never to the input itself (except native `disabled` and `checked` attributes).

| Modifier | Effect | Applied to |
|----------|--------|-----------|
| `ght-disabled` | Grays out the component, disables interaction via CSS | Wrapper `div` or `label` |
| `ght-error` | Applies red border and red label color | Wrapper `div` or `label` |
| `ght-large` | Renders a larger size variant of the component | Wrapper `div` |

> **Note:** `ght-disabled` and native `disabled` attribute are two different approaches. Use `ght-disabled` for CSS-only visual disabling (the input may still be technically active), and native `disabled` when the input must be truly non-interactive.

---

## 🤖 Agent Rules

1. **Always wrap inputs** — never use `ght-radio`, `ght-select`, or `ght-date` as standalone elements without their wrapper.
2. **State modifiers go on the wrapper**, not on the `<input>` or `<select>` (except native `checked` / `disabled` attributes).
3. **Always include `ght-info-text`** when a helper link or descriptive text is needed below the input.
4. **For radio groups**, wrap multiple `ght-radio-wrapper` labels inside a common parent `div` — do not mix radio groups without a shared `name` attribute on the inputs.
5. **Use `ght-select` for single-option dropdowns**; use `GHTMultipleSelect` for multi-option selection (see MULTIPLESELECT_REFERENCE.md).
6. **Choose the correct `input type`** for date variants: `date`, `time`, `month`, or `week` — do not default everything to `type="date"`.
7. **Never apply both `ght-disabled` and `ght-error`** on the same wrapper simultaneously.
8. **Default select option** should always be `--Select--` or an equivalent empty placeholder as the first `<option>`.