---
name: ght-framework-generator
description: 🎯 Enterprise HTML generator for GHTFramework UI components. Validates structure, enforces spacing rules, validates icons, and generates production-ready pages with perfect component fidelity. Ideal for enterprise UI development and design system compliance.
keywords: ["ght", "ghtframework", "ui-framework", "html", "components", "enterprise", "design-system", "validation", "generator"]
version: "1.0.0"
author: "GHTFramework"
license: "MIT"
---

# 🚨 CRITICAL: MANDATORY HTML TEMPLATE

**EVERY HTML PAGE YOU GENERATE MUST START WITH THIS EXACT TEMPLATE:**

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

  <title>PAGE_TITLE_HERE</title>
</head>
<body>

  <!-- MANDATORY HEADER -->
  <header class="ght-header ght-header-classic">
    <div class="ght-header-title">
      <span class="ght-header-classic-title-text">PAGE_TITLE_HERE</span>
    </div>
    <div class="ght-header-tools">
      <i class="ght-icons ght-icons-bell"></i>
      <i class="ght-icons ght-icons-help-center"></i>
      <i class="ght-icons ght-icons-about"></i>
      <i class="ght-icons ght-icons-settings"></i>
    </div>
  </header>

  <!-- MANDATORY MAIN WITH SPACING -->
  <main class="ght-mt-24 ght-container-fluid">
    <!-- YOUR CONTENT GOES HERE - ALWAYS WRAPPED IN SECTIONS -->
  </main>

  <!-- MANDATORY LOCAL JS -->
  <script src="index.js"></script>
</body>
</html>
```

## 🛑 FORBIDDEN - NEVER DO THESE:

- **NEVER** use `<link rel="stylesheet" href="./dist/ght-framework.css">`
- **NEVER** use `<link rel="stylesheet" href="./css/framework.css">`
- **NEVER** use `<script src="./js/framework.js">`
- **NEVER** use local file references for GHTFramework
- **NEVER** use `style="..."` inline styles
- **NEVER** create custom CSS classes
- **NEVER** skip the header structure shown above

## ✅ ALWAYS DO THESE:

1. **START** with the exact template shown above
2. **REPLACE** `PAGE_TITLE_HERE` with actual page title
3. **USE** only the CDN URLs shown (ghtstoragecdn.blob.core.windows.net)
4. **WRAP** all content in `<main class="ght-mt-24">`
5. **ADD** `ght-mb-24` between sections
6. **SEARCH** documentation before using any component

---

## 📖 MANDATORY DOCUMENTATION READING

Before generating any component, you MUST search for and read documentation:

### Step 1: Find Component Documentation

**For Form Components:**
```
# Inputs and form fields
semantic_search("input component documentation GHTFramework")
semantic_search("dropdown component structure")
semantic_search("datepicker component usage")
file_search("**/*inputs.md")
file_search("**/*dropdown.md")
file_search("**/*multi_select.md")
file_search("**/*tag_fields.md")
file_search("**/*transfer_list.md")
file_search("**/*datepicker.md")
file_search("**/*quickfill.md")
file_search("**/*badge.md")
file_search("**/*chips.md")
```

**For Action Components:**
```
# Buttons and interactive elements  
semantic_search("button component documentation GHTFramework")
file_search("**/*buttons.md")
```

**For Data Display:**
```
# Tables, cards, and data components
semantic_search("table component guide")
semantic_search("cards component structure")
semantic_search("tabs component usage")
semantic_search("stepper component guide")
file_search("**/*tables.md")
file_search("**/*ag_grid.md")
file_search("**/*cards.md")
file_search("**/*tabs.md")
file_search("**/*collapse.md")
file_search("**/*stepper.md")
file_search("**/*progress.md")
file_search("**/*images.md")
```

**For Modal and Overlay Components:**
```
# Modals, panels, and overlays
semantic_search("modal component documentation")
semantic_search("panel component usage")
semantic_search("alert component structure")
semantic_search("tooltip component guide")
semantic_search("toast notifications")
semantic_search("onboarding component")
file_search("**/*modal.md")
file_search("**/*panel.md")
file_search("**/*alert.md")
file_search("**/*tooltip.md")
file_search("**/*toast.md")
file_search("**/*onboarding.md")
```

### Step 2: Read Architecture Files
Search for and read these foundation files:
```
# Core framework architecture
semantic_search("architecture guidelines framework")
semantic_search("layout grid system components")
semantic_search("framework utilities documentation")
semantic_search("accessibility guidelines")
file_search("**/*architecture.md")
file_search("**/*layout.md")
file_search("**/*utilities.md")
file_search("**/*framework_index.md")
file_search("**/*accessibility.md")
file_search("**/*hotkeys.md")
file_search("**/*header.md")
file_search("**/*z_index.md")
```

### Step 3: Validate Icons Exist
Before using ANY icon, search for and verify:
```
semantic_search("ght-icons list available icons")
semantic_search("icon library documentation")
file_search("**/*icons.md")
```

**CRITICAL:** Only use icons that exist in the documentation. Never invent icon names.

## JavaScript Template

**ALWAYS** create `index.js` with this structure:

```javascript
// GHTFramework — Page Logic
// Generated by ght-framework-generator skill

document.addEventListener('DOMContentLoaded', () => {

  // Initialize GHTFramework components here if needed
  
  // Page-specific logic here
  
});
```
