# GHT Themes & Accessibility — Reference Guide

## Overview

The GHT UI provides a theming system and an accessibility panel that can be triggered from any element on the page. Both are typically accessed from the **page header**. Themes change the visual appearance of all components; accessibility settings allow users to adjust filters, font size, letter spacing, line height, and more.

---

## 1. Themes

### Available Themes

| Theme | Class |
|-------|-------|
| Dark | `ght-theme-dark` |
| Dark (WF Compatibility) | `dark-theme` |

### Available Filters

Filters can be combined with themes at the same time to further change the appearance of components.

| Filter | Class |
|--------|-------|
| High Contrast | `ght-theme-high-contrast` |
| Sepia | `ght-theme-sepia` |
| Monochromatic | `ght-theme-monochromatic` |

---

### How to Use — Toggle Trigger

Any HTML element can toggle the theme by adding the class `ght-theme-toggle`.

```html
<button type="button" id="toggle-theme" class="ght-btn ght-btn-primary ght-theme-toggle">
  Toggle Theme
</button>
```

---

### JavaScript Initialization

Create a `GHTThemes` instance to configure and control the theming behavior.

```javascript
const ghtThemes = new GHTThemes({
  themes: ["ght-theme-dark"],      // Array of available themes to cycle through
  defaultTheme: "ght-theme-dark",  // Default theme on load. Leave empty for light (default)
  toggleSelector: ".ght-theme-toggle", // CSS selector for the toggle trigger element(s)
  persist: true,                   // Persist selected theme in localStorage
  replicate: false,                // Replicate theme to embedded iframes (only if page has iframes)
  onThemeChange: (theme) => {
    console.log("Theme changed:", theme);
  },
});
```

### Constructor Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `themes` | `string[]` | Array of theme classes available to cycle through |
| `defaultTheme` | `string` | Theme applied on load. If empty, defaults to light theme |
| `toggleSelector` | `string` | CSS selector targeting the element(s) that trigger theme toggle |
| `persist` | `boolean` | If `true`, saves the selected theme to `localStorage` |
| `replicate` | `boolean` | If `true`, applies the theme to embedded iframes. Only enable when iframes are present |
| `onThemeChange` | `function` | Callback fired when the theme changes. Receives the new theme class as argument |

### Instance Methods

```javascript
// Set a theme programmatically
// If no theme is provided, it applies the defaultTheme
ghtThemes.setTheme("ght-theme-dark");

// Get the currently active theme class
const current = ghtThemes.getCurrentTheme();
console.log(current); // e.g. "ght-theme-dark"
```

| Method | Returns | Description |
|--------|---------|-------------|
| `setTheme(theme?)` | `void` | Sets a theme by class name. Defaults to `defaultTheme` if no argument passed |
| `getCurrentTheme()` | `string` | Returns the currently active theme class |

---

## 2. Accessibility

The accessibility panel gives users control over visual settings. It is opened by clicking any element with the class `ght-accessibility-toggle`. This toggle is typically placed in the page header.

### Toggle Trigger

```html
<button type="button" class="ght-btn ght-btn-primary ght-accessibility-toggle">
  Toggle Accessibility
</button>
```

### Accessibility Panel Settings

| Setting | Description |
|---------|-------------|
| Filter | Changes the page filter between `sepia`, `high-contrast`, and `monochromatic` |
| Font Size | Adjusts the page font size between `4` and `10` |
| Letter Spacing | Adjusts letter spacing between `-2` and `2` |
| Line Height | Adjusts line height between `1.25` and `2` |
| Delete Cookies | Clears all accessibility preferences saved in `localStorage` |

> All settings changed through the accessibility panel are automatically persisted in `localStorage` and restored on the next page load.

---

## Header Integration

Both the theme toggle and the accessibility toggle are designed to live in the **page header**. Add them as icon buttons or labeled buttons inside the header action area.

```html
<!-- Inside the page header actions area -->
<button type="button" id="toggle-theme" class="ght-btn ght-btn-icon ght-theme-toggle">
  <i class="ght-icons-night-light"></i>
</button>

<button type="button" class="ght-btn ght-btn-icon ght-accessibility-toggle">
  <i class="ght-icons-settings"></i>
</button>
```

---

## 🤖 Agent Rules

1. **Both toggles belong in the header** — place `ght-theme-toggle` and `ght-accessibility-toggle` inside the header actions area, not inline in the page body.
2. **`ght-theme-toggle` requires a `GHTThemes` instance** initialized in `index.js` — the HTML class alone is not enough.
3. **`ght-accessibility-toggle` requires no JS initialization** — the class alone activates the built-in accessibility panel.
4. **Never hardcode theme classes on `<body>` or `<html>`** — let `GHTThemes` manage theme application and persistence.
5. **Set `replicate: false`** unless the page explicitly contains `<iframe>` elements.
6. **Set `persist: true`** by default so users don't lose their theme preference on reload.
7. **Filters and themes are independent** — `ght-theme-dark` and `ght-theme-high-contrast` can be active at the same time.
8. **Use `ght-icons-night-light`** as the icon for the theme toggle button and **`ght-icons-settings`** for the accessibility toggle when an icon-only button is needed.