# GHT Report Page — Structure Reference

## Overview

A Report Page is a list/grid view used to search, filter, and display tabular data. It follows a consistent layout with a top header bar, a filter section, and a data grid below. The agent must always follow this structure when building report pages.

---

## Page Layout — Visual Anatomy

```
┌─────────────────────────────────────────────────────────────┐
│  PAGE HEADER BAR  (title + action icons on the right)       │
├─────────────────────────────────────────────────────────────┤
│  GLOBAL SEARCH BAR  (full-width search input)               │
├─────────────────────────────────────────────────────────────┤
│  QUICK FILL BAR  (toggle/shortcut bar)                      │
├─────────────────────────────────────────────────────────────┤
│  FILTER SECTION                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Filter 1    │  │  Filter 2    │  │  Filter 3    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Filter 4    │  │  Filter 5    │  │  Filter 6    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
├─────────────────────────────────────────────────────────────┤
│  DATA GRID                                                  │
│  ┌──┬──────────┬────────┬──────────┬──────────┬──────────┐  │
│  │☐ │ Col 1    │ Col 2  │  Col 3   │  Col 4   │  Col 5   │  │
│  ├──┼──────────┼────────┼──────────┼──────────┼──────────┤  │
│  │☐ │  data    │  data  │   data   │   data   │   data   │  │
│  │☐ │  data    │  data  │   data   │   data   │   data   │  │
│  └──┴──────────┴────────┴──────────┴──────────┴──────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## Section 1 — Page Header Bar

A dark blue (`#4a6fa5` or equivalent brand color) bar spanning the full width at the top.

- **Left:** Page title (white text, bold)
- **Right:** Icon buttons — notifications (`ght-icons-bell`), messages, help (`ght-icons-question`), settings (`ght-icons-settings`)

```html
<div class="ght-page-header">
  <span class="ght-page-title">New List Customers</span>
  <div class="ght-display-flex ght-justify-right">
    <i class="ght-icons-bell"></i>
    <i class="ght-icons-feedback"></i>
    <i class="ght-icons-question"></i>
    <i class="ght-icons-settings"></i>
  </div>
</div>
```

---

## Section 2 — Global Search Bar

A full-width input bar with a search icon on the left, used for global text search across all records.

- Spans full width of the page
- Placeholder text: `"Search"`
- Icon: `ght-icons-search` on the left

```html
<div class="ght-search-bar">
  <i class="ght-icons-search"></i>
  <input type="text" placeholder="Search" />
</div>
```

---

## Section 3 — Quick Fill Bar

A secondary full-width bar below the search bar. Contains a toggle or shortcut trigger for quick data fill actions.

- Usually contains a toggle switch or button labeled `"Quick Fill"`
- Icon: `ght-icons-quick-fill` or a toggle switch

```html
<div class="ght-quick-fill-bar">
  <input type="checkbox" id="quickFill" />
  <label for="quickFill">Quick Fill</label>
</div>
```

---

## Section 4 — Filter Section

A grid of filter inputs arranged in rows of **4 columns** (can vary). Each filter consists of a label above and an input/select below.

### Filter Types Used
| Input Type | When to Use |
|-----------|-------------|
| Text input | Free-text search fields (e.g. Company, Customer name) |
| `<select>` dropdown | Fixed option lists (e.g. Status, State, Analysis Group) |
| GHTMultipleSelect | Multi-option selection (e.g. Sales Person) |
| Checkbox | Boolean toggles (e.g. "Only Ship to") |

### Filter Grid Structure

```html
<div class="ght-filter-section">

  <!-- Row 1 -->
  <div class="ght-filter-row">
    <div class="ght-filter-item">
      <label>Company</label>
      <input type="text" placeholder="QU" />
    </div>
    <div class="ght-filter-item">
      <label>Customer</label>
      <input type="text" placeholder="Search..." />
    </div>
    <div class="ght-filter-item">
      <label>Status</label>
      <select>
        <option>--Select--</option>
      </select>
    </div>
    <div class="ght-filter-item">
      <label>Location</label>
      <select>
        <option>--Select--</option>
      </select>
    </div>
  </div>

  <!-- Row 2 -->
  <div class="ght-filter-row">
    <div class="ght-filter-item">
      <label>State</label>
      <select>
        <option>--Select--</option>
      </select>
    </div>
    <div class="ght-filter-item">
      <label>Analysis Group</label>
      <select>
        <option>--Select--</option>
      </select>
    </div>
    <div class="ght-filter-item">
      <label>Sales Person</label>
      <input type="text" placeholder="Select..." />
    </div>
    <div class="ght-filter-item">
      <label>Sales Term</label>
      <select>
        <option>--Select--</option>
      </select>
    </div>
  </div>

  <!-- Row 3 (mixed types) -->
  <div class="ght-filter-row">
    <div class="ght-filter-item">
      <label>Customer Type</label>
      <select>
        <option>--Select--</option>
      </select>
    </div>
    <div class="ght-filter-item">
      <label>Customer Group</label>
      <select>
        <option>--Select--</option>
      </select>
    </div>
    <div class="ght-filter-item ght-filter-item--checkbox">
      <input type="checkbox" id="onlyShipTo" />
      <label for="onlyShipTo">Only Ship to</label>
    </div>
  </div>

</div>
```

