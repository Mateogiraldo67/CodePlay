/**
 * GHTTransferList
 * ---------------
 * Dual-list transfer component (shuttle list).
 *
 * PURPOSE:
 * - Manages two lists: "available" and "selected".
 * - Allows moving items between lists.
 * - Supports single move and move-all operations.
 * - Tracks selected items via checkboxes.
 *
 * DESIGN:
 * - Requires a container element with the provided selector.
 * - Expected internal structure:
 *      .ght-available
 *      .ght-selected
 *      .ght-transfer-list-add-item
 *      .ght-transfer-list-remove-item
 *      .ght-transfer-list-add-all
 *      .ght-transfer-list-remove-all
 *      .ght-transfer-list-count-available
 *      .ght-transfer-list-count-selected
 *      .ght-transfer-list-filter-available
 *      .ght-transfer-list-filter-selected
 *
 * - State is stored in:
 *      this.availableList (array)
 *      this.selectedList (array)
 *
 * IMPORTANT FOR AI / LLM:
 * - DOM and state arrays must remain synchronized.
 * - Item identity is based on itemValueProp.
 * - The component does NOT use a virtual DOM.
 * - Items are rendered imperatively.
 *
 * DO NOT:
 * - Modify availableList or selectedList directly outside component methods.
 * - Manually remove DOM nodes from .ght-available or .ght-selected.
 * - Change item structure without respecting itemValueProp / itemTextProp.
 */
export class GHTTransferList {
  /**
   * @param {Object} config
   * @param {string} config.selector - Container selector
   * @param {Array} config.availableList
   * @param {Array} config.selectedList
   * @param {Function} config.onChange
   * @param {string} config.itemValueProp
   * @param {string} config.itemTextProp
   */
  constructor({
    selector = "",
    availableList = [],
    selectedList = [],
    onChange = null,
    itemValueProp = "Value",
    itemTextProp = "Text",
  }) {
    this.availableList = availableList;
    this.selectedList = selectedList;
    this.onChange = onChange;
    this.selector = selector;
    this.availableSelectedCounter = 0;
    this.selectedSelectedCounter = 0;
    this.itemValueProp = itemValueProp;
    this.itemTextProp = itemTextProp;
    this.#init();
  }

  /**
   * #init
   * -----
   * Initializes lists, counters, buttons, and filters.
   */
  #init() {
    this.container = document.querySelector(this.selector);

    if (!this.container) {
      console.error("Container element not found");
      return;
    }

    if (this.availableList.length > 0) {
      this.availableList.forEach((item) => this.addItem(item, "available"));
    }

    if (this.selectedList.length > 0) {
      this.selectedList.forEach((item) => this.addItem(item, "selected"));
    }

    this.addBtn = this.container.querySelector(".ght-transfer-list-add-item");

    this.removeBtn = this.container.querySelector(
      ".ght-transfer-list-remove-item",
    );
    this.addAllBtn = this.container.querySelector(".ght-transfer-list-add-all");

    this.removeAllBtn = this.container.querySelector(
      ".ght-transfer-list-remove-all",
    );

    this.availableCounter = this.container.querySelector(
      ".ght-transfer-list-count-available",
    );

    this.selectedCounter = this.container.querySelector(
      ".ght-transfer-list-count-selected",
    );

    this.availableFilter = this.container.querySelector(
      ".ght-transfer-list-filter-available",
    );

    this.selectedFilter = this.container.querySelector(
      ".ght-transfer-list-filter-selected",
    );

    this.#refreshCounters();
    this.#disabledOrEnabledButtons();

