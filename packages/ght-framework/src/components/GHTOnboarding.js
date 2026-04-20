/**
 * GHTOnboarding
 * -------------
 * Interactive guided onboarding / product tour system.
 *
 * PURPOSE:
 * - Guides users through a sequence of UI elements.
 * - Highlights target elements.
 * - Displays contextual popover with title, description, optional image.
 * - Supports skip and completion callbacks.
 *
 * FEATURES:
 * - Automatic smart positioning (top, bottom, left, right).
 * - Viewport clamping to avoid overflow.
 * - Overlay masking effect to highlight target element.
 * - Optional iframe target support.
 * - Optional progress indicator.
 * - Previous / Next / Finish / Skip controls.
 * - Customizable button labels.
 * - Optional callbacks for navigation events.
 *
 * STEP STRUCTURE:
 * Each step must contain:
 * {
 *   element: CSS selector (required),
 *   title: string,
 *   description: string,
 *   image?: { src: string },
 *   iframe?: string (iframe ID if target inside iframe)
 * }
 *
 * IMPORTANT FOR AI / LLM:
 * - Steps referencing non-existing elements are filtered automatically.
 * - Elements with display: none are ignored.
 * - Onboarding modifies DOM by adding:
 *      - .ght-onboarding-highlight class
 *      - Overlay mask styles
 * - Positioning is recalculated per step.
 * - Does NOT auto-scroll target into view.
 *
 * DO NOT:
 * - Remove highlighted elements during onboarding.
 * - Change z-index stacking unless adjusted via onboardingIndex/overlayIndex.
 * - Assume steps are immutable after initialization.
 */
export class GHTOnboarding {
  constructor({
    steps = [],
    currentStep = 0,
    onComplete = null,
    onSkip = null,
    onboardingIndex = 400,
    overlayIndex = 350,
    previousBtnText = "Previous",
    nextBtnText = "Next",
    finishBtnText = "Finish",
    skipBtnText = "Skip",
    showProgress = true,
    onNextClick = null,
    onPrevClick = null,
  }) {
    this.steps = steps;
    this.currentStep = currentStep;
    this.onComplete = onComplete;
    this.onboardingIndex = onboardingIndex;
    this.overlayIndex = overlayIndex;
    this.onSkip = onSkip;
    this.previousBtnText = previousBtnText;
    this.nextBtnText = nextBtnText;
    this.finishBtnText = finishBtnText;
    this.skipBtnText = skipBtnText;
    this.showProgress = showProgress;
    this.onNextClick = onNextClick;
    this.onPrevClick = onPrevClick;
  }

