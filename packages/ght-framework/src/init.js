import { ghtI18n } from "./i18n/index.js";
import { GHTTooltip } from "./components/GHTToolTip.js";
import { GHTTextarea } from "./components/GHTTextarea.js";
import { GHTRange } from "./components/GHTRange.js";
import { GHTDropdown } from "./components/GHTDropdown.js";
import { GHTCollapsible } from "./components/GHTCollapsible.js";
import { GHTTabs } from "./components/GHTTabs.js";
import { GHTAccessibility } from "./components/GHTAccessibility.js";
import { GHTImages } from "./components/GHTImages.js";
import { GHTInputNumber } from "./components/GHTInputNumber.js";
import { GHTCards } from "./components/GHTCards.js";
import { GHTFABButtonOptions } from "./components/GHTFABButtonOptions.js";
import { initResizeSystem } from "./runtime/resize.js";
import { initContainers } from "./runtime/containers.js";
import { initDomObserver } from "./runtime/dom-observer.js";

let state = null;

export function initGHTFramework(options = {}) {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return { destroy() {} }; // SSR-safe
  }

  if (state) return state; // idempotente

  const {
    language = "en",
    applyTranslations = true,
    observeTranslations = true,
    tooltip = false,
    textarea = false,
    range = false,
    dropdown = false,
    collapsible = false,
    tabs = false,
    accessibility = false,
    images = false,
    inputNumber = false,
    cards = false,
    fabButtonOptions = false,
    resize = true,
    containers = true,
    mutation = true,
  } = options;

  if (language) ghtI18n.setLanguage(language);

  if (applyTranslations) ghtI18n.applyTranslations(document);
  if (observeTranslations) ghtI18n.observeDom(document.body);

  if (tooltip) {
    new GHTTooltip();
  }

  if (cards) {
    new GHTCards();
  }

  if (textarea) {
    new GHTTextarea();
  }

  if (range) {
    new GHTRange();
  }

  if (dropdown) {
    new GHTDropdown();
  }

  if (collapsible) {
    new GHTCollapsible();
  }

  if (tabs) {
    const tabContainers = document.querySelectorAll(".ght-tab");
    tabContainers.forEach((container) => new GHTTabs(container));
  }

  if (accessibility) {
    new GHTAccessibility();
  }

  if (images) {
    new GHTImages();
  }

  if (inputNumber) {
    new GHTInputNumber();
  }

  if (fabButtonOptions) {
    new GHTFABButtonOptions();
  }

  // ---- containers ----
  const containersHandle = containers ? initContainers() : null;

  // ---- resize ----
  const resizeHandle = resize ? initResizeSystem() : null;

  // ---- mutation observer de componentes ----
  const domHandle = mutation ? initDomObserver() : null;

  state = {
    destroy() {
      domHandle?.destroy?.();
      resizeHandle?.destroy?.();
      containersHandle?.destroy?.();

      // si quieres permitir re-init después:
      state = null;
    },
  };

  return state;
}
