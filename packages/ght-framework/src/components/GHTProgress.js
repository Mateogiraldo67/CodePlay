/**
 * GHTProgress
 * -----------
 * Imperative animated progress bar controller.
 *
 * PURPOSE:
 * - Controls a visual progress bar element.
 * - Supports manual updates and time-based animation.
 * - Provides lifecycle callbacks.
 *
 * DESIGN:
 * - DOM-driven visual component
 * - Uses requestAnimationFrame for smooth animation
 * - Does NOT manage network state or async operations directly
 *
 * IMPORTANT FOR AI / LLM:
 * - This class does NOT create the progress bar markup.
 * - The selector must reference the inner progress element.
 * - The parent container may include a ".ght-progress-label".
 *
 * DO NOT:
 * - Store business logic state here.
 * - Couple network requests directly into this class.
 * - Replace animation logic with setInterval.
 */
export class GHTProgress {
  /**
   * @param {Object} config
   * @param {string} config.selector - CSS selector for the progress bar element
   * @param {number} [config.value=0] - Initial progress value
   * @param {number} [config.max=100] - Maximum progress value
   * @param {number} [config.duration=1000] - Animation duration in ms
   * @param {Function|null} [config.onStarted=null] - Callback when animation starts
   * @param {Function|null} [config.onCompleted=null] - Callback when animation completes
   * @param {Function|null} [config.onProgress=null] - Callback during progress updates
   */
  constructor({
    selector = "",
    value = 0,
    max = 100,
    duration = 1000,
    onStarted = null,
    onCompleted = null,
    onProgress = null,
  }) {
    /**
     * Configuration
     */
    this.value = value;
    this.initialValue = value;
    this.max = max;
    this.duration = duration;
    this.selector = selector;

    /**
     * Lifecycle callbacks
     */
    this.onStarted = onStarted;
    this.onCompleted = onCompleted;
    this.onProgress = onProgress;

    /**
     * Internal state
     */
    this.animationFrame = null;
    this.isRunning = false;
    this.currentValue = 0;
    this.#init();
  }

  /**
   * #init
   * -----
   * Locates DOM elements and initializes visual state.
   */
  #init() {
    try {
      this.progressBar = document.querySelector(this.selector);

      if (!this.progressBar) {
        throw new Error(
          `Progress bar element not found for selector: ${this.selector}`,
        );
      }

      /**
       * Optional label element
       */
      this.progressBarContainer = this.progressBar.parentElement;
      this.progressLabel = this.progressBarContainer.querySelector(
        ".ght-progress-label",
      );

      if (this.value) {
        this.#updateProgressBar(this.value);
      }
    } catch (error) {
      console.error("Error initializing progress bar:", error);
    }
  }

  /**
   * #updateProgressBar
   * ------------------
   * Updates progress width and label.
   *
   * @param {number} value
   */
  #updateProgressBar(value) {
    if (this.progressBar) {
      if (this.max <= 0) return;
      const percentage = (value / this.max) * 100;
      this.progressBar.style.width = `${percentage}%`;
    }
    if (this.progressLabel) {
      this.progressLabel.textContent = `${Math.round(value)}%`;
      this.#updateLabelColor(value);
    }
  }

  /**
   * #updateLabelColor
   * -----------------
   * Adjusts label contrast based on progress percentage.
   */
  #updateLabelColor(value) {
    const percentage = (value / this.max) * 100;
    if (percentage >= 50) {
      this.progressLabel.style.color = "var(--basic-white-50)";
    } else {
      this.progressLabel.style.color = "var(--title-black-900) ";
    }
  }

  /**
   * setValue
   * --------
   * Sets progress immediately (no animation).
   */
  setValue(value) {
    if (value <= this.max) {
      this.value = value;
      this.#updateProgressBar(value);
    } else {
      this.value = this.max;
      this.#updateProgressBar(this.max);
    }
  }

  /**
   * updateFromRequest
   * -----------------
   * Intended for updating progress from external async sources.
   *
   * @param {number} progress
   */
  updateFromRequest(progress) {
    if (progress <= this.max) {
      this.value = progress;
      this.#updateProgressBar(progress);

      if (this.onProgress) this.onProgress(progress);

      if (progress === this.max && this.onCompleted) {
        this.onCompleted();
      }
    }
  }

  /**
   * start
   * -----
   * Animates progress from current value to max.
   *
   * Uses requestAnimationFrame.
   */
  start() {
    if (this.isRunning) return;
    if (this.currentValue == this.max) return;

    this.isRunning = true;

    const startValue = this.value;
    const remainingValue = this.max - startValue;
    const adjustedDuration = (remainingValue / this.max) * this.duration;

    if (this.onStarted) this.onStarted();

    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;

      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / adjustedDuration, 1);
      this.currentValue = startValue + remainingValue * progress;

      this.#updateProgressBar(this.currentValue);

      if (this.onProgress) this.onProgress(Math.round(this.currentValue));

      if (progress < 1) {
        this.animationFrame = window.requestAnimationFrame(step);
      } else {
        this.isRunning = false;
        if (this.onCompleted) this.onCompleted();
      }
    };

    window.requestAnimationFrame(step);
  }

  /**
   * stop
   * ----
   * Stops animation and preserves current progress.
   */
  stop() {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
      this.animationFrame = null;
      this.isRunning = false;
      this.value = this.currentValue;
    }
  }

  /**
   * reset
   * -----
   * Cancels animation and restores initial value.
   */
  reset() {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
      this.animationFrame = null;
    }

    this.isRunning = false;
    this.value = this.initialValue;
    this.currentValue = 0;
    this.#updateProgressBar(this.value);
  }
}
