# GHT DatePicker — Component Reference

## Overview

The GHT UI has a custom date picker that can be used to select a date with optional time. It supports date-only, date + time, and date range modes, all configured via the JavaScript constructor.

---

## Variants

| Variant | Description | Key Config |
|---------|-------------|-----------|
| Date Picker | Single date selection | `setTime: false` |
| Date Time Picker | Date + time selection | `setTime: true` |
| Date Range | Select a date range | Use `minDate` / `maxDate` |
| Disabled | Non-interactive | `ght-disabled` on container |

---

## HTML Structure

### Default

```html
<div class="ght-datepicker-container">
  <label class="ght-datepicker-label">Date Picker</label>
  <div class="ght-datepicker-wrapper">
    <input autocomplete="off" id="ghtDatePicker1" type="text" class="ght-datepicker-textfield" placeholder="Placeholder">
    <i class="ght-icons ght-icons-calendar-date ght-datepicker-icon"></i>
  </div>
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
</div>
```

### Disabled

```html
<div class="ght-datepicker-container ght-disabled">
  <label class="ght-datepicker-label">Disabled</label>
  <div class="ght-datepicker-wrapper">
    <input autocomplete="off" id="ghtDatePicker2" type="text" class="ght-datepicker-textfield" placeholder="Placeholder">
    <i class="ght-icons ght-icons-calendar-date ght-datepicker-icon"></i>
  </div>
  <span class="ght-info-text">If you need help <a href="#">click here</a></span>
</div>
```

### Classes Summary

| Class | Element | Purpose |
|-------|---------|---------|
| `ght-datepicker-container` | `div` | Outer wrapper — required |
| `ght-disabled` | modifier on container | Disabled visual state |
| `ght-datepicker-label` | `label` | Label above the field |
| `ght-datepicker-wrapper` | `div` | Wraps input + calendar icon |
| `ght-datepicker-textfield` | `input[type="text"]` | Text input — must have a unique `id` for JS binding |
| `ght-datepicker-icon` | modifier on `ght-icons-calendar-date` | Calendar icon trigger |
| `ght-info-text` | `span` | Optional helper/info text below the field |

> ⚠️ Always set `autocomplete="off"` on the input to prevent browser autocomplete from interfering with the calendar.

---

## Usage — JavaScript

An instance of `GHTDatePicker` must be created for each date picker component.

```javascript
const datePicker = new GHTDatePicker({
  selector: "#ghtDatePicker1",   // CSS selector targeting the input's id
  format: "YYYY/MM/DD hh:mm",   // Display format for the selected date
  weekStart: 1,                  // First day of the week (0 = Sunday, 1 = Monday)
  closeCalendarAtPick: false,    // Close calendar immediately after date selection
  value: "2025/03/10",           // Default pre-selected date value
  setTime: false,                // Show time selector alongside the date calendar
  showFloralDays: true,          // Show floral days — currently blocked/disabled
  showHolidays: true,            // Show holidays — currently blocked/disabled
  minutesInterval: 1,            // Minute step interval in the time selector
  minDate: null,                 // Minimum selectable date (range mode)
  maxDate: null,                 // Maximum selectable date (range mode)
  onChange: (date) => {
    console.log("Selected date:", date);
  },
});
```

### Constructor Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `selector` | `string` | — | CSS selector targeting the `ght-datepicker-textfield` input |
| `format` | `string` | — | Date display format (e.g. `"YYYY/MM/DD"`, `"YYYY/MM/DD hh:mm"`) |
| `weekStart` | `number` | `1` | First day of week: `0` = Sunday, `1` = Monday |
| `closeCalendarAtPick` | `boolean` | `false` | If `true`, closes the calendar immediately after a date is picked |
| `value` | `string` | `null` | Pre-selected date value on init. Must match the `format` |
| `setTime` | `boolean` | `false` | If `true`, shows a time selector (Date Time Picker mode) |
| `showFloralDays` | `boolean` | `true` | ⚠️ Currently blocked — has no effect |
| `showHolidays` | `boolean` | `true` | ⚠️ Currently blocked — has no effect |
| `minutesInterval` | `number` | `1` | Step interval for minutes in the time selector |
| `minDate` | `string \| null` | `null` | Minimum selectable date. Must match `format`. Used for date range |
| `maxDate` | `string \| null` | `null` | Maximum selectable date. Must match `format`. Used for date range |
| `onChange` | `function` | — | Callback fired when a date is selected. Receives the selected date |

---

## Instance Methods

### `getDate()`
Returns the raw input value as a string.

```javascript
const raw = datePicker.getDate();
```

### `getFormattedDate()`
Returns the date formatted according to the `format` parameter.

```javascript
const formatted = datePicker.getFormattedDate();
console.log(formatted); // e.g. "2025/03/10"
```

### `setDate(date)`
Sets the date programmatically. The value must match the configured `format`.

```javascript
datePicker.setDate("2025/03/10");
```

### `toggleCalendar()`
Programmatically shows or hides the calendar dropdown.

```javascript
datePicker.toggleCalendar();
```

---

## Format Reference

| Token | Output | Example |
|-------|--------|---------|
| `YYYY` | 4-digit year | `2025` |
| `MM` | 2-digit month | `03` |
| `DD` | 2-digit day | `10` |
| `hh` | 2-digit hour (24h) | `00` |
| `mm` | 2-digit minutes | `00` |
| `ss` | 2-digit seconds | `00` |

**Common format examples:**

| Use case | Format string |
|----------|--------------|
| Date only | `"YYYY/MM/DD"` |
| Date + Time | `"YYYY/MM/DD hh:mm"` |
| Date + Full Time | `"YYYY/MM/DD hh:mm:ss"` |

---

## 🤖 Agent Rules

1. **Always assign a unique `id`** to each `ght-datepicker-textfield` input — the JS instance binds via `selector`.
2. **Always set `autocomplete="off"`** on the input to prevent browser interference.
3. **Always use `type="text"`** on the input — never `type="date"` (this is a custom picker, not a native date input).
4. **`ght-disabled` goes on the container** (`ght-datepicker-container`), not on the input.
5. **The `value` must match the `format`** — mismatched formats will result in incorrect default values.
6. **For Date Time Picker**, set `setTime: true` and include `hh:mm` in the `format` string.
7. **For Date Range**, set `minDate` and `maxDate` — both must match the configured `format`.
8. **`showFloralDays` and `showHolidays` are currently blocked** — include them in the config if required by the spec but they have no visual effect.
9. **Always initialize in `index.js`** inside `DOMContentLoaded` — never inline in HTML.
10. **Do not confuse `ght-datepicker-textfield`** with the native `ght-date` input class — they are separate components for different use cases. Use `GHTDatePicker` when a custom calendar UI is needed.