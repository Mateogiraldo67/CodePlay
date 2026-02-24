/**
 * GHTStepper
 * ----------
 * Imperative stepper / wizard controller.
 *
 * PURPOSE:
 * - Controls step-based navigation UI (wizard / progress steps).
 * - Enhances existing DOM markup representing steps.
 *
 * DESIGN PRINCIPLES:
 * - DOM-driven: state is reflected via CSS classes
 * - Hybrid state: JavaScript tracks currentStep, DOM reflects status
 * - Supports sequential and non-sequential navigation
 *
 * IMPORTANT FOR AI / LLM:
 * - This class does NOT render steps.
 * - Step markup MUST already exist in the DOM.
 * - State changes are applied via CSS classes and icons.
 * - Multiple steppers may coexist on the same page.
 */
export class GHTStepper {
  /**
   * Holds references to all instantiated steppers.
   *
   * Used by:
   * - Global resize logic (e.g. recalculating text width)
   *
   * IMPORTANT:
   * - Instances are never auto-destroyed
   */
  static instances = [];

  /**
   * @param {Object} config - Stepper configuration
   * @param {string} config.selector - ID of the stepper container
   * @param {number} [config.activeStep=0] - Initial active step (1-based)
   * @param {Function|null} [config.onStepChange=null] - Callback on step change
   * @param {boolean} [config.secuential=true] - Enforces sequential navigation
   * @param {string} [config.errorIcon="error"] - Icon name for error steps
   * @param {string} [config.mode="auto"] - "auto" or "manual"
   */
  constructor({
    selector = "",
    activeStep = 0,
    onStepChange = null,
    secuential = true,
    errorIcon = "error",
    mode = "auto",
  }) {
    this.selector = selector;
    this.activeStep = activeStep;
    this.onStepChange = onStepChange;
    this.secuential = secuential;
    this.errorIcon = errorIcon;
    this.mode = mode;
    /**
     * Internal state
     */
    this.currentStep = 0;
    this.stepper = null;

    /**
     * Observes class changes on step elements.
     * Used to react to external mutations (e.g. adding ght-error).
     */
    this.observer = new MutationObserver(this.#handleClassChange.bind(this));

    /**
     * Register instance globally
     */
    GHTStepper.instances.push(this);

    /**
     * #init
     * -----
     * Initializes the stepper by binding to DOM elements and setting initial state.
     */
    this.#init();
  }

  #init() {
    this.stepper = document.querySelector(this.selector);
    if (!this.stepper) {
      console.error(`Stepper ${this.selector} not found`);
      return;
    }

    /**
     * Orientation detection
     */
    this.isVertical = this.stepper.classList.contains("ght-stepper-vertical");

    /**
     * Collect step elements
     */
    this.steps = Array.from(
      this.stepper.querySelectorAll(this.#getStepSelector()),
    );
    this.totalSteps = this.steps.length;

    /**
     * Clamp initial step
     */
    this.currentStep = Math.min(this.activeStep, this.totalSteps);

    /**
     * AUTO MODE
     * ---------
     * Stepper controls state automatically:
     * - Applies active/completed classes
     * - Observes step class changes
     */
    if (this.mode === "auto") {
      this.#initializeSteps();
      this.#calculateTextWidth();
      this.#observeSteps();
    } else {
      /**
       * MANUAL MODE
       * -----------
       * External logic controls step changes.
       */
      this.#calculateTextWidth();
      this.secuential = false;
    }

    this.#addClickHandlers();
  }

  /**
   * #handleClassChange
   * ------------------
   * Reacts to class changes on step elements.
   *
   * Purpose:
   * - Sync visual counters/icons when "ght-error",
   *   "ght-completed" or "ght-active" classes change.
   *
   * IMPORTANT:
   * - This allows external code to mark steps as error
   *   without calling stepper methods directly.
   */
  #handleClassChange(mutationsList) {
    for (const mutation of mutationsList) {
      if (
        mutation.type === "attributes" &&
        mutation.attributeName === "class"
      ) {
        const step = mutation.target;
        const hasErrorClass = step.classList.contains("ght-error");

        if (hasErrorClass) {
          if (
            step.classList.contains("ght-completed") ||
            step.classList.contains("ght-active")
          ) {
            const icon = document.createElement("i");
            icon.classList.add(
              "ght-icons",
              `ght-icons-${this.errorIcon}`,
              "ght-bg-basic-white-50",
            );
            step.querySelector(this.getCounterSelector()).innerHTML = "";
            step.querySelector(this.getCounterSelector()).appendChild(icon);
          }
        } else {
          if (!step.classList.contains("ght-completed")) {
            step.querySelector(this.getCounterSelector()).innerHTML =
              step.dataset.ghtStep;
          } else {
            const icon = document.createElement("i");
            icon.classList.add(
              "ght-icons",
              `ght-icons-done`,
              "ght-bg-basic-white-50",
            );
            step.querySelector(this.getCounterSelector()).innerHTML = "";
            step.querySelector(this.getCounterSelector()).appendChild(icon);
          }
        }
      }
    }
  }

