import "@ghtcorp/ght-framework/ght-framework.css";
import {
  initGHTFramework,
  GHTAutoComplete,
  GHTPanel,
  GHTDateTimePicker,
  GHTAlert,
  GHTThemes,
  GHTFeedback,
  GHTHotkeys,
  GHTLoader,
} from "@ghtcorp/ght-framework";

let ghtAlert = new GHTAlert();

document.addEventListener("DOMContentLoaded", () => {
  initGHTFramework({
    language: "en",
  });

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

  const autoComplete1 = new GHTAutoComplete({
    selector: "#autoComplete1", //id or class of the input
    placeholder: "Search", //placeholder of the input
    items: [
      { id: 0, name: "Apple" },
      { id: 1, name: "Banana" },
      { id: 2, name: "Cherry" },
      { id: 3, name: "Date" },
      { id: 4, name: "Elderberry" },
      { id: 5, name: "Fig" },
      { id: 6, name: "Grape" },
      { id: 7, name: "Honeydew" },
      { id: 8, name: "Jackfruit" },
      { id: 9, name: "Kiwi" },
      { id: 10, name: "Lemon" },
      { id: 11, name: "Mango" },
      { id: 12, name: "Nectarine" },
      { id: 13, name: "Orange" },
      { id: 14, name: "Papaya" },
      { id: 15, name: "Quince" },
      { id: 16, name: "Raspberry" },
    ], //items to search
    maxLength: 3, //minimum characters to start the search
    mode: "static", //search mode: static or dynamic
    searchMode: "startsWith", //search mode: startsWith or contains
    useCache: false, //use cache
    displayField: "name", //field to display
    template: ``, //custom template
    customUrl: "", //custom url to get the items in dynamic mode
    onSelect: (selectedOption) => {
      console.log("Selected item:", selectedOption);
    }, //callback when an item is selected
    onClear: () => {
      console.log("Autocomplete cleared");
    }, //callback when the autocomplete is cleared by icon or input change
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

  const ghtFeedback = new GHTFeedback({
    onSubmited: async (data) => {
      let userInfo = await fetch("https://ipapi.co/json/");
      userInfo = await userInfo.json();

      let feedback = {
        userName: "spelaez",
        companyCode: "TEST",
        identityId: null,
        feedback: data.text,
        type: data.type,
        files: data.images,
        page: "Test Page",
        companyCountry: "US",
        version: "v2.0.0",
        userInfo: JSON.stringify({
          city: userInfo.city,
          ip: userInfo.ip,
          country: userInfo.country_name,
          navigator: navigator.userAgent,
          SO: navigator.platform,
        }),
      };

      fetch("http://localhost:7007/api/user/SaveUserFeedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(feedback),
      })
        .then((response) => {
          if (response.ok) {
            ghtFeedback.clearPanel(data.type);

            ghtToast.showToast({
              type: "success",
              message: "Feedback submitted successfully",
              position: "ght-top-right",
              duration: 3000,
            });
          } else {
            ghtToast.showToast({
              type: "error",
              message: "Error submitting feedback",
              position: "ght-top-right",
              duration: 3000,
            });
          }
        })
        .catch((error) => {
          console.error("Error submitting feedback:", error);
        });
    },
  });

  const ghtHotkeys = new GHTHotkeys({
    hotKeyModalTitle: "Keyboard Shortcuts", // Title of the modal
    modalShortcut: "shift+?", //Default Hotkey to show/hide the modal
    modalShortcutDescription: "Show/Hide hotkeys modal", // Description of the default hotkey
    toggleFeedbackShortCut: "shift+/", //Default Hotkey to toggle the feedback
  });

  const ghtLoader = new GHTLoader({
    text: "Loading...", //text to show
    type: "customIcon", //Type of loader, can be: spinner, customIcon
    icon: "save", //Icon to show with customIcon type (ght-icons list)
    mode: "simple", //Mode of the loader, can be: simple, smart, in smart mode all the page requests will be intercep to show the loader.
  });

  ghtLoader.show();
});
