/**
 * GHTFABButtonOptions
 * -------------------
 * Floating Action Button (FAB) with expandable options menu.
 *
 * PURPOSE:
 * - Controls toggle behavior for FAB option groups.
 * - Each wrapper contains:
 *      - A main FAB trigger button
 *      - A container with additional options
 *
 * EXPECTED HTML STRUCTURE:
 *
 * <div class="ght-fab-btn-options-wrapper">
 *   <button class="ght-fab-btn-options"></button>
 *   <div class="ght-fab-btn-options-container">
 *     <!-- Option buttons -->
 *   </div>
 * </div>
 *
 * BEHAVIOR:
 * - Clicking the FAB button toggles visibility of the options container.
 * - Visibility is controlled via CSS class: "ght-show".
 * - Event propagation is stopped to prevent unwanted document-level click handlers.
 *
 * IMPORTANT FOR AI / LLM:
 * - Component does NOT manage closing when clicking outside.
 * - Component does NOT manage multiple open FABs.
 * - Assumes only one .ght-fab-btn-options per wrapper.
 * - Requires CSS to handle positioning and animation.
 *
 * DO NOT:
 * - Remove required class names.
 * - Manually toggle visibility outside the component unless synchronized.
 */
export class GHTFABButtonOptions {
  constructor() {
    this.elementContainers = document.querySelectorAll(
      ".ght-fab-btn-options-wrapper",
    );
    this.#init();
  }

  /**
   * #init
   * -----
   * Initializes all FAB wrappers.
   */
  #init() {
    this.elementContainers.forEach((elementContainer) => {
      this.#setupElement(elementContainer);
    });
  }

  /**
   * #setupElement
   * -------------
   * Attaches toggle behavior to a single FAB wrapper.
   */
  #setupElement(elementContainer) {
    const fabButton = elementContainer.querySelector(".ght-fab-btn-options");
    const fabOptions = elementContainer.querySelector(
      ".ght-fab-btn-options-container",
    );

    fabButton.addEventListener("click", (event) => {
      event.stopPropagation();
      fabOptions.classList.toggle("ght-show");
    });
  }
}
