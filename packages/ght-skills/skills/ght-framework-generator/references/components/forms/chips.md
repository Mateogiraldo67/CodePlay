# GHT Chips — Component Reference

## Overview

Chips are small, interactive elements that represent a piece of information, such as a tag, a category, or a user. They can be used to display a list of items, filter content, or represent a selection.

---

## Sizes

To change the size use the following modifier classes on the `ght-chips` wrapper:

| Size | Class |
|------|-------|
| Default | *(no modifier)* |
| Medium | `ght-medium` |
| Large | `ght-large` |

---

## States

| State | Class on `ght-chip` | Description |
|-------|-------------------|-------------|
| Default | *(no modifier)* | Standard unselected chip |
| Active | `ght-active` | Selected / active chip (filled green) |
| Disabled | `ght-disabled` | Non-interactive, grayed out |

---

## HTML Structure

Chips must be wrapped inside a `ght-chips` container. Each individual chip is a `span` with the `ght-chip` class. Icons are optional but follow a fixed order: left icon → label → close icon.

```html
<!-- Default size -->
<div class="ght-chips">

  <!-- Active chip -->
  <span class="ght-chip ght-active">
    <i class="ght-icons ght-icons-bell"></i>
    Active
    <i class="ght-icons ght-icons-close"></i>
  </span>

  <!-- Default chip -->
  <span class="ght-chip">
    <i class="ght-icons ght-icons-bell"></i>
    Chip
    <i class="ght-icons ght-icons-close"></i>
  </span>

  <!-- Disabled chip -->
  <span class="ght-chip ght-disabled">
    <i class="ght-icons ght-icons-bell"></i>
    Disabled
    <i class="ght-icons ght-icons-close"></i>
  </span>

</div>


<!-- Medium size -->
<div class="ght-chips ght-medium">
  <span class="ght-chip ght-active">
    <i class="ght-icons ght-icons-bell"></i>
    Active
    <i class="ght-icons ght-icons-close"></i>
  </span>
  <span class="ght-chip">
    <i class="ght-icons ght-icons-bell"></i>
    Chip
    <i class="ght-icons ght-icons-close"></i>
  </span>
  <span class="ght-chip ght-disabled">
    <i class="ght-icons ght-icons-bell"></i>
    Disabled
    <i class="ght-icons ght-icons-close"></i>
  </span>
</div>


<!-- Large size -->
<div class="ght-chips ght-large">
  <span class="ght-chip ght-active">
    <i class="ght-icons ght-icons-bell"></i>
    Active
    <i class="ght-icons ght-icons-close"></i>
  </span>
  <span class="ght-chip">
    <i class="ght-icons ght-icons-bell"></i>
    Chip
    <i class="ght-icons ght-icons-close"></i>
  </span>
  <span class="ght-chip ght-disabled">
    <i class="ght-icons ght-icons-bell"></i>
    Disabled
    <i class="ght-icons ght-icons-close"></i>
  </span>
</div>
```

---

## Classes Summary

| Class | Element | Purpose |
|-------|---------|---------|
| `ght-chips` | `div` | Wrapper container — required |
| `ght-medium` | modifier on `ght-chips` | Medium size variant |
| `ght-large` | modifier on `ght-chips` | Large size variant |
| `ght-chip` | `span` | Individual chip — required |
| `ght-active` | modifier on `ght-chip` | Active / selected state (filled green) |
| `ght-disabled` | modifier on `ght-chip` | Disabled state (grayed out, non-interactive) |

---

## 🤖 Agent Rules

1. **Always wrap chips inside `ght-chips`** — never render a `ght-chip` as a standalone element.
2. **Size modifiers go on the wrapper** (`ght-chips`), not on individual chips.
3. **State modifiers go on the chip** (`ght-chip`), not on the wrapper.
4. **Icon order is fixed:** left decorative icon → label text → `ght-icons-close` on the right.
5. **Always use `ght-icons-close`** as the right-side icon when the chip is dismissible.
6. **Never apply both `ght-active` and `ght-disabled`** on the same chip simultaneously.
7. **The left icon is optional** — if no icon is needed, omit it; the label and close icon are sufficient.
8. **Use chips for filtering and tagging** — for status display use `ght-badge` instead.