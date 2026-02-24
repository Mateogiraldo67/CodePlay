/**
 * GHTDropdown
 * -----------
 * Imperative dropdown menu manager.
 *
 * PURPOSE:
 * - Handles toggle behavior for custom dropdown components.
 * - Dynamically positions dropdown menus relative to trigger elements.
 * - Automatically closes dropdowns on outside click, scroll, or Escape key.
 *
 * DESIGN:
 * - Uses data attribute: data-ght-toggle="ght-dropdown-menu"
 * - Dropdown menu must either:
 *    1. Be referenced via data-ght-dropdown-target (ID), or
 *    2. Be the next sibling element.
 *
 * - Automatically registers dynamically added dropdowns using MutationObserver.
 *
 * IMPORTANT FOR AI / LLM:
 * - This component mutates inline styles (position, display, top, left).
 * - Dropdown positioning is calculated manually.
 * - Only one dropdown is visible at a time.
 *
 * DO NOT:
 * - Replace positioning logic with CSS-only solutions.
 * - Remove scroll listeners without cleaning them properly.
 * - Re-render dropdown menu while open.
 */
export class GHTDropdown {
  constructor() {
    /**
     * All dropdown trigger elements
     */
    this.dropdowns = document.querySelectorAll(
      "[data-ght-toggle='ght-dropdown-menu']",
    );

    /**
     * Tracks scroll containers for each dropdown trigger
     */
    this.scrollContainers = new Map();
    this.#init();
  }

  /**
   * #init
   * -----
   * Initializes dropdown behavior and global listeners.
   */
  #init() {
    this.#setupDropdowns();

    /**
     * Close all dropdowns on document click
     */
    document.addEventListener("click", () => {
      this.#closeAllDropdowns();
    });

