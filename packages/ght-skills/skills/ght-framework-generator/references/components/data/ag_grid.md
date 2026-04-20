# GHT Ag-Grid — Integration Reference

## Overview

The GHT CSS has been remade for Ag-Grid compatibility. The theme class to use depends on the Ag-Grid version being used. The GHT CSS must always be loaded **after** the Ag-Grid CSS.

---

## Theme Class by Version

| Ag-Grid Version | Theme Class | CDN Script |
|----------------|-------------|-----------|
| 15 – 19 | `ag-theme-fresh` | `ag-grid-enterprise@15.0.0` |
| 20 – 23 | `ag-theme-fresh` | `ag-grid-enterprise@20.0.0` |
| 24 – 27 | `ag-theme-fresh` | `ag-grid-enterprise@24.0.0` |
| 28 – 32 | `ag-theme-ght` | `ag-grid-enterprise@32.0.0` |

> ⚠️ **For versions 28 to 32, use `.ag-theme-ght`**. For all earlier versions (15–27), use `.ag-theme-fresh`.

---

## HTML Structure by Version

### Version 15–19 (`ag-theme-fresh`)

```html
<head>
  <script src="https://cdn.jsdelivr.net/npm/ag-grid-enterprise@15.0.0/dist/ag-grid-enterprise.min.js"></script>
  <link crossorigin="anonymous" rel="stylesheet" href="https://ghtstoragecdn.blob.core.windows.net/styles/V3.0/main.css" />
</head>

<body>
  <div id="agGrid" ag-grid="agGrid" style="height: 300px; width: 100%" class="ag-theme-fresh"></div>
</body>
```

### Version 20–23 (`ag-theme-fresh`)

```html
<head>
  <script src="https://cdn.jsdelivr.net/npm/ag-grid-enterprise@20.0.0/dist/ag-grid-enterprise.min.js"></script>
  <link crossorigin="anonymous" rel="stylesheet" href="https://ghtstoragecdn.blob.core.windows.net/styles/V3.0/main.css" />
</head>

<body>
  <div id="agGrid" ag-grid="agGrid" style="height: 300px; width: 100%" class="ag-theme-fresh"></div>
</body>
```

### Version 24–27 (`ag-theme-fresh`)

```html
<head>
  <script src="https://cdn.jsdelivr.net/npm/ag-grid-enterprise@24.0.0/dist/ag-grid-enterprise.min.js"></script>
  <link crossorigin="anonymous" rel="stylesheet" href="https://ghtstoragecdn.blob.core.windows.net/styles/V3.0/main.css" />
</head>

<body>
  <div id="agGrid" ag-grid="agGrid" style="height: 300px; width: 100%" class="ag-theme-fresh"></div>
</body>
```

### Version 28–32 (`ag-theme-ght`)

```html
<head>
  <script src="https://cdn.jsdelivr.net/npm/ag-grid-enterprise@32.0.0/dist/ag-grid-enterprise.min.js"></script>
  <link crossorigin="anonymous" rel="stylesheet" href="https://ghtstoragecdn.blob.core.windows.net/styles/V3.0/main.css" />
</head>

<body>
  <div id="agGrid" ag-grid="agGrid" style="height: 300px; width: 100%" class="ag-theme-ght"></div>
</body>
```

---

## GHT CSS URL

The GHT stylesheet to include is always:

```
https://ghtstoragecdn.blob.core.windows.net/styles/V3.0/main.css
```

---

## 🤖 Agent Rules

1. **Always load GHT CSS after the Ag-Grid script** — the GHT styles override Ag-Grid defaults and must come last in `<head>`.
2. **Use `ag-theme-ght` for versions 28–32** and `ag-theme-fresh` for versions 15–27 — using the wrong class will result in unstyled or broken grid appearance.
3. **Always set a fixed `height`** on the grid container — Ag-Grid requires a defined height to render correctly (e.g. `style="height: 300px; width: 100%"`).
4. **Use `width: 100%`** on the grid container to fill its parent column — never use a fixed pixel width unless explicitly required.
5. **The grid container `id` must match** the one referenced in the JS `gridOptions` / `GridOptions` initialization.
6. **Do not add `overflow: hidden`** to the grid container or any of its parent wrappers — it will clip the column tool panel and dropdowns.
7. **When using Ag-Grid with GHTFramework pages**, place the grid inside a `ght-row` / `ght-col-*` layout and wrap it in an `overflow-x: auto` container if horizontal overflow is expected.