# GHT Transfer List — Component Reference

## Overview

The Transfer List component allows users to move items between two lists — an **Available** list and a **Selected** list. It supports filtering, bulk transfer, and individual item transfer via control buttons.

---

## Visual Structure

```
┌─────────────────────┐  ┌──────┐  ┌─────────────────────┐
│  Available    0/5   │  │  »   │  │  Selected     0/2   │
│ ┌─────────────────┐ │  │  >   │  │ ┌─────────────────┐ │
│ │ Filter availab🔍│ │  │  <   │  │ │ Filter selecte 🔍│ │
│ └─────────────────┘ │  │  «   │  │ └─────────────────┘ │
│  ☐  Item 1          │  └──────┘  │  ☐  Item 6          │
│  ☐  Item 2          │            │  ☐  Item 7          │
│  ☐  Item 3          │            │                     │
└─────────────────────┘            └─────────────────────┘
```

### Control Buttons

| Button | Icon | Action |
|--------|------|--------|
| `»` | `ght-icons-two-arrow-d-right` | Move ALL items to Selected |
| `>` | `ght-icons-arrow-d-right` | Move selected items to Selected |
| `<` | `ght-icons-arrow-d-left` | Move selected items back to Available |
| `«` | `ght-icons-two-arrow-d-left` | Move ALL items back to Available |

---

## HTML Structure

```html
<div class="ght-transfer-list-container" id="ght-transferList">

  <!-- Available List -->
  <div class="ght-transfer-list">
    <div class="ght-transfer-list-header ght-available-header">
      <div class="ght-display-flex ght-justify-left">
        <span class="ght-transfer-list-title">Available</span>
      </div>
      <div class="ght-display-flex ght-justify-right">
        <span class="ght-transfer-list-count-available"></span>
      </div>
    </div>
    <div class="ght-transfer-list-body">
      <div class="ght-transfer-list-filter">
        <div class="ght-textfield-wrapper ght-medium">
          <input type="text" class="ght-textfield ght-transfer-list-filter-available" placeholder="Filter available...">
          <i class="ght-icons ght-icons-search"></i>
        </div>
      </div>
      <div class="ght-transfer-list-items ght-available"></div>
    </div>
  </div>

  <!-- Transfer Controls -->
  <div class="ght-transfer-list-controls">

    <!-- Move all to selected -->
    <button type="button" class="ght-fab-btn ght-fab-btn-small ght-transfer-control ght-transfer-list-add-all">
      <i class="ght-icons ght-icons-two-arrow-d-right"></i>
    </button>

    <!-- Move selected items to selected list -->
    <button type="button" class="ght-fab-btn ght-fab-btn-small ght-transfer-control ght-transfer-list-add-item">
      <i class="ght-icons ght-icons-arrow-d-right"></i>
    </button>

    <!-- Move selected items back to available -->
    <button type="button" class="ght-fab-btn ght-fab-btn-small ght-transfer-control ght-transfer-list-remove-item">
      <i class="ght-icons ght-icons-arrow-d-left"></i>
    </button>

    <!-- Move all back to available -->
    <button type="button" class="ght-fab-btn ght-fab-btn-small ght-transfer-control ght-transfer-list-remove-all">
      <i class="ght-icons ght-icons-two-arrow-d-left"></i>
    </button>

  </div>

  <!-- Selected List -->
  <div class="ght-transfer-list">
    <div class="ght-transfer-list-header ght-selected-header">
      <div class="ght-display-flex ght-justify-left">
        <span class="ght-transfer-list-title">Selected</span>
      </div>
      <div class="ght-display-flex ght-justify-right">
        <span class="ght-transfer-list-count-selected"></span>
      </div>
    </div>
    <div class="ght-transfer-list-body">
      <div class="ght-transfer-list-filter">
        <div class="ght-textfield-wrapper ght-medium">
          <input type="text" class="ght-textfield ght-transfer-list-filter-selected" placeholder="Filter selected...">
          <i class="ght-icons ght-icons-search"></i>
        </div>
      </div>
      <div class="ght-transfer-list-items ght-selected"></div>
    </div>
  </div>

</div>
```

### HTML Classes Summary

