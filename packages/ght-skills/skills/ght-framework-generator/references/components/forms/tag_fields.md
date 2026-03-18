# GHT Tag Field — Component Reference

## Overview

The Tag Field allows users to add multiple tags to a field and remove them as needed. It supports initial tag population, duplicate control, scrollable layout, and programmatic tag management.

---

## Variants

| Variant | Description |
|---------|-------------|
| Default | Tags wrap into multiple rows inside a fixed container |
| Scrollable (`ght-scrollable`) | Tags appear in a single horizontal row with horizontal scroll |

---

## HTML Structure

### Default (multi-row wrapping)

Tags stack vertically as rows fill up. The `ght-tag-container` is placed **below** the input wrapper.

```html
<div class="ght-tag-field-wrapper">
  <label class="ght-tag-field-label">Label</label>
  <div class="ght-tag-field-container">
    <div class="ght-tag-field-input-wrapper">
      <input type="text" id="ght-tag-input" class="ght-tag-input" placeholder="Add a tag..." />
      <i class="ght-icons ght-icons-close ght-tag-field-input-clear"></i>
    </div>
    <div class="ght-tag-container"></div>
  </div>
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
</div>
```

### Scrollable (single-row horizontal scroll)

Add `ght-scrollable` to the wrapper. The `ght-tag-container` is placed **before** the input wrapper so tags appear to the left of the input.

```html
<div class="ght-tag-field-wrapper ght-scrollable">
  <label class="ght-tag-field-label">Label</label>
  <div class="ght-tag-field-container">
    <div class="ght-tag-container"></div>
    <div class="ght-tag-field-input-wrapper">
      <input type="text" id="ght-tag-input" class="ght-tag-input" placeholder="Add a tag..." />
      <i class="ght-icons ght-icons-close ght-tag-field-input-clear"></i>
    </div>
  </div>
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
</div>
```

> ⚠️ **DOM order matters:** In the scrollable variant, `ght-tag-container` must come **before** `ght-tag-field-input-wrapper`. In the default variant, it comes **after**.

---

## Classes Summary

| Class | Element | Purpose |
|-------|---------|---------|
| `ght-tag-field-wrapper` | `div` | Outer wrapper — required |
| `ght-scrollable` | modifier on wrapper | Enables single-row horizontal scroll mode |
| `ght-tag-field-label` | `label` | Label displayed above the field |
| `ght-tag-field-container` | `div` | Inner container holding input + tag area |
| `ght-tag-field-input-wrapper` | `div` | Wraps the text input and clear icon |
| `ght-tag-input` | `input[type="text"]` | The tag entry input — must have a unique `id` for JS binding |
| `ght-tag-field-input-clear` | modifier on `ght-icons-close` | Clear button icon for the input field |
| `ght-tag-container` | `div` | Mount point where tags are rendered by JS — leave empty in HTML |
| `ght-info-text` | `span` | Optional helper/info text below the field |

---

## Usage — JavaScript

An instance of `GHTTagField` must be created for each tag field component.

```javascript
const initialTags = [
  "CSS", "Javascript", "C#", "HTML", "React",
  "VB.Net", "Angular", "Python", "Java", "SQL",
];

const tagField = new GHTTagField({
  selector: "#ght-tag-input",  // CSS selector targeting the input's id
  initialTags: initialTags,    // Array of strings to pre-populate on init
  allowDuplicates: false,      // Whether duplicate tag values are allowed
  addTagOnBlur: false,         // If true, adds the current input value as a tag on blur
  onChange: (tags) => {
    console.log("Tags:", tags);
  },
});
```

### Constructor Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `selector` | `string` | CSS selector targeting the `ght-tag-input` element (e.g. `"#ght-tag-input"`) |
| `initialTags` | `string[]` | Array of tag strings to display on initialization |
| `allowDuplicates` | `boolean` | If `false`, prevents adding a tag that already exists |
| `addTagOnBlur` | `boolean` | If `true`, automatically adds the typed value as a tag when the input loses focus |
| `onChange` | `function` | Callback fired whenever tags ch ange. Receives the current tags array |

---

## Instance Methods

### `addTag(tag)`
Adds a tag programmatically.

```javascript
tagField.addTag("Test");
```

### `getTags()`
Returns all current tags as an array of strings.

```javascript
const tags = tagField.getTags();
console.log(tags); // ["CSS", "Javascript", ...]
```

### `clearTags()`
Removes all tags from the field.

```javascript
tagField.clearTags();
```

---

## 🤖 Agent Rules

1. **Always assign a unique `id`** to the `ght-tag-input` element — the JS instance binds to it via `selector`.
2. **Leave `ght-tag-container` empty in HTML** — tags are rendered by the JS instance, never hardcoded.
3. **DOM order of `ght-tag-container` vs `ght-tag-field-input-wrapper` is critical:**
   - Default: input wrapper **first**, tag container **second**
   - Scrollable: tag container **first**, input wrapper **second**
4. **`ght-scrollable` goes on the wrapper** (`ght-tag-field-wrapper`), not on any inner element.
5. **Use `initialTags`** to pre-populate tags on init — do not manually inject tag HTML.
6. **Set `allowDuplicates: false`** by default unless the use case explicitly requires duplicate tags.
7. **Use `addTag()` / `clearTags()`** for programmatic control — do not manipulate the DOM directly.
8. **Always initialize in `index.js`** inside `DOMContentLoaded` — never inline in the HTML file.