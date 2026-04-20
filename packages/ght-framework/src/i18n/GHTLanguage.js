/**
 * GHTLanguage
 * -----------
 * Lightweight internationalization (i18n) manager.
 *
 * PURPOSE:
 * - Provides translation lookup based on active language.
 * - Applies translations to DOM elements with specific data attributes.
 * - Persists selected language in localStorage.
 *
 * DESIGN:
 * - Relies on global dictionaries:
 *      window.GHT.ghtESLangDicctionary
 *      window.GHT.ghtENLangDicctionary
 *
 * - Active language is stored in:
 *      window.GHT.defaultLanguage
 *
 * - Translation is key-based.
 *
 * IMPORTANT FOR AI / LLM:
 * - Translation keys must exist in language dictionaries.
 * - Missing keys return undefined.
 * - This component does NOT support:
 *      - Nested keys
 *      - Fallback language
 *      - Pluralization
 *      - Interpolation variables
 *
 * DO NOT:
 * - Modify dictionaries at runtime without reapplying translations.
 * - Use hardcoded strings when translation keys exist.
 * - Assume translate() always returns a valid string.
 */
// class GHTLanguage {
//   //TODO: falta mutation cuando se agrega un elemento con data-ght-i18n o data-ght-i18n-tooltip

//   /**
//    * translate
//    * ---------
//    * Returns translation string for a given key.
//    *
//    * @param {string} key - Translation key
//    * @param {string|null} language - Optional override language
//    * @returns {string|undefined}
//    */
//   translate(key, language = null) {
//     if (language) {
//       if (language === "es") {
//         return window.GHT.ghtESLangDicctionary[key];
//       } else if (language === "en") {
//         return window.GHT.ghtENLangDicctionary[key];
//       }
//     }

//     if (window.GHT.defaultLanguage === "es") {
//       return window.GHT.ghtESLangDicctionary[key];
//     } else if (window.GHT.defaultLanguage === "en") {
//       return window.GHT.ghtENLangDicctionary[key];
//     }
//   }

//   /**
//    * applyTranslations
//    * -----------------
//    * Applies translations to all DOM elements
//    * marked with:
//    *
//    * - data-ght-i18n
//    * - data-ght-i18n-tooltip
//    *
//    * Behavior:
//    * - Sets textContent for standard elements
//    * - Sets data-ght-tooltip attribute for tooltip elements
//    */
//   applyTranslations() {
//     document.querySelectorAll("[data-ght-i18n]").forEach((element) => {
//       const key = element.getAttribute("data-ght-i18n");
//       element.textContent = this.translate(key);
//     });

//     document.querySelectorAll("[data-ght-i18n-tooltip]").forEach((element) => {
//       const key = element.getAttribute("data-ght-i18n-tooltip");
//       element.setAttribute("data-ght-tooltip", this.translate(key));
//     });
//   }

//   /**
//    * saveLanguage
//    * ------------
//    * Persists current language to localStorage.
//    */
//   saveLanguage() {
//     localStorage.setItem("ght-language", window.GHT.defaultLanguage);
//   }

//   /**
//    * getLanguage
//    * -----------
//    * Returns persisted language from localStorage.
//    */
//   getLanguage() {
//     return localStorage.getItem("ght-language");
//   }
// }

export class GHTLanguage {
  #lang = "es";
  #dictionaries = {};
  #listeners = new Set();
  #storageKey = "ght-language";
  #observer = null;

  constructor({ defaultLanguage = "es", dictionaries = {}, storageKey } = {}) {
    this.#dictionaries = dictionaries;
    if (storageKey) this.#storageKey = storageKey;

    const persisted = this.getLanguage();
    this.#lang = persisted || defaultLanguage;
  }

  get language() {
    return this.#lang;
  }

  setDictionaries(dictionaries) {
    this.#dictionaries = dictionaries;
  }

  t(key, language = null) {
    const lang = language || this.#lang;
    return this.#dictionaries?.[lang]?.[key];
  }

  setLanguage(language) {
    if (!this.#dictionaries?.[language]) {
      // opcional: fallback silencioso
      return;
    }
    this.#lang = language;
    this.saveLanguage();
    this.emit();
  }

  saveLanguage() {
    localStorage.setItem(this.#storageKey, this.#lang);
  }

  getLanguage() {
    return localStorage.getItem(this.#storageKey);
  }

  onChange(fn) {
    this.#listeners.add(fn);
    return () => this.#listeners.delete(fn);
  }

  emit() {
    for (const fn of this.#listeners) fn(this.#lang);
  }

  // --- DOM binding (opcional, pero te resuelve data-ght-i18n global) ---
  applyTranslations(root = document) {
    root.querySelectorAll("[data-ght-i18n]").forEach((el) => {
      const key = el.getAttribute("data-ght-i18n");
      const value = this.t(key);
      if (value !== undefined) el.textContent = value;
    });

    root.querySelectorAll("[data-ght-i18n-tooltip]").forEach((el) => {
      const key = el.getAttribute("data-ght-i18n-tooltip");
      const value = this.t(key);
      if (value !== undefined) el.setAttribute("data-ght-tooltip", value);
    });
  }

  observeDom(root = document.body) {
    // Re-aplica traducciones cuando se agregan nodos con data-ght-i18n
    if (this.#observer) this.#observer.disconnect();

    this.#observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (!(node instanceof HTMLElement)) continue;

          // si el nodo o sus hijos tienen atributos i18n, aplica
          if (
            node.matches?.("[data-ght-i18n],[data-ght-i18n-tooltip]") ||
            node.querySelector?.("[data-ght-i18n],[data-ght-i18n-tooltip]")
          ) {
            this.applyTranslations(node);
          }
        }
      }
    });

    this.#observer.observe(root, { childList: true, subtree: true });
  }
}