| Class | Element | Purpose |
|-------|---------|---------|
| `ght-transfer-list-container` | `div` | Root wrapper — must have a unique `id` for JS binding |
| `ght-transfer-list` | `div` | Individual list panel (used twice: available + selected) |
| `ght-transfer-list-header` | `div` | Header row of a list panel |
| `ght-available-header` | modifier on header | Marks header as the Available side |
| `ght-selected-header` | modifier on header | Marks header as the Selected side |
| `ght-transfer-list-title` | `span` | Title text inside the header |
| `ght-transfer-list-count-available` | `span` | Auto-populated available count (e.g. `0/5`) |
| `ght-transfer-list-count-selected` | `span` | Auto-populated selected count (e.g. `0/2`) |
| `ght-transfer-list-body` | `div` | Container for filter input + items list |
| `ght-transfer-list-filter` | `div` | Wraps the filter input field |
| `ght-transfer-list-filter-available` | modifier on `ght-textfield` | Binds filter input to the available list |
| `ght-transfer-list-filter-selected` | modifier on `ght-textfield` | Binds filter input to the selected list |
| `ght-transfer-list-items` | `div` | Items mount point — populated by JS |
| `ght-available` | modifier on items div | Marks as the available items container |
| `ght-selected` | modifier on items div | Marks as the selected items container |
| `ght-transfer-list-controls` | `div` | Wrapper for the 4 transfer control buttons |
| `ght-transfer-control` | modifier on button | Marks a button as a transfer action trigger |
| `ght-transfer-list-add-all` | modifier on button | Moves all items to selected |
| `ght-transfer-list-add-item` | modifier on button | Moves checked items to selected |
| `ght-transfer-list-remove-item` | modifier on button | Moves checked items back to available |
| `ght-transfer-list-remove-all` | modifier on button | Moves all items back to available |
| `ght-fab-btn` | `button` | Floating action button base style |
| `ght-fab-btn-small` | modifier on button | Small size variant for FAB buttons |

---

## Usage — JavaScript

An instance of the `GHTTransferList` class must be created for each transfer list component.

```javascript
const ghtTransferList = new GHTTransferList({
  selector: "#ght-transferList",   // CSS selector targeting the container id
  availableList: [
    { Text: "Item 1", Value: "1" },
    { Text: "Item 2", Value: "2" },
    { Text: "Item 3", Value: "3" },
    { Text: "Item 4", Value: "4" },
    { Text: "Item 5", Value: "5" },
  ],
  selectedList: [
    { Text: "Item 6", Value: "6" },
    { Text: "Item 7", Value: "7" },
  ],
  itemValueProp: "Value",          // Property name used as the item value
  itemTextProp: "Text",            // Property name used as the display label
  onChange: (selectedItems) => {
    console.log("Selected items:", selectedItems);
  },
});
```

### Constructor Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `selector` | `string` | CSS selector targeting the `ght-transfer-list-container` element |
| `availableList` | `Array<object>` | Items to populate the Available list on init |
| `selectedList` | `Array<object>` | Items to populate the Selected list on init |
| `itemValueProp` | `string` | Property name in each object used as the item value |
| `itemTextProp` | `string` | Property name in each object used as the display text |
| `onChange` | `function` | Callback fired when the selection changes. Receives the current selected items array |

---

## Instance Methods

### `getAvailableItems()`
Returns the current items in the Available list.

```javascript
const available = ghtTransferList.getAvailableItems();
```

### `getSelectedItems()`
Returns the current items in the Selected list.

```javascript
const selected = ghtTransferList.getSelectedItems();
```

### `addItem(item, list)`
Adds a new item to either list programmatically.

```javascript
// Add to Available list
ghtTransferList.addItem({ Text: "Item 8", Value: "8" }, "available");

// Add to Selected list
ghtTransferList.addItem({ Text: "Item 8", Value: "8" }, "selected");
```

| Parameter | Type | Values | Description |
|-----------|------|--------|-------------|
| `item` | `object` | Any object | Must match the same structure as `availableList` / `selectedList` items |
| `list` | `string` | `"available"` \| `"selected"` | Target list to add the item to |

---

## 🤖 Agent Rules

1. **Always assign a unique `id`** to `ght-transfer-list-container` — the JS instance binds to it via `selector`.
2. **Leave `ght-transfer-list-items` empty in HTML** — items are injected by the `GHTTransferList` JS instance, never hardcoded.
3. **Leave count spans empty in HTML** — `ght-transfer-list-count-available` and `ght-transfer-list-count-selected` are auto-populated by JS.
4. **Always initialize in `index.js`** inside `DOMContentLoaded` — never inline in HTML.
5. **Match `itemValueProp` and `itemTextProp`** exactly to the property names used in `availableList` and `selectedList` objects.
6. **Never change the order of the 4 control buttons** — the visual order (add-all, add-item, remove-item, remove-all) must always be top to bottom.
7. **Use `addItem()` to add items programmatically** after init — do not destroy and recreate the instance.
8. **`onChange` receives the selected list** at the time of the change — use it to sync state with a form or backend.