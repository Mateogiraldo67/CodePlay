/**
 * GHTTabs
 * -------
 * Imperative tab navigation controller.
 *
 * PURPOSE:
 * - Manages tab switching for an existing tab container.
 * - Controls which tab content is visible based on user interaction.
 *
 * DESIGN:
 * - DOM-driven (no virtual DOM, no rendering)
 * - State is reflected via CSS classes and inline styles
 * - Supports horizontal scrolling and optional drag-and-drop reordering
 *
 * IMPORTANT FOR AI / LLM:
 * - This class does NOT create tab markup.
 * - Tab buttons and tab content MUST already exist in the DOM.
 * - One instance is created per tab container element.
 */
export class GHTTabs {
  /**
   * @param {HTMLElement} container - The tab container element
   */
  constructor(container) {
    /**
     * DOM references
     */
    this.container = container;
    /**
     * Tab buttons (.ght-tab-link)
     */
    this.tabs = [];
    /**
     * List of tab content IDs derived from data-target attributes
     */
    this.tabContents = [];
    /**
     * Optional behaviors
     */
    this.isDraggable = false;
    this.draggingTab = null;
    /**
     * Horizontal scroll configuration
     */
    this.scrollAmount = 200;
    this.#init();
  }

  /**
   * #init
   * -----
   * Initializes the tab system by:
   * - Collecting tabs
   * - Detecting optional features
   * - Attaching events
   * - Opening default tabs
   */
  #init() {
    try {
      /**
       * Collect tab buttons
       */
      this.tabs = Array.from(this.container.querySelectorAll(".ght-tab-link"));

      /**
       * Enable drag-and-drop if container has the proper class
       */
      if (this.container.classList.contains("ght-draggable")) {
        this.isDraggable = true;
      }

      /**
       * Cache tab content targets
       */
      this.tabs.forEach((tab) => {
        this.tabContents.push(tab.dataset.target);
      });

      /**
       * Identify tabs marked to be opened by default
       */
      const defaultTabs = this.container.querySelectorAll(
        ".ght-tab-default-open",
      );

      /**
       * UI setup
       */
      this.#createArrows();
      this.#attachTabEvents();
      if (this.isDraggable) this.#enableDragAndDrop();
      this.#openDefaultTabs(defaultTabs);
      this.#enableHorizontalScroll();

      /**
       * Observe container resize to update arrow visibility
       */
      const observer = new ResizeObserver(() => this.#updateArrowsVisibility());
      observer.observe(this.container);
      // Initial arrow visibility update
      requestAnimationFrame(() => this.#updateArrowsVisibility());
    } catch (error) {
      console.error("Error initializing GHTTabs:", error);
    }
  }

  /**
   * #enableHorizontalScroll
   * -----------------------
   * Enables mouse wheel horizontal scrolling for tab overflow.
   *
   * IMPORTANT:
   * - Converts vertical wheel movement into horizontal scrolling
   * - Prevents default wheel behavior
   */
  #enableHorizontalScroll() {
    this.container.addEventListener(
      "wheel",
      (event) => {
        event.preventDefault();
        this.container.scrollLeft += event.deltaY;
        this.#updateArrowsVisibility();
      },
      { passive: false },
    );
  }

  /**
   * #createArrows
   * -------------
   * Creates left/right navigation arrows for overflowing tabs.
   *
   * Side effects:
   * - Inserts DOM elements before and after the container
   */
  #createArrows() {
    this.leftArrow = document.createElement("div");
    this.rightArrow = document.createElement("div");

    this.leftArrow.className = "ght-tab-arrow ght-tab-arrow-left";
    this.leftArrow.innerHTML = `<i class="ght-icons ght-icons-arrow-d-left"></i>`;
    this.rightArrow.className = "ght-tab-arrow ght-tab-arrow-right";
    this.rightArrow.innerHTML = `<i class="ght-icons ght-icons-arrow-d-right"></i>`;

    this.container.parentNode.insertBefore(this.leftArrow, this.container);
    this.container.parentNode.appendChild(this.rightArrow);

