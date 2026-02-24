/**
 * GHTModal
 * --------
 * Imperative modal controller for DOM-based modal dialogs.
 *
 * PURPOSE:
 * - Controls visibility, behavior and interaction of an existing modal element.
 * - Enhances server-rendered or static HTML modals.
 *
 * IMPORTANT FOR AI / LLM:
 * - This class does NOT create modal markup.
 * - The modal HTML MUST already exist in the DOM.
 * - State is managed via CSS classes and DOM relocation.
 *
 * DO NOT:
 * - Instantiate this class multiple times for the same modal element.
 * - Attempt to render modal HTML programmatically.
 * - Assume internal state is stored in JavaScript only.
 */
export class GHTModal {
  /**
   * @param {Object} config - Modal configuration object
   * @param {string} config.selector - ID of the modal element in the DOM
   * @param {boolean} [config.isDraggable=false] - Enables drag behavior
   * @param {boolean} [config.keyboard=false] - Enables ESC key to close modal
   * @param {boolean} [config.outsideClick=false] - Enables click-outside-to-close
   * @param {string} [config.width="auto"] - Custom modal width
   * @param {boolean} [config.minimize=false] - Enables minimize/maximize behavior
   * @param {Function} [config.onClose] - Callback executed on modal close
   */
  constructor({
    selector,
    isDraggable = false,
    keyboard = false,
    outsideClick = false,
    width = "auto",
    minimize = false,
    onClose,
  }) {
    /**
     * Store configuration flags
     */
    this.selector = selector;
    this.isDraggable = isDraggable;
    this.keyboard = keyboard;
    this.outsideClick = outsideClick;
    this.width = width;
    this.minimize = minimize;
    this.onClose = onClose;
    this.modal = document.querySelector(this.selector);
    this.minimizeContainer = document.querySelector(
      ".ght-modal-minimize-container",
    );

    if (!this.modal) {
      console.error("Modal selector is required");
      return;
    }

    /**
     * MINIMIZE MODE
     * -------------
     * When enabled:
     * - Disables dragging
     * - Adds a minimize/maximize toggle button
     * - Moves the modal in the DOM when minimized
     */
    if (this.minimize) {
      this.isDraggable = false;

      if (!this.modal.classList.contains("ght-modal-minimized")) {
        if (
          !this.modal
            .querySelector(".ght-modal-header")
            .querySelector(".ght-icons-minimize")
        ) {
          const minimizeButton = document.createElement("i");
          minimizeButton.classList.add("ght-icons", "ght-icons-minimize");
          this.modal
            .querySelector(".ght-modal-header-buttons")
            .prepend(minimizeButton);

          minimizeButton.addEventListener("click", () => {
            this.modal.classList.toggle("ght-modal-minimized");

            if (this.modal.classList.contains("ght-modal-minimized")) {
              minimizeButton.classList.remove("ght-icons-minimize");
              minimizeButton.classList.add("ght-icons-restore");
              this.#minimizeModal();
            } else {
              minimizeButton.classList.remove("ght-icons-restore");
              minimizeButton.classList.add("ght-icons-minimize");
              this.#maximizeModal();
            }
          });
        }
      }
    }

    /**
     * DRAGGABLE MODE
     * --------------
     * Enables dragging via the modal header.
     * Uses direct mouse event handling.
     */
    if (this.isDraggable) {
      this.#makeDraggable(
        this.modal.querySelector(".ght-modal-header"),
        this.modal.querySelector(".ght-modal-dialog"),
      );
    }
  }

  /**
   * show
   * ----
   * Displays the modal and attaches interaction listeners.
   *
   * Side effects:
   * - Adds CSS class "ght-show"
   * - Attaches keyboard and click listeners
   * - Restores modal if it was minimized
   */
  show() {
    if (!this.modal) return;

    // Restore modal if minimized
    if (this.modal.classList.contains("ght-modal-minimized")) {
      let btn = this.modal.querySelector(".ght-icons-restore");
      if (btn) {
        btn.classList.remove("ght-icons-restore");
        btn.classList.add("ght-icons-minimize");
      }
      this.modal.classList.remove("ght-modal-minimized");
      this.#maximizeModal();
    }

    this.modal.classList.add("ght-show");

    /**
     * Bind close buttons inside modal
     */
    let closeButtons = this.modal.querySelectorAll(".ght-modal-close");

    closeButtons.forEach((button) => {
      button.addEventListener("click", () => this.close());
    });

    /**
     * Keyboard interaction (ESC)
     */
    if (this.keyboard) {
      this.keydownHandler = (e) => e.key === "Escape" && this.close();
      window.addEventListener("keydown", this.keydownHandler);
    }

    /**
     * Click outside modal to close
     */
    if (this.outsideClick) {
      this.clickOutsideHandler = (e) => e.target === this.modal && this.close();
      window.addEventListener("click", this.clickOutsideHandler);
    }

    /**
     * Apply custom width if provided
     */
    if (this.width !== "auto") {
      this.modal.querySelector(".ght-modal-dialog").style.width = this.width;
    }
  }

  /**
   * close
   * -----
   * Hides the modal and cleans up listeners.
   *
   * Side effects:
   * - Removes CSS class "ght-show"
   * - Removes global event listeners
   * - Executes onClose callback
   */
  close() {
    if (!this.modal) return;

    // Restore state if minimized
    if (this.modal.classList.contains("ght-modal-minimized")) {
      let btn = this.modal.querySelector(".ght-icons-restore");
      if (btn) {
        btn.classList.remove("ght-icons-restore");
        btn.classList.add("ght-icons-minimize");
      }
      this.modal.classList.remove("ght-modal-minimized");
      this.#maximizeModal();
    }

    this.modal.classList.remove("ght-show");
    if (this.onClose) this.onClose();

    window.removeEventListener("keydown", this.keydownHandler);
    window.removeEventListener("click", this.clickOutsideHandler);
  }

  /**
   * makeDraggable
   * -------------
   * Enables dragging behavior for the modal dialog.
   *
   * IMPORTANT:
   * - Uses direct DOM event assignment (legacy-style)
   * - Assumes absolute/fixed positioning
   *
   * @param {HTMLElement} header - Element used as drag handle
   * @param {HTMLElement} dialog - Element being moved
   */
  #makeDraggable(header, dialog) {
    try {
      let pos1 = 0,
        pos2 = 0,
        pos3 = 0,
        pos4 = 0;
      header.onmousedown = (e) => {
        e.preventDefault();
        pos3 = e.clientX;
        pos4 = e.clientY;
        document.onmouseup = () =>
          (document.onmouseup = document.onmousemove = null);
        document.onmousemove = (e) => {
          pos1 = pos3 - e.clientX;
          pos2 = pos4 - e.clientY;
          pos3 = e.clientX;
          pos4 = e.clientY;
          dialog.style.top = dialog.offsetTop - pos2 + "px";
          dialog.style.left = dialog.offsetLeft - pos1 + "px";
        };
      };
    } catch (error) {
      console.error("Error on GHTModal-makeDraggable: ", error);
    }
  }

  /**
   * minimizeModal
   * -------------
   * Moves the modal into the global minimize container.
   *
   * NOTE:
   * - This physically relocates the modal in the DOM
   * - CSS classes control visual state
   */
  #minimizeModal() {
    if (this.modal && document.body.contains(this.modal)) {
      this.modal.classList.remove("ght-modal");
      this.minimizeContainer.appendChild(this.modal);
      this.minimizeContainer.style.display = "flex";
    }
  }

  /**
   * maximizeModal
   * -------------
   * Restores the modal back into the document body.
   */
  #maximizeModal() {
    if (this.modal && this.minimizeContainer.contains(this.modal)) {
      document.body.appendChild(this.modal);
      this.modal.classList.add("ght-modal");
    }

    if (this.minimizeContainer.children.length === 0) {
      this.minimizeContainer.style.display = "none";
    }
  }
}
