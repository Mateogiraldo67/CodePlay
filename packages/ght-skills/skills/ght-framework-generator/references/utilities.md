# GHT Utility Classes Reference Guide

## 📌 Agent Instructions

When building pages or components, **always use these utility classes** instead of inline styles for layout, spacing, and display properties. Combine classes as needed to achieve the desired layout.

**Usage:** Add class names directly to HTML elements.  
**Example:** `<div class="ght-display-flex ght-justify-between ght-pl-16 ght-pr-16">`

---

## 📐 Display

| Class | CSS Equivalent | Suggested Use |
|-------|---------------|--------------|
| `ght-display-flex` | `display: flex` | Flexible row/column layouts |
| `ght-display-block` | `display: block` | Full-width block elements |
| `ght-display-inline-block` | `display: inline-block` | Inline elements with width/height |
| `ght-display-none` | `display: none` | Hide elements |

---

## 🔀 Flex Direction

| Class | CSS Equivalent | Suggested Use |
|-------|---------------|--------------|
| `ght-display-direction-row` | `flex-direction: row` | Horizontal layout (default flex direction) |
| `ght-display-direction-column` | `flex-direction: column` | Vertical / stacked layout |

> ⚠️ Only applies when `ght-display-flex` is also present.

---

## ↔️ Justify / Alignment (Flex)

| Class | CSS Equivalent | Suggested Use |
|-------|---------------|--------------|
| `ght-justify-center` | `justify-content: center` | Center items horizontally |
| `ght-justify-between` | `justify-content: space-between` | Push items to opposite ends |
| `ght-justify-left` | `justify-content: flex-start` | Align items to the left |
| `ght-justify-right` | `justify-content: flex-end` | Align items to the right |
| `ght-justify-evenly` | `justify-content: space-evenly` | Equal space around all items |

> ⚠️ Only applies when `ght-display-flex` is also present.

---

## 📦 Spacing

### Reset
| Class | CSS Equivalent | Suggested Use |
|-------|---------------|--------------|
| `ght-spacing-0` | `padding: 0` | Remove all padding from an element |

---

## ➡️ Padding — Right (`pr`)

| Class | Value |
|-------|-------|
| `ght-pr-4` | `padding-right: 4px` |
| `ght-pr-8` | `padding-right: 8px` |
| `ght-pr-12` | `padding-right: 12px` |
| `ght-pr-16` | `padding-right: 16px` |
| `ght-pr-20` | `padding-right: 20px` |
| `ght-pr-24` | `padding-right: 24px` |
| `ght-pr-32` | `padding-right: 32px` |
| `ght-pr-40` | `padding-right: 40px` |
| `ght-pr-44` | `padding-right: 44px` |
| `ght-pr-52` | `padding-right: 52px` |

---

## ⬇️ Padding — Bottom (`pb`)

| Class | Value |
|-------|-------|
| `ght-pb-4` | `padding-bottom: 4px` |
| `ght-pb-8` | `padding-bottom: 8px` |
| `ght-pb-12` | `padding-bottom: 12px` |
| `ght-pb-16` | `padding-bottom: 16px` |
| `ght-pb-20` | `padding-bottom: 20px` |
| `ght-pb-24` | `padding-bottom: 24px` |
| `ght-pb-32` | `padding-bottom: 32px` |
| `ght-pb-40` | `padding-bottom: 40px` |
| `ght-pb-44` | `padding-bottom: 44px` |
| `ght-pb-52` | `padding-bottom: 52px` |

---

## ⬅️ Padding — Left (`pl`)

| Class | Value |
|-------|-------|
| `ght-pl-4` | `padding-left: 4px` |
| `ght-pl-8` | `padding-left: 8px` |
| `ght-pl-12` | `padding-left: 12px` |
| `ght-pl-16` | `padding-left: 16px` |
| `ght-pl-20` | `padding-left: 20px` |
| `ght-pl-24` | `padding-left: 24px` |
| `ght-pl-32` | `padding-left: 32px` |
| `ght-pl-40` | `padding-left: 40px` |
| `ght-pl-44` | `padding-left: 44px` |
| `ght-pl-52` | `padding-left: 52px` |

---

## ⬆️ Padding — Top (`pt`)

| Class | Value |
|-------|-------|
| `ght-pt-4` | `padding-top: 4px` |
| `ght-pt-8` | `padding-top: 8px` |
| `ght-pt-12` | `padding-top: 12px` |
| `ght-pt-16` | `padding-top: 16px` |
| `ght-pt-20` | `padding-top: 20px` |
| `ght-pt-24` | `padding-top: 24px` |
| `ght-pt-32` | `padding-top: 32px` |
| `ght-pt-40` | `padding-top: 40px` |
| `ght-pt-44` | `padding-top: 44px` |
| `ght-pt-52` | `padding-top: 52px` |

---

## 📏 Margin

### ⬇️ Margin — Bottom (`mb`)

| Class | Value |
|-------|-------|
| `ght-mb-4` | `margin-bottom: 4px` |
| `ght-mb-8` | `margin-bottom: 8px` |
| `ght-mb-12` | `margin-bottom: 12px` |
| `ght-mb-16` | `margin-bottom: 16px` |
| `ght-mb-20` | `margin-bottom: 20px` |
| `ght-mb-24` | `margin-bottom: 24px` |
| `ght-mb-32` | `margin-bottom: 32px` |
| `ght-mb-40` | `margin-bottom: 40px` |
| `ght-mb-44` | `margin-bottom: 44px` |
| `ght-mb-52` | `margin-bottom: 52px` |

