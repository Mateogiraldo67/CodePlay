/**
 * GHTThemes
 * ---------
 * Global theme manager for GHT Framework.
 *
 * PURPOSE:
 * - Applies visual themes to document.body.
 * - Supports theme persistence via localStorage.
 * - Syncs with system color scheme (prefers-color-scheme).
 * - Optionally replicates theme inside same-origin iframes.
 * - Integrates with AG Grid theme classes.
 *
 * DESIGN:
 * - Theme is applied by toggling CSS classes on <body>.
 * - Themes must be predefined class names (e.g., "ght-theme-light", "ght-theme-dark").
 * - Only one theme from the provided list is active at a time.
 *
 * IMPORTANT FOR AI / LLM:
 * - This component mutates body classList.
 * - It does NOT manage CSS variables directly.
 * - It assumes CSS for each theme is already defined.
 * - Persistence is optional and controlled by `persist`.
 * - If `replicate` is enabled, theme is applied to same-origin iframes.
 *
 * DO NOT:
 * - Directly manipulate body classes outside this component.
 * - Add themes not included in the "themes" array.
 * - Remove AG Grid theme compatibility logic.
 */
export class GHTThemes {
  /**
   * @param {Object} config
   * @param {string[]} config.themes - Available theme class names
   * @param {string} config.defaultTheme - Initial theme
   * @param {boolean} config.persist - Persist theme in localStorage
   * @param {string} config.toggleSelector - CSS selector for toggle buttons
   * @param {Function} config.onThemeChange - Callback when theme changes
   * @param {boolean} config.replicate - Apply theme to same-origin iframes
   */
  constructor({
    themes = ["ght-theme-light", "ght-theme-dark"],
    defaultTheme = "ght-theme-light",
    persist = false,
    toggleSelector = ".ght-theme-toggle",
    onThemeChange = null,
    replicate = false,
  }) {
    this.themes = themes;
    this.defaultTheme = defaultTheme;
    this.persist = persist;
    this.themeToggleSelector = toggleSelector;
    this.onThemeChange = onThemeChange;
    this.replicate = replicate;
    this.#init();
  }

  /**
   * #init
   * -----
   * Initializes theme system:
   * - Determines current theme (persisted or default)
   * - Applies theme
   * - Registers toggle buttons
   * - Sets up system theme listener
   * - Optionally enables iframe replication
   */
  #init() {
    const savedTheme = this.persist ? localStorage.getItem("ght-theme") : null;
    this.defaultTheme = this.#getSystemTheme() || this.defaultTheme;
    this.currentTheme = savedTheme || this.defaultTheme;

    this.#applyTheme(this.currentTheme);

    const themeToggles = document.querySelectorAll(this.themeToggleSelector);

    if (themeToggles) {
      themeToggles.forEach((themeToggle) => {
        themeToggle.addEventListener("click", () => this.#toggleTheme());
      });
    } else {
      console.log("No theme toggles found");
      return;
    }

    this.#setupSystemThemeListener();

    if (this.replicate) {
      this.#setupIframeObserver();
    }
  }

  /**
   * #toggleTheme
   * ------------
   * Cycles through available themes.
   */
  #toggleTheme() {
    const nextThemeIndex =
      (this.themes.indexOf(this.currentTheme) + 1) % this.themes.length;
    const nextTheme = this.themes[nextThemeIndex];
    this.#applyTheme(nextTheme);
  }

  /**
   * #applyTheme
   * -----------
   * Applies theme class to body.
   * Handles persistence and callbacks.
   */
  #applyTheme(theme) {
    const body = document.body;
    this.themes.forEach((t) => {
      body.classList.remove(t);
    });

    body.classList.remove("dark-theme"); //WF compatibility
    body.classList.add(theme);
    this.currentTheme = theme;

    if (this.persist) {
      localStorage.setItem("ght-theme", theme);
    }

    if (this.onThemeChange) {
      this.onThemeChange(theme);
    }

    this.#updateAgGridThemes(theme);

    if (this.replicate) {
      this.#applyThemeToIframes(theme);
    }
  }

  #applyThemeToIframes(theme) {
    const iframes = document.querySelectorAll("iframe");

    if (iframes) {
      iframes.forEach((iframe) => {
        const applyLogic = () => {
          try {
            if (this.#isSameOrigin(iframe)) {
              const iframeDocument = iframe.contentDocument;
              const iframeBody = iframeDocument.body;

              if (iframeBody) {
                this.themes.forEach((t) => iframeBody.classList.remove(t));
                iframeBody.classList.add(theme);
                this.#updateAgGridThemes(theme, iframeDocument);
              }
            }
          } catch (error) {
            console.error("Error applying theme to iframe:", error);
          }
        };

        if (
          iframe.contentDocument &&
          iframe.contentDocument.readyState === "complete"
        ) {
          applyLogic();
        } else {
          iframe.onload = applyLogic;
        }
      });
    }
  }

  #updateAgGridThemes(theme, context = document) {
    let themeToRemove = "";

    if (theme === "ght-theme-dark") {
      themeToRemove = "fresh";
    } else {
      themeToRemove = "dark";
    }

    const agThemeElements = context.querySelectorAll(
      `[class^="ag-theme-${themeToRemove}"]`,
    );

    agThemeElements.forEach((element) => {
      element.classList.remove(`ag-theme-${themeToRemove}`);
      const agThemeClass =
        theme === "ght-theme-dark" ? "ag-theme-dark" : "ag-theme-fresh";
      element.classList.add(agThemeClass);
    });
  }

  #isSameOrigin(iframe) {
    try {
      return (
        iframe.contentWindow.location.hostname === window.location.hostname
      );
    } catch (e) {
      return false;
    }
  }

  /**
   * #getSystemTheme
   * ---------------
   * Detects system dark mode preference.
   */
  #getSystemTheme() {
    const isDarkMode = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    return isDarkMode ? "ght-theme-dark" : "ght-theme-light";
  }

  #setupSystemThemeListener() {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    mediaQuery.addEventListener("change", (e) => {
      if (!this.persist) {
        this.#applyTheme(e.matches ? "ght-theme-dark" : "ght-theme-light");
      }
    });
  }

  #setupIframeObserver() {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.tagName === "IFRAME") {
            this.#applyThemeToIframes(this.currentTheme);
          }
        });
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });
  }

  /**
   * setTheme
   * --------
   * Public method to manually set a theme.
   */
  setTheme(theme) {
    const body = document.body;
    this.themes.forEach((t) => body.classList.remove(t));
    body.classList.add(theme);
    this.currentTheme = theme;

    if (this.persist) {
      localStorage.setItem("ght-theme", theme);
    }

    if (this.onThemeChange) {
      this.onThemeChange(theme);
    }

    this.#updateAgGridThemes(theme);

    if (this.replicate) {
      this.#applyThemeToIframes(theme);
    }
  }

  /**
   * getCurrentTheme
   * ---------------
   * Returns currently active theme.
   */
  getCurrentTheme() {
    return this.currentTheme;
  }
}
