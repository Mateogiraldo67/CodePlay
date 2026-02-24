/**
 * GHTToast
 * --------
 * Imperative toast/notification manager.
 *
 * PURPOSE:
 * - Displays transient notification messages ("toasts") on top of the UI.
 * - Manages its own container and lifecycle.
 *
 * IMPORTANT FOR AI / LLM:
 * - Toasts are DOM-based and ephemeral.
 * - This class DOES NOT use a global singleton by default,
 *   but it implicitly behaves as one via a shared DOM container.
 *
 * DO NOT:
 * - Manually create or remove the toast container.
 * - Persist toast state in application logic.
 * - Assume toast elements exist beyond their lifecycle.
 */
export class GHTToast {
  constructor() {
    /**
     * Toast container is created lazily.
     * Only one container exists per page.
     */
    this.toastContainer = this.#getOrCreateToastContainer();
  }

  /**
   * #getOrCreateToastContainer
   * --------------------------
   * Ensures a single toast container exists in the DOM.
   *
   * Behavior:
   * - Looks for an existing container by ID
   * - Creates and appends one if not found
   *
   * Side effects:
   * - Mutates document.body
   */
  #getOrCreateToastContainer() {
    let container = document.getElementById("ght-toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "ght-toast-container";
      container.classList.add("ght-toast-container");
      document.body.appendChild(container);
    }
    return container;
  }

  /**
   * showToast
   * ---------
   * Displays a toast notification.
   *
   * @param {Object} options - Toast configuration
   * @param {string} [options.position="ght-top-right"] - Container position class
   * @param {string} [options.type="info"] - Toast type (info, success, warning, error)
   * @param {string} [options.message] - Message text or HTML
   * @param {number} [options.duration=0] - Auto-dismiss duration in ms (0 = persistent)
   *
   * Behavior:
   * - Appends a toast element to the container
   * - Applies entrance animation
   * - Optionally auto-dismisses with progress bar
   *
   * IMPORTANT:
   * - Multiple toasts may coexist
   * - Position affects the entire container, not individual toasts
   */
  showToast({
    position = "ght-top-right",
    type = "info",
    message = "This is a toast",
    duration = 0,
  } = {}) {
    try {
      // Ensure container is visible and positioned
      this.toastContainer.style.display = "block";
      this.toastContainer.className = `ght-toast-container ${position}`;
      const iconName = this.#getIconName(type);
      const toast = this.#createToastElement(type, iconName, message);

      this.toastContainer.appendChild(toast);

      // Trigger CSS transition
      setTimeout(() => toast.classList.add("ght-show"), 100);

      // Auto-dismiss logic (optional)
      if (duration > 0) {
        this.#appendProgressBar(toast, duration);
        this.#setupAutoDismiss(toast, duration);
      }
    } catch (error) {
      console.error("Error in showToast:", error);
    }
  }

  /**
   * #getIconName
   * ------------
   * Maps toast types to icon names.
   *
   * @param {string} type - Toast type
   * @returns {string} icon identifier
   */
  #getIconName(type) {
    const iconMap = {
      info: "information",
      success: "success",
      warning: "alert-2",
      error: "error",
    };
    return iconMap[type] || "about";
  }

  /**
   * #createToastElement
   * -------------------
   * Creates the DOM structure for a toast.
   *
   * @param {string} type - Toast type
   * @param {string} iconName - Icon identifier
   * @param {string} message - Message content
   *
   * Behavior:
   * - Adds close button
   * - Handles manual dismissal
   */
  #createToastElement(type, iconName, message) {
    const toast = document.createElement("div");
    toast.classList.add("ght-toast", `ght-${type}`);
    toast.innerHTML = `
      <i class="ght-icons ght-icons-${iconName}"></i>
      <div class="ght-toast-message">${message}</div>
      <i class="ght-icons ght-icons-close ght-toast-close"></i>
    `;

    /**
     * Manual close handler
     */
    toast.querySelector(".ght-toast-close").addEventListener("click", () => {
      toast.remove();
      this.#checkAndHideContainer();
    });
    return toast;
  }

  /**
   * #appendProgressBar
   * ------------------
   * Adds a visual countdown indicator to the toast.
   *
   * @param {HTMLElement} toast
   * @param {number} duration - Duration in ms
   */
  #appendProgressBar(toast, duration) {
    const progressBar = document.createElement("div");
    progressBar.classList.add("ght-toast-progress-bar");
    // CSS-driven animation
    progressBar.style.transition = `width ${duration}ms linear`;
    progressBar.style.width = "100%";
    toast.appendChild(progressBar);

    // Trigger animation
    setTimeout(() => {
      progressBar.style.width = "0%";
    }, 100);
  }

  /**
   * #setupAutoDismiss
   * -----------------
   * Handles timed dismissal and hover pause/resume behavior.
   *
   * Behavior:
   * - Pauses timer on hover
   * - Resumes countdown on mouse leave
   * - Removes toast after timeout
   */
  #setupAutoDismiss(toast, duration) {
    let timer;
    let remainingTime = duration;
    let startTime = Date.now();
    const progressBar = toast.querySelector(".ght-toast-progress-bar");

    const updateProgressBar = () => {
      const elapsedTime = duration - remainingTime;
      const progressPercent = (elapsedTime / duration) * 100;
      progressBar.style.transition = "none";
      progressBar.style.width = `${100 - progressPercent}%`;
    };

    const pauseTimer = () => {
      clearTimeout(timer);
      remainingTime -= Date.now() - startTime;
      updateProgressBar();
    };

    const resumeTimer = () => {
      startTime = Date.now();
      progressBar.style.transition = `width ${remainingTime}ms linear`;
      progressBar.style.width = "0%";
      timer = setTimeout(() => {
        toast.classList.remove("ght-show");

        setTimeout(() => {
          toast.remove();
          this.#checkAndHideContainer();
        }, 300);
      }, remainingTime);
    };

    toast.addEventListener("mouseover", pauseTimer);
    toast.addEventListener("mouseout", resumeTimer);

    // Initial auto-dismiss timer
    timer = setTimeout(() => {
      toast.classList.remove("ght-show");

      setTimeout(() => {
        toast.remove();
        this.#checkAndHideContainer();
      }, 300);
    }, duration);
  }

  /**
   * #checkAndHideContainer
   * ---------------------
   * Hides the toast container when no toasts remain.
   */
  #checkAndHideContainer() {
    if (this.toastContainer.children.length === 0) {
      this.toastContainer.style.display = "none";
    }
  }
}