  init() {
    if (!this.onboardingContainer) {
      this.onboardingContainer = document.createElement("div");
      this.onboardingContainer.classList.add("ght-onboarding");
      this.onboardingContainer.style.zIndex = this.onboardingIndex;
      this.onboardingContainer.style.position = "absolute";
      this.onboardingContainer.style.opacity = "1";
      this.onboardingContainer.style.visibility = "visible";
      this.overlay = document.createElement("div");
      this.overlay.classList.add("ght-onboarding-overlay");
      this.overlay.style.zIndex = this.overlayIndex;

      this.currentTarget = null;
      this.currentTitle = null;
      this.currentDescription = null;

      if (this.steps.length > 0) {
        this.steps = this.steps.filter((step, index) => {
          const target = this._getCurrentTarget(index);

          if (!target) return false;

          const display = window.getComputedStyle(target).display;
          return display !== "none";
        });
      }

      if (this.steps.length > 0) {
        this.currentTarget = this._getCurrentTarget(this.currentStep);
        this.currentTitle = this.steps[this.currentStep].title;
        this.currentDescription = this.steps[this.currentStep].description;
        this.currentImgSrc = this.steps[this.currentStep]?.image?.src;
      } else {
        console.log("No valid steps found for onboarding.");
        return;
      }

      this.onboardingContainer.innerHTML = `

      <div class="ght-onboarding-container">

        <div class="ght-onboarding-img-container">
          <img class="ght-onboarding-img" src="${
            this.currentImgSrc
          }" alt="onboarding image">
        </div>

        <div class="ght-onboarding-header">
          <span class="ght-onboarding-title">${this.currentTitle}</span>        
           <span class="ght-onboarding-step-indicator ${
             this.showProgress ? "" : "ght-hidden"
           }">
              ${this.currentStep + 1}/${this.steps.length}
            </span>
        </div>

        <div class="ght-onboarding-body">
          <div class="ght-onboarding-steps">
            ${this.currentDescription}
          </div>
        </div>

        <div class="ght-onboarding-footer">
        
          <div class="ght-onboarding-footer-left">
          
            <button type="button" class="ght-btn ght-btn-secondary ght-onboarding-skip-btn">${
              this.skipBtnText
            }</button>
          </div>

          <div class="ght-onboarding-footer-right">
            
          <button type="button" class="ght-btn ght-btn-tertiary ght-onboarding-back-btn ght-disabled">
            <i class='ght-icons ght-icons-arrow-left'></i>
            ${this.previousBtnText}
          </button>

            <button type="button" class="ght-btn ght-btn-primary ght-onboarding-next-btn">${
              this.nextBtnText
            }</button>
          </div>

        </div>

      </div>
    `;

      if (this.currentImgSrc) {
        this.onboardingContainer.querySelector(
          ".ght-onboarding-img-container",
        ).style.display = "flex";
      }

      let nextBtn = this.onboardingContainer.querySelector(
        ".ght-onboarding-next-btn",
      );

      let backBtn = this.onboardingContainer.querySelector(
        ".ght-onboarding-back-btn",
      );

      let skipBtn = this.onboardingContainer.querySelector(
        ".ght-onboarding-skip-btn",
      );

      this.indicator = this.onboardingContainer.querySelector(
        ".ght-onboarding-step-indicator",
      );

      nextBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        event.preventDefault();

        if (this.currentStep < this.steps.length) {
          this.currentStep++;
        }

        if (this.currentStep < this.steps.length) {
          this.currentTarget = this._getCurrentTarget(this.currentStep);
          this._highlightTarget(this.currentTarget);
          this._setImageStep();

          this.onboardingContainer.querySelector(
            ".ght-onboarding-steps",
          ).innerHTML = this.steps[this.currentStep].description;

          this.onboardingContainer.querySelector(
            ".ght-onboarding-title",
          ).innerHTML = this.steps[this.currentStep].title;

          if (this.currentStep === this.steps.length - 1) {
            this.onboardingContainer.querySelector(
              ".ght-onboarding-next-btn",
            ).innerHTML = this.finishBtnText;
          }

          if (this.onNextClick) {
            this.onNextClick(this.currentStep, this.steps[this.currentStep]);
          }

          this.onboardingContainer
            .querySelector(".ght-onboarding-back-btn")
            .classList.remove("ght-disabled");

          this.indicator.innerHTML = `${this.currentStep + 1}/${
            this.steps.length
          }`;

          this._setPosition(this.currentTarget, this.onboardingContainer);
        } else {
          this._finish();
        }
      });

      backBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        event.preventDefault();

        this.currentStep--;

