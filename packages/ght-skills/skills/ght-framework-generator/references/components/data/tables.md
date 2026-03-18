# 📊 Tables.md — Table Component Specification (GHTFramework)

## 📌 Document Purpose

This document defines the **official specification of the Table component** within the corporate framework **GHTFramework**.

It serves as:

- Technical documentation  
- Component contract  
- AI implementation guide  
- Structural reference  
- Source of truth for table usage  

This file must be used together with:

- Base Page Architecture  
- Layout.md  
- Pages.md  

It does NOT replace them.

---

# 🧩 Component Name

**Table Component**  
Class: `ght-table`  
Wrapper (optional): `ght-table-wrapper`

---

# 🎯 Component Objective

The Table component is designed to display structured data using **native HTML tables** styled exclusively by GHTFramework CSS.

The system remakes the CSS for native tables, meaning:

- No custom table CSS is required
- No external table libraries are allowed
- Native `<table>` must always be used

---

# 🧱 Base Structure (Mandatory)

## Standard Table Structure

```html
<div class="ght-table-wrapper">
  <table class="ght-table">
    <thead>
      <tr>
        <th>Header 1</th>
        <th>Header 2</th>
        <th>Header 3</th>
        <th>Header 4</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Row 1, Cell 1</td>
        <td>Row 1, Cell 2</td>
        <td>Row 1, Cell 3</td>
        <td>Row 1, Cell 4</td>
      </tr>
      <tr>
        <td>Row 2, Cell 1</td>
        <td>Row 2, Cell 2</td>
        <td>Row 2, Cell 3</td>
        <td>Row 2, Cell 4</td>
      </tr>
    </tbody>
  </table>
</div>
📦 Structural Rules
Wrapper (Optional but Recommended)

Class: ght-table-wrapper

Purpose:

Handles overflow

Provides scroll behavior

Maintains layout consistency

Rules:

The wrapper may contain only one table

Do not add custom container classes

Do not replace the wrapper with custom divs

Table (Mandatory)

Every table MUST:

Use <table> native HTML element

Include the class: ght-table

Contain <thead> and <tbody>

Respect semantic HTML structure

Example (minimum valid table):

<table class="ght-table">
  <thead>
    <tr>
      <th>Header</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Value</td>
    </tr>
  </tbody>
</table>

🎨 Hover Behavior

By default, tables include hover effects.

To disable hover effect:

<table class="ght-table ght-no-hover">


Rules:

Do not override hover with custom CSS

Only use the official modifier class

🧭 Text Alignment System

The table supports native text alignment using framework utility classes applied directly to <td> cells.

Available Classes

ght-text-left

ght-text-center

ght-text-right

Alignment Example
<div class="ght-table-wrapper">
  <table class="ght-table">
    <thead>
      <tr>
        <th>Left</th>
        <th>Center</th>
        <th>Right</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="ght-text-left">Left Text</td>
        <td class="ght-text-center">Centered Text</td>
        <td class="ght-text-right">Right Text</td>
      </tr>
    </tbody>
  </table>
</div>


Rules:

Alignment classes must be applied to <td>

Do not use inline styles like style="text-align:center"

🧠 Custom Content Inside Tables

The Table component supports embedding framework elements such as:

Buttons

Icons

Checkboxes

Textfields

Select inputs

Example:

<div class="ght-table-wrapper">
  <table class="ght-table">
    <thead>
      <tr>
        <th>Actions</th>
        <th>Input</th>
        <th>Options</th>
        <th>Status</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>
          <!-- Icons or buttons allowed -->
        </td>
        <td>
          <!-- Framework input component -->
        </td>
        <td>
          <!-- Framework select component -->
        </td>
        <td>
          <!-- Checkbox component -->
        </td>
        <td>
          <!-- Button component -->
        </td>
      </tr>
    </tbody>
  </table>
</div>


Rules:

Only GHTFramework components are allowed inside cells

Do not insert external UI libraries

Do not create custom interactive widgets

📐 Layout Integration Rules

When used inside a page:

Must be placed inside a <section>

Should respect the GHT grid system (.ght-row, .ght-col-*)

Must not break layout hierarchy

Must not redefine width using custom CSS

⛔ Forbidden Practices

The agent MUST NOT:

❌ Create custom table CSS classes

❌ Use inline styles (style="")

❌ Use external table libraries (DataTables, Bootstrap Table, etc.)

❌ Replace <table> with div-based grids

❌ Modify framework table styling

❌ Add custom hover effects

❌ Break semantic structure (thead, tbody)

✅ AI Implementation Rules

When an AI agent generates a table, it MUST:

Use ght-table

Use semantic HTML (thead, tbody, tr, th, td)

Optionally wrap with ght-table-wrapper

Use alignment utilities if needed

Maintain visual consistency with GHTFramework

🧾 Validation Checklist (Internal AI)

Before returning a table:

 Uses native <table>

 Includes class ght-table

 Has <thead> and <tbody>

 No inline styles used

 No custom CSS classes created

 Only framework components inside cells

 Wrapper used correctly (if present)

 Alignment uses ght-text-* classes only

🧬 Contract Statement

Any table that:

Does not use ght-table

Uses custom CSS

Uses external libraries

Breaks semantic HTML structure

is considered:

❌ Non-compliant with GHTFramework

❌ Architecturally invalid

❌ Technically incorrect