# GHT Tooltip — Component Reference

## Overview

Component to display in real time a tooltip or information popup box to any component or element. No JavaScript initialization is required — tooltips are activated purely via a `data-*` attribute.

---

## How It Works

Add the `data-ght-tooltip` attribute to **any HTML element** to display a tooltip on hover. No JS instance or wrapper needed.

```html
<button type="button" class="ght-btn ght-btn-primary ght-btn-small" data-ght-tooltip="Tooltip example">
  <span class="ght-btn-text">Hover me</span>
</button>
```

The tooltip text is taken directly from the attribute value.

---

## Usage on Any Element

The `data-ght-tooltip` attribute works on any HTML element — buttons, inputs, icons, spans, divs, etc.

```html
<!-- Button -->
<button type="button" class="ght-btn ght-btn-primary ght-btn-small" data-ght-tooltip="Save changes">
  <span class="ght-btn-text">Save</span>
</button>

<!-- Icon -->
<i class="ght-icons ght-icons-information" data-ght-tooltip="More information"></i>

<!-- Input wrapper -->
<div class="ght-textfield-wrapper" data-ght-tooltip="Enter your full name">
  <input type="text" class="ght-textfield" placeholder="Full name" />
</div>

<!-- Any element -->
<span data-ght-tooltip="This is a tooltip">Hover over me</span>
```

---

## Attribute Reference

| Attribute | Value | Purpose |
|-----------|-------|---------|
| `data-ght-tooltip` | `string` | The text to display in the tooltip on hover |

---

## 🤖 Agent Rules

1. **No JS initialization needed** — `data-ght-tooltip` is the only thing required to activate a tooltip.
2. **No wrapper element needed** — add the attribute directly to the element that should trigger the tooltip.
3. **Works on any HTML element** — buttons, icons, inputs, divs, spans, table cells, etc.
4. **Tooltip text is plain text only** — do not pass HTML tags as the attribute value.
5. **Always use `data-ght-tooltip`** — never use `title=""` as a substitute; it produces native browser tooltips which are not styled by the framework.
6. **Add tooltips to icon-only buttons** — whenever a button has no visible label, `data-ght-tooltip` is mandatory to convey its purpose to the user.
7. **Do not add tooltips to disabled elements** — tooltips may not fire reliably on elements with the `disabled` attribute or `ght-disabled` class.