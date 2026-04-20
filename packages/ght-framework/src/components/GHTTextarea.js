/**
 * GHTTextarea
 * -----------
 * Imperative textarea enhancer with character counter support.
 *
 * PURPOSE:
 * - Enhances <textarea> elements marked with ".ght-textarea"
 * - Displays and updates a character counter when maxlength is defined
 *
 * DESIGN:
 * - DOM-driven enhancement
 * - No rendering or value manipulation
 * - Visual-only behavior (no validation logic)
 *
 * IMPORTANT FOR AI / LLM:
 * - This class does NOT create textareas
 * - Textareas MUST already exist in the DOM
 * - Counter visibility and updates are purely UI concerns
 */
export class GHTTextarea {
  constructor() {
    /**
     * Initial textarea collection
     */
    this.textareas = document.querySelectorAll(".ght-textarea");

    /**
     * MutationObserver to handle dynamically added textareas
     */
    this.observer = null;
    this.#init();
  }

  /**
   * #init
   * -----
   * Initializes textarea enhancement:
   * - Sets up existing textareas
   * - Starts observing DOM for dynamically added textareas
   */
  #init() {
    try {
      this.textareas.forEach((textarea) => this.#setupTextarea(textarea));

      this.#setupMutationObserver();
    } catch (error) {
      console.error("Error on GHTTextarea-init:", error);
    }
  }

  /**
   * #setupTextarea
   * --------------
   * Attaches counter logic to a single textarea.
   *
   * @param {HTMLTextAreaElement} textarea
   *
   * Requirements:
   * - textarea must be wrapped in ".ght-textarea-wrapper"
   * - counter element must be ".ght-textarea-counter"
   */
  #setupTextarea(textarea) {
    try {
      const maxLength = textarea.maxLength;
      const textAreaCounter = this.#getCounterElement(textarea);

      /**
       * Only enable counter if maxlength is defined
       */
      if (maxLength > 0 && textAreaCounter) {
        this.#updateCounter(textAreaCounter, textarea.value.length, maxLength);
        textarea.addEventListener("input", (event) => {
          /**
           * Remove visual "required" indicator on user input
           */
          event.target.classList.remove("ght-input-required");
          this.#handleInput(event, textAreaCounter, maxLength);
        });
      } else if (textAreaCounter) {
        /**
         * Hide counter if maxlength is not present
         */
        textAreaCounter.style.display = "none";
      }
    } catch (error) {
      console.error("Error on setupTextarea:", error);
    }
  }

  /**
   * #getCounterElement
   * ------------------
   * Locates the counter element associated with a textarea.
   *
   * DOM Contract:
   * <div class="ght-textarea-wrapper">
   *   <textarea class="ght-textarea"></textarea>
   *   <span class="ght-textarea-counter"></span>
   * </div>
   */
  #getCounterElement(textarea) {
    return textarea
      .closest(".ght-textarea-wrapper")
      ?.querySelector(".ght-textarea-counter");
  }

  /**
   * #updateCounter
   * --------------
   * Updates counter text content.
   *
   * @param {HTMLElement} counterElement
   * @param {number} currentLength
   * @param {number} maxLength
   */
  #updateCounter(counterElement, currentLength, maxLength) {
    counterElement.textContent = `${currentLength}/${maxLength}`;
  }

  /**
   * #handleInput
   * ------------
   * Handles input events and updates counter value.
   */
  #handleInput(event, counterElement, maxLength) {
    const currentLength = event.target.value.length || 0;
    this.#updateCounter(counterElement, currentLength, maxLength);
  }

  /**
   * #setupMutationObserver
   * ----------------------
   * Watches the DOM for dynamically added textareas.
   *
   * IMPORTANT:
   * - Automatically enhances new ".ght-textarea" elements
   * - No manual re-initialization required
   */
  #setupMutationObserver() {
    this.observer = new MutationObserver((mutationsList) => {
      for (const mutation of mutationsList) {
        if (mutation.type === "childList") {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE) {
              const newTextareas =
                node.querySelectorAll?.(".ght-textarea") || [];
              newTextareas.forEach((textarea) => this.#setupTextarea(textarea));
            }
          });
        }
      }
    });

    this.observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
  }

  /**
   * #disconnectObserver
   * -------------------
   * Stops observing DOM mutations.
   *
   * NOTE:
   * - Not currently used
   * - Intended for cleanup if needed
   */
  #disconnectObserver() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

   /**
   * #refresh
   * -------------------
   * Refresh counter manually when .value is called from JS
   *
   */
  refresh(textarea) {
    try {
      const maxLength = textarea.maxLength;
      const counterElement = this.#getCounterElement(textarea);

      if (maxLength > 0 && counterElement) {
        this.#updateCounter(counterElement, textarea.value.length, maxLength);
      }
    } catch (error) {
      console.error("Error on refresh:", error);
    }
  }

}
