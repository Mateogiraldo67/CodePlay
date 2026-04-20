/**
 * GHTDateTimePicker
 * -----------------
 * Advanced date picker component with optional time selection.
 *
 * FIXES INCLUDED (high impact):
 * - Correct 12h <-> 24h conversion (12 AM = 00, 12 PM = 12)
 * - Minutes interval wrapping using modulo (supports any interval 1..59)
 * - Day click uses currentTarget (doesn't break when clicking inner elements)
 * - "Today" correctly syncs time-state
 * - Selecting a day preserves current time picker state (doesn't reset to 12:00)
 * - setDate() preserves time (and can sync from incoming Date that has time)
 * - Tooltips attributes fixed (data-ght-tooltip moved out of class)
 * - Disabled day click blocked
 *
 * Notes:
 * - Kept your DOM structure as close as possible.
 * - No destroy() added (you said component does NOT destroy itself), but can be added.
 */

import { ghtI18n } from "../i18n/index.js";
import { GHTUtils } from "../core/GHTUtils.js";

export class GHTDateTimePicker {
  constructor(options = {}) {
    this.utils = new GHTUtils();
    this.options = Object.assign(
      {
        format: "YYYY/MM/DD",
        locale: "en",
        onChange: null,
        weekStart: 1,
        closeCalendarAtPick: false,
        selector: null,
        value: null,
        setTime: false,
        showFloralDays: false,
        showHolidays: false,
        minutesInterval: 1,
        minDate: null,
        maxDate: null,
      },
      options,
    );

    if (!this.options.selector) {
      throw new Error("GHTDateTimePicker: options.selector is required");
    }

    this.inputElement = document.querySelector(this.options.selector);
    if (!this.inputElement) {
      throw new Error(
        `GHTDateTimePicker: input not found for selector ${this.options.selector}`,
      );
    }

    this.wrapper = this.inputElement.closest(".ght-datepicker-wrapper");
    this.calendarIcon = this.wrapper
      ? this.wrapper.querySelector(".ght-datepicker-icon")
      : null;

    // Normalize constraints
    this.minDate = this.normalizeDate(this.options.minDate);
    this.maxDate = this.normalizeDate(this.options.maxDate);

    // TEMP: force false as your TODO stated (leave as-is)
    this.options.showFloralDays = false;
    this.options.showHolidays = false;

    if (this.minDate && isNaN(this.minDate.getTime())) {
      console.error("Invalid minDate");
      this.minDate = null;
    }
    if (this.maxDate && isNaN(this.maxDate.getTime())) {
      console.error("Invalid maxDate");
      this.maxDate = null;
    }

    // minutesInterval safety
    this.options.minutesInterval = this.normalizeMinutesInterval(
      this.options.minutesInterval,
    );

    // Selected date initial
    if (this.options.value) {
      this.selectedDate = this.normalizeDate(this.options.value);
      if (
        this.selectedDate &&
        ((this.minDate && this.selectedDate < this.minDate) ||
          (this.maxDate && this.selectedDate > this.maxDate))
      ) {
        console.error(
          "Default value is out of range. Setting default date to minDate (or today).",
        );
        this.selectedDate = this.minDate ? new Date(this.minDate) : new Date();
      }
    } else {
      this.selectedDate = this.minDate ? new Date(this.minDate) : new Date();
    }

    this.date = this.selectedDate ? new Date(this.selectedDate) : new Date();

    this.calendarVisible = false;
    this.showMonthSelector = false;

    // Time state (12-hour UI)
    this.selectedMinutes = "00";
    this.selectedHours = "12";
    this.selectedTimeAmPm = "PM";

    if (this.options.setTime && this.selectedDate) {
      // Sync from selectedDate time if present; otherwise keep defaults
      this.syncTimeStateFromDate(this.selectedDate);
    }

    this.init();
  }