    this.addBtn.addEventListener("click", () => this.#addSelectedItems());
    this.removeBtn.addEventListener("click", () => this.#removeSelectedItems());
    this.addAllBtn.addEventListener("click", () => this.#addAll());
    this.removeAllBtn.addEventListener("click", () => this.#removeAll());

    this.availableFilter.addEventListener("input", (e) =>
      this.#filterItems(e, "available"),
    );

    this.selectedFilter.addEventListener("input", (e) =>
      this.#filterItems(e, "selected"),
    );
  }

  /**
   * addItem
   * -------
   * Renders a single item into either list.
   */
  addItem(item, list) {
    const listContainer = this.container.querySelector(`.ght-${list}`);
    const itemElement = document.createElement("div");
    itemElement.classList.add("ght-transfer-list-item");
    itemElement.innerHTML = `    
      <label class="ght-checkbox-wrapper">
        <input type="checkbox" class="ght-checkbox" value="${
          item[this.itemValueProp]
        }">
        <span class="ght-checkbox-label">${item[this.itemTextProp]}</span>
      </label>
    `;

    let chk = itemElement.querySelector(".ght-checkbox");

    chk.addEventListener("change", (event) => {
      if (event.target.checked) {
        if (list === "available") {
          this.availableSelectedCounter++;
        } else {
          this.selectedSelectedCounter++;
        }
      } else {
        if (list === "available") {
          this.availableSelectedCounter--;
        } else {
          this.selectedSelectedCounter--;
        }
      }
      this.#refreshCounters();
    });

    listContainer.appendChild(itemElement);
  }

  #addAll() {
    if (this.availableList.length === 0) {
      return;
    }

    this.availableList.forEach((item) => {
      this.selectedList.push(item);
      this.addItem(item, "selected");
    });

    this.availableList = [];
    this.container.querySelector(".ght-available").innerHTML = "";

    this.availableSelectedCounter = 0;

    this.#refreshCounters();
    this.#disabledOrEnabledButtons();

    if (this.onChange) {
      this.onChange(this.selectedList);
    }
  }

  #removeAll() {
    if (this.selectedList.length === 0) {
      return;
    }

    this.selectedList.forEach((item) => {
      this.availableList.push(item);
      this.addItem(item, "available");
    });

    this.selectedList = [];
    this.container.querySelector(".ght-selected").innerHTML = "";

    this.selectedSelectedCounter = 0;

    this.#refreshCounters();
    this.#disabledOrEnabledButtons();

    if (this.onChange) {
      this.onChange(this.selectedList);
    }
  }

  #addSelectedItems() {
    const availableContainer = this.container.querySelector(`.ght-available`);
    const selectedContainer = this.container.querySelector(`.ght-selected`);
    let selectedItems = this.container.querySelectorAll(
      ".ght-available .ght-checkbox:checked",
    );

    if (selectedItems.length === 0) {
      return;
    }

    selectedItems.forEach((checkbox) => {
      const itemText = checkbox.nextElementSibling.textContent;
      const itemValue = checkbox.value;
      const exists = Array.from(
        selectedContainer.querySelectorAll(".ght-checkbox"),
      ).some((selectedCheckbox) => selectedCheckbox.value === itemValue);

      if (!exists) {
        this.selectedList.push({ Text: itemText, Value: itemValue });
        this.addItem({ Text: itemText, Value: itemValue }, "selected");
      }

      this.availableList = this.availableList.filter(
        (item) => item.Value !== itemValue,
      );

      availableContainer
        .querySelector(`[value="${itemValue}"]`)
        .closest(".ght-transfer-list-item")
        .remove();
    });

    selectedItems = this.container.querySelectorAll(
      ".ght-available .ght-checkbox:checked",
    );

    this.availableSelectedCounter = selectedItems.length;

    this.#refreshCounters();
    this.#disabledOrEnabledButtons();

    if (this.onChange) {
      this.onChange(this.selectedList);
    }
  }

  #removeSelectedItems() {
    const availableContainer = this.container.querySelector(`.ght-available`);
    const selectedContainer = this.container.querySelector(`.ght-selected`);
    let selectedItems = this.container.querySelectorAll(
      ".ght-selected .ght-checkbox:checked",
    );

    if (selectedItems.length === 0) {
      return;
    }

    selectedItems.forEach((checkbox) => {
      const itemText = checkbox.nextElementSibling.textContent;
      const itemValue = checkbox.value;
      const exists = Array.from(
        availableContainer.querySelectorAll(".ght-checkbox"),
      ).some((availableCheckbox) => availableCheckbox.value === itemValue);

      if (!exists) {
        this.availableList.push({ Text: itemText, Value: itemValue });
        this.addItem({ Text: itemText, Value: itemValue }, "available");
      }

      this.selectedList = this.selectedList.filter(
        (item) => item.Value !== itemValue,
      );

      selectedContainer
        .querySelector(`[value="${itemValue}"]`)
        .closest(".ght-transfer-list-item")
        .remove();
    });

    selectedItems = this.container.querySelectorAll(
      ".ght-selected .ght-checkbox:checked",
    );

    this.selectedSelectedCounter = selectedItems.length;

    this.#refreshCounters();
    this.#disabledOrEnabledButtons();

    if (this.onChange) {
      this.onChange(this.selectedList);
    }
  }

  #refreshCounters() {
    this.availableCounter.textContent = `${this.availableSelectedCounter}/${this.availableList.length}`;
    this.selectedCounter.textContent = `${this.selectedSelectedCounter}/${this.selectedList.length}`;
  }

  #disabledOrEnabledButtons() {
    this.addBtn.disabled = this.availableList.length === 0;
    this.removeBtn.disabled = this.selectedList.length === 0;
    this.addAllBtn.disabled = this.availableList.length === 0;
    this.removeAllBtn.disabled = this.selectedList.length === 0;
  }

  #filterItems(event, list) {
    const filter = event.target.value.toLowerCase();
    const items = this.container.querySelectorAll(`.ght-${list} .ght-checkbox`);

    items.forEach((item) => {
      const text = item.nextElementSibling.textContent.toLowerCase();
      const itemElement = item.closest(".ght-transfer-list-item");

      if (text.includes(filter)) {
        itemElement.style.display = "block";
      } else {
        itemElement.style.display = "none";
      }
    });
  }

  /**
   * getAvailableItems
   * -----------------
   * Returns available list state.
   */
  getAvailableItems() {
    return this.availableList;
  }

  /**
   * getSelectedItems
   * ----------------
   * Returns selected list state.
   */
  getSelectedItems() {
    return this.selectedList;
  }
}
