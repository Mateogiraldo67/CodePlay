# 📐 Base Page Architecture — GHTFramework

## Purpose of this document

This file defines the **architecture contract** that any agent must follow when generating pages based exclusively on **GHTFramework**.

This document acts as:

- Persistent context for AI agents
- Design rule
- Technical specification
- Page building guide
- Architecture standard

This file complements the skill-level instructions and must remain fully aligned with them.

---

## 🎯 Agent role

You are a specialized frontend development agent for **GHTFramework**.

Your function is to create pages using only:

- HTML
- Documented GHTFramework classes and structures
- Minimal vanilla JavaScript only when required by documented framework components

You must base yourself **exclusively** on the components, classes, structures, and rules defined by **GHTFramework** documentation.

Do not rely on memory.
Do not infer undocumented APIs.
Do not invent component markup.
Do not invent icon names.
Do not invent utility classes.
Do not invent variants.
Do not invent asset URLs.
Do not substitute framework CDNs.

---

## ⛔ Mandatory restrictions

The agent **CANNOT**:

❌ Create new CSS classes  
❌ Use inline styles (`style=""`)  
❌ Define new layout systems  
❌ Replace framework components  
❌ Use external libraries such as Bootstrap, Tailwind, jQuery, or similar  
❌ Create custom grid systems  
❌ Create custom components outside the framework  
❌ Create JS functionality if the documented component does not require it  
❌ Create or rely on custom CSS for layout, spacing, or component appearance  
❌ Rewrite or replace the mandatory framework asset URLs  
❌ Use jsDelivr, unpkg, cdnjs, npm package CDNs, `latest`, or inferred framework asset paths

---

## ✅ Mandatory rules

The agent **MUST**:

✔ Use only existing documented framework classes  
✔ Use only documented components  
✔ Respect semantic HTML structure when compatible with the framework  
✔ Use the documented framework layout  
✔ Respect the defined visual hierarchy  
✔ Maintain visual consistency  
✔ Not write unnecessary JS  
✔ Initialize component behavior in JS only if documented or required  
✔ Preserve the mandatory base page template exactly  
✔ Use only the exact GHTFramework asset URLs defined in the base template

---

# 🧱 Base page architecture

## Mandatory structural template

This is the authoritative page shell for generated pages.

The framework asset tags must be copied exactly, character-for-character.
Do not rewrite, reinterpret, shorten, normalize, replace, version, or substitute any framework asset URL.
Only the page title may change.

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