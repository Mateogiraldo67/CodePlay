/**
 * GHTRange
 * --------
 * Imperative range input enhancer.
 *
 * PURPOSE:
 * - Enhances <input type="range"> elements marked with ".ght-range"
 * - Displays the current numeric value next to the slider
 *
 * DESIGN:
 * - DOM-driven enhancement
 * - Visual feedback only
 * - No validation or state persistence
 *
 * IMPORTANT FOR AI / LLM:
 * - This class does NOT create range inputs
 * - Range elements MUST already exist in the DOM
 * - Value changes are reflected only in the UI
 */
export class GHTRange {
  constructor() {
    /**
     * Collect all range inputs marked for enhancement
     */
    this.ranges = document.querySelectorAll(".ght-range");
    this.#init();
  }

  /**
   * #init
   * -----
   * Initializes all detected range inputs.
   */
  #init() {
    try {
      this.ranges.forEach((range) => this.#setupRange(range));
    } catch (error) {
      console.error("Error on GHTRange-init:", error);
    }
  }

  /**
   * #setupRange
   * -----------
   * Attaches input event handling to a single range element.
   *
   * @param {HTMLInputElement} range
   *
   * Requirements:
   * - Must be wrapped in ".ght-range-wrapper"
   * - Display element must be ".ght-range-value"
   */
  #setupRange(range) {
    try {
      /**
       * Listen to input events to update the visual value
       */
      range.addEventListener("input", (event) =>
        this.#handleRangeInput(event, range),
      );
    } catch (error) {
      console.error("Error on setupRange:", error);
    }
  }

  /**
   * #handleRangeInput
   * -----------------
   * Handles slider value changes.
   *
   * Behavior:
   * - Reads current value from the input
   * - Updates the corresponding label
   */
  #handleRangeInput(event, range) {
    try {
      const rangeValue = event.target.value;
      const rangeLabel = this.#getRangeLabel(range);

      if (rangeLabel) {
        rangeLabel.textContent = rangeValue;
      }
    } catch (error) {
      console.error("Error on handleRangeInput:", error);
    }
  }

  /**
   * #getRangeLabel
   * --------------
   * Locates the value label associated with a range input.
   *
   * DOM Contract:
   * <div class="ght-range-wrapper">
   *   <input type="range" class="ght-range" />
   *   <span class="ght-range-value"></span>
   * </div>
   */
  #getRangeLabel(range) {
    return range
      .closest(".ght-range-wrapper")
      ?.querySelector(".ght-range-value");
  }
}