        if (this.currentStep >= 0) {
          this.currentTarget = this._getCurrentTarget(this.currentStep);
          this._highlightTarget(this.currentTarget);
          this._setImageStep();

          this.onboardingContainer.querySelector(
            ".ght-onboarding-steps",
          ).innerHTML = this.steps[this.currentStep].description;

          this.onboardingContainer.querySelector(
            ".ght-onboarding-title",
          ).innerHTML = this.steps[this.currentStep].title;

          this.onboardingContainer.querySelector(
            ".ght-onboarding-next-btn",
          ).innerHTML = this.nextBtnText;

          if (this.currentStep === 0) {
            this.onboardingContainer
              .querySelector(".ght-onboarding-back-btn")
              .classList.add("ght-disabled");
          }

          if (this.onPrevClick) {
            this.onPrevClick(this.currentStep, this.steps[this.currentStep]);
          }

          this.indicator.innerHTML = `${this.currentStep + 1}/${
            this.steps.length
          }`;

          this._setPosition(this.currentTarget, this.onboardingContainer);
        }
      });

      skipBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        event.preventDefault();
        this._finish(true);
      });

      document.body.appendChild(this.overlay);
      document.body.appendChild(this.onboardingContainer);
    } else {
      this.indicator.innerHTML = `${this.currentStep + 1}/${this.steps.length}`;
      this.currentStep = 0;
      this.currentTarget = document.querySelector(
        this.steps[this.currentStep].element,
      );
      this.currentTitle = this.steps[this.currentStep].title;
      this.currentDescription = this.steps[this.currentStep].description;
      this._setImageStep();
      this.overlay.style.display = "block";
      this.currentTarget.classList.add("ght-onboarding-highlight");
      this._highlightTarget(this.currentTarget);
      this.onboardingContainer.querySelector(
        ".ght-onboarding-steps",
      ).innerHTML = this.currentDescription;
      this.onboardingContainer.querySelector(
        ".ght-onboarding-title",
      ).innerHTML = this.currentTitle;

      this.onboardingContainer
        .querySelector(".ght-onboarding-back-btn")
        .classList.add("ght-disabled");
    }

    requestAnimationFrame(() => {
      this._setPosition(this.currentTarget, this.onboardingContainer);
      this.currentTarget.classList.add("ght-onboarding-highlight");
      this._highlightTarget(this.currentTarget);
    });
  }

  _finish(isSkipped) {
    this.currentStep = 0;
    this.currentTarget.classList.remove("ght-onboarding-highlight");
    this.onboardingContainer.style.display = "none";
    this.overlay.style.display = "none";
    this.currentTarget = null;
    this.currentTitle = null;
    this.currentDescription = null;
    this.indicator.innerHTML = `${this.currentStep + 1}/${this.steps.length}`;

    if (isSkipped) {
      if (this.onSkip) {
        this.onSkip();
      }
    } else {
      if (this.onComplete) {
        this.onComplete();
      }
    }
  }

  _setPosition(tooltip, tooltipContainer) {
    const spacing = 8;
    const tooltipRect = tooltip.getBoundingClientRect();

    tooltipContainer.style.visibility = "hidden";
    tooltipContainer.style.display = "block";
    const tooltipElRect = tooltipContainer.getBoundingClientRect();

    const space = {
      top: tooltipRect.top,
      bottom: window.innerHeight - tooltipRect.bottom,
      left: tooltipRect.left,
      right: window.innerWidth - tooltipRect.right,
    };

    const positions = [
      { side: "bottom", value: space.bottom },
      { side: "top", value: space.top },
      { side: "right", value: space.right },
      { side: "left", value: space.left },
    ];

    positions.sort((a, b) => b.value - a.value);

    let applied = false;

    for (let { side } of positions) {
      if (this._canPlacePopover(side, tooltipRect, tooltipElRect, spacing)) {
        this._applyPlacement(
          side,
          tooltipRect,
          tooltipElRect,
          tooltipContainer,
          spacing,
        );
        applied = true;
        break;
      }
    }

    if (!applied) {
      this._applyPlacement(
        "bottom",
        tooltipRect,
        tooltipElRect,
        tooltipContainer,
        spacing,
      );
    }

    tooltipContainer.style.visibility = "visible";
  }

  _canPlacePopover(side, targetRect, popoverRect, spacing) {
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    switch (side) {
      case "top":
        return targetRect.top >= popoverRect.height + spacing;
      case "bottom":
        return (
          viewportHeight - targetRect.bottom >= popoverRect.height + spacing
        );
      case "left":
        return targetRect.left >= popoverRect.width + spacing;
      case "right":
        return viewportWidth - targetRect.right >= popoverRect.width + spacing;
      default:
        return false;
    }
  }

  _applyPlacement(position, targetRect, popoverRect, popoverEl, spacing) {
    let top = 0;
    let left = 0;

    switch (position) {
      case "right":
        top =
          window.scrollY +
          targetRect.top +
          targetRect.height / 2 -
          popoverRect.height / 2;
        left = window.scrollX + targetRect.right + spacing;
        break;
      case "left":
        top =
          window.scrollY +
          targetRect.top +
          targetRect.height / 2 -
          popoverRect.height / 2;
        left = window.scrollX + targetRect.left - popoverRect.width - spacing;
        break;
      case "bottom":
        top = window.scrollY + targetRect.bottom + spacing;
        left =
          window.scrollX +
          targetRect.left +
          targetRect.width / 2 -
          popoverRect.width / 2;
        break;
      case "top":
        top = window.scrollY + targetRect.top - popoverRect.height - spacing;
        left =
          window.scrollX +
          targetRect.left +
          targetRect.width / 2 -
          popoverRect.width / 2;
        break;
    }

    // Clamp para evitar desbordes
    left = Math.max(
      8,
      Math.min(left, window.innerWidth - popoverRect.width - 8),
    );
    top = Math.max(
      8,
      Math.min(
        top,
        window.innerHeight + window.scrollY - popoverRect.height - 8,
      ),
    );

    popoverEl.style.top = `${top}px`;
    popoverEl.style.left = `${left}px`;
  }

  _highlightTarget(element) {
    let highlightedElements = document.querySelectorAll(
      ".ght-onboarding-highlight",
    );
    highlightedElements.forEach((element) => {
      element.classList.remove("ght-onboarding-highlight");
    });

    const rect = element.getBoundingClientRect();
    const padding = 8;

    const top = rect.top - padding;
    const left = rect.left - padding;
    const width = rect.width + padding * 2;
    const height = rect.height + padding * 2;

    const mask = `
    radial-gradient(circle at ${left + width / 2}px ${top + height / 2}px, 
      transparent 0, transparent ${Math.max(width, height) / 2}px, black ${
        Math.max(width, height) / 2 + 1
      }px)
  `;

    this.overlay.style.webkitMaskImage = mask;
    this.overlay.style.maskImage = mask;
    this.overlay.style.maskRepeat = "no-repeat";
    this.overlay.style.webkitMaskRepeat = "no-repeat";
    this.currentTarget.classList.add("ght-onboarding-highlight");
  }

  _getCurrentTarget(currentStep) {
    let iframe = this.steps[currentStep].iframe;
    let currentTarget = null;

    if (iframe) {
      this.iframe = iframe;
      let _iframe = document.getElementById(this.iframe);
      let iframeDoc = _iframe.contentDocument || _iframe.contentWindow.document;
      currentTarget = iframeDoc.querySelector(this.steps[currentStep].element);
    } else {
      currentTarget = document.querySelector(this.steps[currentStep].element);
    }

    return currentTarget;
  }

  _setImageStep() {
    this.currentImgSrc = this.steps[this.currentStep]?.image?.src;

    if (this.currentImgSrc) {
      this.onboardingContainer.querySelector(".ght-onboarding-img").src =
        this.currentImgSrc;
      this.onboardingContainer.querySelector(
        ".ght-onboarding-img-container",
      ).style.display = "flex";
    } else {
      this.onboardingContainer.querySelector(
        ".ght-onboarding-img-container",
      ).style.display = "none";
      this.onboardingContainer.querySelector(".ght-onboarding-img").src = "";
    }
  }

  show() {
    this.init();
  }

  hide() {
    this.currentStep = 0;
    this.currentTarget.classList.remove("ght-onboarding-highlight");
    this.onboardingContainer.style.display = "none";
    this.overlay.style.display = "none";
    this.currentTarget = null;
    this.currentTitle = null;
    this.currentDescription = null;
    this.indicator.innerHTML = `${this.currentStep + 1}/${this.steps.length}`;
  }
}
