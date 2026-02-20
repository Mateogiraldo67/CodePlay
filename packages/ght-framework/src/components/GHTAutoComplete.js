/**
 * GHTAutoComplete
 * ----------------
 * Search input component with support for static and dynamic data sources.
 *
 * PURPOSE:
 * - Provides typeahead suggestions.
 * - Supports client-side filtering (static mode).
 * - Supports server-side search (dynamic mode).
 * - Supports optional caching.
 * - Supports custom HTML template rendering.
 *
 * MODES:
 * - "static": filters provided items array.
 * - "dynamic": fetches results from a server endpoint.
 *
 * REQUIRED CONFIG:
 * {
 *   selector: CSS selector for input (required)
 * }
 *
 * OPTIONAL CONFIG:
 * {
 *   items: Array (required in static mode),
 *   mode: "static" | "dynamic",
 *   customUrl: API endpoint (required in dynamic mode),
 *   maxLength: Minimum characters before search triggers,
 *   useCache: Boolean (caches results by query),
 *   template: String template with {{field}} placeholders,
 *   displayField: Field used for displaying text,
 *   searchMode: "include" | "startswith",
 *   placeholder: Input placeholder text,
 *   onSelect: function(item),
 *   onClear: function(),
 *   onError: function(error)
 * }
 *
 * SEARCH BEHAVIOR:
 * - If input length < maxLength → show all static items.
 * - If caching enabled → return cached results when available.
 * - Dynamic mode sends GET request: `${customUrl}?query=value`
 *
 * TEMPLATE SYSTEM:
 * - Supports {{field}} interpolation.
 * - Escapes HTML < and > automatically.
 *
 * STATE:
 * - selectedItem: currently selected object.
 * - cache: object storing query → result mappings.
 *
 * DO NOT:
 * - Modify autocompleteContainer DOM externally.
 * - Call renderOptions directly.
 * - Manipulate selectedItem directly.
 *
 * USE:
 * - setItems(newItems)
 * - setValue(id, value)
 * - clear()
 * - getSelectedItem()
 */
export class GHTAutoComplete {
  constructor({
    selector = "",
    items = [],
    onSelect = null,
    onClear = null,
    maxLength = 3,
    placeholder = "Search...",
    mode = "static",
    useCache = false,
    customUrl = null,
    template = null,
    displayField = "name",
    searchMode = "include",
    onError = null,
  }) {
    this.cache = {};
    this.selectedItem = null;
    this.items = items;
    this.cacheEnabled = useCache;
    this.mode = mode;
    this.onSelect = onSelect;
    this.onClear = onClear;
    this.displayField = displayField;
    this.template = template;
    this.searchMode = searchMode;
    this.onError = onError;
    this.input = null;
    this.autocompleteContainer = null;
    this.autocompleteIcon = null;

    if (!selector) throw new Error("selector is required");
    if (mode === "static" && !items.length)
      console.warn("No items provided for static mode");

    const input = document.querySelector(selector);
    if (!input) return console.error("Input not found");

    this.input = input;
    this.autocompleteContainer = input
      .closest(".ght-autocomplete-wrapper")
      .querySelector(".ght-autocomplete-container");

    this.autocompleteIcon =
      input.nextElementSibling.querySelector(".ght-icons");

    input.setAttribute("autocomplete", "off");
    input.placeholder = placeholder;
    this.cache["default"] =
      this.cacheEnabled && mode === "static" ? items : null;

    input.addEventListener("input", (event) =>
      this.handleInput(event, maxLength, customUrl, mode),
    );

    input.addEventListener("keyup", (event) => {
      if (event.target.value == "") {
        if (this.onClear) this.onClear();
        this.autocompleteIcon.classList.remove("ght-icons-close");
        this.autocompleteIcon.classList.add("ght-icons-search");
      }
    });

    input.addEventListener("focus", () => this.handleFocus());
    input.addEventListener("blur", () => this.hideOptions());

    this.autocompleteIcon.addEventListener("click", (event) => {
      if (event.target.classList.contains("ght-icons-close")) {
        this.input.value = "";
        if (this.onClear) this.onClear();
        this.autocompleteIcon.classList.remove("ght-icons-close");
        this.autocompleteIcon.classList.add("ght-icons-search");
        input.focus();
        this.showAllItemsIfStaticMode(this.mode);
      }
    });

    if (mode === "static") this.renderOptions(items);
  }

  async handleInput(event, maxLength, customUrl, mode) {
    const value = event.target.value.toLowerCase();
    this.selectedItem = null;

    if (value.length === "") {
      if (this.onClear) this.onClear();
    }

    if (value.length < maxLength) {
      this.showAllItemsIfStaticMode(mode);
      return;
    }

    if (this.cacheEnabled && this.cache[value]) {
      this.renderOptions(this.cache[value], value);
      return this.showOptions();
    }

    mode === "static"
      ? this.handleStaticMode(value)
      : await this.handleDynamicMode(value, customUrl);
  }

  showAllItemsIfStaticMode(mode) {
    if (mode === "static") {
      const items = this.cacheEnabled
        ? this.cache["default"] || []
        : this.items;
      this.renderOptions(items);
      this.showOptions();
    }
  }