  // ----------------------------
  // Init / Lifecycle
  // ----------------------------
  init() {
    this.createCalendar();

    this.inputElement.addEventListener("focus", this.showCalendar.bind(this));
    this.inputElement.addEventListener(
      "input",
      this.handleInputChange.bind(this),
    );

    this.inputElement.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        this.hideCalendar();
        this.inputElement.blur();
      }
    });

    document.addEventListener("click", this.handleDocumentClick.bind(this));
    window.addEventListener("scroll", this.handleWindowScroll.bind(this), true);

    this.inputElement.placeholder = this.options.format;
    this.inputElement.autocomplete = "off";

    if (this.selectedDate) {
      this.inputElement.value = this.getFormattedDate(this.selectedDate);
    }

    if (this.calendarIcon) {
      this.calendarIcon.addEventListener("click", (e) => {
        e.preventDefault();
        this.showCalendar();
      });
    }
  }

  handleWindowScroll() {
    if (this.calendarVisible) {
      this.hideCalendar();
      this.inputElement.blur();
    }
  }

  createCalendar() {
    this.calendarContainer = document.createElement("div");
    this.calendarContainer.classList.add("ght-datepicker-calendar");
    this.calendarContainer.style.position = "absolute";
    this.calendarContainer.style.display = "none";
    document.body.appendChild(this.calendarContainer);

    this.renderCalendar();
  }

  renderCalendar() {
    this.calendarContainer.innerHTML = "";

    if (this.showMonthSelector) {
      this.renderMonthSelector();
    } else {
      this.renderDatePicker();
    }
  }

  // ----------------------------
  // Render: Date Picker
  // ----------------------------
  renderDatePicker() {
    const controlsContainer = document.createElement("div");
    controlsContainer.classList.add("ght-datepicker-controls");

    const prevMonthButton = document.createElement("button");
    prevMonthButton.innerText = "<";
    prevMonthButton.addEventListener("click", (event) => {
      event.stopPropagation();
      this.changeMonth(-1);
    });
    controlsContainer.appendChild(prevMonthButton);

    const monthYearDisplay = document.createElement("span");
    let currentMonthName = this.date
      .toLocaleString(this.options.locale, { month: "long" })
      .toLocaleLowerCase();

    monthYearDisplay.innerText = `${ghtI18n.t(
      currentMonthName,
    )} ${this.date.getFullYear()}`;

    monthYearDisplay.addEventListener("click", (event) => {
      event.stopPropagation();
      this.showMonthSelector = !this.showMonthSelector;
      this.renderCalendar();
    });
    controlsContainer.appendChild(monthYearDisplay);

    const nextMonthButton = document.createElement("button");
    nextMonthButton.innerText = ">";
    nextMonthButton.addEventListener("click", (event) => {
      event.stopPropagation();
      this.changeMonth(1);
    });
    controlsContainer.appendChild(nextMonthButton);

    this.calendarContainer.appendChild(controlsContainer);

    const calendarGrid = document.createElement("div");
    calendarGrid.classList.add("ght-datepicker-grid");

    // Weekdays
    const weekdaysContainer = document.createElement("div");
    weekdaysContainer.classList.add("ght-datepicker-weekdays");

    const emptyCell = document.createElement("div");
    emptyCell.classList.add("ght-datepicker-week-number", "empty");
    weekdaysContainer.appendChild(emptyCell);

    const weekdays = [
      ghtI18n.t("sunday_abbreviation"),
      ghtI18n.t("monday_abbreviation"),
      ghtI18n.t("tuesday_abbreviation"),
      ghtI18n.t("wednesday_abbreviation"),
      ghtI18n.t("thursday_abbreviation"),
      ghtI18n.t("friday_abbreviation"),
      ghtI18n.t("saturday_abbreviation"),
    ];

    for (let i = 0; i < 7; i++) {
      const weekday = document.createElement("div");
      weekday.innerText = weekdays[(this.options.weekStart + i) % 7];
      weekdaysContainer.appendChild(weekday);
    }

    calendarGrid.appendChild(weekdaysContainer);

    // Weeks and days
    const weeksAndDaysContainer = document.createElement("div");
    weeksAndDaysContainer.classList.add("ght-datepicker-weeks-and-days");

    const weeksContainer = document.createElement("div");
    weeksContainer.classList.add("ght-datepicker-weeks");

    const daysContainer = document.createElement("div");
    daysContainer.classList.add("ght-datepicker-days-container");

    const firstDay = new Date(
      this.date.getFullYear(),
      this.date.getMonth(),
      1,
    ).getDay();

    const daysInMonth = new Date(
      this.date.getFullYear(),
      this.date.getMonth() + 1,
      0,
    ).getDate();

    const offset = (firstDay - this.options.weekStart + 7) % 7;
    const currentMonth = this.date.getMonth();

    // Fill leading blanks
    for (let i = 0; i < offset; i++) {
      const c = document.createElement("div");
      c.classList.add("ght-datepicker-day", "empty");
      daysContainer.appendChild(c);
    }

    const today = new Date();
    const isToday = (day) =>
      day === today.getDate() &&
      this.date.getMonth() === today.getMonth() &&
      this.date.getFullYear() === today.getFullYear();

    // Days
    for (let day = 1; day <= daysInMonth; day++) {
      const dayCell = document.createElement("div");
      dayCell.classList.add("ght-datepicker-day");

      const dayText = document.createElement("div");
      dayText.innerText = day;

      const cellHolidays = document.createElement("div");
      cellHolidays.classList.add("ght-cell-holidays");

      dayCell.appendChild(dayText);
      dayCell.appendChild(cellHolidays);

      const cellDate = new Date(
        this.date.getFullYear(),
        this.date.getMonth(),
        day,
      );

      const disabled =
        (this.minDate && cellDate < this.stripTime(this.minDate)) ||
        (this.maxDate && cellDate > this.stripTime(this.maxDate));

      if (disabled) {
        dayCell.classList.add("ght-disabled");
      }

      if (
        this.selectedDate &&
        day === this.selectedDate.getDate() &&
        this.date.getMonth() === this.selectedDate.getMonth() &&
        this.date.getFullYear() === this.selectedDate.getFullYear()
      ) {
        dayCell.classList.add("ght-selected");
      }

      if (isToday(day)) {
        dayCell.classList.add("ght-today");
      }

      // Floral days / Holidays (kept)
      if (this.options.showFloralDays) {
        if (this.isFloralDay(currentMonth, day)) {
          const floralDay = document.createElement("span");
          floralDay.classList.add("ght-floral-day");
          cellHolidays.appendChild(floralDay);
        }
      }

      if (this.options.showHolidays) {
        if (this.isColombianHoliday(currentMonth, day)) {
          const holiday = document.createElement("span");
          holiday.classList.add("ght-colombian-holiday");
          cellHolidays.appendChild(holiday);
        }

        if (this.isEcuatorianHoliday(currentMonth, day)) {
          const holiday = document.createElement("span");
          holiday.classList.add("ght-ecuatorian-holiday");
          cellHolidays.appendChild(holiday);
        }

        if (this.isUSAHoliday(currentMonth, day)) {
          const holiday = document.createElement("span");
          holiday.classList.add("ght-usa-holiday");
          cellHolidays.appendChild(holiday);
        }
      }

      // FIX: use dayCell/currentTarget + block disabled
      dayCell.addEventListener("click", (event) => {
        event.stopPropagation();
        if (dayCell.classList.contains("ght-disabled")) return;

        const selected = this.calendarContainer.querySelector(".ght-selected");
        if (selected) selected.classList.remove("ght-selected");

        dayCell.classList.add("ght-selected");
        this.selectDate(day);
      });

      daysContainer.appendChild(dayCell);
    }

    // Fill trailing blanks to 6 rows (42 cells)
    const totalCells = 42;
    const filledCells = offset + daysInMonth;
    const remainingCells = totalCells - filledCells;

    for (let i = 0; i < remainingCells; i++) {
      const c = document.createElement("div");
      c.classList.add("ght-datepicker-day", "empty");
      daysContainer.appendChild(c);
    }

    // Week numbers
    const weeks = Math.ceil((offset + daysInMonth) / 7);
    for (let week = 0; week < weeks; week++) {
      const weekNumberCell = document.createElement("div");
      weekNumberCell.classList.add(
        "ght-datepicker-week-number",
        "ght-datepicker-day",
      );

      const firstDayOfWeek = new Date(
        this.date.getFullYear(),
        this.date.getMonth(),
        1 + week * 7 - offset,
      );
      const weekNumber = ght_fr_global_fx_getWeekNumber(firstDayOfWeek);
      weekNumberCell.innerText = weekNumber;

      weeksContainer.appendChild(weekNumberCell);
    }

    weeksAndDaysContainer.appendChild(weeksContainer);
    weeksAndDaysContainer.appendChild(daysContainer);
    calendarGrid.appendChild(weeksAndDaysContainer);

    // Buttons
    const buttonsContainer = document.createElement("div");
    buttonsContainer.classList.add("ght-datepicker-buttons");

    const todayButton = document.createElement("span");
    todayButton.classList.add("ght-datepicker-button");
    todayButton.innerHTML = `
      <i class="ght-icons ght-icons-calendar-date" data-ght-tooltip="Today"></i>
    `;

    todayButton.addEventListener("click", (event) => {
      event.stopPropagation();

      let currentDate = new Date();

      if (
        (this.minDate && currentDate < this.minDate) ||
        (this.maxDate && currentDate > this.maxDate)
      ) {
        console.warn("Current date is out of range. Cannot set to today.");
        currentDate = this.minDate ? new Date(this.minDate) : new Date();
      }

      this.setDate(currentDate);

      if (this.options.setTime && this.selectedDate) {
        // FIX: sync time-state correctly from actual current time
        this.syncTimeStateFromDate(currentDate);
        this.applyTimeStateToDate(this.selectedDate);
      }

      this.renderCalendar();
    });

    buttonsContainer.appendChild(todayButton);

    if (this.options.setTime) {
      const timeToggleButton = document.createElement("span");
      timeToggleButton.classList.add("ght-datepicker-button");
      timeToggleButton.innerHTML = `
        <i class="ght-icons ght-icons-quick-fill" data-ght-tooltip="Time"></i>
      `;

      timeToggleButton.addEventListener("click", (event) => {
        event.stopPropagation();

        const timePickerContainer = this.calendarContainer.querySelector(
          ".ght-time-picker-container",
        );

        if (timePickerContainer) {
          if (!timePickerContainer.classList.contains("ght-show")) {
            this.toggleCalendar("none");
            const infoPanel = this.calendarContainer.querySelector(
              ".ght-datepicker-info-panel",
            );
            if (infoPanel) infoPanel.classList.remove("ght-show");
          } else {
            this.toggleCalendar("flex");
          }
          timePickerContainer.classList.toggle("ght-show");
        }
      });

      buttonsContainer.appendChild(timeToggleButton);
    }

    if (
      this.options.showFloralDays === true ||
      this.options.showHolidays === true
    ) {
      const infoButton = document.createElement("span");
      infoButton.classList.add("ght-datepicker-button");
      infoButton.innerHTML = `
        <i class="ght-icons ght-icons-information" data-ght-tooltip="Info"></i>
      `;

      infoButton.addEventListener("click", (event) => {
        event.stopPropagation();

        const infoPanel = this.calendarContainer.querySelector(
          ".ght-datepicker-info-panel",
        );

        if (infoPanel) {
          if (!infoPanel.classList.contains("ght-show")) {
            this.toggleCalendar("none");

            const timePickerContainer = this.calendarContainer.querySelector(
              ".ght-time-picker-container",
            );
            if (timePickerContainer)
              timePickerContainer.classList.remove("ght-show");
          } else {
            this.toggleCalendar("flex");
          }
          infoPanel.classList.toggle("ght-show");
        }
      });

      buttonsContainer.appendChild(infoButton);
    }

    const clearButton = document.createElement("span");
    clearButton.classList.add("ght-datepicker-button");
    clearButton.innerHTML = `
      <i class="ght-icons ght-icons-delete" data-ght-tooltip="Clear"></i>
    `;
    clearButton.addEventListener("click", (event) => {
      event.stopPropagation();
      this.selectedDate = null;
      this.inputElement.value = "";
      this.renderCalendar();
      if (typeof this.options.onChange === "function") {
        this.options.onChange("");
      }
    });
    buttonsContainer.appendChild(clearButton);

    const closeCalendarButton = document.createElement("span");
    closeCalendarButton.classList.add("ght-datepicker-button");
    closeCalendarButton.innerHTML = `
      <i class="ght-icons ght-icons-close" data-ght-tooltip="Close"></i>
    `;

    closeCalendarButton.addEventListener("click", (event) => {
      event.stopPropagation();
      this.hideCalendar();
    });
    buttonsContainer.appendChild(closeCalendarButton);

    calendarGrid.appendChild(buttonsContainer);

    // Time picker
    if (this.options.setTime) {
      // Ensure state is in sync with selectedDate each render
      if (this.selectedDate) this.syncTimeStateFromDate(this.selectedDate);

      const timePickerContainer = document.createElement("div");
      timePickerContainer.classList.add("ght-time-picker-container");
      timePickerContainer.innerHTML = `      
        <div class="ght-time-picker">
          <div class="ght-time-section">
            <i class="ght-icons ght-icons-arrow-d-up ght-time-picker-hour-up"></i>
            <input type="text" class="ght-hour-picker-input" value="${this.selectedHours}" readonly>
            <i class="ght-icons ght-icons-arrow-d-down ght-time-picker-hour-down"></i>
          </div>
          <div class="ght-time-picker-separator">:</div>
          <div class="ght-time-section">
            <i class="ght-icons ght-icons-arrow-d-up ght-time-picker-minute-up"></i>
            <input type="text" class="ght-minute-picker-input" value="${this.selectedMinutes}" readonly>
            <i class="ght-icons ght-icons-arrow-d-down ght-time-picker-minute-down"></i>
          </div>
          <div class="ght-time-section">
            <i class="ght-icons ght-icons-arrow-d-up ght-time-picker-abbreviation-up"></i>
            <input type="text" class="ght-time-abbreviation-picker-input" value="${this.selectedTimeAmPm}" readonly>
            <i class="ght-icons ght-icons-arrow-d-down ght-time-picker-abbreviation-down"></i>
          </div>
        </div>      
      `;

      const hourPickerInput = timePickerContainer.querySelector(
        ".ght-hour-picker-input",
      );
      const hourUp = timePickerContainer.querySelector(
        ".ght-time-picker-hour-up",
      );
      const hourDown = timePickerContainer.querySelector(
        ".ght-time-picker-hour-down",
      );

      const minutePickerInput = timePickerContainer.querySelector(
        ".ght-minute-picker-input",
      );
      const minuteUp = timePickerContainer.querySelector(
        ".ght-time-picker-minute-up",
      );
      const minuteDown = timePickerContainer.querySelector(
        ".ght-time-picker-minute-down",
      );

      const timeAbbreviationPickerInput = timePickerContainer.querySelector(
        ".ght-time-abbreviation-picker-input",
      );
      const timeAbbreviationUp = timePickerContainer.querySelector(
        ".ght-time-picker-abbreviation-up",
      );
      const timeAbbreviationDown = timePickerContainer.querySelector(
        ".ght-time-picker-abbreviation-down",
      );

      hourUp.addEventListener("click", () => {
        let hour = parseInt(hourPickerInput.value, 10);
        hour = hour === 12 ? 1 : hour + 1;
        hourPickerInput.value = String(hour).padStart(2, "0");
        this.selectedHours = hourPickerInput.value;
        this.updateSelectedTime();
      });

      hourDown.addEventListener("click", () => {
        let hour = parseInt(hourPickerInput.value, 10);
        hour = hour === 1 ? 12 : hour - 1;
        hourPickerInput.value = String(hour).padStart(2, "0");
        this.selectedHours = hourPickerInput.value;
        this.updateSelectedTime();
      });

      // FIX: interval wrap with modulo
      minuteUp.addEventListener("click", () => {
        const current = parseInt(minutePickerInput.value, 10);
        const next = this.stepMinute(current, this.options.minutesInterval);
        minutePickerInput.value = String(next).padStart(2, "0");
        this.selectedMinutes = minutePickerInput.value;
        this.updateSelectedTime();
      });

      minuteDown.addEventListener("click", () => {
        const current = parseInt(minutePickerInput.value, 10);
        const next = this.stepMinute(current, -this.options.minutesInterval);
        minutePickerInput.value = String(next).padStart(2, "0");
        this.selectedMinutes = minutePickerInput.value;
        this.updateSelectedTime();
      });

      timeAbbreviationUp.addEventListener("click", () => {
        const abbreviation =
          timeAbbreviationPickerInput.value === "AM" ? "PM" : "AM";
        timeAbbreviationPickerInput.value = abbreviation;
        this.selectedTimeAmPm = abbreviation;
        this.updateSelectedTime();
      });

      timeAbbreviationDown.addEventListener("click", () => {
        const abbreviation =
          timeAbbreviationPickerInput.value === "AM" ? "PM" : "AM";
        timeAbbreviationPickerInput.value = abbreviation;
        this.selectedTimeAmPm = abbreviation;
        this.updateSelectedTime();
      });

      calendarGrid.appendChild(timePickerContainer);
    }

    // Info panel (kept mostly intact)
    if (
      this.options.showFloralDays === true ||
      this.options.showHolidays === true
    ) {
      const infoPanel = document.createElement("div");
      infoPanel.classList.add("ght-datepicker-info-panel");
      let html = "";
      html = `
        <div class="ght-datepicker-info-panel-container ght-display-flex ght-display-direction-column ght-spacing-8 ght-mt-8">
          <span class="ght-mb-8 ght-text-bold">Floral and Holidays Info: </span>

          <div class="ght-display-flex ght-display-direction-column">
            <div>
              <span class="ght-floral-day-example"></span>
              <span>Floral Day</span>
            </div>
            <div>
              <span class="ght-colombian-holiday-example"></span>
              <span>Colombian Holiday</span>
            </div>
            <div>
              <span class="ght-ecuatorian-holiday-example"></span>
              <span>Ecuatorian Holiday</span>
            </div>
            <div>
              <span class="ght-usa-holiday-example"></span>
              <span>USA Holiday</span>
            </div>            
          </div>

          <span class="ght-mb-8 ght-mt-12 ght-text-bold">Floral Days: </span>
          <div class="ght-row ght-gap-0">`;

      ght_fr_global_var_floralDays.forEach((floralDay) => {
        html += `
          <div class="ght-col-2 ght-spacing-0"> 
              <span class="ght-special-day"> ${this.utils.padLeadingZeros(
                floralDay.day,
                2,
              )}-${this.utils.padLeadingZeros(floralDay.month + 1, 2)} </span>
          </div>

          <div class="ght-col-10 ght-spacing-0">
              <span class="ght-floral-day-example"></span>
              <span>${floralDay.name}</span>
          </div>
        `;
      });

      html += `</div>      
      <span class="ght-mb-8 ght-mt-12 ght-text-bold">Colombian Holidays: </span>
      <div class="ght-row ght-gap-0">
      `;

      ght_fr_global_var_colombianHoliDays.forEach((holiday) => {
        html += `
          <div class="ght-col-2 ght-spacing-0"> 
              <span class="ght-special-day"> ${this.utils.padLeadingZeros(
                holiday.day,
                2,
              )}-${this.utils.padLeadingZeros(holiday.month + 1, 2)} </span>
          </div>

          <div class="ght-col-10 ght-spacing-0">
              <span class="ght-colombian-holiday-example"></span>
              <span>${holiday.name}</span>
          </div>
        `;
      });

      html += `</div>      
      <span class="ght-mb-8 ght-mt-12 ght-text-bold">Ecuatorian Holidays: </span>
      <div class="ght-row ght-gap-0">
      `;

      ght_fr_global_var_ecuatorianHolidays.forEach((holiday) => {
        html += `
          <div class="ght-col-2 ght-spacing-0"> 
              <span class="ght-special-day"> ${this.utils.padLeadingZeros(
                holiday.day,
                2,
              )}-${this.utils.padLeadingZeros(holiday.month + 1, 2)} </span>
          </div>

          <div class="ght-col-10 ght-spacing-0">
              <span class="ght-ecuatorian-holiday-example"></span>
              <span>${holiday.name}</span>
          </div>
        `;
      });

      html += `</div>      
      <span class="ght-mb-8 ght-mt-12 ght-text-bold">USA Holidays: </span>
      <div class="ght-row ght-gap-0">
      `;

      ght_fr_global_var_USAHolidays.forEach((holiday) => {
        html += `
          <div class="ght-col-2 ght-spacing-0"> 
              <span class="ght-special-day"> ${this.utils.padLeadingZeros(
                holiday.day,
                2,
              )}-${this.utils.padLeadingZeros(holiday.month + 1, 2)} </span>
          </div>

          <div class="ght-col-10 ght-spacing-0">
              <span class="ght-usa-holiday-example"></span>
              <span>${holiday.name}</span>
          </div>
        `;
      });

      html += ` 
      </div>       
      </div>`;

      infoPanel.innerHTML = html;
      const specialDays = infoPanel.querySelectorAll(".ght-special-day");

      specialDays.forEach((day) => {
        day.addEventListener("click", (event) => {
          event.preventDefault();
          event.stopPropagation();

          const dayParts = day.innerText.split("-");
          const month = parseInt(dayParts[1], 10) - 1;
          const dayNumber = parseInt(dayParts[0], 10);

          this.date = new Date(this.date.getFullYear(), month, dayNumber);

          // Preserve time state if needed
          const next = new Date(this.date);
          if (this.options.setTime && this.selectedDate) {
            // keep whatever is currently selected
            this.applyTimeStateToDate(next);
          }

          this.selectedDate = next;
          this.inputElement.value = this.getFormattedDate(this.selectedDate);

          this.renderCalendar();
        });
      });

      calendarGrid.appendChild(infoPanel);
    }

    this.calendarContainer.appendChild(calendarGrid);
  }

  // ----------------------------
  // Time updates (FIXED)
  // ----------------------------
  updateSelectedTime() {
    if (!this.selectedDate) return;

    const hourPickerInput = this.calendarContainer.querySelector(
      ".ght-hour-picker-input",
    );
    const minutePickerInput = this.calendarContainer.querySelector(
      ".ght-minute-picker-input",
    );
    const ampmInput = this.calendarContainer.querySelector(
      ".ght-time-abbreviation-picker-input",
    );

    const h12 = Number(hourPickerInput?.value ?? this.selectedHours);
    const m = Number(minutePickerInput?.value ?? this.selectedMinutes);
    const ampm =
      (ampmInput?.value ?? this.selectedTimeAmPm) === "PM" ? "PM" : "AM";

    this.selectedHours = String(h12).padStart(2, "0");
    this.selectedMinutes = String(Number.isFinite(m) ? m : 0).padStart(2, "0");
    this.selectedTimeAmPm = ampm;

    const h24 = this.to24Hour(h12, ampm);
    const mm = Number.isFinite(m) ? Math.max(0, Math.min(59, m)) : 0;

    this.selectedDate.setHours(h24, mm, 0, 0);
    this.inputElement.value = this.getFormattedDate(this.selectedDate);

    if (typeof this.options.onChange === "function") {
      this.options.onChange(this.getFormattedDate(this.selectedDate));
    }
  }

  toggleCalendar(display) {
    const w = this.calendarContainer.querySelector(
      ".ght-datepicker-weeks-and-days",
    );
    const wd = this.calendarContainer.querySelector(".ght-datepicker-weekdays");
    const c = this.calendarContainer.querySelector(".ght-datepicker-controls");
    if (w) w.style.display = display;
    if (wd) wd.style.display = display;
    if (c) c.style.display = display;
  }

  // ----------------------------
  // Render: Month Selector
  // ----------------------------
  renderMonthSelector() {
    const controlsContainer = document.createElement("div");
    controlsContainer.classList.add("ght-datepicker-controls");

    const prevYearButton = document.createElement("button");
    prevYearButton.innerText = "<";
    prevYearButton.addEventListener("click", (event) => {
      event.stopPropagation();
      this.changeYear(-1);
    });
    controlsContainer.appendChild(prevYearButton);

    const yearDisplay = document.createElement("span");
    yearDisplay.innerText = this.date.getFullYear();

    yearDisplay.addEventListener("click", (event) => {
      event.stopPropagation();
      this.showMonthSelector = !this.showMonthSelector;
      this.renderCalendar();
    });

    controlsContainer.appendChild(yearDisplay);

    const nextYearButton = document.createElement("button");
    nextYearButton.innerText = ">";
    nextYearButton.addEventListener("click", (event) => {
      event.stopPropagation();
      this.changeYear(1);
    });
    controlsContainer.appendChild(nextYearButton);

    this.calendarContainer.appendChild(controlsContainer);

    const monthsContainer = document.createElement("div");
    monthsContainer.classList.add("ght-datepicker-months-container");

    const monthNames = [
      ghtI18n.t("january"),
      ghtI18n.t("february"),
      ghtI18n.t("march"),
      ghtI18n.t("april"),
      ghtI18n.t("may"),
      ghtI18n.t("june"),
      ghtI18n.t("july"),
      ghtI18n.t("august"),
      ghtI18n.t("september"),
      ghtI18n.t("october"),
      ghtI18n.t("november"),
      ghtI18n.t("december"),
    ];

    monthNames.forEach((month, index) => {
      const monthCell = document.createElement("div");
      monthCell.classList.add("ght-datepicker-month");
      monthCell.innerText = month;
      monthCell.addEventListener("click", (event) => {
        event.stopPropagation();
        this.date.setMonth(index);
        this.showMonthSelector = false;
        this.renderCalendar();
      });
      monthsContainer.appendChild(monthCell);
    });

    this.calendarContainer.appendChild(monthsContainer);
  }

  changeMonth(offset) {
    this.date.setMonth(this.date.getMonth() + offset);
    this.renderCalendar();
  }

  changeYear(offset) {
    this.date.setFullYear(this.date.getFullYear() + offset);
    this.renderCalendar();
  }

  // ----------------------------
  // Show / Hide
  // ----------------------------
  showCalendar() {
    // Sync displayed month to selectedDate when available
    if (this.selectedDate) {
      this.date = new Date(this.selectedDate);
      if (this.options.setTime) {
        this.syncTimeStateFromDate(this.selectedDate);
      }
    } else {
      this.date = new Date();
    }

    const rect = this.inputElement.getBoundingClientRect();
    const calendarHeight = 320;

    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;

    let top, left;

    if (spaceBelow >= calendarHeight || spaceBelow > spaceAbove) {
      top = rect.bottom + window.scrollY;
      this.calendarContainer.classList.remove("ght-datepicker-up");
      this.calendarContainer.classList.add("ght-datepicker-down");
    } else {
      top = rect.top + window.scrollY - calendarHeight;
      this.calendarContainer.classList.remove("ght-datepicker-down");
      this.calendarContainer.classList.add("ght-datepicker-up");
    }

    left = rect.left + window.scrollX;
    this.calendarContainer.style.top = `${top}px`;
    this.calendarContainer.style.left = `${left}px`;
    this.calendarContainer.style.display = "block";
    this.calendarVisible = true;

    this.renderCalendar();
    this.ignoreNextDocumentClick = true;
  }

  hideCalendar() {
    this.calendarContainer.style.display = "none";
    this.calendarVisible = false;
  }

  handleDocumentClick(event) {
    if (this.ignoreNextDocumentClick) {
      this.ignoreNextDocumentClick = false;
      return;
    }

    const isClickInsideModal = this.calendarContainer.contains(event.target);
    const isClickOnInput = event.target === this.inputElement;
    const isClickOnIcon =
      this.calendarIcon && this.calendarIcon.contains(event.target);

    if (!isClickInsideModal && !isClickOnInput && !isClickOnIcon) {
      this.hideCalendar();
    }
  }

  // ----------------------------
  // Input handling
  // ----------------------------
  handleInputChange(event) {
    const value = event.target.value;

    const date = this.parseDate(value);
    if (date) {
      this.setDate(date);
    } else {
      // commands not used
    }

    if (value === "") {
      this.selectedDate = null;
      this.date = new Date();
    }
  }

  parseDate(dateString) {
    // NOTE: still parses only DATE (kept from your original),
    // but setDate() now preserves time picker state.
    const formats = [
      /(\d{4})[\/-](\d{2})[\/-](\d{2})/, // YYYY/MM/DD or YYYY-MM-DD
      /(\d{2})[\/-](\d{2})[\/-](\d{4})/, // DD/MM/YYYY or DD-MM-YYYY
    ];

    for (const format of formats) {
      const match = dateString.match(format);
      if (match) {
        let year, month, day;

        if (match[1].length === 4) {
          year = parseInt(match[1], 10);
          month = parseInt(match[2], 10) - 1;
          day = parseInt(match[3], 10);
        } else {
          day = parseInt(match[1], 10);
          month = parseInt(match[2], 10) - 1;
          year = parseInt(match[3], 10);
        }

        const date = new Date(year, month, day);
        if (
          date.getFullYear() === year &&
          date.getMonth() === month &&
          date.getDate() === day
        ) {
          return date;
        }
      }
    }

    return null;
  }

  escapeRegex(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  /**
   * Parse using this.options.format (supports YYYY MM DD hh mm ss).
   * Example format: "YYYY/MM/DD hh:mm" or "YYYY-MM-DD hh:mm:ss"
   */
  parseByFormat(dateString, format) {
    if (!dateString || !format) return null;

    const tokenPatterns = {
      YYYY: "(\\d{4})",
      MM: "(\\d{2})",
      DD: "(\\d{2})",
      hh: "(\\d{2})",
      mm: "(\\d{2})",
      ss: "(\\d{2})",
    };

    const tokens = [];
    let pattern = this.escapeRegex(format);

    // Replace tokens in a safe order (longer first)
    ["YYYY", "MM", "DD", "hh", "mm", "ss"].forEach((t) => {
      if (pattern.includes(this.escapeRegex(t))) {
        pattern = pattern.replace(this.escapeRegex(t), tokenPatterns[t]);
        tokens.push(t);
      }
    });

    // allow extra surrounding whitespace
    const re = new RegExp("^\\s*" + pattern + "\\s*$");
    const match = dateString.match(re);
    if (!match) return null;

    const values = {};
    tokens.forEach((t, idx) => (values[t] = parseInt(match[idx + 1], 10)));

    const year = values.YYYY ?? 0;
    const month = (values.MM ?? 1) - 1;
    const day = values.DD ?? 1;

    const hour = values.hh ?? 0;
    const minute = values.mm ?? 0;
    const second = values.ss ?? 0;

    // basic validation
    if (month < 0 || month > 11) return null;
    if (hour < 0 || hour > 23) return null;
    if (minute < 0 || minute > 59) return null;
    if (second < 0 || second > 59) return null;

    const d = new Date(year, month, day, hour, minute, second, 0);

    // strict date validation (avoid overflow like 2025/02/31)
    if (
      d.getFullYear() !== year ||
      d.getMonth() !== month ||
      d.getDate() !== day ||
      d.getHours() !== hour ||
      d.getMinutes() !== minute ||
      d.getSeconds() !== second
    ) {
      return null;
    }

    return d;
  }

  // ----------------------------
  // Selection
  // ----------------------------
  selectDate(day) {
    const next = new Date(this.date.getFullYear(), this.date.getMonth(), day);

    if (this.options.setTime) {
      // Preserve current time-state
      this.applyTimeStateToDate(next);
    }

    // Respect min/max
    if (
      (this.minDate && next < this.stripTime(this.minDate)) ||
      (this.maxDate && next > this.stripTime(this.maxDate))
    ) {
      return;
    }

    this.selectedDate = next;
    this.inputElement.value = this.getFormattedDate(this.selectedDate);

    if (this.options.closeCalendarAtPick) {
      this.hideCalendar();
    }

    if (typeof this.options.onChange === "function") {
      this.options.onChange(this.getFormattedDate(this.selectedDate));
    }

    this.renderCalendar();
  }

  // ----------------------------
  // Formatting
  // ----------------------------
  getFormattedDate(dateOverride = null) {
    const dateToFormat = dateOverride || this.selectedDate || this.date;

    const year = dateToFormat.getFullYear();
    const month = String(dateToFormat.getMonth() + 1).padStart(2, "0");
    const day = String(dateToFormat.getDate()).padStart(2, "0");
    const hours = String(dateToFormat.getHours()).padStart(2, "0");
    const minutes = String(dateToFormat.getMinutes()).padStart(2, "0");
    const seconds = String(dateToFormat.getSeconds()).padStart(2, "0");

    return this.options.format
      .replace("YYYY", year)
      .replace("MM", month)
      .replace("DD", day)
      .replace("hh", hours)
      .replace("mm", minutes)
      .replace("ss", seconds);
  }

  // ----------------------------
  // External API
  // ----------------------------
  setDate(date) {
    const normalized = this.normalizeDate(date);
    if (!normalized) {
      console.error("Invalid Date");
      return;
    }

    const next = new Date(normalized);

    if (this.options.setTime) {
      // If incoming date includes non-midnight time, sync state from it
      if (
        next.getHours() !== 0 ||
        next.getMinutes() !== 0 ||
        next.getSeconds() !== 0
      ) {
        this.syncTimeStateFromDate(next);
      } else {
        // Otherwise apply current picker state
        this.applyTimeStateToDate(next);
      }
    }

    // Clamp by min/max (date-only constraints)
    if (this.minDate && this.stripTime(next) < this.stripTime(this.minDate)) {
      next.setTime(this.stripTime(this.minDate).getTime());
      if (this.options.setTime) this.applyTimeStateToDate(next);
    }
    if (this.maxDate && this.stripTime(next) > this.stripTime(this.maxDate)) {
      next.setTime(this.stripTime(this.maxDate).getTime());
      if (this.options.setTime) this.applyTimeStateToDate(next);
    }

    this.date = new Date(next);
    this.selectedDate = new Date(next);
    this.inputElement.value = this.getFormattedDate(this.selectedDate);
    this.renderCalendar();

    if (typeof this.options.onChange === "function") {
      this.options.onChange(this.getFormattedDate(this.selectedDate));
    }
  }

  getDate() {
    return this.selectedDate || this.date;
  }

  // ----------------------------
  // Normalization helpers
  // ----------------------------
  normalizeDate(value) {
    if (!value) return null;

    if (value instanceof Date && !isNaN(value.getTime())) {
      return value;
    }

    if (typeof value === "string") {
      // ✅ 1) parse exacto por formato (incluye hora/min/seg si existen)
      const byFormat = this.parseByFormat(value, this.options.format);
      if (byFormat) return byFormat;

      // ✅ 2) fallback: parse por patrones legacy (solo fecha)
      const parsedDateOnly = this.parseDate(value);
      if (parsedDateOnly) return parsedDateOnly;

      // ✅ 3) fallback final: Date nativo (ojo con strings con /)
      const native = new Date(value);
      if (!isNaN(native.getTime())) return native;
    }

    console.error("Invalid date value:", value);
    return null;
  }

  normalizeMinutesInterval(v) {
    const n = Number(v);
    if (!Number.isFinite(n)) return 1;
    const int = Math.floor(n);
    if (int < 1) return 1;
    if (int > 59) return 59;
    return int;
  }

  stripTime(d) {
    const x = new Date(d);
    x.setHours(0, 0, 0, 0);
    return x;
  }

  // ----------------------------
  // Time helpers (FIXED)
  // ----------------------------
  to12HourParts(date) {
    const h24 = date.getHours();
    const minutes = date.getMinutes();
    const ampm = h24 >= 12 ? "PM" : "AM";
    let h12 = h24 % 12;
    if (h12 === 0) h12 = 12;

    return {
      hours: String(h12).padStart(2, "0"),
      minutes: String(minutes).padStart(2, "0"),
      ampm,
    };
  }

  to24Hour(hours12, ampm) {
    const h = Number(hours12);
    if (!Number.isFinite(h) || h < 1 || h > 12) return 0;

    if (ampm === "AM") return h === 12 ? 0 : h; // 12 AM -> 0
    return h === 12 ? 12 : h + 12; // 12 PM -> 12
  }

  stepMinute(currentMinute, delta) {
    const m = Number(currentMinute);
    const safe = Number.isFinite(m) ? m : 0;
    return (safe + delta + 600) % 60;
  }

  syncTimeStateFromDate(date) {
    const parts = this.to12HourParts(date);
    this.selectedHours = parts.hours;
    this.selectedMinutes = parts.minutes;
    this.selectedTimeAmPm = parts.ampm;
  }

  applyTimeStateToDate(date) {
    const h12 = Number(this.selectedHours);
    const m = Number(this.selectedMinutes);

    const h24 = this.to24Hour(h12, this.selectedTimeAmPm);
    const mm = Number.isFinite(m) ? Math.max(0, Math.min(59, m)) : 0;

    date.setHours(h24, mm, 0, 0);
    return date;
  }

  // ----------------------------
  // Holiday helpers (kept)
  // ----------------------------
  isFloralDay(month, day) {
    return ght_fr_global_var_floralDays.some(
      (floralDay) => floralDay.month === month && floralDay.day === day,
    );
  }

  isColombianHoliday(month, day) {
    return ght_fr_global_var_colombianHoliDays.some(
      (holiday) => holiday.month === month && holiday.day === day,
    );
  }

  isEcuatorianHoliday(month, day) {
    return ght_fr_global_var_ecuatorianHolidays.some(
      (holiday) => holiday.month === month && holiday.day === day,
    );
  }

  isUSAHoliday(month, day) {
    return ght_fr_global_var_USAHolidays.some(
      (holiday) => holiday.month === month && holiday.day === day,
    );
  }
}

