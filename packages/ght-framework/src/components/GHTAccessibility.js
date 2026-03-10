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

const ght_fr_global_var_sepiaColors = [
  { name: "--black", value: "#3a2f23" },
  { name: "--white", value: "#fffaf0" },
  { name: "--main-bg-light", value: "#f5ecdd" },
  { name: "--primary-blue-800", value: "#6e5138" },
  { name: "--primary-blue-900", value: "#5a442f" },
  { name: "--secondary-blue-600", value: "#a0754c" },
  { name: "--border-color", value: "#c3b59b" },
  { name: "--text-color-title-light", value: "#443627" },
  { name: "--white-50", value: "#fbf5e9" },
  { name: "--inactive-text-light", value: "#9e8b76" },
  { name: "--inactive-bg-light", value: "#e7dac2" },
  { name: "--secondary-warning-color-light", value: "#f7e690" },
  { name: "--main-warning-color-light", value: "#e5ca58" },
  { name: "--secondary-error-color-light", value: "#d98c6f" },
  { name: "--main-error-color-light", value: "#c86b4f" },
  { name: "--secondary-success-color-light", value: "#a2c89f" },
  { name: "--main-success-color-light", value: "#7da57b" },
  { name: "--secondary-info-color-light", value: "#d4bb91" },
  { name: "--main-info-color-light", value: "#be9c6c" },
  { name: "--main-bg-dark", value: "#4c3b2b" },
  { name: "--primary-blue-400", value: "#9c7c5e" },
  { name: "--secondary-blue-300", value: "#bda989" },
  { name: "--modal-body-bg-dark", value: "#5b4834" },
  { name: "--inactive-bg-dark", value: "#816d58" },
  { name: "--secondary-warning-color-dark", value: "#f5ecb1" },
  { name: "--secondary-error-color-dark", value: "#e6b6a7" },
  { name: "--secondary-success-color-dark", value: "#b5a078" },
  { name: "--secondary-info-color-dark", value: "#d9c2a1" },
  { name: "--wf-page-header-bg-light", value: "#a1794f" },
  { name: "--element-visited-color", value: "#a06ea0" },
  { name: "--primary-blue-800-opc-8", value: "#6e513814" },
  { name: "--secondary-error-color-light-opc-40", value: "#d98c6f66" },
  { name: "--secondary-bg-dark", value: "#2f2a24" },
  { name: "--row-selected-background-dark", value: "#7a7160" },
  { name: "--inactive-gray-500", value: "#a39078" },
  // legacy
  { name: "--main-bg-color", value: "#f4ecd8" },
  { name: "--primary-blue-default", value: "#96714a" },
  { name: "--secondary-blue-default", value: "#5e4b36" },
  { name: "--secondary-blue-800", value: "#96714a99" },
  { name: "--tertiary-blue-default", value: "#96714a26" },
  { name: "--surface-blue-50", value: "#faf4e3" },
  { name: "--stroke-shadow-gray-300", value: "#b8a48a" },
  { name: "--title-black-900", value: "#3d2f1c" },
  { name: "--subtitle-black-700", value: "#5b4932" },
  { name: "--paragraph-note-black-500", value: "#a39078" },
  { name: "--basic-white-50", value: "#fffaf0" },
  { name: "--surface-blue-100", value: "#efe2c8" },
  { name: "--surface-blue-200", value: "#e8d8b5" },
  { name: "--inactive-text-default", value: "#b09a82" },
  { name: "--inactive-bg-default", value: "#e0d3b8" },
  { name: "--inactive-gray-500", value: "#a38d74" },
  { name: "--inactive-gray-200", value: "#f2ead8" },
  { name: "--disabled-gray-500", value: "#c1af95" },
  { name: "--informative-blue-700", value: "#b68e55" },
  { name: "--informative-blue-700-hover", value: "#e1c199" },
  { name: "--error-red-500", value: "#c66b4e" },
  { name: "--error-red-500-hover", value: "#d48c73" },
  { name: "--error-orange-500", value: "#a0583b" },
  { name: "--error-bg-default", value: "#d48c7366" },
  { name: "--error-active-dark", value: "#d48c73" },
  { name: "--error-hover", value: "#e6b6a7" },
  { name: "--success-green-400", value: "#7b9a63" },
  { name: "--success-green-400-hover", value: "#9fbf87" },
  { name: "--warning-yellow-600", value: "#e8c85a" },
  { name: "--warning-yellow-600-hover", value: "#f3df87" },
  { name: "--btn-bg-loading", value: "#c1a789" },
  { name: "--primary-blue-focus", value: "#c89f6a" },
  { name: "--text-paragraph-default", value: "#6b5843" },
  { name: "--main-dark-bg-color", value: "#4c3d29" },
  { name: "--basic-dark-50", value: "#1f1205" },
  { name: "--text-title-light", value: "#4e3d2a" },
  { name: "--all-inactive-background-dark", value: "#7d6651" },
  { name: "--sms-hover-dark", value: "#b5a078" },
  { name: "--inactive-gray-basic", value: "#dcc8a8" },
  { name: "--active-dark", value: "#a88d6b" },
  { name: "--dark-hover", value: "#5f4b36" },
  { name: "--dark-text-default", value: "#f3e7d0" },
  { name: "--dark-hover-2", value: "#d9c2a1" },
  { name: "--dark-body-2", value: "#6e5945" },
  { name: "--accessibility-dark", value: "#3b2d1f" },
  { name: "--menu-dark", value: "#3b2d1f" },
  { name: "--text-subtitle-light", value: "#877760" },
  { name: "--header-classic-bg", value: "#9e7d5d" },
  { name: "--header-classic-dark-bg", value: "#6b5843" },
  { name: "--panel-background-light", value: "#f5f0e6" },
  { name: "--row-selected-background-light", value: "#a8b6b0" },
  { name: "--row-selected-background-dark", value: "#7a7a70" },
];

