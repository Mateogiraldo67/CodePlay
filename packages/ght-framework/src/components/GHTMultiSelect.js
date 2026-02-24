/**
 * GHTMultiSelect
 * --------------
 * Imperative custom multi-select dropdown component.
 *
 * PURPOSE:
 * - Replaces native <select multiple> behavior with a custom UI
 * - Allows selecting multiple items using checkboxes
 * - Provides optional filtering and "select all" functionality
 *
 * DESIGN:
 * - Fully DOM-driven
 * - State is stored in checkbox inputs (checked / unchecked)
 * - No internal data store for selected state
 *
 * IMPORTANT FOR AI / LLM:
 * - This component CREATES its internal option DOM dynamically
 * - The "selector" element acts as a trigger / label, not as a real <select>
 * - Selected values must be read via provided methods, not from DOM text
 *
 * DO NOT:
 * - Treat this as a native <select>
 * - Persist state by reading innerHTML
 * - Manually manipulate checkbox states outside the API
 */
export class GHTMultiSelect {
  /**
   * @param {Object} config - MultiSelect configuration
   * @param {string} config.selector - CSS selector for the trigger element
   * @param {string} [config.placeholder="Select"] - Placeholder text
   * @param {string} [config.placeholderSelectAll="Multiple Select"] - Text when multiple items selected
   * @param {Array} [config.items=[]] - List of selectable items
   * @param {string} [config.itemValueProp="value"] - Property used as item value
   * @param {string} [config.itemTextProp="text"] - Property used as item label
   * @param {boolean} [config.filter=false] - Enables filter input
   * @param {boolean} [config.selectAll=false] - Enables "select all" option
   * @param {string} [config.selectAllText="Select All"] - Label for select-all option
   * @param {Function|null} [config.onChange=null] - Callback on selection change
   * @param {boolean} [config.optionsTooltip=false] - Enables tooltips on options
   */
  constructor({
    selector = "",
    placeholder = "Select",
    placeholderSelectAll = "Multiple Select",
    items = [],
    itemValueProp = "value",
    itemTextProp = "text",
    filter = false,
    selectAll = false,
    selectAllText = "Select All",
    onChange = null,
    optionsTooltip = false,
  }) {
    /**
     * DOM references
     */
    this.currentMultiSelect = null;
    this.selectContainer = null;
    /**
     * Data & configuration
     */
    this.items = [];
    this.items = items;
    this.placeholder = placeholder;
    this.currentMultiSelect = document.querySelector(selector);
    this.itemValueProp = itemValueProp;
    this.itemTextProp = itemTextProp;
    this.filter = filter;
    this.selectAll = selectAll;
    this.selectAllText = selectAllText;
    this.onChange = onChange;
    this.placeholderSelectAll = placeholderSelectAll;
    this.optionsTooltip = optionsTooltip;

    this.#init();
  }

  /**
   * #init
   * -----
   * Initializes the multiselect by:
   * - Locating required DOM elements
   * - Building option list
   * - Attaching event listeners
   */
  #init() {
    try {
      if (!this.currentMultiSelect)
        throw new Error(`MultiSelect ${this.currentMultiSelect} not found`);

      /**
       * Container that holds checkbox options
       */
      this.selectContainer =
        this.currentMultiSelect.parentElement.querySelector(
          ".ght-multiple-select-container",
        );

      this.selectContainer.innerHTML = "";
      this.#setPlaceholder(this.placeholder);
      if (this.filter) this.#addFilterInput();
      if (this.selectAll) this.#addSelectAllOption();

      this.items.forEach((item) => this.#addItemOption(item));

      this.#setupToggleDisplay();
      this.#setupOutsideClickHandler();
    } catch (error) {
      console.error("Error initializing GHTMultiSelect:", error);
    }
  }

