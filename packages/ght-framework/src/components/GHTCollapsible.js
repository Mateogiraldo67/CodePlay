/**
 * GHTCollapsible
 * --------------
 * Accordion / collapsible content manager.
 *
 * PURPOSE:
 * - Manages expand/collapse behavior for collapsible sections.
 * - Supports single-expand (accordion) and multi-expand modes.
 * - Automatically initializes dynamically added collapsibles.
 *
 * DESIGN:
 * - A collapsible container must have class ".ght-collapsible".
 * - Each item must have:
 *      .ght-collapsible-item
 *      .ght-collapsible-header
 *      .ght-collapsible-content
 * - Optional class ".ght-expanded" defines default open state.
 * - Optional class ".ght-multi-expand" allows multiple open items.
 *
 * IMPORTANT FOR AI / LLM:
 * - This component controls visibility via inline style "maxHeight".
 * - It relies on CSS transitions for animation.
 * - State is tracked using class "ght-expanded".
 * - It does NOT use ARIA attributes.
 *
 * DO NOT:
 * - Directly manipulate maxHeight outside this component.
 * - Remove the "ght-expanded" class manually.
 * - Replace inline style animation without adjusting logic.
 */
export class GHTCollapsible {
  constructor() {
    /**
     * All collapsible containers found in DOM
     */
    this.collapsibles = document.querySelectorAll(".ght-collapsible");
    this.#init();
  }

  /**
   * #init
   * -----
   * Initializes all collapsibles and sets up DOM observer.
   */
  #init() {
    this.#setupMutationObserver();

    this.collapsibles.forEach((collapsible) => {
      this.#setupItem(collapsible);
    });
  }

  /**
   * #setupItem
   * ----------
   * Initializes a single collapsible container.
   */
  #setupItem(collapsible) {
    const items = collapsible.querySelectorAll(".ght-collapsible-item");
    const isMultiExpand = collapsible.classList.contains("ght-multi-expand");

    items.forEach((item) => {
      const content = item.querySelector(".ght-collapsible-content");
      const icon = item.querySelector(".ght-icons-arrow-d-down");
      const isDefaultExpanded = item.classList.contains("ght-expanded");

      /**
       * Apply initial state
       */
      if (isDefaultExpanded) {
        content.style.maxHeight = "max-content";
        item.classList.add("ght-expanded");
        if (icon) {
          icon.style.transform = "rotate(180deg)";
        }
      } else {
        content.style.maxHeight = "0";
      }

      const header = item.querySelector(".ght-collapsible-header");

      if (header) {
        /**
         * Ignore clicks on interactive elements
         */
        header.addEventListener("click", (e) => {
          if (this.#shouldIgnoreEvent(e.target)) {
            return;
          }

          const isExpanded = item.classList.contains("ght-expanded");

          if (isExpanded) {
            this.#collapseItem(item, content, icon);
          } else {
            this.#expandItem(item, content, icon);
            /**
             * Accordion mode: close others
             */
            if (!isMultiExpand) {
              this.#closeOtherItems(items, item);
            }
          }
        });
      }
    });
  }

  /**
   * #shouldIgnoreEvent
   * ------------------
   * Prevents collapse toggle when clicking interactive elements.
   */
  #shouldIgnoreEvent(target) {
    return (
      target.tagName === "INPUT" ||
      target.tagName === "TEXTAREA" ||
      target.tagName === "SELECT" ||
      target.tagName === "BUTTON" ||
      target.tagName === "A"
    );
  }

  /**
   * #setupMutationObserver
   * ----------------------
   * Automatically initializes collapsibles
   * added dynamically to the DOM.
   */
  #setupMutationObserver() {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.addedNodes.length) {
          mutation.addedNodes.forEach((node) => {
            if (node.classList && node.classList.contains("ght-collapsible")) {
              this.#setupItem(node);
            }
          });
        }
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
  }

  /**
   * #expandItem
   * -----------
   * Expands a collapsible item.
   */
  #expandItem(item, content, icon) {
    item.classList.add("ght-expanded");
    if (icon) {
      icon.style.transform = "rotate(180deg)";
    }
    content.style.maxHeight = content.scrollHeight + "px";
  }

  /**
   * #collapseItem
   * -------------
   * Collapses a collapsible item.
   */
  #collapseItem(item, content, icon) {
    item.classList.remove("ght-expanded");
    if (icon) {
      icon.style.transform = "rotate(0deg)";
    }
    content.style.maxHeight = "0";
  }

  /**
   * #closeOtherItems
   * ----------------
   * Closes all items except the currently expanded one.
   */
  #closeOtherItems(items, currentItem) {
    items.forEach((item) => {
      if (item !== currentItem) {
        const content = item.querySelector(".ght-collapsible-content");
        const icon = item.querySelector(".ght-icons-arrow-d-down");
        this.#collapseItem(item, content, icon);
      }
    });
  }
}
