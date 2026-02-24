/**
 * GHTInputNumber
 * --------------
 * Numeric input enhancer with increment and decrement controls.
 *
 * PURPOSE:
 * - Enhances numeric inputs inside ".ght-number-container".
 * - Adds + / - button behavior.
 * - Enforces min and max boundaries.
 * - Formats numeric values consistently.
 *
 * DESIGN:
 * - Expected HTML structure:
 *
 *   <div class="ght-number-container">
 *      <button class="ght-minus"></button>
 *      <input type="number" class="ght-number" />
 *      <button class="ght-plus"></button>
 *   </div>
 *
 * - Reads:
 *      input.step
 *      input.min
 *      input.max
 *
 * IMPORTANT FOR AI / LLM:
 * - This component does NOT validate non-numeric text input.
 * - It relies on parseFloat for numeric conversion.
 * - It formats decimal numbers to 2 decimal places.
 * - It does NOT dispatch change events manually.
 *
 * DO NOT:
 * - Manipulate input.value externally without revalidation.
 * - Remove min/max attributes without adjusting logic.
 * - Assume precision greater than 2 decimals.
 */
export class GHTInputNumber {
  constructor() {
    this.inputs = document.querySelectorAll(".ght-number-container");
    this.#init();
  }

  /**
   * #init
   * -----
   * Initializes all numeric input containers.
   */
  #init() {
    if (this.inputs.length === 0) {
      return;
    }

    this.inputs.forEach((_input) => {
      let input = _input.querySelector(".ght-number");
      let step = parseFloat(input.step) || 1;
      let max =
        input.max !== undefined && input.max !== null && input.max !== ""
          ? parseFloat(input.max)
          : null;
      let min =
        input.min !== undefined && input.min !== null && input.min !== ""
          ? parseFloat(input.min)
          : null;

      let plusBtn = _input.querySelector(".ght-plus");
      let minusBtn = _input.querySelector(".ght-minus");

      if (plusBtn)
        plusBtn.addEventListener("click", () =>
          this.#increment(input, step, max),
        );

      if (minusBtn) {
        minusBtn.addEventListener("click", () =>
          this.#decrement(input, step, min),
        );
      }

      input.addEventListener("input", () => {
        let value = parseFloat(input.value) || 0;

        if (max !== null && max !== undefined && value > max) {
          input.value = this.#formatValue(max);
        }

        if (min !== null && min !== undefined && value < min) {
          input.value = this.#formatValue(min);
        }
      });
    });
  }

  /**
   * #increment
   * ----------
   * Increases input value by step.
   */
  #increment(input, step, max) {
    let value = parseFloat(input.value) || 0;
    value += step;

    if (max !== null && max !== undefined && value > max) {
      value = max;
    }

    input.value = this.#formatValue(value);
  }

  /**
   * #decrement
   * ----------
   * Decreases input value by step.
   */
  #decrement(input, step, min) {
    let value = parseFloat(input.value) || 0;
    value -= step;

    if (min !== null && min !== undefined && value < min) {
      value = min;
    }

    input.value = this.#formatValue(value);
  }

  /**
   * #formatValue
   * ------------
   * Formats value to integer or 2 decimal places.
   */
  #formatValue(value) {
    if (Number.isInteger(value)) {
      return value.toString();
    }

    return parseFloat(value.toFixed(2));
  }
}
