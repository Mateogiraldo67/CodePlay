/**
 * GHTAccessibility
 * -----------------
 * Global accessibility manager for the GHT framework.
 *
 * PURPOSE:
 * - Adjust typography scaling.
 * - Modify letter spacing and line height.
 * - Enable legible font mode.
 * - Toggle animation disabling.
 * - Apply visual contrast filters.
 * - Persist user accessibility preferences.
 * - Enable text-to-speech interactions.
 *
 * STORAGE:
 * - Settings stored in localStorage under:
 *   "ght-accessibility-settings"
 *
 * ROOT IMPACT:
 * - Modifies document.documentElement CSS variables.
 * - Modifies body classes for themes and animations.
 *
 * SETTINGS OBJECT:
 * {
 *   fontSize: number,
 *   letterSpacing: number,
 *   lineHeight: number,
 *   isLegibleFont: boolean,
 *   disableAnimations: boolean,
 *   currentFilter: string
 * }
 *
 * FILTER THEMES:
 * - ght-theme-sepia
 * - ght-theme-high-contrast
 * - ght-theme-monochromatic
 *
 * TEXT TO SPEECH:
 * - Elements with attribute:
 *   data-ght-text-to-speech="eventName"
 * - Uses Web Speech API
 *
 * LIMITS:
 * - Font size range: 4% – 10%
 * - Letter spacing: -2px – 2px
 * - Line height: 1.25 – 2
 *
 * DO NOT:
 * - Override root CSS variables manually.
 * - Modify stored settings without calling saveSettings().
 * - Apply additional theme classes outside defined filters.
 *
 * SAFE EXTENSION:
 * - New filter themes must update:
 *   this.themes array
 *   and define color variable mappings.
 *
 */

import { ghtI18n } from "../i18n/index.js";

export class GHTAccessibility {
  constructor() {
    this.root = document.documentElement;
    this.defaultFontSize = 6.25;
    this.defaultLetterSpacing = 0;
    this.defaultLineHeight = 1.25;
    this.isLegibleFont = false;
    this.messageTimeout = null;
    this.settings = {
      fontSize: 6.25,
      letterSpacing: 0,
      lineHeight: 1.25,
      isLegibleFont: false,
      disableAnimations: false,
      currentFilter: "",
    };
    this.themes = [
      "ght-theme-sepia",
      "ght-theme-high-contrast",
      "ght-theme-monochromatic",
    ];
    this.textToSpeechElements = document.querySelectorAll(
      "[data-ght-text-to-speech]",
    );
    this.init();
  }

