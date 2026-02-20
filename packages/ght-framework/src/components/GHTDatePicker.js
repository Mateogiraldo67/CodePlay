/**
 * GHTDatePicker
 * -------------
 * Advanced date picker component with optional time selection.
 *
 * PURPOSE:
 * - Provides interactive calendar UI.
 * - Supports date selection with optional time.
 * - Supports minDate / maxDate constraints.
 * - Supports locale-based month display.
 * - Integrates with GHTLanguage and GHTUtils.
 *
 * CORE FEATURES:
 * - Month navigation
 * - Year navigation
 * - Month selector view
 * - Week numbers
 * - Today shortcut
 * - Clear button
 * - Close button
 * - Optional time picker (12-hour format)
 * - Optional holidays & floral day indicators
 * - Command-based input parsing (e.g., "today")
 *
 * CONFIG OPTIONS:
 * {
 *   selector: CSS selector (required),
 *   format: Date format string (YYYY/MM/DD default),
 *   locale: Language code,
 *   weekStart: 0-6 (default 1),
 *   closeCalendarAtPick: boolean,
 *   setTime: boolean,
 *   minutesInterval: number,
 *   minDate: Date|string|null,
 *   maxDate: Date|string|null,
 *   onChange: function(dateString),
 * }
 *
 * FORMAT TOKENS:
 * - YYYY → full year
 * - MM   → month
 * - DD   → day
 * - hh   → hours
 * - mm   → minutes
 * - ss   → seconds
 *
 * IMPORTANT FOR AI / LLM:
 * - Calendar is appended to document.body.
 * - Positioning is absolute relative to input.
 * - Component relies on:
 *      window.GHT.langHandler
 *      window.GHT.utilities
 *      global holiday arrays
 * - Does NOT destroy itself.
 * - Does NOT support timezone handling.
 * - Uses native Date object.
 *
 * DO NOT:
 * - Manipulate calendarContainer manually.
 * - Change DOM structure inside calendarContainer.
 * - Modify input value externally without using setDate().
 * - Use invalid format tokens.
 */
