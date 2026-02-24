/**
 * GHTImages
 * ---------
 * Image preview overlay manager.
 *
 * PURPOSE:
 * - Provides a full-screen image preview when clicking images
 *   marked with data-img-preview="true".
 * - Automatically attaches behavior to dynamically added images.
 *
 * DESIGN:
 * - Creates a single global preview container appended to <body>.
 * - When an eligible image is clicked:
 *      - Its src is copied into a preview <img>.
 *      - Overlay is displayed using flex layout.
 * - Overlay can be closed via:
 *      - Close button
 *      - Clicking outside the image
 *      - Pressing Escape
 *
 * IMPORTANT FOR AI / LLM:
 * - Only images with attribute data-img-preview="true" are enhanced.
 * - This component does NOT lazy-load images.
 * - It does NOT clone original images; it only reuses the src.
 * - The preview container is global and reused.
 *
 * DO NOT:
 * - Manually remove the preview container from DOM.
 * - Reinitialize the component multiple times.
 * - Modify container display styles outside this class.
 */
export class GHTImages {
  constructor() {
    /**
     * Overlay container element
     */
    this.container = null;

    /**
     * Preview image element (created lazily)
     */
    this.previewImg = null;
    this.#init();
  }

  /**
   * #init
   * -----
   * Creates overlay container and binds global events.
   */
  #init() {
    this.previewImg = null;
    this.container = document.createElement("div");
    this.container.classList.add("ght-img-preview-container");

    /**
     * Close button container
     */
    const btnCloseContainer = document.createElement("span");
    btnCloseContainer.classList.add("ght-img-preview-close");

    const btnClose = document.createElement("i");
    btnClose.classList.add("ght-icons", "ght-icons-close");
    btnClose.addEventListener("click", () => {
      this.container.style.display = "none";
    });

    btnCloseContainer.appendChild(btnClose);
    this.container.appendChild(btnCloseContainer);
    document.body.appendChild(this.container);

    /**
     * Close on background click
     */
    this.container.addEventListener("click", () => {
      this.container.style.display = "none";
    });

    /**
     * Close on Escape
     */
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        this.container.style.display = "none";
      }
    });

    /**
     * Attach listeners to existing images
     */
    this.#attachImageListeners(
      document.querySelectorAll("[data-img-preview='true']"),
    );

    /**
     * Observe dynamically added images
     */
    this.#observeNewImages();
  }

  /**
   * #attachImageListeners
   * ---------------------
   * Binds click events to images eligible for preview.
   *
   * Prevents double binding using data-gthBound flag.
   */
  #attachImageListeners(images) {
    images.forEach((image) => {
      if (!image.dataset.ghtBound) {
        image.addEventListener("click", () => {
          const src = image.src;

          if (!this.previewImg) {
            this.previewImg = document.createElement("img");
            this.previewImg.classList.add("ght-img-preview");
            this.container.appendChild(this.previewImg);
          }
          this.previewImg.src = src;
          this.previewImg.alt = image.alt || "";
          this.container.style.display = "flex";
        });
        image.dataset.ghtBound = "true";
      }
    });
  }

  /**
   * #observeNewImages
   * -----------------
   * Automatically binds preview behavior
   * to dynamically added images.
   */
  #observeNewImages() {
    const observer = new MutationObserver((mutationsList) => {
      for (const mutation of mutationsList) {
        if (mutation.type === "childList") {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === 1) {
              if (node.matches("[data-img-preview='true']")) {
                this.#attachImageListeners([node]);
              }
              const nested = node.querySelectorAll?.(
                "[data-img-preview='true']",
              );
              if (nested && nested.length) {
                this.#attachImageListeners(nested);
              }
            }
          });
        }
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
  }
}
