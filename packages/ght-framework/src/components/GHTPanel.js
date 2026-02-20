/**
 * GHTPanel
 * --------
 * Slide-in panel component (side or bottom).
 *
 * PURPOSE:
 * - Displays dynamic content inside a sliding panel.
 * - Supports right-side and bottom positioning.
 * - Optional overlay to block user interaction.
 * - Supports async lifecycle before display.
 * - Provides built-in loader area.
 *
 * POSITIONS:
 * - "right"  → slides from right
 * - "bottom" → slides from bottom
 *
 * DESIGN:
 * - Panel container is created dynamically.
 * - Optionally wrapped in overlay if blockUserInteraction = true.
 * - Visibility controlled via CSS class: "ght-show".
 *
 * STRUCTURE:
 * - Header (title + close button)
 * - Scrollable content area
 * - Footer
 * - Optional loader
 *
 * IMPORTANT FOR AI / LLM:
 * - onBeforeShow can be async and must resolve before showing.
 * - Content can be HTMLElement or string.
 * - Panel does NOT destroy itself when hidden.
 * - Overlay is optional and managed internally.
 *
 * DO NOT:
 * - Manually remove panelContainer from DOM.
 * - Manipulate visibility without using show()/hide().
 * - Assume only one panel exists.
 */
export class GHTPanel {
  constructor({
    width = "300px",
    title = "",
    contentHTML = "",
    footerHTML = "",
    onBeforeShow = null,
    onClosed = null,
    blockUserInteraction = false,
    position = "right",
    keyboard = false,
  }) {
    this.width = width;
    this.title = title;
    this.contentHTML = contentHTML;
    this.onBeforeShow = onBeforeShow;
    this.onClosed = onClosed;
    this.blockUserInteraction = blockUserInteraction;
    this.panelContainer = null;
    this.overlay = null;
    this.header = null;
    this.content = null;
    this.scrollableContent = null;
    this.position = position;
    this.keyboard = keyboard;
    this.footerHTML = footerHTML;
    this.panelLoader = null;

    this.#init();
  }

  #init() {
    this.panelContainer = document.createElement("div");
    this.panelLoader = document.createElement("div");
    this.panelLoader.classList.add("ght-panel-loading");
    this.panelLoader.innerHTML = `<div class="ght-spinner"></div>`;
    this.panelContainer.appendChild(this.panelLoader);

    if (this.position === "right") {
      this.panelContainer.classList.add("ght-panel-container", "ght-right");
      this.panelContainer.style.width = this.width;
      this.panelContainer.style.right = `-${this.width}`;
      this.panelLoader.style.width = this.width;
    }

    if (this.position === "bottom") {
      this.panelContainer.classList.add("ght-panel-container", "ght-bottom");
      this.panelContainer.style.width = "100%";
      this.panelContainer.style.height = this.width;
      this.panelContainer.style.bottom = `-${this.width}`;
    }

    this.header = document.createElement("div");
    this.header.classList.add("ght-panel-header");

    this.header.innerHTML = `    
      <div class="ght-panel-title">${this.title}</div>
      <div class="ght-panel-toggle">
        <i class="ght-icons ght-icons-close"></i>
      </div>
    `;

    this.content = document.createElement("div");
    this.scrollableContent = document.createElement("div");

    this.content.classList.add("ght-panel-content");
    this.scrollableContent.classList.add("ght-panel-scrollable-content");

    if (this.#isHTMLElement(this.contentHTML)) {
      this.scrollableContent.appendChild(this.contentHTML);
    } else if (typeof this.contentHTML === "string") {
      this.scrollableContent.innerHTML = this.contentHTML;
    }

    this.content.appendChild(this.scrollableContent);
    this.footer = document.createElement("div");
    this.footer.classList.add("ght-panel-footer");

    if (this.#isHTMLElement(this.footerHTML)) {
      this.footer.appendChild(this.footerHTML);
    } else if (typeof this.footerHTML === "string") {
      this.footer.innerHTML = this.footerHTML;
    }

    this.panelContainer.appendChild(this.header);
    this.panelContainer.appendChild(this.content);
    this.panelContainer.appendChild(this.footer);

    if (this.blockUserInteraction) {
      this.overlay = document.createElement("div");
      this.overlay.classList.add("ght-panel-overlay");
      this.overlay.appendChild(this.panelContainer);
      document.body.appendChild(this.overlay);
    } else {
      document.body.appendChild(this.panelContainer);
    }

    const closeBtn = this.header.querySelector(".ght-panel-toggle");
    closeBtn.addEventListener("click", () => {
      this.hide();
    });

    if (this.keyboard) {
      document.addEventListener("keydown", this.#handleKeyDown.bind(this));
    }
  }

  handleOutsideClick(event) {
    if (!this.panelContainer.contains(event.target)) {
      this.hide();
    }
  }

  #handleKeyDown(event) {
    if (event.key === "Escape") {
      this.hide();
    }
  }

  #isHTMLElement(value) {
    return value instanceof HTMLElement;
  }

  showLoader() {
    this.panelLoader.style.display = "flex";
  }

  hideLoader() {
    if (this.panelLoader) {
      this.panelLoader.style.display = "none";
    }
  }

  setTitle(title) {
    this.title = title;
    const panelTitle = this.header.querySelector(".ght-panel-title");
    panelTitle.textContent = title;
  }

  setTitleHTML(titleHTML) {
    this.title = titleHTML;
    const panelTitle = this.header.querySelector(".ght-panel-title");
    panelTitle.innerHTML = titleHTML;
  }

  setWidth(width) {
    this.width = width;
    if (this.position === "right") {
      this.panelContainer.style.width = this.width;
      this.panelContainer.style.right = `-${this.width}`;
    }

    if (this.position === "bottom") {
      this.panelContainer.style.width = "100%";
      this.panelContainer.style.height = this.width;
      this.panelContainer.style.bottom = `-${this.width}`;
    }
  }

  setContentHTML(contentHTML) {
    this.contentHTML = contentHTML;
    this.scrollableContent.innerHTML = "";

    if (this.#isHTMLElement(contentHTML)) {
      this.scrollableContent.appendChild(contentHTML);
    } else if (typeof contentHTML === "string") {
      this.scrollableContent.innerHTML = contentHTML;
    }
  }

  setFooterHTML(footerHTML) {
    this.footerHTML = footerHTML;
    this.footer.innerHTML = "";

    if (this.#isHTMLElement(footerHTML)) {
      this.footer.appendChild(footerHTML);
    } else if (typeof footerHTML === "string") {
      this.footer.innerHTML = footerHTML;
    }
  }

  async toggle() {
    const isVisible = this.panelContainer.classList.contains("ght-show");

    if (isVisible) {
      this.hide();
    } else {
      await this.show();
    }
  }

  async show() {
    if (this.onBeforeShow) {
      await this.onBeforeShow();
    }

    this.panelContainer.classList.add("ght-show");

    if (this.blockUserInteraction && this.overlay) {
      this.overlay.classList.add("ght-show");
    }
  }

  hide() {
    this.panelContainer.classList.remove("ght-show");

    if (this.blockUserInteraction && this.overlay) {
      this.overlay.classList.remove("ght-show");
    }

    if (this.onClosed) {
      this.onClosed();
    }
  }
}
