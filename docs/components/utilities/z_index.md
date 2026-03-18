# Z-Index — GHTFramework

## Overview

The z-index property specifies the stack order of an element. An element with greater stack order is always in front of an element with a lower stack order. This is the default z-index value for each component.

---

## Z-Index Scale

| Component | CSS Variable | Value |
|-----------|-------------|-------|
| Onboarding | `--onboarding-z-index` | 400 |
| Toast | `--toast-z-index` | 350 |
| Tooltip | `--tooltip-z-index` | 300 |
| Image Preview | `--image-preview-container-z-index` | 300 |
| Alert | `--alert-container-z-index` | 300 |
| Feedback | `--feedback-container-z-index` | 250 |
| Accessibility | `--accessibility-container-z-index` | 250 |
| Panel | `--panel-container-z-index` | 250 |
| Hotkeys | `--hotkeys-z-index` | 200 |
| Panel Overlay | `--panel-overlay-z-index` | 200 |
| Dropdown Menu | `--dropdown-menu-z-index` | 150 |
| Loader | `--loader-container-z-index` | 150 |
| Modal | `--modal-z-index` | 100 |
| Autocomplete | `--autocomplete-container-z-index` | 10 |
| Multiple Select | `--multiple-select-z-index` | 10 |
| Datepicker Calendar | `--datepicker-calendar-z-index` | 10 |

---

## Stack Order — Visual Reference

```
400 ─── Onboarding          (always on top)
350 ─── Toast
300 ─── Tooltip / Image Preview / Alert
250 ─── Feedback / Accessibility / Panel
200 ─── Hotkeys / Panel Overlay
150 ─── Dropdown Menu / Loader
100 ─── Modal
 10 ─── Autocomplete / Multiple Select / Datepicker Calendar
```

---

## 🤖 Agent Rules

1. **Never manually set `z-index`** on any GHTFramework component — the framework manages stacking order through its CSS variables.
2. **Never override these CSS variables** unless explicitly instructed and documented.
3. **When stacking issues occur** (e.g. a dropdown appears behind a modal), do not patch with inline `z-index` — report the conflict and check if the parent container has an unintended `z-index` or `transform` context.
4. **Components with the same z-index value** (e.g. Tooltip and Image Preview at 300) are stacked by DOM order — the one declared later in the HTML appears on top.
5. **Custom page elements** must use z-index values **below 10** to avoid conflicting with any GHTFramework component.