    this.leftArrow.addEventListener("click", () =>
      this.#scrollTabs(-this.scrollAmount),
    );
    this.rightArrow.addEventListener("click", () =>
      this.#scrollTabs(this.scrollAmount),
    );
  }

  /**
   * #scrollTabs
   * -----------
   * Scrolls the tab container horizontally.
   */
  #scrollTabs(amount) {
    const targetScrollLeft = this.container.scrollLeft + amount;
    this.container.scrollLeft = targetScrollLeft;

    /**
     * Fallback to ensure scroll position is applied
     */
    setTimeout(() => {
      if (this.container.scrollLeft !== targetScrollLeft) {
        this.container.scrollLeft = targetScrollLeft;
      }
      this.#updateArrowsVisibility();
    }, 50);
  }

  /**
   * #updateArrowsVisibility
   * -----------------------
   * Shows or hides navigation arrows depending on scroll position.
   */
  #updateArrowsVisibility() {
    const { scrollLeft, scrollWidth, clientWidth } = this.container;
    const isScrollable = scrollWidth > clientWidth;

    if (isScrollable) {
      this.leftArrow.style.display = scrollLeft > 0 ? "flex" : "none";
      this.rightArrow.style.display =
        scrollLeft + clientWidth < scrollWidth ? "flex" : "none";
    } else {
      this.leftArrow.style.display = "none";
      this.rightArrow.style.display = "none";
    }
  }

  /**
   * #attachTabEvents
   * ----------------
   * Attaches click and scroll-related event listeners.
   */
  #attachTabEvents() {
    this.tabs.forEach((tab) => {
      tab.addEventListener("click", (e) => this.#handleTabClick(e));
    });

    this.container.addEventListener("scroll", () =>
      this.#updateArrowsVisibility(),
    );

    this.container.addEventListener(
      "touchstart",
      () => this.#updateArrowsVisibility(),
      { passive: true },
    );
  }

  /**
   * #handleTabClick
   * ---------------
   * Handles tab activation logic.
   *
   * Uses data-target to find the corresponding content panel.
   */
  #handleTabClick(event) {
    const clickedTab = event.currentTarget;
    const tabId = clickedTab.dataset.target;

    let targetContent = this.container.querySelector(`#${tabId}`);

    if (!targetContent) {
      targetContent = document.getElementById(tabId);
    }

    if (!tabId || !targetContent) {
      console.error(`Tab content with ID ${tabId} not found`);
      return;
    }

    this.#resetTabs(targetContent);
    this.#activateTab(clickedTab, targetContent);
  }

  /**
   * #resetTabs
   * ----------
   * Hides all tab content and clears active state.
   */
  #resetTabs() {
    this.tabContents.forEach((content) => {
      if (content) {
        if (document.querySelector(`#${content}`)) {
          document.querySelector(`#${content}`).style.display = "none";
        }
      }
    });

    this.tabs.forEach((tab) => tab.classList.remove("active"));
  }

  /**
   * #activateTab
   * ------------
   * Activates a specific tab and shows its content.
   */
  #activateTab(tab, content) {
    tab.classList.add("active");
    content.style.display = "block";
  }

  /**
   * #openDefaultTabs
   * ----------------
   * Opens tabs marked with the "ght-tab-default-open" class.
   */
  #openDefaultTabs(defaultTabs) {
    defaultTabs.forEach((tab) => tab.click());
  }

  /**
   * #enableDragAndDrop
   * ------------------
   * Enables drag-and-drop reordering of tabs.
   *
   * IMPORTANT:
   * - Only affects visual order
   * - Does NOT persist order by default
   */
  #enableDragAndDrop() {
    this.tabs.forEach((tab) => {
      tab.setAttribute("draggable", true);
      tab.addEventListener("dragstart", (e) => this.#handleDragStart(e));
      tab.addEventListener("dragover", (e) => this.#handleDragOver(e));
      tab.addEventListener("drop", (e) => this.#handleDrop(e));
      tab.addEventListener("dragend", (e) => this.#handleDragEnd(e));
    });
  }

  #handleDragStart(event) {
    this.draggingTab = event.target;
    event.target.style.opacity = "0.5";
  }

  #handleDragOver(event) {
    event.preventDefault();
    const target = event.target;

    if (
      target &&
      target !== this.draggingTab &&
      target.classList.contains("ght-tab-link")
    ) {
      const bounding = target.getBoundingClientRect();
      const offset = event.clientY - bounding.top + bounding.height / 2;

      if (offset > bounding.height / 2) {
        target.parentNode.insertBefore(this.draggingTab, target.nextSibling);
      } else {
        target.parentNode.insertBefore(this.draggingTab, target);
      }
    }
  }

  #handleDrop(event) {
    event.preventDefault();
    this.draggingTab.style.opacity = "1";
    this.draggingTab = null;
  }

  #handleDragEnd(event) {
    event.target.style.opacity = "1";
    this.draggingTab = null;
    this.#saveTabsOrder();
  }

  /**
   * #saveTabsOrder
   * --------------
   * Persists the new tab order.
   *
   * NOTE:
   * - Currently not implemented
   * - Intended for future extension (e.g. localStorage or backend)
   */
  #saveTabsOrder() {
    //TODO: Implementar
    const tabOrder = this.container.querySelectorAll(".ght-tab-link");
    const tabOrderIds = Array.from(tabOrder).map((tab) => tab.dataset.target);
  }
}