---

## Section 5 — Data Grid

A full-width HTML table displaying the query results. Rows are selectable via checkboxes.

### Grid Rules
- First column: **checkbox** for row selection (with a "select all" checkbox in the header)
- Second column: **action icons** per row — typically edit (`ght-icons-edit`) and a color/status indicator
- Remaining columns: data fields, centered headers, left-aligned data cells
- Header row: light background, bold text, centered
- Data rows: alternate background (zebra striping optional), left-aligned text

### Grid Structure

```html
<table class="ght-data-grid">
  <thead>
    <tr>
      <th><input type="checkbox" /></th>  <!-- Select all -->
      <th></th>                           <!-- Actions column -->
      <th>Importer</th>
      <th>Status</th>
      <th>Customer #</th>
      <th>Customer</th>
      <th>Bill to Name</th>
      <th>Analysis Group</th>
      <th>Customer Type</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><input type="checkbox" /></td>
      <td>
        <i class="ght-icons-edit"></i>
        <span class="ght-status-indicator"></span>
      </td>
      <td>QU</td>
      <td>0</td>
      <td>QU00005</td>
      <td>MINYARD F. STORE 5</td>
      <td>QU14142 - MINYARD FOOD STORES</td>
      <td>OTHER</td>
      <td>RETAILER</td>
    </tr>
    <!-- More rows... -->
  </tbody>
</table>
```

---

## Full Page Template

```html
<!-- =================== PAGE HEADER =================== -->
<div class="ght-page-header">
  <span class="ght-page-title">Page Title</span>
  <div class="ght-display-flex ght-justify-right">
    <i class="ght-icons-bell"></i>
    <i class="ght-icons-question"></i>
    <i class="ght-icons-settings"></i>
  </div>
</div>

<!-- =================== GLOBAL SEARCH =================== -->
<div class="ght-search-bar">
  <i class="ght-icons-search"></i>
  <input type="text" placeholder="Search" />
</div>

<!-- =================== QUICK FILL =================== -->
<div class="ght-quick-fill-bar">
  <input type="checkbox" id="quickFill" />
  <label for="quickFill">Quick Fill</label>
</div>

<!-- =================== FILTERS =================== -->
<div class="ght-filter-section">
  <div class="ght-filter-row">
    <div class="ght-filter-item">
      <label>Filter Label</label>
      <input type="text" placeholder="..." />
    </div>
    <div class="ght-filter-item">
      <label>Filter Label</label>
      <select><option>--Select--</option></select>
    </div>
    <!-- Repeat filter items (max 4 per row) -->
  </div>
</div>

<!-- =================== DATA GRID =================== -->
<table class="ght-data-grid">
  <thead>
    <tr>
      <th><input type="checkbox" /></th>
      <th></th>
      <th>Column 1</th>
      <th>Column 2</th>
      <th>Column 3</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><input type="checkbox" /></td>
      <td><i class="ght-icons-edit"></i></td>
      <td>Value</td>
      <td>Value</td>
      <td>Value</td>
    </tr>
  </tbody>
</table>
```

---

## 🤖 Agent Rules for Report Pages

1. **Always follow the 5-section order:** Header → Search → Quick Fill → Filters → Grid.
2. **Filter rows hold a maximum of 4 filter items** per row. Wrap to a new row when exceeding 4.
3. **Every filter must have a label** directly above the input — never a placeholder-only filter.
4. **Use `--Select--` as the default option** for all `<select>` dropdowns in filters.
5. **The first two grid columns are always:** checkbox + actions (edit icon + status indicator).
6. **Use `ght-icons-edit`** as the primary row action icon. Add more icons only if the design specifies them.
7. **Never use inline styles** — use GHT utility classes (`ght-display-flex`, `ght-pl-*`, etc.) for spacing and layout.
8. **Use GHTMultipleSelect** for any filter that allows selecting multiple values simultaneously.
9. **Grid headers are centered; data cells are left-aligned** unless the column contains numeric data (right-align numbers).
10. **The page title in the header bar must match** the page/module name exactly as specified.