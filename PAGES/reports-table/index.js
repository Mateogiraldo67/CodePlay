document.addEventListener("DOMContentLoaded", () => {

  // Initialize DatePicker for Date From
  const dateFromPicker = new GHTDatePicker({
    selector: "#dateFromPicker",
    format: "MM/DD/YYYY",
    weekStart: 1,
    closeCalendarAtPick: true,
    value: null,
    setTime: false,
    onChange: (date) => {
      console.log("Date From selected:", date);
    },
  });

  // Initialize DatePicker for Date To
  const dateToPicker = new GHTDatePicker({
    selector: "#dateToPicker",
    format: "MM/DD/YYYY",
    weekStart: 1,
    closeCalendarAtPick: true,
    value: null,
    setTime: false,
    onChange: (date) => {
      console.log("Date To selected:", date);
    },
  });

  // Sample data for the table
  const sampleData = [
    {
      id: 1,
      orderNumber: "ORD-001",
      product: "HARDGOODS/25",
      quantity: 450,
      orderType: "Delivery",
      lpoNumber: "LPO-12345",
      items: "Multiple Items",
      dateRange: "01/01/2024 - 01/15/2024",
      orderDate: "01/01/2024",
      deliveryDate: "01/15/2024",
      status: "Completed"
    },
    {
      id: 2,
      orderNumber: "ORD-002",
      product: "THE GREENHOUSE AT DRIFTWOOD",
      quantity: 325,
      orderType: "Pickup",
      lpoNumber: "LPO-12346",
      items: "Seasonal Flowers",
      dateRange: "01/05/2024 - 01/20/2024",
      orderDate: "01/05/2024",
      deliveryDate: "01/20/2024",
      status: "In Progress"
    },
    {
      id: 3,
      orderNumber: "ORD-003",
      product: "1-800 GUZZMANN CHICAGO",
      quantity: 275,
      orderType: "Delivery",
      lpoNumber: "LPO-12347",
      items: "Bulk Order",
      dateRange: "01/10/2024 - 01/25/2024",
      orderDate: "01/10/2024",
      deliveryDate: "01/25/2024",
      status: "Pending"
    },
    {
      id: 4,
      orderNumber: "ORD-004",
      product: "RHP SWAMI GOLDEN POTS TRL",
      quantity: 180,
      orderType: "Rush",
      lpoNumber: "LPO-12348",
      items: "Express Delivery",
      dateRange: "01/15/2024 - 01/18/2024",
      orderDate: "01/15/2024",
      deliveryDate: "01/18/2024",
      status: "Completed"
    },
    {
      id: 5,
      orderNumber: "ORD-005",
      product: "RHP SWAMI GOLDEN POTS TRL",
      quantity: 420,
      orderType: "Delivery",
      lpoNumber: "LPO-12349",
      items: "Garden Supplies",
      dateRange: "01/20/2024 - 02/05/2024",
      orderDate: "01/20/2024",
      deliveryDate: "02/05/2024",
      status: "In Progress"
    }
  ];

  // Function to render table rows
  function renderTable(data) {
    const tableBody = document.getElementById("tableBody");
    tableBody.innerHTML = "";

    data.forEach((row) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${row.id}</td>
        <td>${row.orderNumber}</td>
        <td>${row.product}</td>
        <td class="ght-text-center">${row.quantity}</td>
        <td>${row.orderType}</td>
        <td>${row.lpoNumber}</td>
        <td>${row.items}</td>
        <td>${row.dateRange}</td>
        <td>${row.orderDate}</td>
        <td>${row.deliveryDate}</td>
        <td>${row.status}</td>
        <td>
          <button type="button" class="ght-btn ght-btn-secondary ght-btn-small">
            <i class="ght-icons ght-icons-view"></i>
            <span class="ght-btn-text">View</span>
          </button>
        </td>
      `;
      tableBody.appendChild(tr);
    });
  }

  // Function to filter table data
  function filterData() {
    const productsFilter = document.getElementById("productsFilter").value.toLowerCase();
    const quantityFilter = document.getElementById("quantityFilter").value;
    const orderTypeFilter = document.getElementById("orderTypeFilter").value.toLowerCase();
    const lpoNumberFilter = document.getElementById("lpoNumberFilter").value.toLowerCase();
    const itemsFilter = document.getElementById("itemsFilter").value.toLowerCase();

    let filteredData = sampleData.filter((row) => {
      const productMatch = !productsFilter || row.product.toLowerCase().includes(productsFilter);
      const orderTypeMatch = !orderTypeFilter || row.orderType.toLowerCase() === orderTypeFilter;
      const lpoMatch = !lpoNumberFilter || row.lpoNumber.toLowerCase().includes(lpoNumberFilter);
      const itemsMatch = !itemsFilter || row.items.toLowerCase().includes(itemsFilter);

      let quantityMatch = true;
      if (quantityFilter === "1-10") {
        quantityMatch = row.quantity >= 1 && row.quantity <= 10;
      } else if (quantityFilter === "11-50") {
        quantityMatch = row.quantity >= 11 && row.quantity <= 50;
      } else if (quantityFilter === "51+") {
        quantityMatch = row.quantity >= 51;
      }

      return productMatch && quantityMatch && orderTypeMatch && lpoMatch && itemsMatch;
    });

    renderTable(filteredData);
  }

  // Refresh button event
  document.getElementById("refreshBtn").addEventListener("click", () => {
    console.log("Refreshing data...");
    filterData();
  });

  // Export button event
  document.getElementById("exportBtn").addEventListener("click", () => {
    console.log("Exporting data to Excel...");
    // Implement export functionality here
    alert("Export functionality - Coming soon!");
  });

  // Print button event
  document.getElementById("printBtn").addEventListener("click", () => {
    console.log("Printing report...");
    window.print();
  });

  // Add event listeners to filters
  document.getElementById("productsFilter").addEventListener("change", filterData);
  document.getElementById("quantityFilter").addEventListener("change", filterData);
  document.getElementById("orderTypeFilter").addEventListener("change", filterData);
  document.getElementById("lpoNumberFilter").addEventListener("input", filterData);
  document.getElementById("itemsFilter").addEventListener("change", filterData);

  // Initial render
  renderTable(sampleData);

});
