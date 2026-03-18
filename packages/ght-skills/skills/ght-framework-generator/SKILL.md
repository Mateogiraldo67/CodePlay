---
name: ght-framework-generator
description: 🎯 Enterprise HTML generator for GHTFramework UI components. Validates structure, enforces spacing rules, validates icons, and generates production-ready pages with perfect component fidelity. Ideal for enterprise UI development and design system compliance.
keywords: ["ght", "ghtframework", "ui-framework", "html", "components", "enterprise", "design-system", "validation", "generator"]
version: "1.0.0"
author: "GHTFramework"
license: "MIT"
---

## Purpose

This skill validates and generates HTML pages for the GHTFramework project. It ensures every output strictly follows the component library rules, layout system, and structural conventions before being considered complete.

---

## Validation Rules

Before accepting any generated HTML as valid, verify each rule:

### 🎯 Critical Component Validation
- [ ] **ICONS:** Every `ght-icons-[name]` used exists in the icon documentation (search with `semantic_search` or `file_search`)
- [ ] **ICONS:** All icons use format `<i class="ght-icons ght-icons-[name]"></i>` (BOTH classes)
- [ ] **ICONS:** Base class `ght-icons` is present (required for CSS selectors)
- [ ] **INPUTS:** All text inputs use `ght-textfield-container > ght-textfield-wrapper ght-medium > input`
- [ ] **INPUTS:** NEVER use `ght-textfield-wrapper` directly without container
- [ ] **INPUTS:** All input types follow exact structures from input documentation (search for "inputs.md" or "input components")
- [ ] **SPACING:** Main content has spacing from header (`<main class="ght-pt-24">` or `ght-pt-16`)
- [ ] **SPACING:** All sections have margin spacing (`ght-mb-16`, `ght-mb-24`, `ght-mt-16`)
- [ ] **SPACING:** No sections are cramped together without spacing
- [ ] **TABLES:** All tables wrapped in row/col-12: `<div class="ght-row"><div class="ght-col-12"><table>`
- [ ] **TABLES:** No tables directly in sections (causes edge-to-edge layout)
- [ ] **BUTTONS:** All buttons have base + type + size: `.ght-btn .ght-btn-primary .ght-btn-small`  
- [ ] **BUTTONS:** All buttons contain `<span class="ght-btn-text">Text</span>`
- [ ] **BUTTONS:** No button takes full width (must be in .ght-col-2 or .ght-col-3)
- [ ] **LAYOUT:** Only `.ght-row` and `.ght-col-*` classes used for layout

### Structure
- [ ] The document is valid HTML5
- [ ] `<main>` contains all page sections
- [ ] Sections follow the mandatory order defined in the page type spec (if one exists)
- [ ] `<script src="index.js"></script>` is present at the bottom of `<body>`

### Classes
- [ ] Only GHTFramework classes are used — no custom CSS classes
- [ ] No inline styles (`style="..."`) anywhere in the document
- [ ] Layout uses `.ght-row` and `.ght-col-*` (12-column grid)
- [ ] Component classes match documented names exactly (no variations or abbreviations)

### Interactive Components
- [ ] Every dropdown trigger has `data-ght-toggle="ght-dropdown-menu"`
- [ ] Every `data-ght-dropwdown-target` value matches an existing element `id`
- [ ] Every tab button has `data-target` matching its `ght-tab-content` panel `id`
- [ ] Exactly one tab button has `ght-tab-default-open` per tab group

### JavaScript
- [ ] `index.js` exists
- [ ] All logic is wrapped in `document.addEventListener('DOMContentLoaded', () => { })`
- [ ] No external libraries are imported or referenced
- [ ] No inline `<script>` blocks inside the HTML

### General
- [ ] No external libraries or CDN links
- [ ] No custom CSS files other than GHTFramework
- [ ] No frameworks (React, Vue, Bootstrap, Tailwind, etc.)

---

## Generation Instructions

When generating a new page using this skill:

1. Search for page type spec using `semantic_search("page type spec")` or `file_search("**/*feature*.md")`
2. Apply the mandatory section order for that page type
3. Search for component documentation using `semantic_search` or `file_search` tools
4. Always produce two files: `index.html` and `index.js`
5. Run the validation checklist above before returning the output

---

## Base Page Example

The following is a minimal valid page following GHTFramework conventions:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Report Page</title>
  <!-- GHTFramework CSS -->
</head>
<body>

  <main>

    <!-- 1. Header -->
    <section>
      <!-- Header component -->
    </section>

    <!-- 2. Buttons -->
    <section>
      <div class="ght-row">
        <div class="ght-col-12">
          <button type="button" class="ght-btn ght-btn-primary ght-btn-small">
            <span class="ght-btn-text">Export</span>
          </button>
        </div>
      </div>
    </section>

    <!-- 3. Filters -->
    <section>
      <div class="ght-row">
        <div class="ght-col-4">
          <div class="ght-textfield-container">
            <label class="ght-textfield-label">Search</label>
            <div class="ght-textfield-wrapper ght-medium">
              <input type="text" class="ght-textfield" placeholder="Search...">
            </div>
          </div>
        </div>
        <div class="ght-col-4">
          <div class="ght-select-wrapper">
            <label class="ght-select-label">Status</label>
            <select class="ght-select">
              <option value="1">Option 1</option>
              <option value="2">Option 2</option>
            </select>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. Data Table -->
    <section>
      <div class="ght-row">
        <div class="ght-col-12">
          <table class="ght-table">
            <thead>
              <tr>
                <th>Column 1</th>
                <th>Column 2</th>
                <th>Column 3</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Row 1, Cell 1</td>
                <td>Row 1, Cell 2</td>
                <td>Row 1, Cell 3</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

  </main>

  <script src="index.js"></script>
</body>
</html>
```

```js
// GHT_Framework — Page Logic
// Page: Report Page

document.addEventListener('DOMContentLoaded', () => {

  // Component initialization

  // Page logic

});
```