  init() {
    const body = document.body;

    const savedAccessibilitySettings = localStorage.getItem(
      "ght-accessibility-settings",
    );

    if (savedAccessibilitySettings) {
      const settings = JSON.parse(savedAccessibilitySettings);
      this.defaultFontSize = settings.fontSize || this.defaultFontSize;
      this.defaultLetterSpacing =
        settings.letterSpacing || this.defaultLetterSpacing;
      this.defaultLineHeight = settings.lineHeight || this.defaultLineHeight;
      this.isLegibleFont = settings.isLegibleFont || this.isLegibleFont;
      this.isAnimationsDisabled = settings.disableAnimations || false;
      this.currentFilter = settings.currentFilter || "";

      this.root.style.fontSize = `${this.defaultFontSize}%`;

      this.root.style.setProperty(
        "--letter-spacing-default",
        `${this.defaultLetterSpacing}px`,
      );

      this.root.style.setProperty(
        "--line-height-default",
        this.defaultLineHeight,
      );

      this.root.style.setProperty(
        "--main-font",
        this.isLegibleFont ? `Arial, sans-serif` : `Poppins, sans-serif`,
      );

      if (this.isAnimationsDisabled) {
        body.classList.add("ght-disable-animations");
      }

      if (this.currentFilter) {
        this.themes.forEach((theme) => body.classList.remove(theme));

        body.classList.add(this.currentFilter);

        if (this.currentFilter === "ght-theme-sepia") {
          ght_fr_global_var_sepiaColors.forEach((color) => {
            this.root.style.setProperty(color.name, color.value);
          });
        }

        if (this.currentFilter === "ght-theme-high-contrast") {
          ght_fr_global_var_highContrastColors.forEach((color) => {
            this.root.style.setProperty(color.name, color.value);
          });
        }

        if (this.currentFilter === "ght-theme-monochromatic") {
          ght_fr_global_var_monochromaticColors.forEach((color) => {
            this.root.style.setProperty(color.name, color.value);
          });
        }
      }
    }

    const accsessibilityContainer = document.createElement("div");
    accsessibilityContainer.classList.add("ght-accessibility-container");

    const accsessibilityHeader = document.createElement("div");
    accsessibilityHeader.classList.add("ght-accessibility-container-header");

    accsessibilityHeader.innerHTML = `
      <div class="ght-display-flex ght-diplay-direction-row ght-justify-between">
        <div class="ght-display-flex ght-align-center ght-gap-8">
          <i class='ght-icons ght-icons-tools'></i>
          <span data-ght-i18n="accessibility">${ghtI18n.t(
            "accessibility",
          )}</span>
        </div>
        <div class="ght-display-flex ght-align-end">
           <i class='ght-icons ght-icons-close ght-accessibility-toggle'></i>
        </div>      
      </div>           
    `;

    const accsessibilityContent = document.createElement("div");
    accsessibilityContent.classList.add("ght-accessibility-content");

    accsessibilityContent.innerHTML = `
    
      <span data-ght-i18n="contrast" class="accessibility-item">${ghtI18n.t(
        "contrast",
      )}</span>

      <div class="ght-display-flex ght-diplay-direction-row ght-align-center ght-justify-between ght-mt-8 ght-mb-8">
        <div class="ght-display-flex ght-align-start">
          <span data-ght-i18n="filters">${ghtI18n.t("filters")}</span>
        </div>
        <div class="ght-display-flex ght-align-end ght-diplay-direction-row ght-gap-8">
          <button id="ght-accessibility-btn-hct" data-ght-i18n-tooltip="hight_contrast" data-ght-tooltip="Hight Contrast" class="ght-fab-btn ght-fab-btn-small ght-high-contrast"></button>                
          <button id="ght-accessibility-btn-spt" data-ght-i18n-tooltip="sepia" data-ght-tooltip="Sepia" class="ght-fab-btn ght-fab-btn-small ght-sepia"></button>                
          <button id="ght-accessibility-btn-mct" data-ght-i18n-tooltip="monochromatic" data-ght-tooltip="Monochromatic" class="ght-fab-btn ght-fab-btn-small ght-monochromatic"></button>
        </div> 
      </div>

      <span data-ght-i18n="text" class="accessibility-item">${ghtI18n.t(
        "text",
      )}</span>

      <div class="ght-display-flex ght-diplay-direction-row ght-align-center ght-justify-between ght-mt-8"> 
        <div class="ght-display-flex ght-align-start">
          <span data-ght-i18n="font_size">${ghtI18n.t("font_size")}</span>
        </div>
        <div class="ght-display-flex ght-align-end ght-diplay-direction-row ght-gap-8">
          <i id="ght-accessibility-fz-default" class='ght-icons ght-icons-refresh'></i>
          <i id="ght-accessibility-fz-increase" class='ght-icons ght-icons-more'></i>
          <i id="ght-accessibility-fz-decrease" class='ght-icons ght-icons-less'></i>      
        </div>                         
      </div>

      <div class="ght-display-flex ght-diplay-direction-row ght-align-center ght-justify-between ght-mt-8"> 
        <div class="ght-display-flex ght-align-start">
          <span data-ght-i18n="letter_spacing">${ghtI18n.t(
            "letter_spacing",
          )}</span>
        </div>
        <div class="ght-display-flex ght-align-end ght-diplay-direction-row ght-gap-8">
          <i id="ght-accessibility-lsp-default" class='ght-icons ght-icons-refresh'></i>
          <i id="ght-accessibility-lsp-increase" class='ght-icons ght-icons-more'></i>
          <i id="ght-accessibility-lsp-decrease" class='ght-icons ght-icons-less'></i>      
        </div>                         
      </div>     

      <div class="ght-display-flex ght-diplay-direction-row ght-align-center ght-justify-between ght-mt-8"> 
        <div class="ght-display-flex ght-align-start">
          <span data-ght-i18n="line_height">${ghtI18n.t("line_height")}</span>
        </div>
        <div class="ght-display-flex ght-align-end ght-diplay-direction-row ght-gap-8">
          <i id="ght-accessibility-lh-default" class='ght-icons ght-icons-refresh'></i>
          <i id="ght-accessibility-lh-increase" class='ght-icons ght-icons-more'></i>
          <i id="ght-accessibility-lh-decrease" class='ght-icons ght-icons-less'></i>      
        </div>                         
      </div>   

      <div class="ght-display-flex ght-diplay-direction-row ght-align-center ght-justify-between ght-mt-8 ght-mb-8"> 
        <div class="ght-display-flex ght-align-start">
          <span data-ght-i18n="legible_font">${ghtI18n.t("legible_font")}</span>
        </div>
        <div class="ght-display-flex ght-align-end ght-diplay-direction-row ght-gap-8">                  
           <span id="ght-accessibility-legible-font" class="ght-badge">
              A
            </span>
        </div>                         
      </div>   
      
      <span data-ght-i18n="assist" class="accessibility-item ">${ghtI18n.t(
        "assist",
      )}</span>

      <div class="ght-display-flex ght-diplay-direction-row ght-align-center ght-justify-between ght-mt-8"> 
        <div class="ght-display-flex ght-align-start">
          <span data-ght-i18n="delete_cookies">${ghtI18n.t(
            "delete_cookies",
          )}</span>
        </div>
        <div class="ght-display-flex ght-align-end ght-diplay-direction-row ght-gap-8">
          <i id="ght-accessibility-delete-cookies" class='ght-icons ght-icons-delete'></i>         
        </div>                         
      </div>

      <div class="ght-display-flex ght-diplay-direction-row ght-align-center ght-justify-between ght-mt-8"> 
        <div class="ght-display-flex ght-align-start">
          <span data-ght-i18n="disable_animations">${ghtI18n.t(
            "disable_animations",
          )}</span>
        </div>
        <div class="ght-display-flex ght-align-end ght-diplay-direction-row ght-gap-8">
          <i id="ght-accessibility-disable-animations" class='ght-icons ght-icons-ban'></i>         
        </div>                         
      </div>

    `;

    const accessibilityMessage = document.createElement("div");
    accessibilityMessage.id = "ght-accessibility-message";
    accessibilityMessage.classList.add("ght-accessibility-message-container");

    accsessibilityContainer.appendChild(accsessibilityHeader);
    accsessibilityContainer.appendChild(accsessibilityContent);
    accsessibilityContainer.appendChild(accessibilityMessage);
    document.body.appendChild(accsessibilityContainer);

    const toggleSelector = document.querySelectorAll(
      ".ght-accessibility-toggle",
    );

    const fontSizeIncrease = document.getElementById(
      "ght-accessibility-fz-increase",
    );

    const fontSizeDecrease = document.getElementById(
      "ght-accessibility-fz-decrease",
    );

    const fontSizeDefault = document.getElementById(
      "ght-accessibility-fz-default",
    );

    const letterSpacingIncrease = document.getElementById(
      "ght-accessibility-lsp-increase",
    );

    const letterSpacingDecrease = document.getElementById(
      "ght-accessibility-lsp-decrease",
    );

    const letterSpacingDefault = document.getElementById(
      "ght-accessibility-lsp-default",
    );

    const lineHeightIncrease = document.getElementById(
      "ght-accessibility-lh-increase",
    );

    const lineHeightDecrease = document.getElementById(
      "ght-accessibility-lh-decrease",
    );

    const lineHeightDefault = document.getElementById(
      "ght-accessibility-lh-default",
    );

    const legibleFont = document.getElementById(
      "ght-accessibility-legible-font",
    );

    const deleteCookies = document.getElementById(
      "ght-accessibility-delete-cookies",
    );
    const hightContrast = document.getElementById("ght-accessibility-btn-hct");
    const sepia = document.getElementById("ght-accessibility-btn-spt");
    const monochromatic = document.getElementById("ght-accessibility-btn-mct");
    const disableAnimations = document.getElementById(
      "ght-accessibility-disable-animations",
    );

    fontSizeIncrease.addEventListener("click", () => this.changeFontSize(1));

    fontSizeDecrease.addEventListener("click", () => this.changeFontSize(-1));

    fontSizeDefault.addEventListener("click", () => {
      this.defaultFontSize = 6.25;
      this.root.style.fontSize = `6.25%`;
      this.settings.fontSize = 6.25;
      this.showMessage(`Font size: 6.25`);
      this.saveSettings();
    });

    letterSpacingIncrease.addEventListener("click", () =>
      this.changeLetterSpacing(1),
    );

    letterSpacingDecrease.addEventListener("click", () =>
      this.changeLetterSpacing(-1),
    );

    letterSpacingDefault.addEventListener("click", () => {
      this.defaultLetterSpacing = 0;
      this.root.style.setProperty("--letter-spacing-default", `0px`);
      this.settings.letterSpacing = 0;
      this.showMessage(`Letter spacing: 0`);
      this.saveSettings();
    });

    lineHeightIncrease.addEventListener("click", () => {
      this.changeLineHeight(0.1);
    });

    lineHeightDecrease.addEventListener("click", () => {
      this.changeLineHeight(-0.1);
    });

    lineHeightDefault.addEventListener("click", () => {
      this.defaultLineHeight = 1.25;
      this.root.style.setProperty("--line-height-default", `1.25`);
      this.settings.lineHeight = 1.25;
      this.showMessage(`Line height: 1.25`);
      this.saveSettings();
    });

    legibleFont.addEventListener("click", () => {
      this.changeLegibleFont();
    });

    deleteCookies.addEventListener("click", () => {
      localStorage.removeItem("ght-accessibility-settings");
      localStorage.removeItem("ght-theme");
      localStorage.removeItem("ght-language");

      this.showMessage(`Cookies deleted`);
    });

    disableAnimations.addEventListener("click", () => {
      const body = document.body;
      body.classList.toggle("ght-disable-animations");
      const isDisabled = body.classList.contains("ght-disable-animations");
      this.showMessage(`Animations: ${isDisabled ? "Disabled" : "Enabled"}`);
      this.settings.disableAnimations = isDisabled;
      this.showMessage(`Animations: ${isDisabled ? "Disabled" : "Enabled"}`);
      this.saveSettings();
    });

    hightContrast.addEventListener("click", () => {
      const body = document.body;

      if (body.classList.contains("ght-theme-high-contrast")) {
        body.classList.remove("ght-theme-high-contrast");
        ght_fr_global_var_defaultColors.forEach((color) => {
          this.root.style.setProperty(color.name, color.value);
        });
        this.settings.currentFilter = "";
        this.showMessage(`High contrast filter: Disabled`);
      } else {
        this.themes.forEach((theme) => body.classList.remove(theme));
        body.classList.add("ght-theme-high-contrast");
        ght_fr_global_var_highContrastColors.forEach((color) => {
          this.root.style.setProperty(color.name, color.value);
        });
        this.settings.currentFilter = "ght-theme-high-contrast";
        this.showMessage(`High contrast filter: Enabled`);
      }

      this.saveSettings();
    });

    sepia.addEventListener("click", () => {
      const body = document.body;

      if (body.classList.contains("ght-theme-sepia")) {
        body.classList.remove("ght-theme-sepia");
        ght_fr_global_var_defaultColors.forEach((color) => {
          this.root.style.setProperty(color.name, color.value);
        });

        this.settings.currentFilter = "";
        this.showMessage(`Sepia filter: Disabled`);
      } else {
        this.themes.forEach((theme) => body.classList.remove(theme));

        body.classList.add("ght-theme-sepia");
        ght_fr_global_var_sepiaColors.forEach((color) => {
          this.root.style.setProperty(color.name, color.value);
        });

        this.settings.currentFilter = "ght-theme-sepia";
        this.showMessage(`Sepia filter: Enabled`);
      }

      this.saveSettings();
    });

    monochromatic.addEventListener("click", () => {
      const body = document.body;

      if (body.classList.contains("ght-theme-monochromatic")) {
        body.classList.remove("ght-theme-monochromatic");
        ght_fr_global_var_defaultColors.forEach((color) => {
          this.root.style.setProperty(color.name, color.value);
        });

        this.settings.currentFilter = "";
        this.showMessage(`Monochromatic filter: Disabled`);
      } else {
        this.themes.forEach((theme) => body.classList.remove(theme));

        body.classList.add("ght-theme-monochromatic");
        ght_fr_global_var_monochromaticColors.forEach((color) => {
          this.root.style.setProperty(color.name, color.value);
        });
        this.settings.currentFilter = "ght-theme-monochromatic";
        this.showMessage(`Monochromatic filter: Enabled`);
      }

      this.saveSettings();
    });

    toggleSelector.forEach((toggle) => {
      toggle.addEventListener("click", () => {
        if (accsessibilityContainer.classList.contains("ght-show")) {
          accsessibilityContainer.classList.remove("ght-show");
        } else {
          accsessibilityContainer.classList.add("ght-show");
        }
      });
    });

    if (this.textToSpeechElements) {
      this.textToSpeechElements.forEach((element) => {
        let listener = element.dataset.ghtTextToSpeech;
        if (listener) {
          element.addEventListener(listener, () => {
            const text = element.textContent;
            const utterance = new SpeechSynthesisUtterance(text);
            window.speechSynthesis.speak(utterance);
          });
        }
      });
    }
  }

