// GHT_Framework — Sales Report Page Logic

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Multi-Select Components

  // Account Manager Multi-Select
  const accountManagerSelect = new GHTMultiSelect({
    selector: "#accountManagerSelect",
    placeholder: "Select Account Managers",
    placeholderSelectAll: "Multiple Selected",
    items: [
      { value: "alex", text: "Alex" },
      { value: "andres", text: "Andres Varela - 1" },
      { value: "jennifer", text: "Jennifer Morris" },
      { value: "marlon", text: "Marlon Pottinger" },
      { value: "diego", text: "Diego Castaneda" },
      { value: "richard", text: "Richard Perdomo" },
      { value: "julie", text: "Julie Gracia" },
    ],
    itemValueProp: "value",
    itemTextProp: "text",
    filter: true,
    selectAll: true,
    selectAllText: "Select all",
    optionsTooltip: true,
    onChange: (selectedItems) => {
      console.log("Account Managers selected:", selectedItems);
    },
  });

  // Products Multi-Select
  const productsSelect = new GHTMultiSelect({
    selector: "#productsSelect",
    placeholder: "Select Products",
    placeholderSelectAll: "Multiple Selected",
    items: [
      { value: "mixed_bouquet", text: "Mixed Bouquet" },
      { value: "rose_bouquet", text: "Rose Bouquet" },
      { value: "arrangement", text: "Arrangement" },
      { value: "consumer_bunch", text: "Consumer Bunch" },
      { value: "bulk", text: "Bulk" },
    ],
    itemValueProp: "value",
    itemTextProp: "text",
    filter: true,
    selectAll: true,
    selectAllText: "Select all",
    optionsTooltip: true,
    onChange: (selectedItems) => {
      console.log("Products selected:", selectedItems);
    },
  });

  // Columns Multi-Select
  const columnsSelect = new GHTMultiSelect({
    selector: "#columnsSelect",
    placeholder: "Select Columns",
    placeholderSelectAll: "Multiple Selected",
    items: [
      { value: "order_id", text: "Order Id" },
      { value: "order_ref", text: "Order Ref." },
      { value: "item", text: "Item" },
      { value: "flex", text: "Flex" },
      { value: "customer", text: "Customer" },
      { value: "account_number", text: "Account Number" },
      { value: "carrier", text: "Carrier" },
    ],
    itemValueProp: "value",
    itemTextProp: "text",
    filter: true,
    selectAll: true,
    selectAllText: "Select all",
    optionsTooltip: true,
    onChange: (selectedItems) => {
      console.log("Columns selected:", selectedItems);
    },
  });

  // Handle Refresh button click
  const refreshBtn = document
    .querySelector(".ght-btn .ght-icons-refresh")
    .closest(".ght-btn");
  if (refreshBtn) {
    refreshBtn.addEventListener("click", () => {
      console.log("Refreshing sales report data...");
      // Refresh functionality
      refreshReport();
    });
  }

  // Handle filter changes
  document.getElementById("customerGroup").addEventListener("change", (e) => {
    console.log("Customer Group changed:", e.target.value);
  });

  document.getElementById("orderType").addEventListener("change", (e) => {
    console.log("Order Type changed:", e.target.value);
  });

  document.getElementById("dateType").addEventListener("change", (e) => {
    console.log("Date Type changed:", e.target.value);
  });

  document.getElementById("fromDate").addEventListener("change", (e) => {
    console.log("From Date changed:", e.target.value);
  });

  document.getElementById("toDate").addEventListener("change", (e) => {
    console.log("To Date changed:", e.target.value);
  });

  document.getElementById("grower").addEventListener("change", (e) => {
    console.log("Grower changed:", e.target.value);
  });

  document.getElementById("approvalStatus").addEventListener("change", (e) => {
    console.log("Approval Status changed:", e.target.value);
  });

  // Handle edit icon clicks in table
  document.querySelectorAll(".ght-icons-edit").forEach((editIcon) => {
    editIcon.addEventListener("click", (e) => {
      const row = e.target.closest("tr");
      const salesNumber = row.querySelector("td:first-child").textContent;
      console.log("Edit clicked for sales #:", salesNumber);
      // Edit functionality would be implemented here
    });
  });

  // Refresh report function
  function refreshReport() {
    // Collect all filter values
    const filters = {
      customerGroup: document.getElementById("customerGroup").value,
      accountManagers: accountManagerSelect.getSelectedItems(),
      products: productsSelect.getSelectedItems(),
      columns: columnsSelect.getSelectedItems(),
      orderType: document.getElementById("orderType").value,
      dateType: document.getElementById("dateType").value,
      fromDate: document.getElementById("fromDate").value,
      toDate: document.getElementById("toDate").value,
      grower: document.getElementById("grower").value,
      approvalStatus: document.getElementById("approvalStatus").value,
    };

    console.log("Refreshing with filters:", filters);

    // Here you would typically make an API call to refresh the data
    // For now, we'll just show a console message
    console.log("Data refreshed successfully");
  }
});
