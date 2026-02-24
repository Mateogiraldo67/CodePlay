/**
 * GHTAlert
 * --------
 * Modal-style alert / dialog component.
 *
 * PURPOSE:
 * - Displays configurable alert dialogs.
 * - Supports custom content, icons, buttons, and callbacks.
 * - Allows confirm/cancel flows.
 * - Optional outside click and Escape key closing.
 *
 * DESIGN:
 * - A single global container ".ght-alert-container" is used.
 * - Each call to show() creates a new alert box.
 * - Alert content can be:
 *      - Plain text
 *      - HTML string
 *      - DOM Element / DocumentFragment
 *      - Function (render callback)
 *
 * IMPORTANT FOR AI / LLM:
 * - This component injects HTML dynamically.
 * - It manages its own close lifecycle.
 * - It does NOT block background scroll.
 * - It does NOT trap focus.
 *
 * DO NOT:
 * - Manually remove alert DOM elements outside close().
 * - Inject untrusted HTML without sanitization.
 * - Instantiate multiple containers.
 */
export class GHTAlert {
  constructor() {
    /**
     * Global alert container
     */
    this.container = document.querySelector(".ght-alert-container");
    if (!this.container) {
      this.container = document.createElement("div");
      this.container.classList.add("ght-alert-container");
      document.body.appendChild(this.container);
    }
  }

  /**
   * show
   * ----
   * Displays a new alert dialog.
   *
   * @param {Object} config
   * @param {string} config.text - Simple text content
   * @param {string} config.title
   * @param {string} config.icon
   * @param {string} config.iconColor
   * @param {boolean} config.closeBtn
   * @param {boolean} config.confirmBtn
   * @param {string} config.confirmBtnText
   * @param {boolean} config.cancelBtn
   * @param {string} config.cancelBtnText
   * @param {Function} config.onConfirm
   * @param {Function} config.onCancel
   * @param {boolean} config.clickOutside
   * @param {boolean} config.keyboard
   * @param {string|Element|Function} config.body
   *
   * @returns {Object} { close, box, body }
   */
  show({
    text = "",
    title = "",
    icon = "",
    iconColor = "",
    closeBtn = false,
    confirmBtn = true,
    confirmBtnText = "OK",
    cancelBtn = false,
    cancelBtnText = "Cancel",
    onConfirm = null,
    onCancel = null,
    clickOutside = false,
    keyboard = false,
    body = null,
  }) {
    /**
     * Create alert box element
     */
    const alertBox = document.createElement("div");
    alertBox.classList.add("ght-alert");

    alertBox.innerHTML = `
      ${
        closeBtn
          ? `<div class="ght-alert-close"><i class="ght-icons ght-icons-close"></i></div>`
          : ""
      }
      ${
        icon
          ? `<div class="ght-alert-icon"><i class="ght-icons ght-icons-${icon}" style="${
              iconColor ? `background-color:${iconColor}` : ""
            }"></i></div>`
          : ""
      }
      <div class="ght-alert-title">${title || ""}</div>
      <div class="ght-alert-body"></div>
      <div class="ght-alert-buttons ght-mt-8"></div>
    `;

    const bodyContainer = alertBox.querySelector(".ght-alert-body");
    const buttonsContainer = alertBox.querySelector(".ght-alert-buttons");

    const removeKeyboard = () => {
      if (this._escHandler) {
        document.removeEventListener("keydown", this._escHandler);
        this._escHandler = null;
      }
    };
    const removeOutside = () => {
      if (this._outsideHandler) {
        window.removeEventListener("mousedown", this._outsideHandler, true);
        this._outsideHandler = null;
      }
    };
    const close = () => {
      removeKeyboard();
      removeOutside();
      if (alertBox.isConnected) {
        this.container.removeChild(alertBox);
        this.container.classList.remove("ght-show");
      }
    };

    if (body != null) {
      if (typeof body === "string") {
        bodyContainer.innerHTML = body;
      } else if (body instanceof Element || body instanceof DocumentFragment) {
        bodyContainer.appendChild(body);
      } else if (typeof body === "function") {
        body(bodyContainer, {
          close,
          alert: alertBox,
          container: this.container,
        });
      }
    } else {
      const p = document.createElement("div");
      p.className = "ght-alert-text";
      p.textContent = text || "";
      bodyContainer.appendChild(p);
    }

    if (closeBtn) {
      const closeBtnElement = alertBox.querySelector(
        ".ght-alert-close .ght-icons-close",
      );
      closeBtnElement?.addEventListener("click", close);
    }

    if (confirmBtn) {
      const btn = document.createElement("button");
      const span = document.createElement("span");
      span.textContent = confirmBtnText;
      btn.classList.add("ght-btn", "ght-btn-primary", "ght-btn-small");
      btn.appendChild(span);
      btn.addEventListener("click", () => {
        close();
        if (typeof onConfirm === "function")
          onConfirm({ close, body: bodyContainer, alert: alertBox });
      });
      buttonsContainer.appendChild(btn);
    }

    if (cancelBtn) {
      const btn = document.createElement("button");
      const span = document.createElement("span");
      span.textContent = cancelBtnText;
      btn.classList.add("ght-btn", "ght-btn-secondary", "ght-btn-small");
      btn.appendChild(span);
      btn.addEventListener("click", () => {
        close();
        if (typeof onCancel === "function")
          onCancel({ close, body: bodyContainer, alert: alertBox });
      });
      buttonsContainer.appendChild(btn);
    }

    if (clickOutside) {
      this._outsideHandler = (e) => {
        if (!alertBox.contains(e.target)) close();
      };
      window.addEventListener("mousedown", this._outsideHandler, true);
    }

    if (keyboard) {
      this._escHandler = (e) => {
        if (e.key === "Escape") close();
      };
      document.addEventListener("keydown", this._escHandler);
    }

    this.container.appendChild(alertBox);
    this.container.classList.add("ght-show");

    return { close, box: alertBox, body: bodyContainer };
  }
}