  /**
   * #observeSteps
   * -------------
   * Attaches MutationObserver to each step element.
   */
  #observeSteps() {
    const config = {
      attributes: true,
      attributeFilter: ["class"],
    };

    this.steps.forEach((step) => {
      this.observer.observe(step, config);
    });
  }

  /**
   * #getStepSelector
   * ----------------
   * Returns the step selector based on orientation.
   */
  #getStepSelector() {
    return this.isVertical ? ".ght-stepper-vertical-item" : ".ght-stepper-item";
  }

  /**
   * #initializeSteps
   * ----------------
   * Applies initial active and completed states.
   */
  #initializeSteps() {
    this.steps.forEach((step, index) => {
      step.classList.toggle("ght-completed", index + 1 < this.currentStep);
      step.classList.toggle("ght-active", index + 1 === this.currentStep);

      const isErrorStep = step.classList.contains("ght-error");

      if (isErrorStep) {
        const icon = document.createElement("i");
        icon.classList.add(
          "ght-icons",
          `ght-icons-${this.errorIcon}`,
          "ght-bg-basic-white-50",
        );
        step.querySelector(this.#getCounterSelector()).innerHTML = "";
        step.querySelector(this.#getCounterSelector()).appendChild(icon);
      }
    });
    this.#completeSteps();
  }

  /**
   * #addClickHandlers
   * -----------------
   * Handles user interaction on step counters.
   */
  #addClickHandlers() {
    this.steps.forEach((step, index) => {
      step
        .querySelector(this.#getCounterSelector())
        .addEventListener("click", (event) => {
          if (this.mode == "auto") {
            this.#goToStep(index + 1);
          } else {
            if (this.onStepChange) {
              this.onStepChange({
                step: event.target.parentElement.dataset.ghtStep,
                totalSteps: this.totalSteps,
                parentElement: event.target.parentElement,
                element: event.target,
                stepperId: this.stepper.id,
              });
            }
          }
        });
    });
  }

  /**
   * #goToStep
   * ---------
   * Moves the stepper to a specific step.
   *
   * @param {number} targetStep - 1-based step index
   */
  #goToStep(targetStep) {
    if (this.currentStep === targetStep || !this.#isValidStep(targetStep))
      return;

    this.steps.forEach((step, index) => {
      step.classList.remove("ght-active", "ght-completed");

      let counter = step.querySelector(this.#getCounterSelector());
      const isErrorStep = step.classList.contains("ght-error");

      if (index < targetStep - 1) step.classList.add("ght-completed");
      if (index === targetStep - 1) step.classList.add("ght-active");

      if (isErrorStep && index + 1 === targetStep) {
        const icon = document.createElement("i");

        icon.classList.add(
          "ght-icons",
          `ght-icons-${this.errorIcon}`,
          "ght-bg-basic-white-50",
        );

        counter.innerHTML = "";
        counter.appendChild(icon);
      } else {
        counter.innerHTML = step.dataset.ghtStep;
      }
    });

    this.currentStep = targetStep;
    this.#completeSteps();
    if (this.onStepChange) {
      this.onStepChange({
        step: this.currentStep,
        totalSteps: this.totalSteps,
        parentElement: this.steps[this.currentStep - 1],
        element: this.steps[this.currentStep - 1].querySelector(
          this.#getCounterSelector(),
        ),
        stepperId: this.stepper.id,
      });
    }
  }

  /**
   * #isValidStep
   * ------------
   * Validates step navigation when sequential mode is enabled.
   */
  #isValidStep(targetStep) {
    if (!this.secuential) {
      return true;
    }

    if (targetStep - this.currentStep <= 1) return true;

    let internalCounter = this.currentStep;
    while (internalCounter < targetStep - 1) {
      if (!this.steps[internalCounter].querySelector(".ght-step-optional")) {
        return false;
      }
      internalCounter++;
    }
    return true;
  }

  /**
   * #completeSteps
   * --------------
   * Updates completed steps with appropriate icons.
   */
  #completeSteps() {
    let completeSteps = this.stepper.querySelectorAll(".ght-completed");

    completeSteps.forEach((step) => {
      const counter = step.querySelector(this.#getCounterSelector());
      const isErrorStep = step.classList.contains("ght-error");

      const icon = document.createElement("i");

      icon.classList.add(
        "ght-icons",
        `ght-icons-${isErrorStep ? this.errorIcon : "done"}`,
        "ght-bg-basic-white-50",
      );
      counter.innerHTML = "";
      counter.appendChild(icon);
    });
  }

  /**
   * #getCounterSelector
   * -------------------
   * Returns the selector for the step counter element.
   */
  #getCounterSelector() {
    return this.isVertical ? ".ght-step-vertical-counter" : ".ght-step-counter";
  }

  /**
   * #getStepperWidth
   * ----------------
   * Waits until the stepper has a measurable width.
   */
  #getStepperWidth(stepper) {
    return new Promise((resolve) => {
      function checkWidth() {
        const width = stepper.offsetWidth;
        if (width > 0) {
          resolve(width);
        } else {
          requestAnimationFrame(checkWidth);
        }
      }
      requestAnimationFrame(checkWidth);
    });
  }

  /**
   * #calculateTextWidth
   * -------------------
   * Dynamically adjusts step text width based on viewport size.
   *
   * Called on:
   * - Initialization
   * - Window resize (via global handler)
   */
  async #calculateTextWidth() {
    let baseWidth = 0;
    const totalWidth = await this.#getStepperWidth(this.stepper);

    if (totalWidth <= 1920) {
      baseWidth = 35;
    }

    if (totalWidth <= 1440) {
      baseWidth = 30;
    }

    if (totalWidth <= 1200) {
      baseWidth = 20;
    }

    if (totalWidth <= 768) {
      baseWidth = 10;
    }

    if (totalWidth <= 576) {
      baseWidth = 8;
    }

    if (totalWidth <= 360) {
      baseWidth = 5;
    }

    const textWidth = baseWidth * this.totalSteps;

    this.steps.forEach((step) => {
      const text = step.querySelector(".ght-step-text");
      if (text) text.style.width = `${textWidth}px`;
    });
  }

  /**
   * next
   * ----
   * Advances to the next step.
   */
  next() {
    if (this.currentStep < this.totalSteps) {
      this.#goToStep(this.currentStep + 1);
    }
  }

  /**
   * prev
   * ----
   * Moves to the previous step.
   */
  prev() {
    if (this.currentStep > 1) {
      this.#goToStep(this.currentStep - 1);
    }
  }

  /**
   * setError
   * --------
   * Toggles error state for a given step.
   *
   * @param {number} targetStep - 1-based step index
   * @param {boolean} isError
   */
  setError(targetStep, isError) {
    this.steps.forEach((step, index) => {
      if (index === targetStep - 1) {
        step.classList.toggle("ght-error", isError);
      }
    });
  }
}
