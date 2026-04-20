# 📦 Layout — GHTFramework

## Grid System

The GHT UI grid system is based on a 12-column layout. The grid system is responsive and the columns will re-arrange automatically depending on the screen size. Additionally you can use decimal points to specify the column size even more.

The layout must be included in a HTML element (`div`, `span`, `section`, `main`) and it begins with the class `.ght-row`.

---

## Core Concepts

| Class | Description |
|---|---|
| `.ght-row` | Main flex container |
| `.ght-col` | Base column class (optional) |
| `.ght-col-*` | Defines column width (1–12) |

### Column Calculation

```txt
span / 12 * 100%
```

Examples:
- `.ght-col-6` → 50%
- `.ght-col-4` → 33.33%
- `.ght-col-3` → 25%


---

## Layout Rules

- ❌ Do not redefine `flex`
- ❌ Do not redefine `max-width`
- ❌ Do not create custom media queries
- ✔ Use only framework classes
- ✔ Breakpoints are handled automatically by the system

---

## Usage Examples

### 12 Equal Columns

```html
<div class="ght-row">
  <div class="ght-col ght-col-1">Column 1</div>
  <div class="ght-col ght-col-1">Column 2</div>
  <div class="ght-col ght-col-1">Column 3</div>
  <div class="ght-col ght-col-1">Column 4</div>
  <div class="ght-col ght-col-1">Column 5</div>
  <div class="ght-col ght-col-1">Column 6</div>
  <div class="ght-col ght-col-1">Column 7</div>
  <div class="ght-col ght-col-1">Column 8</div>
  <div class="ght-col ght-col-1">Column 9</div>
  <div class="ght-col ght-col-1">Column 10</div>
  <div class="ght-col ght-col-1">Column 11</div>
  <div class="ght-col ght-col-1">Column 12</div>
</div>
```

### 2 Equal Columns

```html
<div class="ght-row">
  <div class="ght-col ght-col-6">Column 1</div>
  <div class="ght-col ght-col-6">Column 2</div>
</div>
```

### Without `.ght-col` base class (optional)

```html
<!-- .ght-col class is optional -->
<div class="ght-row">
  <div class="ght-col-6">Column 1</div>
  <div class="ght-col-6">Column 2</div>
</div>
```

---

## Responsive

For responsive design, you can use the following classes:

| Class | Breakpoint |
|---|---|
| `.ght-col-xs-*` | 360px |
| `.ght-col-sm-*` | 576px |
| `.ght-col-md-*` | 768px |
| `.ght-col-lg-*` | 992px |
| `.ght-col-xl-*` | 1200px |
| `.ght-col-xxl-*` | 1440px |

### Responsive Example

```html
<div class="ght-row">
  <div class="ght-col ght-col-xs-12 ght-col-sm-12 ght-col-md-6 ght-col-lg-6 ght-col-xl-3 ght-col-xxl-2">Column 1</div>
  <div class="ght-col ght-col-xs-12 ght-col-sm-12 ght-col-md-6 ght-col-lg-6 ght-col-xl-3 ght-col-xxl-2">Column 2</div>
  <div class="ght-col ght-col-xs-12 ght-col-sm-12 ght-col-md-6 ght-col-lg-6 ght-col-xl-3 ght-col-xxl-2">Column 3</div>
  <div class="ght-col ght-col-xs-12 ght-col-sm-12 ght-col-md-6 ght-col-lg-6 ght-col-xl-3 ght-col-xxl-2">Column 4</div>
  <div class="ght-col ght-col-xs-12 ght-col-sm-12 ght-col-md-6 ght-col-lg-6 ght-col-xl-3 ght-col-xxl-2">Column 5</div>
  <div class="ght-col ght-col-xs-12 ght-col-sm-12 ght-col-md-6 ght-col-lg-6 ght-col-xl-3 ght-col-xxl-2">Column 6</div>
</div>
```

---

## AI NOTE

```txt
- Column width is controlled by --ght-span
- Breakpoints override --ght-span only
- Do not redefine flex or max-width in media queries
- Do not create custom media queries
- Only use framework classes
- .ght-col base class is optional but recommended
```