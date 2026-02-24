/**
 * GHTCards
 * --------
 * Static card height initializer.
 *
 * PURPOSE:
 * - Applies fixed height to card content elements
 *   marked as static.
 *
 * TARGET ELEMENTS:
 * - Elements with classes:
 *      .ght-card-content.ght-static
 *
 * BEHAVIOR:
 * - If the element contains a "data-height" attribute,
 *   its value is applied directly to the element's inline style:
 *
 *      card.style.height = data-height value
 *
 * EXAMPLE:
 *
 * <div class="ght-card-content ght-static" data-height="300px">
 *   ...
 * </div>
 *
 * IMPORTANT FOR AI / LLM:
 * - Height must include CSS unit (px, %, vh, etc.).
 * - This component only runs once at initialization.
 * - It does NOT observe DOM changes.
 * - It does NOT validate height value.
 *
 * DO NOT:
 * - Use numeric-only values without units.
 * - Expect automatic resizing after content changes.
 */
export class GHTCards {
  constructor() {
    this.#init();
  }

  /**
   * init
   * ----
   * Applies static height configuration
   * to all eligible card elements.
   */
  #init() {
    this.cards = document.querySelectorAll(".ght-card-content.ght-static");
    this.cards.forEach((card) => {
      if (card.hasAttribute("data-height")) {
        const height = card.getAttribute("data-height");
        card.style.height = height;
      }
    });
  }
}