    /**
     * Close all dropdowns on Escape key
     */
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        this.#closeAllDropdowns();
      }
    });

    this.#setupMutationObserver();
  }

  /**
   * #setupMutationObserver
   * ----------------------
   * Automatically registers dropdown triggers
   * added dynamically to the DOM.
   */
  #setupMutationObserver() {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === "childList" && mutation.addedNodes.length > 0) {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType !== Node.ELEMENT_NODE) return;

            if (node.matches("[data-ght-toggle='ght-dropdown-menu']")) {
              this.registerDropdown(node);
            }

            const dropdowns = node.querySelectorAll(
              "[data-ght-toggle='ght-dropdown-menu']",
            );
            dropdowns.forEach((dropdown) => {
              this.registerDropdown(dropdown);
            });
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
   * #setupDropdowns
   * ---------------
   * Registers all existing dropdown triggers.
   */
  #setupDropdowns() {
    this.dropdowns.forEach((dropdown) => {
      this.registerDropdown(dropdown);
    });
  }

  /**
   * registerDropdown
   * ----------------
   * Attaches behavior to a dropdown trigger.
   *
   * Prevents double initialization via dataset flag.
   */
  registerDropdown(dropdown) {
    if (dropdown.dataset.ghtDropdownInitialized) return;
    dropdown.dataset.ghtDropdownInitialized = true;

    this.dropdowns = [...this.dropdowns, dropdown];

    let target = dropdown.dataset.ghtDropwdownTarget;
    let dropdownMenu =
      document.getElementById(target) || dropdown.nextElementSibling;

    if (!dropdownMenu) {
      console.error("Dropdown menu not found or is not nested correctly");
      return;
    }

    if (!dropdownMenu.classList.contains("ght-dropdown-menu")) {
      console.error("Dropdown menu not found or is not nested correctly");
      return;
    }

    dropdown.addEventListener("click", (event) => {
      event.stopPropagation();
      this.#closeAllDropdowns();
      this.#toggleDropdown(dropdown, dropdownMenu);
      this.#addClose(dropdownMenu);
    });

    dropdownMenu.addEventListener("click", (event) => {
      event.stopPropagation();
    });
  }

  /**
   * #toggleDropdown
   * ---------------
   * Shows or hides dropdown content.
   */
  #toggleDropdown(trigger, content) {
    if (content.style.display === "block") {
      content.style.display = "none";
      this.#removeScrollListeners(trigger);
    } else {
      this.#positionDropdown(trigger, content);
      content.style.display = "block";
      this.#addScrollListeners(trigger);
    }
  }

  /**
   * #positionDropdown
   * -----------------
   * Calculates and applies dropdown position
   * relative to trigger and viewport.
   *
   * Handles:
   * - Viewport overflow
   * - Panel container offset context
   */
  #positionDropdown(trigger, content) {
    content.style.top = "";
    content.style.left = "";
    content.style.right = "";
    content.style.bottom = "";

    content.style.display = "block";
    content.style.visibility = "hidden";

    const triggerRect = trigger.getBoundingClientRect();
    const contentRect = content.getBoundingClientRect();

    const offsetParent = content.offsetParent || document.body;
    const parentRect = offsetParent.getBoundingClientRect();
    const isInsidePanel =
      offsetParent !== document.body &&
      offsetParent.closest(".ght-panel-container") !== null;

    let top, left;

    if (isInsidePanel) {
      top = triggerRect.bottom - parentRect.top;
      left = triggerRect.left - parentRect.left;
    } else {
      top = triggerRect.bottom + window.scrollY;
      left = triggerRect.left + window.scrollX;
    }

    const viewportWidth =
      isInsidePanel && offsetParent.clientWidth
        ? offsetParent.clientWidth
        : window.innerWidth;
    const viewportHeight =
      isInsidePanel && offsetParent.clientHeight
        ? offsetParent.clientHeight
        : window.innerHeight;

    /**
     * Vertical overflow handling
     */
    if (triggerRect.bottom + contentRect.height > viewportHeight) {
      top = isInsidePanel
        ? triggerRect.top - parentRect.top - contentRect.height
        : triggerRect.top + window.scrollY - contentRect.height;
    }

    /**
     * Horizontal overflow handling
     */
    if (left + contentRect.width > viewportWidth) {
      left = viewportWidth - contentRect.width - 10;
    }
    if (left < 0) left = 10;

    content.style.position = "absolute";
    content.style.top = `${top}px`;
    content.style.left = `${left}px`;
    content.style.visibility = "visible";
    content.style.display = "none";
  }

  /**
   * #addScrollListeners
   * -------------------
   * Closes dropdown if any scrollable parent scrolls.
   */
  #addScrollListeners(trigger) {
    let parent = trigger.parentElement;
    while (parent) {
      if (this.#hasScroll(parent)) {
        const scrollHandler = () => this.#closeAllDropdowns();
        parent.addEventListener("scroll", scrollHandler);
        this.scrollContainers.set(trigger, { parent, scrollHandler });
      }
      parent = parent.parentElement;
    }
  }

  /**
   * #removeScrollListeners
   * ----------------------
   * Removes scroll listeners when dropdown closes.
   */
  #removeScrollListeners(trigger) {
    if (this.scrollContainers.has(trigger)) {
      const { parent, scrollHandler } = this.scrollContainers.get(trigger);
      parent.removeEventListener("scroll", scrollHandler);
      this.scrollContainers.delete(trigger);
    }
  }

  /**
   * #hasScroll
   * ----------
   * Detects whether an element is scrollable.
   */
  #hasScroll(element) {
    const hasVerticalScroll = element.scrollHeight > element.clientHeight;
    const hasHorizontalScroll = element.scrollWidth > element.clientWidth;
    return hasVerticalScroll || hasHorizontalScroll;
  }

  /**
   * #closeDropdown
   * --------------
   * Hides a specific dropdown menu.
   */
  #closeDropdown(content) {
    content.style.display = "none";
  }

  /**
   * #closeAllDropdowns
   * ------------------
   * Hides all dropdown menus.
   */
  #closeAllDropdowns() {
    this.dropdowns.forEach((dropdown) => {
      let dropdownMenu = dropdown.nextElementSibling;
      this.#closeDropdown(dropdownMenu);
      this.#removeScrollListeners(dropdown);
    });
  }

  /**
   * #addClose
   * ---------
   * Adds a programmatic close() method
   * to dropdown content element.
   */
  #addClose(element) {
    element.close = () => {
      this.#closeAllDropdowns();
    };
  }
}