const ght_fr_global_var_defaultColors = [
  { name: "--black", value: "#000000" },
  { name: "--white", value: "#ffffff" },
  { name: "--main-bg-light", value: "#eceff1" },
  { name: "--primary-blue-800", value: "#24476c" },
  { name: "--primary-blue-900", value: "#24476c" },
  { name: "--secondary-blue-600", value: "#2e649b" },
  { name: "--border-color", value: "#b2c0c7" },
  { name: "--text-color-title-light", value: "#232a2e" },
  { name: "--white-50", value: "#f6f8f9" },
  { name: "--inactive-text-light", value: "#889ea8" },
  { name: "--inactive-bg-light", value: "#d6dde1" },
  { name: "--secondary-warning-color-light", value: "#f9f64b" },
  { name: "--main-warning-color-light", value: "#edd70d" },
  { name: "--secondary-error-color-light", value: "#f48675" },
  { name: "--main-error-color-light", value: "#ea5b45" },
  { name: "--secondary-success-color-light", value: "#36d190" },
  { name: "--main-success-color-light", value: "#13bd7c" },
  { name: "--secondary-info-color-light", value: "#83d5f6" },
  { name: "--main-info-color-light", value: "#2eb9ed" },
  { name: "--main-bg-dark", value: "#353f45" },
  { name: "--primary-blue-400", value: "#639ccd" },
  { name: "--secondary-blue-300", value: "#99bde0" },
  { name: "--modal-body-bg-dark", value: "#3c4950" },
  { name: "--inactive-bg-dark", value: "#556a74" },
  { name: "--secondary-warning-color-dark", value: "#fafc8c" },
  { name: "--secondary-error-color-dark", value: "#fab2a7" },
  { name: "--secondary-success-color-dark", value: "#70e5b1" },
  { name: "--secondary-info-color-dark", value: "#bde7fa" },
  { name: "--wf-page-header-bg-light", value: "#3a6ea5" },
  { name: "--element-visited-color", value: "#e575f4" },
  { name: "--primary-blue-800-opc-8", value: "#2e649b14" },
  { name: "--secondary-error-color-light-opc-40", value: "#f4867566" },
  { name: "--secondary-bg-dark", value: "#212324" },
  { name: "--row-selected-background-dark", value: "#6f7f86" },
  { name: "--inactive-gray-500", value: "#a6a6a6" },
  // legacy
  { name: "--main-bg-color", value: "#eceff1" },
  { name: "--primary-blue-default", value: "#2e649b" },
  { name: "--secondary-blue-default", value: "#24476c" },
  { name: "--secondary-blue-800", value: "#2e649b66" },
  { name: "--tertiary-blue-default", value: "#2e649b14" },
  { name: "--surface-blue-50", value: "#f6fbff" },
  { name: "--stroke-shadow-gray-300", value: "#8ca8ba" },
  { name: "--title-black-900", value: "#1a1e20" },
  { name: "--subtitle-black-700", value: "#3a3e41" },
  { name: "--paragraph-note-black-500", value: "#94999c" },
  { name: "--basic-white-50", value: "#ffffff" },
  { name: "--surface-blue-100", value: "#e6f6fb" },
  { name: "--surface-blue-200", value: "#dff0f9" },
  { name: "--inactive-text-default", value: "#889ea8" },
  { name: "--inactive-bg-default", value: "#d6dde1" },
  { name: "--inactive-gray-500", value: "#a6a6a6" },
  { name: "--inactive-gray-200", value: "#f1f1f1" },
  { name: "--disabled-gray-500", value: "#b2c0c7" },
  { name: "--informative-blue-700", value: "#1395bd" },
  { name: "--informative-blue-700-hover", value: "#83d5f6" },
  { name: "--error-red-500", value: "#ea5b45" },
  { name: "--error-red-500-hover", value: "#f48675" },
  { name: "--error-orange-500", value: "#b53420" },
  { name: "--error-bg-default", value: "#f4867566" },
  { name: "--error-active-dark", value: "#f48675" },
  { name: "--error-hover", value: "#fab2a7" },
  { name: "--success-green-400", value: "#13bd7c" },
  { name: "--success-green-400-hover", value: "#36d190" },
  { name: "--warning-yellow-600", value: "#edd70d" },
  { name: "--warning-yellow-600-hover", value: "#f9f64b" },
  { name: "--btn-bg-loading", value: "#99bde0" },
  { name: "--primary-blue-focus", value: "#2eb9ed" },
  { name: "--text-paragraph-default", value: "#45565f" },
  { name: "--main-dark-bg-color", value: "#353f45" },
  { name: "--basic-dark-50", value: "#000000" },
  { name: "--text-title-light", value: "#232a2e" },
  { name: "--all-inactive-background-dark", value: "#556a74" },
  { name: "--sms-hover-dark", value: "#70e5b1" },
  { name: "--inactive-gray-basic", value: "#d9d9d9" },
  { name: "--active-dark", value: "#639ccd" },
  { name: "--dark-hover", value: "#45535e" },
  { name: "--dark-text-default", value: "#f6f8f9" },
  { name: "--dark-hover-2", value: "#bde7fa" },
  { name: "--dark-body-2", value: "#3c4950" },
  { name: "--accessibility-dark", value: "#212324" },
  { name: "--menu-dark", value: "#212324" },
  { name: "--text-subtitle-light", value: "#6c757d" },
  { name: "--header-classic-bg", value: "#3a6ea5" },
  { name: "--header-classic-dark-bg", value: "#495a6d" },
  { name: "--panel-background-light", value: "#f6f6f6" },
  { name: "--row-selected-background-light", value: "#89bace" },
  { name: "--row-selected-background-dark", value: "#6f7f86" },
];