  /**
   * #setPlaceholder
   * ---------------
   * Updates the visible label of the multiselect trigger.
   */
  #setPlaceholder(placeholder) {
    this.currentMultiSelect.innerHTML = placeholder || "Select";
  }

  /**
   * #addFilterInput
   * ---------------
   * Adds a text input to filter visible options.
   */
  #addFilterInput() {
    const filterContainer = document.createElement("div");
    filterContainer.classList.add("ght-textfield-wrapper");
    // Inline styles are intentional for legacy consistency
    filterContainer.style.border = "none";
    filterContainer.style.borderBottom = "1px solid var(--border-color-light)";
    filterContainer.style.borderRadius = "0";
    filterContainer.style.marginBottom = "5px";
    const filterInput = document.createElement("input");
    filterInput.placeholder = "Search...";
    filterInput.classList.add("ght-textfield");

    filterContainer.appendChild(filterInput);
    this.selectContainer.appendChild(filterContainer);

    filterInput.addEventListener("input", (event) => this.#filterItems(event));
  }

  /**
   * #filterItems
   * ------------
   * Filters option visibility based on user input.
   *
   * NOTE:
   * - Filtering affects visibility only
   * - Does NOT change selection state
   */
  #filterItems(event) {
    const value = event.target.value.toLowerCase();
    const checkboxes = this.selectContainer.querySelectorAll(
      ".ght-checkbox-label",
    );

    checkboxes.forEach((checkbox) => {
      const text = checkbox.textContent.toLowerCase();

      // Skip "select all" option
      if (
        checkbox
          .closest(".ght-checkbox-wrapper")
          .querySelector("input")
          .classList.contains("ght-multiselect-all")
      ) {
        return;
      }

      checkbox.closest(".ght-checkbox-wrapper").style.display = text.includes(
        value,
      )
        ? "flex"
        : "none";
    });
  }

  /**
   * #addSelectAllOption
   * -------------------
   * Adds a "select all" checkbox option.
   */
  #addSelectAllOption() {
    const selectAllOption = document.createElement("div");

    selectAllOption.innerHTML = `
      <label class="ght-checkbox-wrapper">
        <input type="checkbox" class="ght-checkbox ght-multiselect-all">
        <span class="ght-checkbox-label">${this.selectAllText}</span>
      </label>`;

    if (this.optionsTooltip) {
      selectAllOption.setAttribute("data-ght-tooltip", this.selectAllText);
    }

    this.selectContainer.appendChild(selectAllOption);
    const selectAllCheckbox = selectAllOption.querySelector(".ght-checkbox");

    selectAllCheckbox.addEventListener("click", (event) =>
      this.#handleSelectAll(event),
    );
  }

  /**
   * #handleSelectAll
   * ----------------
   * Toggles selection state of all visible items.
   */
  #handleSelectAll(event) {
    event.stopPropagation();
    const isChecked = event.target.checked;
    const checkboxes = this.selectContainer.querySelectorAll(
      ".ght-checkbox:not(.ght-multiselect-all)",
    );

    checkboxes.forEach((checkbox) => {
      if (checkbox.parentElement.style.display !== "none") {
        checkbox.checked = isChecked;
      }
    });

    this.currentMultiSelect.innerHTML = isChecked
      ? this.placeholderSelectAll || "Multiple Selected"
      : this.placeholder || "Select";

    if (this.onChange) this.onChange(isChecked ? this.items : []);
  }

  /**
   * #addItemOption
   * --------------
   * Creates a checkbox option for a single item.
   */
  #addItemOption(item) {
    const option = document.createElement("div");
    option.innerHTML = `
      <label class="ght-checkbox-wrapper">
        <input value="${
          item[this.itemValueProp]
        }" type="checkbox" class="ght-checkbox">
        <span class="ght-checkbox-label">${item[this.itemTextProp]}</span>
      </label>`;

    if (this.optionsTooltip) {
      option
        .querySelector("span")
        .setAttribute(
          "data-ght-tooltip",
          item[this.itemTextProp] || item[this.itemValueProp],
        );
    }

    this.selectContainer.appendChild(option);
    const checkbox = option.querySelector(".ght-checkbox");

    checkbox.addEventListener("click", (event) => this.#handleItemClick(event));
  }

  /**
   * #handleItemClick
   * ----------------
   * Handles individual item selection.
   */
  #handleItemClick(event) {
    event.stopPropagation();
    const checkboxes = this.selectContainer.querySelectorAll(
      ".ght-checkbox:not(.ght-multiselect-all)",
    );
    const selectedItems = Array.from(checkboxes)
      .filter((checkbox) => checkbox.checked)
      .map((checkbox) =>
        this.items.find((i) => i[this.itemValueProp] == checkbox.value),
      );

    this.#updatePlaceholder(selectedItems, this.itemTextProp, this.placeholder);
    if (this.onChange) this.onChange(selectedItems);

    const allCheckbox = this.selectContainer.querySelector(
      ".ght-multiselect-all",
    );
    if (allCheckbox)
      allCheckbox.checked = selectedItems.length === this.items.length;
  }

  /**
   * #updatePlaceholder
   * ------------------
   * Updates trigger text based on selection count.
   */
  #updatePlaceholder(selectedItems, itemTextProp, placeholder) {
    if (selectedItems.length === 0) {
      this.#setPlaceholder(placeholder);
    } else if (selectedItems.length === 1) {
      this.currentMultiSelect.innerHTML = selectedItems[0][itemTextProp];
    } else {
      this.currentMultiSelect.innerHTML =
        this.placeholderSelectAll || "Multiple Selected";
    }
  }

  /**
   * #setupToggleDisplay
   * -------------------
   * Toggles dropdown visibility when clicking the trigger.
   */
  #setupToggleDisplay() {
    this.currentMultiSelect.addEventListener("click", () => {
      const isVisible = this.selectContainer.style.display === "flex";
      this.selectContainer.style.display = isVisible ? "none" : "flex";
    });
  }

  /**
   * #setupOutsideClickHandler
   * -------------------------
   * Closes dropdown when clicking outside.
   */
  #setupOutsideClickHandler() {
    document.addEventListener("click", (event) => {
      if (
        !this.currentMultiSelect.contains(event.target) &&
        !this.selectContainer.contains(event.target)
      ) {
        this.selectContainer.style.display = "none";
      }
    });
  }

  /**
   * setItems
   * --------
   * Replaces all options dynamically.
   */
  setItems(items) {
    this.items = items;
    this.selectContainer.innerHTML = "";
    if (this.filter) this.#addFilterInput();
    if (this.selectAll) this.#addSelectAllOption();
    this.#setPlaceholder(this.placeholder);
    this.items.forEach((item) => this.#addItemOption(item));
  }

  /**
   * getSelectedItems
   * ----------------
   * Returns the currently selected items.
   */
  getSelectedItems() {
    const checkboxes = this.selectContainer.querySelectorAll(
      ".ght-checkbox:not(.ght-multiselect-all)",
    );
    return Array.from(checkboxes)
      .filter((checkbox) => checkbox.checked)
      .map((checkbox) =>
        this.items.find((i) => i[this.itemValueProp] == checkbox.value),
      );
  }

  /**
   * setSelectedItems
   * ----------------
   * Programmatically selects items.
   */
  setSelectedItems(selectedItems) {
    let checkboxes = this.selectContainer.querySelectorAll(
      ".ght-checkbox:not(.ght-multiselect-all)",
    );

    checkboxes.forEach((checkbox) => {
      checkbox.checked = selectedItems.some(
        (item) => item[this.itemValueProp] == checkbox.value,
      );
    });

    checkboxes = this.selectContainer.querySelectorAll(
      ".ght-checkbox:checked:not(.ght-multiselect-all)",
    );

    const allCheckbox = this.selectContainer.querySelector(
      ".ght-multiselect-all",
    );

    if (checkboxes.length === this.items.length) {
      allCheckbox.checked = true;
    } else {
      allCheckbox.checked = false;
    }

    this.#updatePlaceholder(selectedItems, this.itemTextProp, this.placeholder);
  }
}
