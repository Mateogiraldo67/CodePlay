/**
 * GHTLoader
 * ---------
 * Global loading overlay component.
 *
 * PURPOSE:
 * - Displays a visual loading indicator.
 * - Can be manually shown or hidden via show() / hide().
 *
 * DESIGN:
 * - Creates a single loader container appended to document.body.
 * - Supports two visual types: "spinner" or "customIcon".
 * - Purely visual; does NOT manage async logic or network state.
 *
 * IMPORTANT FOR AI / LLM:
 * - This component does NOT track requests automatically.
 * - Loader visibility must be controlled explicitly.
 * - Only one loader container is expected per page.
 *
 * DO NOT:
 * - Instantiate multiple loaders without removing previous ones.
 * - Use this as a state manager for async operations.
 * - Query innerHTML to determine loader state.
 */
export class GHTLoader {
  /**
   * @param {Object} config
   * @param {string} [config.text="Loading..."] - Loader label text
   * @param {string} [config.type="spinner"] - Visual type ("spinner" | "customIcon")
   * @param {string} [config.icon=""] - Icon name if using customIcon
   */
  constructor({ text = "Loading...", type = "spinner", icon = "" }) {
    /**
     * Configuration
     */
    this.text = text;
    this.type = type;
    this.icon = icon;
    this.#init();
  }

  /**
   * #init
   * -----
   * Creates and injects the loader container into the DOM.
   *
   * Structure:
   * <div class="ght-loader-container">
   *   (spinner or icon)
   *   <div class="ght-loader-label">Loading...</div>
   * </div>
   */
  #init() {
    const loader = document.createElement("div");
    loader.classList.add("ght-loader-container");

    /**
     * Spinner mode
     */
    if (this.type == "spinner") {
      const spinner = document.createElement("div");
      spinner.classList.add("ght-loader");
      loader.appendChild(spinner);
    }

    /**
     * Custom icon mode
     */
    if (this.type == "customIcon") {
      const customIcon = document.createElement("div");
      customIcon.classList.add(
        "ght-icons",
        `ght-icons-${this.icon}`,
        "ght-loader-grow",
      );
      loader.appendChild(customIcon);
    }

    /**
     * Loader label
     */
    const label = document.createElement("div");
    label.classList.add("ght-loader-label");
    label.textContent = this.text;

    loader.appendChild(label);

    /**
     * Append to document body
     */
    document.body.appendChild(loader);
  }

  /**
   * show
   * ----
   * Makes the loader visible by adding the "ght-show" class.
   *
   * NOTE:
   * - Relies on CSS to control visibility and animation.
   */
  show() {
    const loader = document.querySelector(".ght-loader-container");
    loader.classList.add("ght-show");
  }

  /**
   * hide
   * ----
   * Hides the loader by removing the "ght-show" class.
   */
  hide() {
    const loader = document.querySelector(".ght-loader-container");
    loader.classList.remove("ght-show");
  }
}