const ght_fr_global_var_highContrastColors = [
  { name: "--black", value: "#000000" },
  { name: "--white", value: "#ffffff" },
  { name: "--main-bg-light", value: "#000000" },
  { name: "--primary-blue-800", value: "#00BFFF" },
  { name: "--primary-blue-900", value: "#00FFFF" },
  { name: "--secondary-blue-600", value: "#1E90FF" },
  { name: "--border-color", value: "#FFD700" },
  { name: "--text-color-title-light", value: "#FFFF00" },
  { name: "--white-50", value: "#1f1f1f" },
  { name: "--inactive-text-light", value: "#FF4500" },
  { name: "--inactive-bg-light", value: "#222222" },
  { name: "--secondary-warning-color-light", value: "#FFFF00" },
  { name: "--main-warning-color-light", value: "#FFD700" },
  { name: "--secondary-error-color-light", value: "#FF6347" },
  { name: "--main-error-color-light", value: "#FF0000" },
  { name: "--secondary-success-color-light", value: "#00FF00" },
  { name: "--main-success-color-light", value: "#7CFC00" },
  { name: "--secondary-info-color-light", value: "#00FFFF" },
  { name: "--main-info-color-light", value: "#00BFFF" },
  { name: "--main-bg-dark", value: "#000000" },
  { name: "--primary-blue-400", value: "#1E90FF" },
  { name: "--secondary-blue-300", value: "#1E90FF99" },
  { name: "--modal-body-bg-dark", value: "#000000" },
  { name: "--inactive-bg-dark", value: "#222222" },
  { name: "--secondary-warning-color-dark", value: "#FFFF00" },
  { name: "--secondary-error-color-dark", value: "#DC143C" },
  { name: "--secondary-success-color-dark", value: "#32CD32" },
  { name: "--secondary-info-color-dark", value: "#40E0D0" },
  { name: "--wf-page-header-bg-light", value: "#FF1493" },
  { name: "--element-visited-color", value: "#FF69B4" },
  { name: "--primary-blue-800-opc-8", value: "#00BFFF14" },
  { name: "--secondary-error-color-light-opc-40", value: "#FF634766" },
  { name: "--secondary-bg-dark", value: "#000000" },
  { name: "--row-selected-background-dark", value: "#ffffff" },
  { name: "--inactive-gray-500", value: "#AAAAAA" },
  // legacy
  { name: "--main-bg-color", value: "#000000" },
  { name: "--primary-blue-default", value: "#1E90FF" },
  { name: "--secondary-blue-default", value: "#00FFFF" },
  { name: "--secondary-blue-800", value: "#1E90FF99" },
  { name: "--tertiary-blue-default", value: "#1E90FF26" },
  { name: "--surface-blue-50", value: "#FFFFFF" },
  { name: "--stroke-shadow-gray-300", value: "#FFD700" },
  { name: "--title-black-900", value: "#FFFFFF" },
  { name: "--subtitle-black-700", value: "#FFD700" },
  { name: "--paragraph-note-black-500", value: "#C0C0C0" },
  { name: "--basic-white-50", value: "#1f1f1f" },
  { name: "--surface-blue-100", value: "#0000FF" },
  { name: "--surface-blue-200", value: "#0033FF" },
  { name: "--inactive-text-default", value: "#FF4500" },
  { name: "--inactive-bg-default", value: "#222222" },
  { name: "--inactive-gray-500", value: "#AAAAAA" },
  { name: "--inactive-gray-200", value: "#555555" },
  { name: "--disabled-gray-500", value: "#888888" },
  { name: "--informative-blue-700", value: "#00FF00" },
  { name: "--informative-blue-700-hover", value: "#32CD32" },
  { name: "--error-red-500", value: "#FF0000" },
  { name: "--error-red-500-hover", value: "#DC143C" },
  { name: "--error-orange-500", value: "#FF8C00" },
  { name: "--error-bg-default", value: "#DC143C66" },
  { name: "--error-active-dark", value: "#DC143C" },
  { name: "--error-hover", value: "#FF6347" },
  { name: "--success-green-400", value: "#00FF00" },
  { name: "--success-green-400-hover", value: "#7CFC00" },
  { name: "--warning-yellow-600", value: "#FFFF00" },
  { name: "--warning-yellow-600-hover", value: "#FFD700" },
  { name: "--btn-bg-loading", value: "#FFD700" },
  { name: "--primary-blue-focus", value: "#FF1493" },
  { name: "--text-paragraph-default", value: "#FFFFFF" },
  { name: "--main-dark-bg-color", value: "#000000" },
  { name: "--basic-dark-50", value: "#FFFFFF" },
  { name: "--text-title-light", value: "#FFFF00" },
  { name: "--all-inactive-background-dark", value: "#222222" },
  { name: "--sms-hover-dark", value: "#00FF7F" },
  { name: "--inactive-gray-basic", value: "#666666" },
  { name: "--active-dark", value: "#00BFFF" },
  { name: "--dark-hover", value: "#FFFFFF" },
  { name: "--dark-text-default", value: "#FFD700" },
  { name: "--dark-hover-2", value: "#FF69B4" },
  { name: "--dark-body-2", value: "#000000" },
  { name: "--accessibility-dark", value: "#FF4500" },
  { name: "--menu-dark", value: "#000000" },
  { name: "--text-subtitle-light", value: "#FFFFFF" },
  { name: "--header-classic-bg", value: "#FF1493" },
  { name: "--header-classic-dark-bg", value: "#800080" },
  { name: "--panel-background-light", value: "#ffffff" },
  { name: "--row-selected-background-light", value: "#ffffff" },
  { name: "--row-selected-background-dark", value: "#000000" },
];

