// GHT_Framework — New List Customers Page Logic

document.addEventListener('DOMContentLoaded', () => {

  // DOM Elements
  const searchBtn = document.getElementById('searchBtn');
  const quickFillBtn = document.getElementById('quickFillBtn');
  const masterCheckbox = document.getElementById('masterCheckbox');
  const rowCheckboxes = document.querySelectorAll('.row-checkbox');
  
  // Filter Elements
  const filterCompany = document.getElementById('filterCompany');
  const filterCustomer = document.getElementById('filterCustomer');
  const filterStatus = document.getElementById('filterStatus');
  const filterLocation = document.getElementById('filterLocation');
  const filterState = document.getElementById('filterState');
  const filterAnalysisGroup = document.getElementById('filterAnalysisGroup');
  const filterSalesPerson = document.getElementById('filterSalesPerson');
  const filterSalesTerm = document.getElementById('filterSalesTerm');
  const filterCustomerType = document.getElementById('filterCustomerType');
  const filterCustomerGroup = document.getElementById('filterCustomerGroup');
  const filterOnlyShipTo = document.getElementById('filterOnlyShipTo');
  
  const tableBody = document.getElementById('customerTableBody');
  const allRows = tableBody.querySelectorAll('tr');

  // =========================================
  // Button Event Listeners
  // =========================================

  searchBtn.addEventListener('click', () => {
    console.log('Search button clicked');
    // Implement search functionality here
    alert('Search functionality triggered');
  });

  quickFillBtn.addEventListener('click', () => {
    console.log('Quick Fill button clicked');
    // Implement quick fill functionality here
    alert('Quick Fill functionality triggered');
  });

  // =========================================
  // Master Checkbox Logic
  // =========================================

  masterCheckbox.addEventListener('change', () => {
    const isChecked = masterCheckbox.checked;
    rowCheckboxes.forEach(checkbox => {
      checkbox.checked = isChecked;
    });
  });

  // Update master checkbox state based on individual selections
  rowCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', updateMasterCheckbox);
  });

  function updateMasterCheckbox() {
    const totalCheckboxes = rowCheckboxes.length;
    const checkedCheckboxes = document.querySelectorAll('.row-checkbox:checked').length;

    if (checkedCheckboxes === 0) {
      masterCheckbox.checked = false;
      masterCheckbox.indeterminate = false;
    } else if (checkedCheckboxes === totalCheckboxes) {
      masterCheckbox.checked = true;
      masterCheckbox.indeterminate = false;
    } else {
      masterCheckbox.checked = false;
      masterCheckbox.indeterminate = true;
    }
  }

  // =========================================
  // Real-time Filtering Logic
  // =========================================

  function applyFilters() {
    const companyValue = filterCompany.value.trim().toUpperCase();
    const customerValue = filterCustomer.value.trim().toLowerCase();
    const statusValue = filterStatus.value.trim().toUpperCase();
    const analysisGroupValue = filterAnalysisGroup.value.trim().toUpperCase();
    const customerTypeValue = filterCustomerType.value.trim().toUpperCase();

    allRows.forEach(row => {
      const importer = row.getAttribute('data-importer') || '';
      const status = row.getAttribute('data-status') || '';
      const customer = row.getAttribute('data-customer') || '';
      const analysisGroup = row.getAttribute('data-analysis-group') || '';
      const customerType = row.getAttribute('data-customer-type') || '';

      let showRow = true;

      // Filter by Company (Importer)
      if (companyValue && importer !== companyValue) {
        showRow = false;
      }

      // Filter by Customer (case-insensitive substring match)
      if (customerValue && !customer.toLowerCase().includes(customerValue)) {
        showRow = false;
      }

      // Filter by Status
      if (statusValue && status !== statusValue) {
        showRow = false;
      }

      // Filter by Analysis Group
      if (analysisGroupValue && analysisGroup !== analysisGroupValue) {
        showRow = false;
      }

      // Filter by Customer Type
      if (customerTypeValue && customerType !== customerTypeValue) {
        showRow = false;
      }

      // Show or hide row
      row.style.display = showRow ? '' : 'none';
    });
  }

  // Attach filter event listeners
  filterCompany.addEventListener('change', applyFilters);
  filterCustomer.addEventListener('keyup', applyFilters);
  filterStatus.addEventListener('change', applyFilters);
  filterAnalysisGroup.addEventListener('change', applyFilters);
  filterCustomerType.addEventListener('change', applyFilters);

  // Optional: Add listeners for other filters if needed
  filterLocation.addEventListener('change', () => {
    console.log('Location filter changed:', filterLocation.value);
  });

  filterState.addEventListener('change', () => {
    console.log('State filter changed:', filterState.value);
  });

  filterSalesPerson.addEventListener('keyup', () => {
    console.log('Sales Person filter changed:', filterSalesPerson.value);
  });

  filterSalesTerm.addEventListener('change', () => {
    console.log('Sales Term filter changed:', filterSalesTerm.value);
  });

  filterCustomerGroup.addEventListener('change', () => {
    console.log('Customer Group filter changed:', filterCustomerGroup.value);
  });

  filterOnlyShipTo.addEventListener('change', () => {
    console.log('Only Ship to checkbox:', filterOnlyShipTo.checked);
  });

  console.log('New List Customers page initialized successfully');

});
