# GHT Image Gallery — Component Reference

## Overview

The image gallery can be used to display a collection of images using the `ght-image-gallery` class. It uses a display grid with a default width of **150px per image**. Clicking an image triggers a full preview — no JavaScript initialization required.

---

## HTML Structure

Place the gallery inside a `ght-row` / `ght-col-12` layout. Each image is wrapped in a `ght-image-gallery-item` div.

```html
<div class="ght-row ght-mt-20">
  <div class="ght-col ght-col-12">
    <div class="ght-image-gallery">

      <div class="ght-image-gallery-item">
        <img
          class="ght-image-gallery-image"
          src="https://example.com/image1.png"
          alt="Image 1"
          data-img-preview="true"
          data-ght-tooltip="Click To Preview"
        >
      </div>

      <div class="ght-image-gallery-item">
        <img
          class="ght-image-gallery-image"
          src="https://example.com/image2.png"
          alt="Image 2"
          data-img-preview="true"
          data-ght-tooltip="Click To Preview"
        >
      </div>

      <div class="ght-image-gallery-item">
        <img
          class="ght-image-gallery-image"
          src="https://example.com/image3.png"
          alt="Image 3"
          data-img-preview="true"
          data-ght-tooltip="Click To Preview"
        >
      </div>

      <!-- Add more ght-image-gallery-item elements as needed -->

    </div>
  </div>
</div>
```

---

## Classes & Attributes Summary

| Class / Attribute | Element | Purpose |
|-------------------|---------|---------|
| `ght-image-gallery` | `div` | Grid container — required |
| `ght-image-gallery-item` | `div` | Wrapper for each individual image |
| `ght-image-gallery-image` | `img` | Styles the image within the grid cell |
| `data-img-preview="true"` | attribute on `img` | Enables full-screen preview on click |
| `data-ght-tooltip` | attribute on `img` | Tooltip shown on hover (e.g. `"Click To Preview"`) |
| `alt` | attribute on `img` | Image description — always required |

---

## 🤖 Agent Rules

1. **No JavaScript initialization needed** — `data-img-preview="true"` activates the click-to-preview behavior automatically.
2. **Always wrap the gallery in `ght-col-12`** — the gallery grid uses the full column width to auto-arrange images.
3. **Each image must be wrapped in `ght-image-gallery-item`** — never place `ght-image-gallery-image` directly inside `ght-image-gallery`.
4. **Always add `data-img-preview="true"`** to every image that should be clickable for preview.
5. **Always add `data-ght-tooltip="Click To Preview"`** to images with preview enabled — it communicates the interaction to the user.
6. **Always provide a meaningful `alt` attribute** on every `<img>` element.
7. **Images are auto-sized to 150px width by default** — do not override the grid cell width with custom styles.