# Tabs Component

## Overview

The **Tabs** component defines tabs in real time, with the ability to show and hide information dynamically. It is responsive and customizable. The component does **not** require an instance or initialization.

Tabs are made up of two parts:
- **Trigger buttons** — generate the action to hide or show content.
- **Content containers** — hold the information shown or hidden depending on the active tab.

The `data-target` attribute on each button must match the `id` of its corresponding `ght-tab-content` container and must be **unique** for each tab. The button with the class `ght-tab-default-open` will be displayed by default.

---

## Usage

### Basic

```html
<!-- Tab triggers -->
<div class="ght-tab-wrapper">
  <div class="ght-tab">
    <button type="button" class="ght-tab-link ght-tab-default-open" data-target="tab1">
      Tab 1
    </button>
    <button type="button" class="ght-tab-link" data-target="tab2">Tab 2</button>
    <button type="button" class="ght-tab-link" data-target="tab3">Tab 3</button>
  </div>
</div>

<!-- Tab content panels -->
<div id="tab1" class="ght-tab-content">Tab1 Content</div>
<div id="tab2" class="ght-tab-content">Tab2 Content</div>
<div id="tab3" class="ght-tab-content">Tab3 Content</div>
```

### With Icon in Tab Button

```html
<button type="button" class="ght-tab-link ght-tab-default-open" data-target="tab1">
  <i class="ght-icons ght-icons-settings"></i>
  Tab 1
</button>
```

### Tabs Overflow

When there are many tabs, they are automatically displayed in a **horizontal scrollable container**. No extra configuration is needed — this behavior is built into the `ght-tab` container.

```html
<div class="ght-tab-wrapper">
  <div class="ght-tab">
    <button type="button" class="ght-tab-link ght-tab-default-open" data-target="tab1">Tab 1</button>
    <button type="button" class="ght-tab-link" data-target="tab2">Tab 2</button>
    <!-- ...more tabs -->
    <button type="button" class="ght-tab-link" data-target="tab18">Tab 18</button>
  </div>
</div>

<div id="tab1" class="ght-tab-content">Tab1 Content</div>
<!-- ...more content panels -->
```

### Draggable Tabs

Tabs can be dragged and reorganized by adding the `ght-draggable` class to the `ght-tab` container.

```html
<div class="ght-tab-wrapper">
  <div class="ght-tab ght-draggable">
    <button type="button" class="ght-tab-link ght-tab-default-open" data-target="tab1">Tab 1</button>
    <button type="button" class="ght-tab-link" data-target="tab2">Tab 2</button>
    <button type="button" class="ght-tab-link" data-target="tab3">Tab 3</button>
  </div>
</div>

<div id="tab1" class="ght-tab-content">Tab1 Content</div>
<div id="tab2" class="ght-tab-content">Tab2 Content</div>
<div id="tab3" class="ght-tab-content">Tab3 Content</div>
```

---

## API Reference

### Trigger Attributes

| Attribute | Value | Required | Description |
|---|---|---|---|
| `data-target` | `"string"` (unique ID) | ✅ Yes | Must match the `id` of the corresponding `ght-tab-content` panel |

### CSS Classes

#### Wrapper & Container

| Class | Description |
|---|---|
| `ght-tab-wrapper` | Outer wrapper for the tab navigation bar |
| `ght-tab` | Container for all tab trigger buttons |
| `ght-draggable` | Enables drag-and-drop reordering of tabs (applied to `ght-tab`) |

#### Tab Buttons

| Class | Description |
|---|---|
| `ght-tab-link` | Base class for each tab trigger button |
| `ght-tab-default-open` | Marks the tab that is active/visible by default |

#### Tab Content

| Class | Description |
|---|---|
| `ght-tab-content` | Applied to each content panel; shown or hidden based on the active tab |

---

## Rules & Best Practices

- Each `data-target` value on a button must be **unique** and match exactly the `id` of its content panel.
- Always add `ght-tab-default-open` to exactly **one** button — the tab shown on initial load.
- The component requires **no JavaScript initialization** — it works out of the box.
- Tabs overflow into a **horizontal scroll** automatically when the tab count exceeds the container width.
- Use `ght-draggable` on the `ght-tab` element (not the wrapper) to enable drag-and-drop reordering.
- Tab buttons can include icons using `<i class="ght-icons ght-icons-{name}"></i>` before the label text.