  async handleDynamicMode(value, customUrl) {
    this.showLoadingIcon();
    try {
      const data = await this.fetchData(customUrl, value);
      this.renderOptions(data, value);
      this.updateCache(value, data);
    } catch (error) {
      console.error("Error fetching data:", error);
      if (this.onError) this.onError(error);
    } finally {
      this.hideLoadingIcon();
    }
  }

  async fetchData(customUrl, value) {
    const response = await fetch(`${customUrl}?query=${value}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  }

  handleStaticMode(value) {
    const filteredItems = this.filterItems(value);
    this.renderOptions(filteredItems, value);
    this.updateCache(value, filteredItems);
    this.showOptions();
  }

  handleFocus() {
    if (
      this.selectedItem &&
      this.input.value === this.selectedItem[this.displayField]
    )
      return;

    if (this.mode === "static") {
      this.showAllItemsIfStaticMode(this.mode);
    }
    this.showOptions();
  }

  filterItems(value) {
    const itemsToFilter =
      this.cacheEnabled && this.cache["default"]
        ? this.cache["default"]
        : this.items;
    return itemsToFilter.filter((item) => {
      const itemText = item[this.displayField]?.toLowerCase() || "";
      return this.searchMode === "startswith"
        ? itemText.startsWith(value)
        : itemText.includes(value);
    });
  }

  renderOptions(items, searchTerm = "") {
    const fragment = document.createDocumentFragment();
    items.forEach((item) => {
      const option = this.template
        ? this.createTemplateOption(item)
        : this.createTextOption(item, searchTerm);
      option.classList.add("ght-autocomplete-item");
      option.addEventListener("mousedown", () => this.handleOptionClick(item));
      fragment.appendChild(option);
    });
    this.autocompleteContainer.innerHTML = "";
    this.autocompleteContainer.appendChild(fragment);
  }

  createTextOption(item, searchTerm = "") {
    const option = document.createElement("div");
    option.classList.add("ght-autocomplete-item");

    const text = item[this.displayField] || item;

    if (searchTerm) {
      const regex = new RegExp(`(${searchTerm})`, "gi");
      const highlightedText = text.replace(regex, "<strong>$1</strong>");
      option.innerHTML = highlightedText;
    } else {
      option.textContent = text;
    }

    return option;
  }

  createTemplateOption(item) {
    const option = document.createElement("div");
    option.innerHTML = this.interpolateTemplate(this.template, item);
    return option;
  }

  interpolateTemplate(template, data) {
    return template.replace(/{{(.*?)}}/g, (_, key) => {
      const value = data[key.trim()] || "";
      return typeof value === "string"
        ? value.replace(/</g, "&lt;").replace(/>/g, "&gt;")
        : value;
    });
  }

  handleOptionClick(item) {
    this.input.value = item[this.displayField] || item;
    this.autocompleteContainer.innerHTML = "";
    this.autocompleteContainer.style.display = "none";
    this.selectedItem = item;

    this.autocompleteIcon.classList.remove("ght-icons-search");
    this.autocompleteIcon.classList.add("ght-icons-close");

    if (this.onSelect) this.onSelect(item);
  }

  updateCache(value, data) {
    if (this.cacheEnabled) {
      this.cache[value] = data;
      const cacheKeys = Object.keys(this.cache);
      if (cacheKeys.length > 50) {
        delete this.cache[cacheKeys[0]];
      }
    }
  }

  showOptions() {
    this.autocompleteContainer.style.display = "block";
  }

  hideOptions() {
    setTimeout(() => {
      if (!this.autocompleteContainer.matches(":hover")) {
        this.autocompleteContainer.style.display = "none";
      }
    }, 200);
  }

  showLoadingIcon() {
    // const loader = this.input.nextElementSibling;
    // if (loader) loader.style.display = "inline-block";
  }

  hideLoadingIcon() {
    // const loader = this.input.nextElementSibling;
    // if (loader) loader.style.display = "none";
  }

  setItems(items) {
    this.clear();
    this.items = items;
    if (this.mode === "static") {
      this.cache["default"] = this.cacheEnabled ? items : null;
      this.renderOptions(items);
    }
  }

  clear() {
    this.input.value = "";
    this.autocompleteContainer.innerHTML = "";
    this.autocompleteContainer.style.display = "none";
    this.selectedItem = null;
    this.autocompleteIcon.classList.remove("ght-icons-close");
    this.autocompleteIcon.classList.add("ght-icons-search");
    if (this.onClear) this.onClear();
  }

  setValue(id, value) {
    let item = null;

    if (id) {
      item = this.items.find((item) => item.id === id);
    }

    if (value) {
      item = this.items.find((item) => item[this.displayField] === value);
    }

    if (item) {
      this.input.value = item[this.displayField] || item;
      this.selectedItem = item;
      this.autocompleteIcon.classList.remove("ght-icons-search");
      this.autocompleteIcon.classList.add("ght-icons-close");
      if (this.onSelect) this.onSelect(item);
    } else {
      console.warn("Item not found for the given id or value");
    }
  }

  getSelectedItem() {
    return this.selectedItem;
  }
}
