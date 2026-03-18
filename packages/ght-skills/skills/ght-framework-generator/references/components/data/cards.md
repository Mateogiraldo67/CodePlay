# GHT Card — Component Reference

## Overview

The card is a container that contains a header, content, and footer. It is used to display information in a structured way. Cards can contain buttons, text, images, and other elements.

---

## Card Modifier Classes

These classes are applied directly on the `ght-card` element.

| Class | Description |
|-------|-------------|
| `ght-animate` | Adds a lift/scale animation on `:hover` |
| `ght-active` | Applies an active/selected visual state |
| `ght-hover` | Applies a hover visual state |

---

## Card Variants

| Variant | Description |
|---------|-------------|
| Basic | Standard card with header, content, footer |
| Static Content | Fixed-height scrollable content area via `ght-static` + `data-height` |
| Grid Container | Multiple cards in an auto-wrapping grid via `ght-card-container` |
| Image Card | Card with a top image section via `ght-card-image` |

---

## 1. Basic Card

Used inside `ght-row` / `ght-col-*` layout columns.

```html
<div class="ght-row ght-mt-20">
  <div class="ght-col ght-col-xxl-4 ght-col-xl-4 ght-col-lg-5">
    <div class="ght-card">

      <div class="ght-card-header">
        <span class="ght-card-title">Card Header</span>
        <span class="ght-card-subtitle">Card subtitle</span>
      </div>

      <div class="ght-card-content">
        <p>Card body content goes here.</p>
      </div>

      <div class="ght-card-footer">
        <div class="ght-display-flex ght-justify-between ght-width-100 ght-gap-16">
          <button type="button" class="ght-btn ght-btn-primary ght-btn-small">
            <span class="ght-btn-text">Button</span>
          </button>
          <button type="button" class="ght-btn ght-btn-secondary ght-btn-small">
            <span class="ght-btn-text">Button</span>
          </button>
        </div>
      </div>

    </div>
  </div>
</div>
```

---

## 2. Static Content Card

Use `ght-static` on `ght-card-content` combined with `data-height="Xpx"` to fix the content height and enable internal scroll when content overflows.

```html
<div class="ght-row ght-mt-20">
  <div class="ght-col ght-col-xxl-2 ght-col-xl-3 ght-col-lg-5">
    <div class="ght-card">

      <div class="ght-card-header">
        <span class="ght-card-title">Card Header</span>
        <span class="ght-card-subtitle">Card subtitle</span>
      </div>

      <div class="ght-card-content ght-static" data-height="150px">
        <p>Long content that will scroll inside the fixed height area...</p>
      </div>

      <div class="ght-card-footer">
        <div class="ght-display-flex ght-justify-between ght-width-100 ght-gap-16">
          <button type="button" class="ght-btn ght-btn-primary ght-btn-small">
            <span class="ght-btn-text">Button</span>
          </button>
          <button type="button" class="ght-btn ght-btn-secondary ght-btn-small">
            <span class="ght-btn-text">Button</span>
          </button>
        </div>
      </div>

    </div>
  </div>
</div>
```

> `ght-static` and `data-height` must always be used together on `ght-card-content`.

---

## 3. Grid Container Card

Use `ght-card-container` inside a `ght-col-12` column to automatically arrange multiple cards in a responsive wrapping grid — without needing individual `ght-col-*` per card.

```html
<div class="ght-row ght-mt-20">
  <div class="ght-col ght-col-12">
    <div class="ght-card-container">

      <div class="ght-card">
        <div class="ght-card-header">
          <span class="ght-card-title">Card Header</span>
          <span class="ght-card-subtitle">Card subtitle</span>
        </div>
        <div class="ght-card-content ght-static" data-height="150px">
          <p>Card content here.</p>
        </div>
        <div class="ght-card-footer">
          <div class="ght-display-flex ght-justify-between ght-width-100 ght-gap-16">
            <button type="button" class="ght-btn ght-btn-primary ght-btn-small">
              <span class="ght-btn-text">Button</span>
            </button>
            <button type="button" class="ght-btn ght-btn-secondary ght-btn-small">
              <span class="ght-btn-text">Button</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Repeat ght-card elements as needed -->

    </div>
  </div>
</div>
```

---

## 4. Image Card

Use `ght-card-image` as the first child of `ght-card` to display an image at the top of the card. The header section is omitted in this variant.

```html
<div class="ght-row ght-mt-20">
  <div class="ght-col ght-col-xxl-3 ght-col-xl-4 ght-col-lg-5">
    <div class="ght-card">

      <div class="ght-card-image">
        <img src="https://example.com/image.png" alt="Card image description" />
      </div>

      <div class="ght-card-content">
        <p>Card description text goes here.</p>
      </div>

      <div class="ght-card-footer">
        <div class="ght-display-flex ght-justify-between ght-width-100 ght-gap-16">
          <button type="button" class="ght-btn ght-btn-primary ght-btn-small">
            <span class="ght-btn-text">Button</span>
          </button>
          <button type="button" class="ght-btn ght-btn-secondary ght-btn-small">
            <span class="ght-btn-text">Button</span>
          </button>
        </div>
      </div>

    </div>
  </div>
</div>
```

---

## Classes Summary

| Class | Element | Purpose |
|-------|---------|---------|
| `ght-card` | `div` | Root card container |
| `ght-animate` | modifier on `ght-card` | Hover lift/scale animation |
| `ght-active` | modifier on `ght-card` | Active / selected state |
| `ght-hover` | modifier on `ght-card` | Hover state |
| `ght-card-header` | `div` | Header section — contains title and subtitle |
| `ght-card-title` | `span` | Card title text |
| `ght-card-subtitle` | `span` | Card subtitle text |
| `ght-card-content` | `div` | Main body content area |
| `ght-static` | modifier on `ght-card-content` | Fixes the content height and enables internal scroll |
| `data-height` | attribute on `ght-card-content ght-static` | Sets the fixed height (e.g. `data-height="150px"`) |
| `ght-card-footer` | `div` | Footer section — typically holds action buttons |
| `ght-card-image` | `div` | Image section at the top of an image card |
| `ght-card-container` | `div` | Auto-wrapping grid container for multiple cards |

---

## Layout Patterns

| Use case | Approach |
|----------|----------|
| Fixed number of cards per row | Place each `ght-card` in its own `ght-col-*` column |
| Auto-wrapping variable number of cards | Wrap all `ght-card` elements in `ght-card-container` inside a `ght-col-12` |

---

## 🤖 Agent Rules

1. **Always wrap cards in `ght-row` / `ght-col-*`** unless using `ght-card-container`, which handles its own internal grid.
2. **`ght-static` and `data-height` must be used together** — never use `ght-static` without `data-height`, and never use `data-height` without `ght-static`.
3. **`ght-card-container` goes inside a `ght-col-12`** — it manages its own wrapping layout, so it needs a full-width column.
4. **`ght-card-image` replaces `ght-card-header`** in image cards — do not use both in the same card.
5. **Footer buttons use `ght-display-flex ght-justify-between ght-width-100 ght-gap-16`** as the standard wrapper for the footer button row.
6. **Card modifiers (`ght-animate`, `ght-active`, `ght-hover`) go directly on `ght-card`**, not on any child element.
7. **Always provide an `alt` attribute** on `<img>` inside `ght-card-image`.
8. **Use `ght-btn-small`** for all buttons inside card footers — full-size buttons overflow most card widths.
9. **`ght-card-header` is optional** — omit it for image cards or cards where a title is not needed.
10. **`ght-card-footer` is optional** — omit it for display-only cards with no actions.