### ⬆️ Margin — Top (`mt`)

| Class | Value |
|-------|-------|
| `ght-mt-4` | `margin-top: 4px` |
| `ght-mt-8` | `margin-top: 8px` |
| `ght-mt-12` | `margin-top: 12px` |
| `ght-mt-16` | `margin-top: 16px` |
| `ght-mt-20` | `margin-top: 20px` |
| `ght-mt-24` | `margin-top: 24px` |
| `ght-mt-32` | `margin-top: 32px` |
| `ght-mt-40` | `margin-top: 40px` |
| `ght-mt-44` | `margin-top: 44px` |
| `ght-mt-52` | `margin-top: 52px` |

### ➡️ Margin — Right (`mr`)

| Class | Value |
|-------|-------|
| `ght-mr-4` | `margin-right: 4px` |
| `ght-mr-8` | `margin-right: 8px` |
| `ght-mr-12` | `margin-right: 12px` |
| `ght-mr-16` | `margin-right: 16px` |
| `ght-mr-20` | `margin-right: 20px` |
| `ght-mr-24` | `margin-right: 24px` |
| `ght-mr-32` | `margin-right: 32px` |
| `ght-mr-40` | `margin-right: 40px` |
| `ght-mr-44` | `margin-right: 44px` |
| `ght-mr-52` | `margin-right: 52px` |

### ⬅️ Margin — Left (`ml`)

| Class | Value |
|-------|-------|
| `ght-ml-4` | `margin-left: 4px` |
| `ght-ml-8` | `margin-left: 8px` |
| `ght-ml-12` | `margin-left: 12px` |
| `ght-ml-16` | `margin-left: 16px` |
| `ght-ml-20` | `margin-left: 20px` |
| `ght-ml-24` | `margin-left: 24px` |
| `ght-ml-32` | `margin-left: 32px` |
| `ght-ml-40` | `margin-left: 40px` |
| `ght-ml-44` | `margin-left: 44px` |
| `ght-ml-52` | `margin-left: 52px` |

---

## 🤖 Agent Rules

1. **Never use inline `style="padding: ..."`** — always use `ght-p*` utility classes instead.
2. **Never use inline `style="margin: ..."`** — always use `ght-m*` utility classes instead.
3. **Never use inline `style="display: ..."`** — always use `ght-display-*` classes.
4. **CRITICAL: Always add spacing between sections** — use `ght-mt-16`, `ght-mt-24`, or `ght-mb-16` between page sections.
5. **Combine classes freely** on the same element to compose layouts.
6. **Only use flex alignment/direction classes** when `ght-display-flex` is also present on the same element.
7. **Use `ght-spacing-0`** to explicitly reset padding when an element inherits unwanted spacing.
8. **Pick the closest available size** if the exact pixel value is not in the scale (e.g. need 10px → use `ght-mt-8` or `ght-mt-12`).

---

## 💡 Common Patterns

### Horizontal toolbar with space between items
```html
<div class="ght-display-flex ght-justify-between ght-pl-16 ght-pr-16 ght-pt-8 ght-pb-8">
  <span>Left content</span>
  <span>Right content</span>
</div>
```

### Centered content block
```html
<div class="ght-display-flex ght-justify-center ght-pt-24 ght-pb-24">
  <p>Centered content</p>
</div>
```

### Vertical stacked card
```html
<div class="ght-display-flex ght-display-direction-column ght-pl-16 ght-pr-16 ght-pt-12 ght-pb-12">
  <h3>Title</h3>
  <p>Description</p>
</div>
```

### Inline badge / tag
```html
<span class="ght-display-inline-block ght-pl-8 ght-pr-8 ght-pt-4 ght-pb-4">
  Label
</span>
```

### Remove inherited padding
```html
<ul class="ght-spacing-0">
  <li>Item</li>
</ul>
```

### Section spacing example
```html
<!-- Header -->
<header class="ght-header ght-header-classic">
  <div class="ght-header-title">
    <span class="ght-header-classic-title-text">Page Title</span>
  </div>
</header>

<!-- Main content with spacing from header -->
<main class="ght-pt-24">

  <!-- Action Buttons Section -->
  <section class="ght-section ght-mb-24">
    <div class="ght-row">
      <div class="ght-col-2">
        <button class="ght-btn ght-btn-primary ght-btn-small">
          <span class="ght-btn-text">Export</span>
        </button>
      </div>
    </div>
  </section>

  <!-- Filters Section (spaced from previous) -->
  <section class="ght-section ght-mb-24">
    <div class="ght-row">
      <div class="ght-col-4">
        <div class="ght-textfield-container">
          <label class="ght-textfield-label">Search</label>
          <div class="ght-textfield-wrapper ght-medium">
            <input type="text" class="ght-textfield" placeholder="Search...">
            <i class="ght-icons ght-icons-search"></i>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Data Table Section (spaced from previous) -->
  <section class="ght-section">
    <div class="ght-row">
      <div class="ght-col-12">
        <div class="ght-table-wrapper">
          <table class="ght-table">
            <!-- table content -->
          </table>
        </div>
      </div>
    </div>
  </section>

</main>
```