  changeFontSize(step) {
    this.defaultFontSize += step;

    if (this.defaultFontSize < 4) this.defaultFontSize = 4;
    if (this.defaultFontSize > 10) this.defaultFontSize = 10;

    this.root.style.fontSize = `${this.defaultFontSize}%`;
    this.settings.fontSize = this.defaultFontSize;
    this.showMessage(`Font size: ${this.defaultFontSize}`);
    this.saveSettings();
  }

  changeLetterSpacing(step) {
    this.defaultLetterSpacing += step;

    if (this.defaultLetterSpacing < -2) this.defaultLetterSpacing = -2;
    if (this.defaultLetterSpacing > 2) this.defaultLetterSpacing = 2;

    this.root.style.setProperty(
      "--letter-spacing-default",
      `${this.defaultLetterSpacing}px`,
    );
    this.settings.letterSpacing = this.defaultLetterSpacing;
    this.showMessage(`Letter spacing: ${this.defaultLetterSpacing}`);
    this.saveSettings();
  }

  changeLineHeight(step) {
    this.defaultLineHeight += step;

    if (this.defaultLineHeight < 1.25) this.defaultLineHeight = 1.25;
    if (this.defaultLineHeight > 2) this.defaultLineHeight = 2;

    this.root.style.setProperty(
      "--line-height-default",
      `${this.defaultLineHeight}`,
    );
    this.settings.lineHeight = this.defaultLineHeight;
    this.showMessage(
      `Line height: ${parseFloat(this.defaultLineHeight).toFixed(1)}`,
    );
    this.saveSettings();
  }

  changeLegibleFont() {
    this.isLegibleFont = !this.isLegibleFont;

    this.root.style.setProperty(
      "--main-font",
      this.isLegibleFont ? `Arial` : `Poppins`,
    );

    this.settings.isLegibleFont = this.isLegibleFont;
    this.showMessage(`Font: ${this.isLegibleFont ? "Arial" : "Poppins"}`);
    this.saveSettings();
  }

  saveSettings() {
    localStorage.setItem(
      "ght-accessibility-settings",
      JSON.stringify(this.settings),
    );
  }

  showMessage(message) {
    const messageElement = document.getElementById("ght-accessibility-message");
    messageElement.style.display = "block";
    messageElement.textContent = message;

    if (this.messageTimeout) {
      clearTimeout(this.messageTimeout);
    }

    this.messageTimeout = setTimeout(() => {
      messageElement.style.display = "none";
      this.messageTimeout = null;
    }, 2000);
  }

  setCSSVariable(variable, value) {
    document.documentElement.style.setProperty(variable, value);
  }
}