// ----------------------------
// Week number helper (kept)
// ----------------------------
function ght_fr_global_fx_getWeekNumber(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 4 - (d.getDay() || 7));
  const yearStart = new Date(d.getFullYear(), 0, 1);
  return Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
}

// ----------------------------
// Globals (kept from your file)
// ----------------------------
const ght_fr_global_var_floralDays = [
  { month: 0, day: 1, name: "New Year's Day" },
  { month: 0, day: 29, name: "Chinese New Year" },
  { month: 1, day: 14, name: "Valentine's Day" },
  { month: 2, day: 17, name: "ST. Patricks Day" },
  { month: 3, day: 20, name: "Easter Day" },
  { month: 3, day: 23, name: "Administrative Day" },
  { month: 4, day: 11, name: "Mother's Day" },
  { month: 5, day: 14, name: "Flag Day" },
  { month: 5, day: 15, name: "Father's Day" },
  { month: 8, day: 7, name: "Grandparent's Day" },
  { month: 8, day: 7, name: "Rosh Hashanah Begins" },
  { month: 9, day: 1, name: "Yom Kippur Begins" },
  { month: 9, day: 18, name: "Sweetest Day" },
  { month: 9, day: 31, name: "Halloween" },
  { month: 10, day: 27, name: "Thanksgiving Day" },
  { month: 11, day: 25, name: "Christmas Day" },
];

