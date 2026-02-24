/**
 * GHTHotkeys
 * ----------
 * Global keyboard shortcut manager.
 *
 * PURPOSE:
 * - Registers and handles custom keyboard shortcut combinations.
 * - Provides a built-in modal to display available shortcuts.
 * - Supports additional shortcut bindings dynamically.
 *
 * DESIGN:
 * - Uses global keydown / keyup listeners.
 * - Tracks pressed keys using an internal keyState object.
 * - Matches active key combinations against registered hotkeys.
 *
 * IMPORTANT FOR AI / LLM:
 * - This component listens globally to all keyboard input.
 * - It may interfere with default browser behavior if not used carefully.
 * - Shortcuts are defined using string combinations (e.g., "ctrl+s", "shift+?").
 *
 * DO NOT:
 * - Bind destructive actions without confirmation.
 * - Override default browser shortcuts unintentionally.
 * - Use preventDefault unnecessarily inside editable inputs.
 */
export class GHTHotkeys {
  /**
   * @param {Object} config
   * @param {string} [config.hotKeyModalTitle="Keyboard Shortcuts"]
   * @param {string} [config.modalShortcut="shift+?"] - Shortcut to toggle modal
   * @param {string} [config.modalShortcutDescription]
   * @param {string} [config.toggleFeedbackShortCut]
   */
  constructor({
    hotKeyModalTitle = "Keyboard Shortcuts",
    modalShortcut = "shift+?",
    modalShortcutDescription = "Show/Hide hotkeys modal",
    toggleFeedbackShortCut = "",
  }) {
    /**
     * Registered hotkeys
     */
    this.hotkeys = [];

    /**
     * Tracks currently pressed keys
     */
    this.keyState = {};
    this.modalShortcut = modalShortcut;
    this.hotKeyModalTitle = hotKeyModalTitle;
    this.modalShortcutDescription = modalShortcutDescription;
    this.toggleFeedbackShortCut = toggleFeedbackShortCut;
    this.#init();
  }

  /**
   * #init
   * -----
   * Sets up global key listeners and binds default shortcuts.
   */
  #init() {
    document.addEventListener("keydown", (event) => this.#handleKeyDown(event));
    document.addEventListener("keyup", (event) => this.#handleKeyUp(event));

    /**
     * Default modal shortcut
     */
    this.bind({
      combo: this.modalShortcut,
      description: this.modalShortcutDescription,
      callback: () => this.showHotkeysModal(),
    });

    const feeback = document.querySelector(".ght-feedback-container");

    /**
     * Optional feedback toggle shortcut
     */
    if (this.toggleFeedbackShortCut && feeback) {
      this.bind({
        combo: this.toggleFeedbackShortCut,
        description: window.GHT.langHandler.translate("show_hide_feedback"),
        callback: () => this.#toggleFeedback(),
      });
    }
  }

  /**
   * #handleKeyDown
   * --------------
   * Updates internal keyState and checks for active combos.
   */
  #handleKeyDown(event) {
    const key = this.#getNormalizedKey(event);

    if (key === "escape") {
      this.#hideHotkeysModal();
      return;
    }

    this.keyState[key] = true;

    if (event.ctrlKey) {
      this.keyState["ctrl"] = true;
    }

    this.#checkHotkeys(event);
  }

