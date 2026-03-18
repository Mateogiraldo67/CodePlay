# GHT Badge — Component Reference

## Overview

Badges are used to highlight an item's status or to indicate that an item requires attention. They are typically used to display a small amount of information, such as a numeric value or a short piece of text.

---

## 1. Status Badge

### Variants

| Variant | Class | Default Icon | Close Icon |
|---------|-------|-------------|------------|
| Success | `ght-success` | `ght-icons-success` | `ght-icons-close` |
| Error | `ght-error` | `ght-icons-error` | `ght-icons-close` |
| Warning | `ght-warning` | `ght-icons-alert-2` | `ght-icons-close` |
| Information | `ght-info` | `ght-icons-information` | `ght-icons-close` |

### Badge Layouts

Each variant supports three layouts: text only, icon + text, text + close icon.

---

### HTML Structure

```html
<!-- ======= SUCCESS ======= -->

<!-- Text only -->
<span class="ght-badge ght-success">Success</span>

<!-- Icon left + Text -->
<span class="ght-badge ght-success">
  <i class="ght-icons ght-icons-success"></i>
  Success
</span>

<!-- Text + Close icon right -->
<span class="ght-badge ght-success">
  Success
  <i class="ght-icons ght-icons-close"></i>
</span>


<!-- ======= ERROR ======= -->

<!-- Text only -->
<span class="ght-badge ght-error">Error</span>

<!-- Icon left + Text -->
<span class="ght-badge ght-error">
  <i class="ght-icons ght-icons-error"></i>
  Error
</span>

<!-- Text + Close icon right -->
<span class="ght-badge ght-error">
  Error
  <i class="ght-icons ght-icons-close"></i>
</span>


<!-- ======= WARNING ======= -->

<!-- Text only -->
<span class="ght-badge ght-warning">Warning</span>

<!-- Icon left + Text -->
<span class="ght-badge ght-warning">
  <i class="ght-icons ght-icons-alert-2"></i>
  Warning
</span>

<!-- Text + Close icon right -->
<span class="ght-badge ght-warning">
  Warning
  <i class="ght-icons ght-icons-close"></i>
</span>


<!-- ======= INFORMATION ======= -->

<!-- Text only -->
<span class="ght-badge ght-info">Information</span>

<!-- Icon left + Text -->
<span class="ght-badge ght-info">
  <i class="ght-icons ght-icons-information"></i>
  Information
</span>

<!-- Text + Close icon right -->
<span class="ght-badge ght-info">
  Information
  <i class="ght-icons ght-icons-close"></i>
</span>
```

### Classes Summary

| Class | Element | Purpose |
|-------|---------|---------|
| `ght-badge` | `span` | Base badge class — required on all badges |
| `ght-success` | modifier on `ght-badge` | Green success style |
| `ght-error` | modifier on `ght-badge` | Red error style |
| `ght-warning` | modifier on `ght-badge` | Yellow warning style |
| `ght-info` | modifier on `ght-badge` | Blue information style |

---

## 2. Notification Badge

A notification badge overlays a counter on top of an icon. The counter bubble uses the same status color variants as the status badge.

### Notification Badge Color Variants

| Counter Color | Class on `ght-notification-badge-text` |
|--------------|----------------------------------------|
| Green (success) | `ght-success` |
| Red (error) | `ght-error` |
| Yellow (warning) | `ght-warning` |
| Blue (info) | `ght-info` |

### HTML Structure

```html
<!-- Bell icon with success (green) counter -->
<span class="ght-notification-badge">
  <i class="ght-icons ght-icons-bell ght-icon-size-32"></i>
  <span class="ght-notification-badge-text ght-success">3</span>
</span>

<!-- User icon with error (red) counter -->
<span class="ght-notification-badge">
  <i class="ght-icons ght-icons-user ght-icon-size-32"></i>
  <span class="ght-notification-badge-text ght-error">5</span>
</span>

<!-- Store icon with warning (yellow) counter -->
<span class="ght-notification-badge">
  <i class="ght-icons ght-icons-store ght-icon-size-32"></i>
  <span class="ght-notification-badge-text ght-warning">5</span>
</span>

<!-- Shopping cart icon with info (blue) counter -->
<span class="ght-notification-badge">
  <i class="ght-icons ght-icons-shopping-cart ght-icon-size-32"></i>
  <span class="ght-notification-badge-text ght-info">5</span>
</span>
```

### Classes Summary

| Class | Element | Purpose |
|-------|---------|---------|
| `ght-notification-badge` | `span` | Wrapper that positions the counter over the icon |
| `ght-notification-badge-text` | `span` | The counter bubble |
| `ght-success` | modifier on `ght-notification-badge-text` | Green counter |
| `ght-error` | modifier on `ght-notification-badge-text` | Red counter |
| `ght-warning` | modifier on `ght-notification-badge-text` | Yellow counter |
| `ght-info` | modifier on `ght-notification-badge-text` | Blue counter |
| `ght-icon-size-32` | modifier on `ght-icons` | Sets icon size to 32px |

---

## 🤖 Agent Rules

1. **Always apply `ght-badge` as the base class** before any variant modifier (`ght-success`, `ght-error`, etc.).
2. **Icon placement defines layout:** icon before text = left icon; icon after text = dismiss/close button on the right.
3. **Always use `ght-icons-close`** as the right-side icon when the badge is dismissible — never use a custom close element.
4. **Use the correct default icon per variant:** `ght-icons-success` for success, `ght-icons-error` for error, `ght-icons-alert-2` for warning, `ght-icons-information` for info.
5. **For notification badges**, always wrap both the icon and the counter inside `ght-notification-badge` — never place the counter outside the wrapper.
6. **Always set `ght-icon-size-32`** on the icon inside a notification badge to ensure correct counter positioning.
7. **The counter color is independent of the icon** — choose the `ght-notification-badge-text` variant based on the urgency/status of the notification, not the icon used.
8. **Never nest a `ght-badge` inside a `ght-notification-badge`** — they are two separate, independent components.