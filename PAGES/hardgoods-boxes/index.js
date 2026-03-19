// GHT_Framework — Hardgoods Boxes Report Page Logic

document.addEventListener("DOMContentLoaded", () => {

  // Update execution time on page load and every 60 seconds
  function updateExecutionTime() {
    const now = new Date();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const year = now.getFullYear();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    
    const formattedTime = `Executed: ${month}/${day}/${year} ${displayHours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} ${ampm}`;
    document.getElementById('executionTime').textContent = formattedTime;
  }

  // Update time initially
  updateExecutionTime();

  // Update time every 60 seconds
  setInterval(updateExecutionTime, 60000);


  // Initialize DatePicker Components with default date 2/10/2026
  const defaultDate = "2026/02/10";

  // Due Date From DatePicker
  const dueDateFromPicker = new GHTDatePicker({
    selector: "#dueDateFrom",
    format: "YYYY/MM/DD",
    weekStart: 1,
    closeCalendarAtPick: true,
    value: defaultDate,
    setTime: false,
    showFloralDays: true,
    showHolidays: true,
    minutesInterval: 1,
    minDate: null,
    maxDate: null,
    onChange: (date) => {
      console.log("Due Date From selected:", date);
      
      // Validate that From date is not greater than To date
      const toDate = dueDateToPicker.getFormattedDate();
      if (toDate && date > toDate) {
        alert("Due Date From cannot be greater than Due Date To");
      }
    },
  });

  // Due Date To DatePicker
  const dueDateToPicker = new GHTDatePicker({
    selector: "#dueDateTo",
    format: "YYYY/MM/DD",
    weekStart: 1,
    closeCalendarAtPick: true,
    value: defaultDate,
    setTime: false,
    showFloralDays: true,
    showHolidays: true,
    minutesInterval: 1,
    minDate: null,
    maxDate: null,
    onChange: (date) => {
      console.log("Due Date To selected:", date);
      
      // Validate that To date is not less than From date
      const fromDate = dueDateFromPicker.getFormattedDate();
      if (fromDate && date < fromDate) {
        alert("Due Date To cannot be less than Due Date From");
      }
    },
  });

  // Shipping Date From DatePicker
  const shippingDateFromPicker = new GHTDatePicker({
    selector: "#shippingDateFrom",
    format: "YYYY/MM/DD",
    weekStart: 1,
    closeCalendarAtPick: true,
    value: defaultDate,
    setTime: false,
    showFloralDays: true,
    showHolidays: true,
    minutesInterval: 1,
    minDate: null,
    maxDate: null,
    onChange: (date) => {
      console.log("Shipping Date From selected:", date);
      
      // Validate that From date is not greater than To date
      const toDate = shippingDateToPicker.getFormattedDate();
      if (toDate && date > toDate) {
        alert("Shipping Date From cannot be greater than Shipping Date To");
      }
    },
  });

  // Shipping Date To DatePicker
  const shippingDateToPicker = new GHTDatePicker({
    selector: "#shippingDateTo",
    format: "YYYY/MM/DD",
    weekStart: 1,
    closeCalendarAtPick: true,
    value: defaultDate,
    setTime: false,
    showFloralDays: true,
    showHolidays: true,
    minutesInterval: 1,
    minDate: null,
    maxDate: null,
    onChange: (date) => {
      console.log("Shipping Date To selected:", date);
      
      // Validate that To date is not less than From date
      const fromDate = shippingDateFromPicker.getFormattedDate();
      if (fromDate && date < fromDate) {
        alert("Shipping Date To cannot be less than Shipping Date From");
      }
    },
  });


  // Refresh Button Handler
  document.getElementById('refreshBtn').addEventListener('click', () => {
    console.log("Refreshing report with filters:");
    
    const filters = {
      customerGroup: document.getElementById('customerGroup').value,
      customer: document.getElementById('customer').value,
      orderReference: document.getElementById('orderReference').value,
      dueDateFrom: dueDateFromPicker.getFormattedDate(),
      dueDateTo: dueDateToPicker.getFormattedDate(),
      shippingDateFrom: shippingDateFromPicker.getFormattedDate(),
      shippingDateTo: shippingDateToPicker.getFormattedDate(),
      hardgoodType: document.getElementById('hardgoodType').value,
      missingHardgoods: document.getElementById('missingHardgoods').checked
    };
    
    console.log(filters);
    
    // TODO: Implement API call to fetch filtered data
    // fetchHardgoodsData(filters);
    
    alert("Report refreshed! Check console for filter values.");
  });


  // Export Button Handler
  document.getElementById('exportBtn').addEventListener('click', () => {
    console.log("Exporting report data...");
    
    // TODO: Implement export functionality (CSV, Excel, etc.)
    
    alert("Export functionality will be implemented here.");
  });


  // Missing Hardgoods Checkbox Handler
  document.getElementById('missingHardgoods').addEventListener('change', (event) => {
    const isChecked = event.target.checked;
    console.log("Missing Hardgoods filter:", isChecked ? "Show only missing" : "Show all");
    
    // TODO: Implement table filtering logic for missing hardgoods
    // When checked, show only rows where hardgood columns are empty
  });


  // Function to filter table by missing hardgoods
  function filterTableByMissingHardgoods(showOnlyMissing) {
    const tableBody = document.querySelector('#hardgoodsTable tbody');
    const rows = tableBody.querySelectorAll('tr');
    
    rows.forEach(row => {
      const cells = row.querySelectorAll('td');
      
      // Check if hardgood-related cells (indexes 11-14) are empty
      const hardgoodType = cells[11]?.textContent.trim();
      const hardgoodIntegrationCode = cells[12]?.textContent.trim();
      const hardgoodName = cells[13]?.textContent.trim();
      const hardgoodQuantity = cells[14]?.textContent.trim();
      
      const isMissingHardgoods = !hardgoodType && !hardgoodIntegrationCode && !hardgoodName && !hardgoodQuantity;
      
      if (showOnlyMissing) {
        row.style.display = isMissingHardgoods ? '' : 'none';
      } else {
        row.style.display = '';
      }
    });
  }


  // TODO: Implement data fetching function
  // async function fetchHardgoodsData(filters) {
  //   try {
  //     const response = await fetch('/api/hardgoods-boxes', {
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/json',
  //       },
  //       body: JSON.stringify(filters),
  //     });
  //     
  //     const data = await response.json();
  //     renderTableData(data);
  //   } catch (error) {
  //     console.error('Error fetching data:', error);
  //   }
  // }


  // TODO: Implement table rendering function
  // function renderTableData(data) {
  //   const tableBody = document.querySelector('#hardgoodsTable tbody');
  //   tableBody.innerHTML = '';
  //   
  //   data.forEach(row => {
  //     const tr = document.createElement('tr');
  //     tr.innerHTML = `
  //       <td>${row.order}</td>
  //       <td>${row.orderReference}</td>
  //       <td>${row.item}</td>
  //       <td>${row.vendorCode}</td>
  //       <td>${row.productName}</td>
  //       <td>${row.boxType || ''}</td>
  //       <td>${row.boxes || 0}</td>
  //       <td>${row.customerGroup}</td>
  //       <td>${row.customer}</td>
  //       <td>${row.dateCreated}</td>
  //       <td>${row.dueDate}</td>
  //       <td>${row.hardgoodType || ''}</td>
  //       <td>${row.hardgoodIntegrationCode || ''}</td>
  //       <td>${row.hardgoodName || ''}</td>
  //       <td>${row.hardgoodQuantity || ''}</td>
  //     `;
  //     tableBody.appendChild(tr);
  //   });
  // }

});