const ght_fr_global_var_monochromaticColors = [
  { name: "--black", value: "#000000" },
  { name: "--white", value: "#ffffff" },
  { name: "--main-bg-light", value: "#f0f0f0" },
  { name: "--primary-blue-800", value: "#333333" },
  { name: "--primary-blue-900", value: "#1a1a1a" },
  { name: "--secondary-blue-600", value: "#4d4d4d" },
  { name: "--border-color", value: "#b3b3b3" },
  { name: "--text-color-title-light", value: "#0d0d0d" },
  { name: "--white-50", value: "#e6e6e6" },
  { name: "--inactive-text-light", value: "#7a7a7a" },
  { name: "--inactive-bg-light", value: "#bfbfbf" },
  { name: "--secondary-warning-color-light", value: "#808080" },
  { name: "--main-warning-color-light", value: "#999999" },
  { name: "--secondary-error-color-light", value: "#666666" },
  { name: "--main-error-color-light", value: "#333333" },
  { name: "--secondary-success-color-light", value: "#4d4d4d" },
  { name: "--main-success-color-light", value: "#666666" },
  { name: "--secondary-info-color-light", value: "#808080" },
  { name: "--main-info-color-light", value: "#595959" },
  { name: "--main-bg-dark", value: "#1a1a1a" },
  { name: "--primary-blue-400", value: "#666666" },
  { name: "--secondary-blue-300", value: "#808080" },
  { name: "--modal-body-bg-dark", value: "#1a1a1a" },
  { name: "--inactive-bg-dark", value: "#666666" },
  { name: "--secondary-warning-color-dark", value: "#999999" },
  { name: "--secondary-error-color-dark", value: "#4d4d4d" },
  { name: "--secondary-success-color-dark", value: "#707070" },
  { name: "--secondary-info-color-dark", value: "#4d4d4d" },
  { name: "--wf-page-header-bg-light", value: "#333333" },
  { name: "--element-visited-color", value: "#999999" },
  { name: "--primary-blue-800-opc-8", value: "#33333314" },
  { name: "--secondary-error-color-light-opc-40", value: "#66666666" },
  { name: "--secondary-bg-dark", value: "#1a1a1a" },
  { name: "--row-selected-background-dark", value: "#787878" },
  { name: "--inactive-gray-500", value: "#a6a6a6" },
  // legacy
  { name: "--main-bg-color", value: "#f0f0f0" },
  { name: "--primary-blue-default", value: "#4d4d4d" },
  { name: "--secondary-blue-default", value: "#666666" },
  { name: "--secondary-blue-800", value: "#808080" },
  { name: "--tertiary-blue-default", value: "#999999" },
  { name: "--surface-blue-50", value: "#e6e6e6" },
  { name: "--stroke-shadow-gray-300", value: "#b3b3b3" },
  { name: "--title-black-900", value: "#0d0d0d" },
  { name: "--subtitle-black-700", value: "#262626" },
  { name: "--paragraph-note-black-500", value: "#595959" },
  { name: "--basic-white-50", value: "#ffffff" },
  { name: "--surface-blue-100", value: "#d9d9d9" },
  { name: "--surface-blue-200", value: "#cccccc" },
  { name: "--inactive-text-default", value: "#7a7a7a" },
  { name: "--inactive-bg-default", value: "#bfbfbf" },
  { name: "--inactive-gray-500", value: "#a6a6a6" },
  { name: "--inactive-gray-200", value: "#f2f2f2" },
  { name: "--disabled-gray-500", value: "#bcbcbc" },
  { name: "--informative-blue-700", value: "#4d4d4d" },
  { name: "--informative-blue-700-hover", value: "#707070" },
  { name: "--error-red-500", value: "#333333" },
  { name: "--error-red-500-hover", value: "#4d4d4d" },
  { name: "--error-orange-500", value: "#666666" },
  { name: "--error-bg-default", value: "#80808066" },
  { name: "--error-active-dark", value: "#808080" },
  { name: "--error-hover", value: "#999999" },
  { name: "--success-green-400", value: "#4d4d4d" },
  { name: "--success-green-400-hover", value: "#666666" },
  { name: "--warning-yellow-600", value: "#808080" },
  { name: "--warning-yellow-600-hover", value: "#999999" },
  { name: "--btn-bg-loading", value: "#a6a6a6" },
  { name: "--primary-blue-focus", value: "#333333" },
  { name: "--text-paragraph-default", value: "#595959" },
  { name: "--main-dark-bg-color", value: "#1a1a1a" },
  { name: "--basic-dark-50", value: "#000000" },
  { name: "--text-title-light", value: "#4d4d4d" },
  { name: "--all-inactive-background-dark", value: "#666666" },
  { name: "--sms-hover-dark", value: "#808080" },
  { name: "--inactive-gray-basic", value: "#bfbfbf" },
  { name: "--active-dark", value: "#999999" },
  { name: "--dark-hover", value: "#cccccc" },
  { name: "--dark-text-default", value: "#ffffff" },
  { name: "--dark-hover-2", value: "#dddddd" },
  { name: "--dark-body-2", value: "#1a1a1a" },
  { name: "--accessibility-dark", value: "#0d0d0d" },
  { name: "--menu-dark", value: "#1a1a1a" },
  { name: "--text-subtitle-light", value: "#666666" },
  { name: "--header-classic-bg", value: "#333333" },
  { name: "--header-classic-dark-bg", value: "#262626" },
  { name: "--panel-background-light", value: "#f6f6f6" },
  { name: "--row-selected-background-light", value: "#a3a3a3" },
  { name: "--row-selected-background-dark", value: "#787878" },
];
