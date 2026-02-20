/**
 * GHTFeedback
 * -----------
 * Feedback system integrated with GHTPanel and GHTDropdown.
 *
 * PURPOSE:
 * - Provide structured feedback submission UI.
 * - Support issue reporting, feature suggestions, and generic feedback.
 * - Allow file uploads (multiple).
 * - Allow screenshot capture via Screen Capture API.
 *
 * DEPENDENCIES:
 * - GHTPanel
 * - GHTDropdown (window.GHT.dropdown)
 * - GHTLanguage (window.GHT.langHandler)
 *
 * CONFIG:
 * {
 *   selector: string,                  // Toggle button selector
 *   feedbackModes: string[],           // ["issue","feature","other"]
 *   onSubmited: function(payload),     // Callback on submit
 *   iframe: string|null,               // Optional iframe id
 *   selectorOnClick: function|null,
 *   optionsContainerSelector: string|null
 * }
 *
 * SUBMIT PAYLOAD FORMAT:
 * {
 *   type: "issue" | "feature" | "other",
 *   text: string,
 *   images: [
 *     {
 *       base64: string,
 *       name: string,
 *       extension: string
 *     }
 *   ]
 * }
 *
 * IMAGE STORAGE:
 * - Images are stored in memory arrays:
 *   imgIssueArray
 *   imgFeatureArray
 *   imgOtherArray
 *
 * SCREENSHOT:
 * - Uses navigator.mediaDevices.getDisplayMedia()
 * - Captures browser tab
 * - Returns PNG base64
 *
 * LIMITATIONS:
 * - No server submission logic included.
 * - No file size validation.
 * - No image type validation.
 * - No memory cleanup on panel close (unless manually cleared).
 *
 * IMPORTANT:
 * - onSubmited must handle server communication.
 * - clearPanel(type) should be called after successful submission.
 *
 */
export class GHTUtils {
  //DATE

  convertToShortDate(date, includeZ = true) {
    if (!Date.parse(date)) return null;
    const adjustedDate = includeZ ? `${date}Z` : date;
    return ght_fr_global_fx_ghtFormatDate(
      adjustedDate,
      window.GHT.ghtDateConstants.shortDate,
    );
  }

  convertToLongDate(date, includeZ = true) {
    if (!Date.parse(date)) return null;
    const adjustedDate = includeZ ? `${date}Z` : date;
    return ght_fr_global_fx_ghtFormatDate(
      adjustedDate,
      window.GHT.ghtDateConstants.longDate,
    );
  }

  convertToLongDateTime(date, includeZ = true) {
    if (!Date.parse(date)) return null;
    const adjustedDate = includeZ ? `${date}Z` : date;
    return ght_fr_global_fx_ghtFormatDate(
      adjustedDate,
      window.GHT.ghtDateConstants.longDateTime,
    );
  }

  formatDateToInteger(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");
    const dateString = `${year}${month}${day}${hours}${minutes}${seconds}`;
    return parseInt(dateString, 10);
  }

  //NUMBER

  roundToDecimal(number, decimals = 2) {
    return parseFloat(number.toFixed(decimals));
  }

  formatNumberWithCommas(number) {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  convertBase(number, fromBase, toBase) {
    return parseInt(number, fromBase).toString(toBase);
  }

  getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  //STRING

  capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  capitalizeEachWord(string) {
    return string
      .split(" ")
      .map((word) => this.capitalizeFirstLetter(word))
      .join(" ");
  }

  truncateString(string, maxLength) {
    return string.length > maxLength
      ? `${string.substring(0, maxLength)}...`
      : string;
  }

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  padLeadingZeros(number, size) {
    return number.toString().padStart(size, "0");
  }

  // ARRAY

  filterArray(array, predicate) {
    return array.filter(predicate);
  }

  findInArray(array, predicate) {
    return array.find(predicate);
  }

  sortArrayByProperty(array, property, sort) {
    return array.sort((a, b) => (a[property] > b[property] ? 1 : -1));
  }

  // OBJECT

  mergeObjects(...objects) {
    return Object.assign({}, ...objects);
  }

  deepCloneObject(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  // VALIDATION

  isValidUrl(url) {
    const urlRegex =
      /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
    return urlRegex.test(url);
  }

  isNumber(value) {
    return !isNaN(parseFloat(value)) && isFinite(value);
  }

  isInteger(value) {
    return Number.isInteger(Number(value));
  }

  // FILE

  getFileExtension(filename) {
    return filename.split(".").pop();
  }

  isImageFile(filename) {
    const imageExtensions = ["jpg", "jpeg", "png", "gif", "bmp"];
    const extension = this.getFileExtension(filename).toLowerCase();
    return imageExtensions.includes(extension);
  }

  isPdfFile(filename) {
    return this.getFileExtension(filename).toLowerCase() === "pdf";
  }

  // TIME

  getTimeDifference(startDate, endDate) {
    const diff = endDate - startDate;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return { days, hours, minutes };
  }

  formatDuration(duration) {
    let result = [];
    if (duration.days > 0) result.push(`${duration.days} Days`);
    if (duration.hours > 0) result.push(`${duration.hours} Hours`);
    if (duration.minutes > 0) result.push(`${duration.minutes} Minutes`);
    return result.join(" And ");
  }

  // COLOR

  hexToRgb(hex) {
    const bigint = parseInt(hex.slice(1), 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return { r, g, b };
  }

  rgbToHex(r, g, b) {
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
  }

  getRandomColor() {
    return `#${Math.floor(Math.random() * 16777215).toString(16)}`;
  }

  // FORM VALIDATION

  isNullUndefinedOrEmpty(value) {
    return value.trim() !== "" && value !== null && value !== undefined;
  }

  isMinLength(value, minLength) {
    return value.length >= minLength;
  }

  isPasswordStrong(password) {
    const strongRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return strongRegex.test(password);
  }

  // HTTP

  async get(url, headers = {}) {
    const response = await fetch(url, { headers });
    return response.json();
  }

  async post(url, data, headers = {}) {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(data),
    });
    return response.json();
  }

  //Save Columns state, get Columns state
}

function ght_fr_global_fx_ghtFormatDate(date, format) {
  const userLocale = navigator.language || "en-US";

  const options = {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  };

  switch (format) {
    case window.GHT.ghtDateConstants.shortDate:
      options.hour = undefined;
      options.minute = undefined;
      options.second = undefined;
      break;
    case window.GHT.ghtDateConstants.longDate:
      options.second = undefined;
      break;
    default:
      break;
  }

  const formattedDate = new Date(date).toLocaleString(userLocale, options);

  return formattedDate
    .replace(",", "")
    .replace(
      /(\d{2})\/(\d{2})\/(\d{4})/,
      (match, mm, dd, yyyy) => `${mm}/${dd}/${yyyy}`,
    );
}
