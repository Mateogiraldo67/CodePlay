# GHT Multiple Select — Component Reference

## Overview

Component that simulates the multiple selection of a native select element, with the possibility of selecting one or more elements, filtering them or selecting them all at the same time, in addition to the ability to inject the information to be rendered customized (object) in real time.

---

## Visual States

| State | Wrapper Class | Description |
|-------|--------------|-------------|
| Default | `ght-multiple-select-wrapper` | Normal enabled state |
| Disabled | `ght-multiple-select-wrapper ght-disabled` | Grayed out, not interactive |
| Error | `ght-multiple-select-wrapper ght-error` | Red border and label, indicates validation error |

---

## HTML Structure

Each instance requires a wrapper `div` with the appropriate state class, a label, a target `div` for the JS component, an optional info/helper text, and a container `div` for the dropdown.

```html
<!-- Default -->
<div class="ght-multiple-select-wrapper">
  <label class="ght-multiple-select-label">Label</label>
  <div id="multiSelect1" class="ght-multiple-select"></div>
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
  <div class="ght-multiple-select-container"></div>
</div>

<!-- Disabled -->
<div class="ght-multiple-select-wrapper ght-disabled">
  <label class="ght-multiple-select-label">Label</label>
  <div id="multiSelect2" class="ght-multiple-select"></div>
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
  <div class="ght-multiple-select-container"></div>
</div>

<!-- Error -->
<div class="ght-multiple-select-wrapper ght-error">
  <label class="ght-multiple-select-label">Label</label>
  <div id="multiSelect3" class="ght-multiple-select"></div>
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
  <div class="ght-multiple-select-container"></div>
</div>
```

### HTML Classes Summary

| Class | Element | Purpose |
|-------|---------|---------|
| `ght-multiple-select-wrapper` | `div` | Outer container for the whole component |
| `ght-disabled` | modifier on wrapper | Applies disabled visual state |
| `ght-error` | modifier on wrapper | Applies error visual state |
| `ght-multiple-select-label` | `label` | Styled label above the select |
| `ght-multiple-select` | `div` | Mount target for the JS instance |
| `ght-info-text` | `span` | Helper/info text shown below the select |
| `ght-multiple-select-container` | `div` | Dropdown options container |

---

## Usage — JavaScript (V4.0+)

> **Note:** In V4.0 the `selector` parameter is used instead of `selectId` and accepts any valid CSS selector. The `init()` method is no longer needed — all parameters are passed directly in the constructor.

### Creating an Instance

```javascript
const multiSelect1 = new GHTMultiSelect({
  selector: "#multiSelect1",
  placeholder: "Select items",
  placeholderSelectAll: "Multiple Selected",
  items: [
    { value: "1", text: "Item 1" },
    { value: "2", text: "Item 2" },
    { value: "3", text: "Item 3" },
    { value: "4", text: "Item 4" },
    { value: "5", text: "Item 5" },
  ],
  itemValueProp: "value",
  itemTextProp: "text",
  filter: true,
  selectAll: true,
  selectAllText: "Select all",
  optionsTooltip: true,
  onChange: (selectedItems) => {
    console.log("Selected items:", selectedItems);
  },
});
```

---

## Constructor Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `selector` | `string` | Any valid CSS selector targeting the mount `div` (e.g. `"#multiSelect1"`) |
| `placeholder` | `string` | Text shown when no item is selected |
| `placeholderSelectAll` | `string` | Text shown when multiple items are selected |
| `items` | `Array<object>` | Array of option objects to display |
| `itemValueProp` | `string` | Property name in each item object used as the value |
| `itemTextProp` | `string` | Property name in each item object used as the display text |
| `filter` | `boolean` | Enables a search/filter input inside the dropdown |
| `selectAll` | `boolean` | Shows a "Select all" option at the top of the list |
| `selectAllText` | `string` | Label for the "Select all" option |
| `optionsTooltip` | `boolean` | Shows a tooltip on hover for each option |
| `onChange` | `function` | Callback fired when selection changes. Receives `selectedItems` array |

---

## Instance Methods

### `setItems(items)`
Replaces the current list of options. Pass an empty array to clear all items.

```javascript
multiSelect1.setItems([
  { value: "10", text: "New Item A" },
  { value: "11", text: "New Item B" },
]);

// Clear all items
multiSelect1.setItems([]);
```

### `getSelectedItems()`
Returns the currently selected items as an array of objects.

```javascript
const selectedItems = multiSelect1.getSelectedItems();
console.log(selectedItems);
// [{ value: "1", text: "Item 1" }, ...]
```

### `setSelectedItems(items)`
Programmatically sets the selected items. Accepts an array of objects matching the same structure as `items`.

```javascript
multiSelect1.setSelectedItems([
  { value: "1", text: "Item 1" },
  { value: "2", text: "Item 2" },
]);
```

---

## 🤖 Agent Rules

1. **Always create one `GHTMultiSelect` instance per component** — one JS instance per HTML `div` target.
2. **Use `selector`** (not `selectId`) in V4.0+. Always pass a valid CSS selector string like `"#myId"`.
3. **Match `itemValueProp` and `itemTextProp`** to the actual property names in your `items` array.
4. **Apply state modifiers** (`ght-disabled`, `ght-error`) on the wrapper `div`, never on inner elements.
5. **Use `setItems([])` to clear** the dropdown options — do not destroy and recreate the instance.
6. **Use `setSelectedItems()`** to preselect values programmatically (e.g. when editing a form).
7. **Always include `ght-multiple-select-container`** as an empty `div` inside the wrapper — it is required for the dropdown to render.