import "@ghtcorp/ght-framework/ght-framework.css";
import {
  initGHTFramework,
  GHTAutoComplete,
  GHTPanel,
  GHTDateTimePicker,
  GHTAlert,
  GHTThemes,
} from "@ghtcorp/ght-framework";

let ghtAlert = new GHTAlert();

document.addEventListener("DOMContentLoaded", () => {
  initGHTFramework({ tooltip: true, language: "en", tabs: true });

  const dateTimePicker = new GHTDateTimePicker({
    selector: "#ghtDatePicker1",
    format: "YYYY/MM/DD hh:mm",
    weekStart: 1,
    closeCalendarAtPick: false,
    value: "2025/03/10 12:20",
    setTime: true,
    showFloralDays: true,
    showHolidays: true,
    minutesInterval: 1,
    minDate: null,
    maxDate: null,
    onChange: (date) => console.log("Selected date:", date),
  });

  const ghtThemes = new GHTThemes({
    themes: ["ght-theme-dark", "ght-theme-light"],
    defaultTheme: "ght-theme-dark",
    toggleSelector: ".ght-theme-toggle",
    persist: true,
    replicate: false,
    onThemeChange: (theme) => {
      console.log("Theme changed:", theme);
    },
  });

  document.getElementById("btnAlert").addEventListener("click", () => {
    ghtAlert.show({
      title: "Are you sure?",
      text: "lore ipsum dolor sit amet consectetur",
      icon: "success",
      iconColor: "#3d8b40",
      closeBtn: true,
      confirmBtn: true,
      cancelBtn: true,
      confirmBtnText: "Yes",
      cancelBtnText: "Cancel",
      clickOutside: true,
      keyboard: true,
      onConfirm: () => {
        ghtAlert.show({ title: "success", text: "lore ipsum dolor" });
      },
      onCancel: () => {
        console.log("Canceled");
      },
    });
  });
});
