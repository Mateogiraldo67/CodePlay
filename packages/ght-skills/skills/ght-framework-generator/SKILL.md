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
- [ ] **MANDATORY**: Uses exact GHTFramework CDN links in head:
  - [ ] CSS: `https://ghtstoragecdn.blob.core.windows.net/ghtframework/styles/V4.0/main.css`
  - [ ] Icons: `https://ghtstoragecdn.blob.core.windows.net/ghtframework/icons/V2.0/ght-icons.min.css`
  - [ ] JS: `https://ghtstoragecdn.blob.core.windows.net/ghtframework/scripts/V4.0/main.js`
- [ ] **MANDATORY**: Includes exact header structure with `.ght-header .ght-header-classic`
- [ ] **MANDATORY**: `<main class="ght-pt-24">` wraps all page content
- [ ] `<script src="index.js"></script>` is present at the bottom of `<body>`
- [ ] Sections follow the mandatory order defined in the page type spec (if one exists)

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
- [ ] No external libraries or CDN links (except GHTFramework CDNs listed above)
- [ ] No custom CSS files other than GHTFramework
- [ ] No frameworks (React, Vue, Bootstrap, Tailwind, etc.)
- [ ] **FORBIDDEN**: No inline styles (`style="..."`) anywhere in the document
- [ ] **FORBIDDEN**: No custom CSS classes created
- [ ] **FORBIDDEN**: No external JavaScript libraries imported

---

## Generation Instructions

When generating a new page using this skill:

1. Search for page type spec using `semantic_search("page type spec")` or `file_search("**/*feature*.md")`
2. Apply the mandatory section order for that page type
3. **ALWAYS start with the mandatory HTML template shown above** (with correct CDN links)
4. Search for component documentation using `semantic_search` or `file_search` tools
5. Always produce two files: `index.html` and `index.js`
6. Run the validation checklist above before returning the output

### Critical Requirements:
- ✅ **MUST use the exact CDN URLs** shown in the base template
- ✅ **MUST include the exact header structure** with tools icons
- ✅ **MUST wrap content in** `<main class="ght-pt-24">`
- ✅ **MUST use section spacing** with `ght-mb-24` between sections
- ✅ **MUST wrap tables** in `<div class="ght-row"><div class="ght-col-12">`
- ✅ **NEVER use inline styles** or custom CSS classes

---

## Base Page Example

The following is a **MANDATORY** template that EVERY page MUST follow exactly:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- GHTFramework CSS -->
  <link crossorigin="anonymous" rel="stylesheet"
    href="https://ghtstoragecdn.blob.core.windows.net/ghtframework/styles/V4.0/main.css"/>

  <!-- Icons -->
  <link crossorigin="anonymous" rel="stylesheet"
    href="https://ghtstoragecdn.blob.core.windows.net/ghtframework/icons/V2.0/ght-icons.min.css"/>

  <!-- GHTFramework JS -->
  <script crossorigin="anonymous"
    src="https://ghtstoragecdn.blob.core.windows.net/ghtframework/scripts/V4.0/main.js"></script>

  <title>Page Title</title>
</head>
<body>

  <!-- Header -->
  <header class="ght-header ght-header-classic">
    <div class="ght-header-title">
      <span class="ght-header-classic-title-text">Page Title</span>
    </div>
    <div class="ght-header-tools">
      <i class="ght-icons ght-icons-bell"></i>
      <i class="ght-icons ght-icons-help-center"></i>
      <i class="ght-icons ght-icons-about"></i>
      <i class="ght-icons ght-icons-settings"></i>
    </div>
  </header>

  <main class="ght-pt-24">

    <!-- 1. Action Buttons Section -->
    <section class="ght-mb-24">
      <div class="ght-row">
        <div class="ght-col-12">
          <button type="button" class="ght-btn ght-btn-primary ght-btn-small">
            <i class="ght-icons ght-icons-download"></i>
            <span class="ght-btn-text">Export</span>
          </button>
        </div>
      </div>
    </section>

    <!-- 2. Filters Section -->
    <section class="ght-mb-24">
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
              <option value="1">Active</option>
              <option value="2">Inactive</option>
            </select>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Data Table Section -->
    <section class="ght-mb-24">
      <div class="ght-row">
        <div class="ght-col-12">
          <table class="ght-table">
            <thead>
              <tr>
                <th>Column 1</th>
                <th>Column 2</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Sample Data 1</td>
                <td>Sample Data 2</td>
                <td>
                  <button type="button" class="ght-btn ght-btn-secondary ght-btn-small">
                    <i class="ght-icons ght-icons-edit"></i>
                    <span class="ght-btn-text">Edit</span>
                  </button>
                </td>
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