const ght_fr_global_var_colombianHoliDays = [
  { month: 0, day: 1, name: "Año Nuevo" },
  { month: 0, day: 6, name: "Reyes Magos" },
  { month: 2, day: 24, name: "Día de San José" },
  { month: 3, day: 13, name: "Domingo de Ramos" },
  { month: 3, day: 17, name: "Jueves Santo" },
  { month: 3, day: 17, name: "Viernes Santo" },
  { month: 3, day: 20, name: "Pascua" },
  { month: 4, day: 1, name: "Día del Trabajo" },
  { month: 5, day: 2, name: "Ascención de Jesús" },
  { month: 5, day: 23, name: "Corpus Christi" },
  { month: 5, day: 30, name: "Sagrado Corazón" },
  { month: 6, day: 20, name: "Día de la Independencia" },
  { month: 7, day: 7, name: "Batalla de Boyacá" },
  { month: 7, day: 18, name: "Asunción de la Virgen" },
  { month: 9, day: 13, name: "Día de la Raza" },
  { month: 10, day: 3, name: "Día de los Santos" },
  { month: 10, day: 17, name: "Independencia de Cartagena" },
  { month: 11, day: 8, name: "Inmaculada Concepción" },
  { month: 11, day: 25, name: "Navidad" },
];

const ght_fr_global_var_ecuatorianHolidays = [
  { month: 0, day: 1, name: "Año Nuevo" },
  { month: 2, day: 3, name: "Carnaval" },
  { month: 2, day: 4, name: "Carnaval" },
  { month: 3, day: 17, name: "Viernes Santo" },
  { month: 4, day: 2, name: "Día del Trabajo" },
  { month: 4, day: 24, name: "Batalla de Pichincha" },
  { month: 7, day: 11, name: "Gritp de Independencia" },
  { month: 9, day: 10, name: "Independencia de Guayaquil" },
  { month: 10, day: 3, name: "Independencia de Cuenca" },
  { month: 10, day: 4, name: "Día de los Difuntos" },
  { month: 11, day: 25, name: "Navidad" },
];

const ght_fr_global_var_USAHolidays = [
  { month: 0, day: 1, name: "New Year's Day" },
  { month: 0, day: 20, name: "Martin Luther King Jr. Day" },
  { month: 1, day: 17, name: "Presidents' Day" },
  { month: 4, day: 25, name: "Memorial Day" },
  { month: 6, day: 4, name: "Independence Day" },
  { month: 8, day: 7, name: "Labor Day" },
  { month: 9, day: 11, name: "Columbus Day" },
  { month: 10, day: 11, name: "Veterans Day" },
  { month: 10, day: 25, name: "Thanksgiving Day" },
  { month: 11, day: 25, name: "Christmas Day" },
];

const ght_fr_global_var_valid_comamnds = [
  "today",
  "tomorrow",
  "next monday",
  "next tuesday",
  "next wednesday",
  "next thursday",
  "next friday",
  "next saturday",
  "next sunday",
  "next week",
  "next month",
  "next year",
];
