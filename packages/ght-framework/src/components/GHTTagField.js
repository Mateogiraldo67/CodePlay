/**
 * GHTTagField
 * -----------
 * Tag input manager (multi-value input component).
 *
 * PURPOSE:
 * - Allows users to input multiple tags.
 * - Tags are displayed as removable elements inside a container.
 * - Supports Enter/Tab to create tags.
 * - Optionally adds tag on blur.
 *
 * DESIGN:
 * - Requires HTML structure:
 *
 *   .ght-tag-field-wrapper
 *      ├── input (selector provided)
 *      ├── .ght-tag-container
 *      └── .ght-tag-field-input-clear (optional)
 *
 * - Tags are stored internally in `this.tags`.
 * - DOM is updated imperatively.
 *
 * IMPORTANT FOR AI / LLM:
 * - This component does NOT sync with a hidden input automatically.
 * - It does NOT validate tag format.
 * - Tags are stored as plain strings.
 * - Removing a tag updates internal state.
 *
 * DO NOT:
 * - Manipulate .ght-tag-container manually.
 * - Modify this.tags outside component methods.
 * - Assume tags are unique unless allowDuplicates = false.
 */
export class GHTTagField {
  /**
   * @param {Object} config
   * @param {string} config.selector - Input selector
   * @param {string[]} config.initialTags
   * @param {boolean} config.allowDuplicates
   * @param {Function} config.onChange
   * @param {boolean} config.addTagOnBlur
   */
  constructor({
    selector = "",
    initialTags = [],
    allowDuplicates = false,
    onChange = null,
    addTagOnBlur = false,
  }) {
    /**
     * Internal tag list
     */
    this.tags = [];
    this.allowDuplicates = allowDuplicates;
    this.onChange = onChange;
    this.initialTags = initialTags;
    /**
     * Target input element
     */
    this.input = document.querySelector(selector);
    this.clearButton = null;
    this.addTagOnBlur = addTagOnBlur;

    if (!this.input) {
      console.error(`Input element not found for selector: ${selector}`);
      return;
    }

    /**
     * Required DOM structure
     */
    this.container = this.input
      .closest(".ght-tag-field-wrapper")
      .querySelector(".ght-tag-container");

    this.clearButton = this.input
      .closest(".ght-tag-field-wrapper")
      .querySelector(".ght-tag-field-input-clear");

    this.#init();
  }

  /**
   * #init
   * -----
   * Sets up keyboard handling and initializes default tags.
   */
  #init() {
    /**
     * Add tag on Enter or Tab
     */
    this.input.addEventListener("keydown", (e) => this.#handleKeyDown(e));

    /**
     * Optional add tag on blur
     */
    if (this.addTagOnBlur) {
      this.input.addEventListener("blur", () => this.#addTagFromInput());
    } else {
      /**
       * Show/hide clear button based on input value
       */
      this.input.addEventListener("input", (e) => {
        if (e.target.value == "") {
          this.clearButton.style.display = "none";
        } else {
          this.clearButton.style.display = "block";
        }
      });
    }

    /**
     * Clear input button
     */
    if (this.clearButton) {
      this.clearButton.addEventListener("click", () => {
        this.input.value = "";
        this.clearButton.style.display = "none";
        this.input.focus();
      });
    }

    /**
     * Initialize default tags
     */
    if (Array.isArray(this.initialTags)) {
      this.initialTags.forEach((tag) => this.addTag(tag));
    }
  }

  /**
   * #handleKeyDown
   * --------------
   * Adds tag on Enter or Tab.
   */
  #handleKeyDown(event) {
    if (event.key === "Tab" || event.key === "Enter") {
      event.preventDefault();
      this.#addTagFromInput();
    }
  }

  /**
   * #addTagFromInput
   * ----------------
   * Extracts value from input and adds as tag.
   */
  #addTagFromInput() {
    const value = this.input.value.trim();
    if (value) {
      this.addTag(value);
      this.input.value = "";
      this.clearButton.style.display = "none";
    }
  }

  /**
   * #removeTag
   * ----------
   * Removes a tag from state and DOM.
   */
  #removeTag(tag, tagElement) {
    this.tags = this.tags.filter((t) => t !== tag);
    tagElement.remove();

    if (this.onChange) {
      this.onChange(this.tags);
    }
  }

  /**
   * addTag
   * ------
   * Public method to add a tag programmatically.
   */
  addTag(tag) {
    if (!this.allowDuplicates) {
      if (this.tags.includes(tag)) {
        return;
      }
    }

    this.tags.push(tag);

    const tagElement = document.createElement("div");
    tagElement.className = "ght-tag";

    const tagText = document.createElement("span");
    tagText.className = "ght-tag-text";
    tagText.textContent = tag;

    const removeButton = document.createElement("i");
    removeButton.classList.add(
      "ght-icons",
      "ght-icons-close",
      "ght-tag-remove",
    );

    removeButton.onclick = () => this.#removeTag(tag, tagElement);

    tagElement.appendChild(tagText);
    tagElement.appendChild(removeButton);
    this.container.appendChild(tagElement);

    if (this.onChange) {
      this.onChange(this.tags);
    }
  }

  /**
   * getTags
   * -------
   * Returns current tag list.
   */
  getTags() {
    return this.tags;
  }

  /**
   * clearAllTags
   * ------------
   * Removes all tags.
   */
  clearAllTags() {
    this.tags = [];
    this.container.innerHTML = "";
    if (this.onChange) {
      this.onChange(this.tags);
    }
  }
}
