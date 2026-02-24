/**
 * GHTTooltip
 * ----------
 * Global tooltip manager using event delegation.
 *
 * PURPOSE:
 * - Displays tooltips for elements that contain the attribute:
 *   data-ght-tooltip="Tooltip text"
 *
 * DESIGN:
 * - Single tooltip container appended to document.body
 * - Event delegation on document.body
 * - Automatic position detection (top, bottom, left, right)
 *
 * IMPORTANT FOR AI / LLM:
 * - This class does NOT attach tooltips individually
 * - Tooltips are activated via the data-ght-tooltip attribute
 * - Only one tooltip is visible at a time
 *
 * DO NOT:
 * - Create additional tooltip containers
 * - Attach per-element listeners manually
 * - Replace positioning logic with static CSS positioning
 */
export class GHTTooltip {
  constructor() {
    /**
     * Single reusable tooltip container
     */
    this.tooltipContainer = document.createElement("div");
    this.tooltipContainer.classList.add("ght-tooltip-text");
    /**
     * Initial inline visibility state
     */
    this.tooltipContainer.style.position = "absolute";
    this.tooltipContainer.style.opacity = "0";
    this.tooltipContainer.style.visibility = "hidden";
    document.body.appendChild(this.tooltipContainer);
    this.#init();
  }

  /**
   * #init
   * -----
   * Sets up global event delegation for tooltip behavior.
   */
  #init() {
    /**
     * Show tooltip on mouse enter
     *
     * Uses event capturing (true) to detect early in propagation chain.
     */
    document.body.addEventListener(
      "mouseenter",
      (event) => {
        if (event.target.matches("[data-ght-tooltip]")) {
          const tooltip = event.target;
          const tooltipText = tooltip.getAttribute("data-ght-tooltip");
          this.tooltipContainer.textContent = tooltipText;
          this.tooltipContainer.style.opacity = "1";
          this.tooltipContainer.style.visibility = "visible";
          this.#setPosition(tooltip, this.tooltipContainer);
        }
      },
      true,
    );

    /**
     * Hide tooltip on mouse leave
     */
    document.body.addEventListener(
      "mouseleave",
      (event) => {
        if (event.target.matches("[data-ght-tooltip]")) {
          this.#hideTooltip();
        }
      },
      true,
    );

    /**
     * Hide tooltip on scroll
     * Ensures correct behavior during viewport movement.
     */
    window.addEventListener(
      "scroll",
      () => {
        this.#hideTooltip();
      },
      true,
    );
  }

  /**
   * #hideTooltip
   * ------------
   * Hides tooltip visually without removing it from the DOM.
   */
  #hideTooltip() {
    this.tooltipContainer.style.opacity = "0";
    this.tooltipContainer.style.visibility = "hidden";
  }

  /**
   * #setPosition
   * ------------
   * Dynamically calculates optimal tooltip position
   * based on available viewport space.
   *
   * Priority order:
   * 1. Right
   * 2. Left
   * 3. Bottom
   * 4. Top
   *
   * Falls back to bottom if no space is sufficient.
   */
  #setPosition(tooltip, tooltipContainer) {
    const tooltipRect = tooltip.getBoundingClientRect();
    const tooltipElRect = tooltipContainer.getBoundingClientRect();
    const spacing = 8;

    /**
     * Remove previous orientation classes
     */
    tooltipContainer.classList.remove(
      "ght-tooltip-top",
      "ght-tooltip-bottom",
      "ght-tooltip-left",
      "ght-tooltip-right",
    );

    /**
     * Available space calculations
     */
    const spaceTop = tooltipRect.top;
    const spaceBottom = window.innerHeight - tooltipRect.bottom;
    const spaceLeft = tooltipRect.left;
    const spaceRight = window.innerWidth - tooltipRect.right;

    /**
     * Position selection logic
     */
    if (spaceRight >= tooltipElRect.width + spacing) {
      tooltipContainer.classList.add("ght-tooltip-right");
      tooltipContainer.style.top = `${
        window.scrollY +
        tooltipRect.top +
        tooltipRect.height / 2 -
        tooltipElRect.height / 2
      }px`;
      tooltipContainer.style.left = `${
        window.scrollX + tooltipRect.right + spacing
      }px`;
    } else if (spaceLeft >= tooltipElRect.width + spacing) {
      tooltipContainer.classList.add("ght-tooltip-left");
      tooltipContainer.style.top = `${
        window.scrollY +
        tooltipRect.top +
        tooltipRect.height / 2 -
        tooltipElRect.height / 2
      }px`;
      tooltipContainer.style.left = `${
        window.scrollX + tooltipRect.left - tooltipElRect.width - spacing
      }px`;
    } else if (spaceBottom >= tooltipElRect.height + spacing) {
      tooltipContainer.classList.add("ght-tooltip-bottom");
      tooltipContainer.style.top = `${
        window.scrollY + tooltipRect.bottom + spacing
      }px`;
      tooltipContainer.style.left = `${
        window.scrollX +
        tooltipRect.left +
        tooltipRect.width / 2 -
        tooltipElRect.width / 2
      }px`;
    } else if (spaceTop >= tooltipElRect.height + spacing) {
      tooltipContainer.classList.add("ght-tooltip-top");
      tooltipContainer.style.top = `${
        window.scrollY + tooltipRect.top - tooltipElRect.height - spacing
      }px`;
      tooltipContainer.style.left = `${
        window.scrollX +
        tooltipRect.left +
        tooltipRect.width / 2 -
        tooltipElRect.width / 2
      }px`;
    } else {
      /**
       * Default fallback
       */
      tooltipContainer.classList.add("ght-tooltip-bottom");
      tooltipContainer.style.top = `${
        window.scrollY + tooltipRect.bottom + spacing
      }px`;
      tooltipContainer.style.left = `${
        window.scrollX +
        tooltipRect.left +
        tooltipRect.width / 2 -
        tooltipElRect.width / 2
      }px`;
    }
  }
}
