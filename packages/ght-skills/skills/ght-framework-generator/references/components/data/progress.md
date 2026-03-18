# GHT Progress — Component Reference

## Overview

The progress component is used to show the progress of a task. It supports animated progress, manual value setting, request-based updates, and color variants.

---

## Color Variants

Color modifier classes are applied on `ght-progress-container`.

| Class | Color | Description |
|-------|-------|-------------|
| *(none)* | Dark blue (default) | Standard progress bar |
| `ght-success` | Green | Success state |
| `ght-error` | Red | Error state |
| `ght-info` | Blue | Info state |
| `ght-warning` | Yellow | Warning state |

---

## HTML Structure

### Basic

```html
<div class="ght-progress-container">
  <div class="ght-progress-bar" id="progress1">
    <span class="ght-progress-label"></span>
  </div>
</div>
```

### With Color Variants

```html
<!-- Success (green) -->
<div class="ght-progress-container ght-success">
  <div class="ght-progress-bar" id="progressSuccess">
    <span class="ght-progress-label"></span>
  </div>
</div>

<!-- Error (red) -->
<div class="ght-progress-container ght-error">
  <div class="ght-progress-bar" id="progressError">
    <span class="ght-progress-label"></span>
  </div>
</div>

<!-- Info (blue) -->
<div class="ght-progress-container ght-info">
  <div class="ght-progress-bar" id="progressInfo">
    <span class="ght-progress-label"></span>
  </div>
</div>

<!-- Warning (yellow) -->
<div class="ght-progress-container ght-warning">
  <div class="ght-progress-bar" id="progressWarning">
    <span class="ght-progress-label"></span>
  </div>
</div>
```

### Classes Summary

| Class | Element | Purpose |
|-------|---------|---------|
| `ght-progress-container` | `div` | Outer track container — receives color modifier |
| `ght-success` | modifier on container | Green progress bar |
| `ght-error` | modifier on container | Red progress bar |
| `ght-info` | modifier on container | Blue progress bar |
| `ght-warning` | modifier on container | Yellow progress bar |
| `ght-progress-bar` | `div` | The animated fill bar — must have a unique `id` |
| `ght-progress-label` | `span` | Percentage label rendered inside the bar — leave empty in HTML |

---

## Usage — JavaScript

An instance of `GHTProgress` must be created for each progress bar.

### Basic / Animated Progress

```javascript
const progress1 = new GHTProgress({
  selector: "#progress1",  // CSS selector targeting the ght-progress-bar element id
  value: 10,               // Initial value
  max: 100,                // Maximum value
  duration: 3000,          // Total animation duration in milliseconds
  onStarted: () => {
    console.log("Progress started");
  },
  onProgress: (currentValue) => {
    console.log("Progressing:", currentValue);
  },
  onCompleted: () => {
    console.log("Progress completed");
  },
});

progress1.start();      // Start the animated progress
progress1.stop();       // Stop / pause the progress
progress1.reset();      // Reset back to initial value
progress1.setValue(50); // Set to a specific value instantly
```

### Request-Based Progress

Use `updateFromRequest()` to update the progress incrementally in sync with an HTTP request or any async operation.

```javascript
const progress2 = new GHTProgress({
  selector: "#progress2",
  value: 10,
  max: 100,
  duration: 3000,
  onStarted: () => console.log("Progress started"),
  onProgress: (currentValue) => console.log("Progressing:", currentValue),
  onCompleted: () => console.log("Progress completed"),
});

// Example: simulate incremental updates from a request
let currentProgress = 0;
const interval = setInterval(() => {
  currentProgress += 10;
  progress2.updateFromRequest(currentProgress);

  if (currentProgress >= 100) {
    clearInterval(interval);
  }
}, 500);
```

---

## Constructor Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `selector` | `string` | CSS selector targeting the `ght-progress-bar` element (e.g. `"#progress1"`) |
| `value` | `number` | Initial progress value |
| `max` | `number` | Maximum value (typically `100`) |
| `duration` | `number` | Animation duration in milliseconds for animated mode |
| `onStarted` | `function` | Callback fired when `start()` is called |
| `onProgress` | `function(currentValue)` | Callback fired on each progress tick. Receives the current value |
| `onCompleted` | `function` | Callback fired when progress reaches `max` |

---

## Instance Methods

| Method | Description |
|--------|-------------|
| `start()` | Starts the animated progress from `value` to `max` over `duration` ms |
| `stop()` | Stops / pauses the progress animation |
| `reset()` | Resets the progress back to the initial `value` |
| `setValue(n)` | Sets the progress to a specific value instantly, with no animation |
| `updateFromRequest(n)` | Updates the progress value incrementally — use this when syncing with HTTP requests |

---

## 🤖 Agent Rules

1. **Always assign a unique `id`** to `ght-progress-bar` — the JS instance binds via `selector`.
2. **Color modifier classes go on `ght-progress-container`**, not on `ght-progress-bar`.
3. **Leave `ght-progress-label` empty in HTML** — the percentage text is injected by the JS instance.
4. **Use `start()` for time-based animations** (e.g. loading screens, file uploads with known duration).
5. **Use `updateFromRequest()` for real async operations** (HTTP fetch, upload progress events) — it lets you push the current progress value as it arrives.
6. **Use `setValue()` for instant jumps** — no animation, useful for resetting to a known state or updating from external data.
7. **One `GHTProgress` instance per bar** — each `ght-progress-bar` element requires its own instance.
8. **Always include `onCompleted`** when the progress reaching 100% should trigger a UI action (e.g. show a success toast or enable a submit button).
9. **Always initialize in `index.js`** inside `DOMContentLoaded` — never inline in HTML.