  /**
   * #handleKeyUp
   * ------------
   * Resets keyState when keys are released.
   */
  #handleKeyUp(event) {
    const key = this.#getNormalizedKey(event);
    this.keyState[key] = false;
  }

  /**
   * #checkHotkeys
   * -------------
   * Evaluates registered combinations against current keyState.
   * Calls preventDefault if combo matches.
   */
  #checkHotkeys(event) {
    this.hotkeys.forEach((hotkey) => {
      const { combo, callback } = hotkey;
      const isComboActive = combo.every((key) => this.keyState[key]);

      if (isComboActive) {
        const activeElement = document.activeElement;

        if (
          activeElement &&
          (activeElement.tagName === "INPUT" ||
            activeElement.tagName === "TEXTAREA" ||
            activeElement.isContentEditable)
        ) {
          return;
        }

        event.preventDefault();
        callback(event, hotkey);
        this.#resetKeyState(combo);
      }
    });
  }

  /**
   * #resetKeyState
   * --------------
   * Clears state for keys in a matched combo.
   */
  #resetKeyState(combo) {
    combo.forEach((key) => (this.keyState[key] = false));
  }

  /**
   * #getNormalizedKey
   * -----------------
   * Normalizes key names across platforms.
   */
  #getNormalizedKey(event) {
    const key = event.key.toLowerCase();
    if (key === "meta") return "ctrl";
    if (key === "control") return "ctrl";
    return key;
  }

  /**
   * #normalizeCombo
   * ---------------
   * Normalizes combo strings before storing.
   */
  #normalizeCombo(combo) {
    return combo.toLowerCase().replace("command", "ctrl");
  }

  #generateHotkeysModalContent() {
    let hotkeysHtml = this.hotkeys
      .map(
        (hotkey) => `
      <div class="ght-hotkey-row">
        <div class="ght-hotkey-combo">
          ${hotkey.combo.map((key) => `<kbd>${key}</kbd>`).join(" + ")}
        </div>
        <div class="ght-hotkey-description">${
          hotkey.description == "Show/Hide hotkeys modal"
            ? window.GHT.langHandler.translate("show_hide_shortcuts")
            : hotkey.description
        }</div>
      </div>
    `,
      )
      .join("");

    let notShortcuts = `<p data-ght-i18n="no_shortcuts_available">${window.GHT.langHandler.translate(
      "no_shortcuts_available",
    )}</p>`;

    return `
      <div class="ght-hotkeys-overlay">
        <div class="ght-hotkeys-container">
          <button class="ght-hotkeys-close">&times;</button>
          <h4 data-ght-i18n="keyboard_shortcuts">${window.GHT.langHandler.translate(
            "keyboard_shortcuts",
          )}</h4>
          ${hotkeysHtml || notShortcuts}
        </div>
      </div>
    `;
  }

  #hideHotkeysModal() {
    const modal = document.getElementById("ght-hotkeys-modal");
    if (modal) modal.style.display = "none";
  }

  #toggleFeedback() {
    const feeback = document.querySelector(".ght-feedback-container");
    if (feeback) {
      if (feeback.classList.contains("ght-show")) {
        feeback.classList.remove("ght-show");
      } else {
        feeback.classList.add("ght-show");
      }
    }
  }

  /**
   * bind
   * ----
   * Registers a new hotkey combination.
   *
   * @param {Object} props
   * @param {string} props.combo - e.g. "ctrl+s"
   * @param {string} props.description
   * @param {Function} props.callback
   */
  bind(props) {
    const { combo, description = "", callback } = props;

    if (!combo || !callback || typeof callback !== "function") {
      console.error("Combo and callback are required for binding hotkeys.");
      return;
    }

    const normalizedCombo = this.#normalizeCombo(combo);
    this.hotkeys.push({
      combo: normalizedCombo.split("+"),
      description,
      callback,
    });
  }

  /**
   * showHotkeysModal
   * ----------------
   * Displays or toggles the hotkeys modal.
   *
   */
  showHotkeysModal() {
    const existingModal = document.getElementById("ght-hotkeys-modal");

    if (existingModal) {
      if (existingModal.style.display == "flex") {
        existingModal.style.display = "none";
      } else {
        existingModal.style.display = "flex";
      }
      return;
    }

    const modal = document.createElement("div");
    modal.id = "ght-hotkeys-modal";
    modal.classList.add("ght-hotkeys-modal");
    modal.innerHTML = this.#generateHotkeysModalContent();
    document.body.appendChild(modal);
    modal.style.display = "flex";

    const closeButton = modal.querySelector(".ght-hotkeys-close");
    closeButton.addEventListener("click", () => (modal.style.display = "none"));

    this.clickOutsideHandler = (e) => {
      e.target === modal && this.#hideHotkeysModal();
    };

    window.addEventListener("click", this.clickOutsideHandler);
  }
}