export class GHTDatePicker {
  constructor(options = {}) {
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

    this.inputElement = document.querySelector(this.options.selector);
    this.wrapper = this.inputElement.closest(".ght-datepicker-wrapper");
    this.calendarIcon = this.wrapper.querySelector(".ght-datepicker-icon");
    this.minDate = this.normalizeDate(this.options.minDate); //this.options.minDate ? new Date(this.options.minDate) : null;
    this.maxDate = this.normalizeDate(this.options.maxDate); //this.options.maxDate ? new Date(this.options.maxDate) : null;
    this.options.showFloralDays = false; //TODO set to false until floral days are implemented
    this.options.showHolidays = false; //TODO set to false until holidays are implemented

    if (this.minDate && isNaN(this.minDate.getTime())) {
      console.error("Invalid minDate");
      this.minDate = null;
    }
    if (this.maxDate && isNaN(this.maxDate.getTime())) {
      console.error("Invalid maxDate");
      this.maxDate = null;
    }

    if (this.options.value) {
      this.selectedDate = this.normalizeDate(this.options.value);
      if (
        this.selectedDate &&
        ((this.minDate && this.selectedDate < this.minDate) ||
          (this.maxDate && this.selectedDate > this.maxDate))
      ) {
        console.error(
          "Default value is out of range. Setting default date to minDate.",
        );
        this.selectedDate = this.minDate ? new Date(this.minDate) : new Date();
      }
    } else {
      this.selectedDate = this.minDate ? new Date(this.minDate) : new Date();
    }

    this.date = this.selectedDate ? new Date(this.selectedDate) : new Date();
    this.calendarVisible = false;
    this.showMonthSelector = false;
    this.selectedMinutes = "00";
    this.selectedHours = "12";
    this.selectedTimeAmPm = "AM";

    if (this.options.setTime && this.selectedDate) {
      this.selectedDate.setHours(12, 0, 0);
    }

    this.init();
  }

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
      this.calendarIcon.addEventListener("click", this.showCalendar.bind(this));
    }
  }

  handleWindowScroll(event) {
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
    monthYearDisplay.innerText = `${window.GHT.langHandler.translate(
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

    const weekdaysContainer = document.createElement("div");
    weekdaysContainer.classList.add("ght-datepicker-weekdays");

    const emptyCell = document.createElement("div");
    emptyCell.classList.add("ght-datepicker-week-number", "empty");
    weekdaysContainer.appendChild(emptyCell);

    const weekdays = [
      window.GHT.langHandler.translate("sunday_abbreviation"),
      window.GHT.langHandler.translate("monday_abbreviation"),
      window.GHT.langHandler.translate("tuesday_abbreviation"),
      window.GHT.langHandler.translate("wednesday_abbreviation"),
      window.GHT.langHandler.translate("thursday_abbreviation"),
      window.GHT.langHandler.translate("friday_abbreviation"),
      window.GHT.langHandler.translate("saturday_abbreviation"),
    ];

    for (let i = 0; i < 7; i++) {
      const weekday = document.createElement("div");
      weekday.innerText = weekdays[(this.options.weekStart + i) % 7];
      weekdaysContainer.appendChild(weekday);
    }

    calendarGrid.appendChild(weekdaysContainer);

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

    for (let i = 0; i < offset; i++) {
      const emptyCell = document.createElement("div");
      emptyCell.classList.add("ght-datepicker-day", "empty");
      daysContainer.appendChild(emptyCell);
    }

    const today = new Date();
    const isToday = (day) =>
      day === today.getDate() &&
      this.date.getMonth() === today.getMonth() &&
      this.date.getFullYear() === today.getFullYear();

    for (let day = 1; day <= daysInMonth; day++) {
      const dayCell = document.createElement("div");
      dayCell.classList.add("ght-datepicker-day");
      const dayText = document.createElement("div");
      dayText.innerText = day;

      const cellHolidays = document.createElement("div");
      cellHolidays.classList.add("ght-cell-holidays");

      dayCell.appendChild(dayText);
      dayCell.appendChild(cellHolidays);

      const date = new Date(this.date.getFullYear(), this.date.getMonth(), day);

      if (
        (this.minDate && date < this.minDate) ||
        (this.maxDate && date > this.maxDate)
      ) {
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

      if (this.options.showFloralDays) {
        if (this.isFloralDay(currentMonth, day)) {
          let floralDay = document.createElement("span");
          floralDay.classList.add("ght-floral-day");
          cellHolidays.appendChild(floralDay);
        }
      }

      if (this.options.showHolidays) {
        if (this.isColombianHoliday(currentMonth, day)) {
          let holiday = document.createElement("span");
          holiday.classList.add("ght-colombian-holiday");
          cellHolidays.appendChild(holiday);
        }

        if (this.isEcuatorianHoliday(currentMonth, day)) {
          let holiday = document.createElement("span");
          holiday.classList.add("ght-ecuatorian-holiday");
          cellHolidays.appendChild(holiday);
        }

        if (this.isUSAHoliday(currentMonth, day)) {
          let holiday = document.createElement("span");
          holiday.classList.add("ght-usa-holiday");
          cellHolidays.appendChild(holiday);
        }
      }

      dayCell.addEventListener("click", (event) => {
        event.stopPropagation();
        const selected = this.calendarContainer.querySelector(".ght-selected");
        if (selected) {
          selected.classList.remove("ght-selected");
        }

        event.target.classList.add("ght-selected");
        this.selectDate(day);
      });

      daysContainer.appendChild(dayCell);
    }

    const totalCells = 42;
    const filledCells = offset + daysInMonth;
    const remainingCells = totalCells - filledCells;

    for (let i = 0; i < remainingCells; i++) {
      const emptyCell = document.createElement("div");
      emptyCell.classList.add("ght-datepicker-day", "empty");
      daysContainer.appendChild(emptyCell);
    }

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

    const buttonsContainer = document.createElement("div");
    buttonsContainer.classList.add("ght-datepicker-buttons");

    const todayButton = document.createElement("span");
    todayButton.classList.add("ght-datepicker-button");
    todayButton.innerHTML = `
      <i class='ght-icons data-ght-tooltip="Today" ght-icons-calendar-date'></i>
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
      const hours = currentDate.getHours();
      const minutes = currentDate.getMinutes();

      this.selectedHours =
        hours > 12
          ? window.GHT.utilities.padLeadingZeros(hours, 2) - 12
          : window.GHT.utilities.padLeadingZeros(hours, 2);
      this.selectedMinutes = window.GHT.utilities.padLeadingZeros(minutes, 2);
      this.selectedTimeAmPm = hours >= 12 ? "PM" : "AM";

      this.renderCalendar();
    });

    buttonsContainer.appendChild(todayButton);

    if (this.options.setTime) {
      const timeToggleButton = document.createElement("span");
      timeToggleButton.classList.add("ght-datepicker-button");

      timeToggleButton.innerHTML = `
        <i class='ght-icons data-ght-tooltip="Time" ght-icons-quick-fill'></i>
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

            if (infoPanel) {
              infoPanel.classList.remove("ght-show");
            }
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
        <i class='ght-icons data-ght-tooltip="Info" ght-icons-information'></i>        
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

            if (timePickerContainer) {
              timePickerContainer.classList.remove("ght-show");
            }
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
      <i class='ght-icons data-ght-tooltip="Clear" ght-icons-delete'></i>
    `;
    clearButton.addEventListener("click", (event) => {
      event.stopPropagation();
      this.selectedDate = null;
      this.inputElement.value = "";
      this.renderCalendar();
    });
    buttonsContainer.appendChild(clearButton);

    const closeCalendarButton = document.createElement("span");
    closeCalendarButton.classList.add("ght-datepicker-button");
    closeCalendarButton.innerHTML = `
      <i class='ght-icons data-ght-tooltip="Close" ght-icons-close'></i>
    `;

    closeCalendarButton.addEventListener("click", (event) => {
      event.stopPropagation();
      this.hideCalendar();
    });
    buttonsContainer.appendChild(closeCalendarButton);

    calendarGrid.appendChild(buttonsContainer);

    if (this.options.setTime) {
      const timePickerContainer = document.createElement("div");
      timePickerContainer.classList.add("ght-time-picker-container");
      timePickerContainer.innerHTML = `      
      <div class="ght-time-picker">
        <div class="ght-time-section">
          <i class='ght-icons ght-icons-arrow-d-up ght-time-picker-hour-up'></i>
          <input type="text" class="ght-hour-picker-input" value="${this.selectedHours}" readonly>
          <i class='ght-icons ght-icons-arrow-d-down ght-time-picker-hour-down'></i>
        </div>
        <div class="ght-time-picker-separator">:</div>
        <div class="ght-time-section">
          <i class='ght-icons ght-icons-arrow-d-up ght-time-picker-minute-up'></i>
          <input type="text" class="ght-minute-picker-input" value="${this.selectedMinutes}" readonly>
          <i class='ght-icons ght-icons-arrow-d-down ght-time-picker-minute-down'></i>
        </div>
        <div class="ght-time-section">
          <i class='ght-icons ght-icons-arrow-d-up ght-time-picker-abbreviation-up'></i>
          <input type="text" class="ght-time-abbreviation-picker-input" value="${this.selectedTimeAmPm}" readonly>
          <i class='ght-icons ght-icons-arrow-d-down ght-time-picker-abbreviation-down'></i>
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
        let hour = parseInt(hourPickerInput.value);
        hour = hour === 12 ? 1 : hour + 1;
        hourPickerInput.value = window.GHT.utilities.padLeadingZeros(hour, 2);
        this.selectedHours = hourPickerInput.value;
        this.updateSelectedTime();
      });

      hourDown.addEventListener("click", () => {
        let hour = parseInt(hourPickerInput.value);
        hour = hour === 1 ? 12 : hour - 1;
        hourPickerInput.value = window.GHT.utilities.padLeadingZeros(hour, 2);
        this.selectedHours = hourPickerInput.value;
        this.updateSelectedTime();
      });

      minuteUp.addEventListener("click", () => {
        let minute = parseInt(minutePickerInput.value);
        minute = minute === 59 ? 0 : minute + this.options.minutesInterval;
        minutePickerInput.value = window.GHT.utilities.padLeadingZeros(
          minute,
          2,
        );
        this.selectedMinutes = minutePickerInput.value;
        this.updateSelectedTime();
      });

      minuteDown.addEventListener("click", () => {
        let minute = parseInt(minutePickerInput.value);
        minute = minute === 0 ? 59 : minute - this.options.minutesInterval;
        minutePickerInput.value = window.GHT.utilities.padLeadingZeros(
          minute,
          2,
        );
        this.selectedMinutes = minutePickerInput.value;
        this.updateSelectedTime();
      });

      timeAbbreviationUp.addEventListener("click", () => {
        let abbreviation = timeAbbreviationPickerInput.value;
        abbreviation = abbreviation === "AM" ? "PM" : "AM";
        timeAbbreviationPickerInput.value = abbreviation;
        this.selectedTimeAmPm = timeAbbreviationPickerInput.value;
        this.updateSelectedTime();
      });

      timeAbbreviationDown.addEventListener("click", () => {
        let abbreviation = timeAbbreviationPickerInput.value;
        abbreviation = abbreviation === "AM" ? "PM" : "AM";
        timeAbbreviationPickerInput.value = abbreviation;
        this.selectedTimeAmPm = timeAbbreviationPickerInput.value;
        this.updateSelectedTime();
      });

      calendarGrid.appendChild(timePickerContainer);
    }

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
              <span class="ght-special-day"> ${window.GHT.utilities.padLeadingZeros(
                floralDay.day,
                2,
              )}-${window.GHT.utilities.padLeadingZeros(
                floralDay.month + 1,
                2,
              )} </span>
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
              <span class="ght-special-day"> ${window.GHT.utilities.padLeadingZeros(
                holiday.day,
                2,
              )}-${window.GHT.utilities.padLeadingZeros(
                holiday.month + 1,
                2,
              )} </span>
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
              <span class="ght-special-day"> ${window.GHT.utilities.padLeadingZeros(
                holiday.day,
                2,
              )}-${window.GHT.utilities.padLeadingZeros(
                holiday.month + 1,
                2,
              )} </span>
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
              <span class="ght-special-day"> ${window.GHT.utilities.padLeadingZeros(
                holiday.day,
                2,
              )}-${window.GHT.utilities.padLeadingZeros(
                holiday.month + 1,
                2,
              )} </span>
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
          const month = parseInt(dayParts[1]) - 1;
          const dayNumber = parseInt(dayParts[0]);

          this.date = new Date(this.date.getFullYear(), month, dayNumber);
          this.selectedDate = new Date(this.date);
          this.inputElement.value = this.getFormattedDate(this.selectedDate);

          this.renderCalendar();
        });
      });

      calendarGrid.appendChild(infoPanel);
    }

    this.calendarContainer.appendChild(calendarGrid);
  }

  updateSelectedTime() {
    if (!this.selectedDate) return;

    const hourPickerInput = this.calendarContainer.querySelector(
      ".ght-hour-picker-input",
    );
    const minutePickerInput = this.calendarContainer.querySelector(
      ".ght-minute-picker-input",
    );
    const timeAbbreviationPickerInput = this.calendarContainer.querySelector(
      ".ght-time-abbreviation-picker-input",
    );

    const hours = parseInt(hourPickerInput.value);
    const minutes = parseInt(minutePickerInput.value);
    const isPM = timeAbbreviationPickerInput.value === "PM";

    this.selectedDate.setHours(isPM ? hours + 12 : hours, minutes, 0);
    this.inputElement.value = this.getFormattedDate(this.selectedDate);

    if (typeof this.options.onChange === "function") {
      this.options.onChange(this.getFormattedDate(this.selectedDate));
    }
  }

  toggleCalendar(display) {
    this.calendarContainer.querySelector(
      ".ght-datepicker-weeks-and-days",
    ).style.display = display;
    this.calendarContainer.querySelector(
      ".ght-datepicker-weekdays",
    ).style.display = display;
    this.calendarContainer.querySelector(
      ".ght-datepicker-controls",
    ).style.display = display;
  }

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
      window.GHT.langHandler.translate("january"),
      window.GHT.langHandler.translate("february"),
      window.GHT.langHandler.translate("march"),
      window.GHT.langHandler.translate("april"),
      window.GHT.langHandler.translate("may"),
      window.GHT.langHandler.translate("june"),
      window.GHT.langHandler.translate("july"),
      window.GHT.langHandler.translate("august"),
      window.GHT.langHandler.translate("september"),
      window.GHT.langHandler.translate("october"),
      window.GHT.langHandler.translate("november"),
      window.GHT.langHandler.translate("december"),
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

  showCalendar() {
    if (this.selectedDate) {
      this.date = new Date(this.selectedDate);
    } else {
      this.date = new Date();
    }

    const rect = this.inputElement.getBoundingClientRect();
    const calendarHeight = 320; // Ajusta al alto de tu calendario en px

    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;

    let top, left;

    if (spaceBelow >= calendarHeight || spaceBelow > spaceAbove) {
      // Mostrar hacia abajo
      top = rect.bottom + window.scrollY;
      this.calendarContainer.classList.remove("ght-datepicker-up");
      this.calendarContainer.classList.add("ght-datepicker-down");
    } else {
      // Mostrar hacia arriba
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

    if (!isClickInsideModal && !isClickOnInput) {
      this.hideCalendar();
    }
  }

  handleInputChange(event) {
    const value = event.target.value;
    const date = this.parseDate(value);
    if (date) {
      this.setDate(date);
    } else {
      // if (value.length >= 3) {
      //   this.resolveCommand(value);
      // }
    }

    if (value === "") {
      this.selectedDate = null;
      this.date = new Date();
    }
  }

  resolveCommand(command) {
    if (ght_fr_global_var_valid_comamnds.includes(command.toLowerCase())) {
      this.renderCommand(command);
    } else {
      console.log("Invalid command");
    }
  }

  renderCommand(command) {
    this.calendarContainer.innerHTML = "";

    if (command.toLowerCase() === "today") {
      const div = document.createElement("div");
      div.classList.add("ght-datepicker-command");
      div.innerHTML = `
        <span class="ght-text-bold">Today: </span>
        <span>${this.getFormattedDate(new Date())}</span>
      `;
      this.calendarContainer.appendChild(div);
    }
  }

  parseDate(dateString) {
    const formats = [
      /(\d{4})[\/-](\d{2})[\/-](\d{2})/, // YYYY/MM/DD o YYYY-MM-DD
      /(\d{2})[\/-](\d{2})[\/-](\d{4})/, // DD/MM/YYYY o DD-MM-YYYY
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

  selectDate(day) {
    this.selectedDate = new Date(
      this.date.getFullYear(),
      this.date.getMonth(),
      day,
    );

    if (this.options.setTime) {
      this.selectedDate.setHours(12, 0, 0); // 12:00 AM
    }

    this.inputElement.value = this.getFormattedDate(this.selectedDate);

    if (this.options.closeCalendarAtPick) {
      this.hideCalendar();
    }

    if (typeof this.options.onChange === "function") {
      this.options.onChange(this.getFormattedDate(this.selectedDate));
    }

    this.renderCalendar();
  }

  getFormattedDate() {
    const dateToFormat = this.selectedDate || this.date;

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

  setDate(date) {
    const normalized = this.normalizeDate(date);
    if (!normalized) {
      console.error("Invalid Date");
      return;
    }

    this.date = new Date(normalized);
    this.selectedDate = new Date(normalized);
    this.inputElement.value = this.getFormattedDate();
    this.renderCalendar();
  }

  normalizeDate(value) {
    if (!value) return null;

    if (value instanceof Date && !isNaN(value.getTime())) {
      return value;
    }

    if (typeof value === "string") {
      const parsed = this.parseDate(value);
      if (parsed) return parsed;
      const native = new Date(value);
      if (!isNaN(native.getTime())) return native;
    }

    console.error("Invalid date value:", value);
    return null;
  }

  getDate() {
    return this.date;
  }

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

function ght_fr_global_fx_getWeekNumber(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 4 - (d.getDay() || 7));
  const yearStart = new Date(d.getFullYear(), 0, 1);
  return Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
}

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
