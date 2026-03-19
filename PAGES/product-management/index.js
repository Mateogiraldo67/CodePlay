// GHT_Framework — Product Management Page Logic

document.addEventListener("DOMContentLoaded", () => {
  console.log("Product Management page initialized");
  
  // Initialize components
  initializeStepper();
  initializeCategoryChips();
  initializeFormHandlers();
  initializeTableActions();
  initializeSummaryToggles();
  
  // Initialize GHT Stepper
  const stepper = new GHTStepper({
    selector: "#productStepper",
    activeStep: 2,
    secuential: false,
    errorIcon: "error",
    onStepChange: (info) => {
      console.log("Step changed to:", info.step);
      console.log("Total steps:", info.totalSteps);
      // You can add logic here to show/hide different sections based on the step
    },
  });
  
  // Calculate costs on page load
  updateCostCalculations();
});

// Stepper Navigation (handled by GHTStepper component)
function initializeStepper() {
  // Stepper is now handled by the GHTStepper component
  // You can add additional stepper-related logic here if needed
}

// Category chip selection
function initializeCategoryChips() {
  const categoryChips = document.querySelectorAll(".category-chip");
  
  categoryChips.forEach((chip) => {
    chip.addEventListener("click", function () {
      // Remove active class from all chips
      categoryChips.forEach((c) => c.classList.remove("active"));
      // Add active class to clicked chip
      this.classList.add("active");
      console.log("Category selected:", this.textContent.trim());
    });
  });
}

// Form input handlers
function initializeFormHandlers() {
  // Search button
  const searchButton = document.querySelector(
    'button[class*="ght-btn-primary"] .ght-btn-text'
  );
  if (searchButton && searchButton.textContent.includes("Search")) {
    const button = searchButton.closest("button");
    button.addEventListener("click", handleProductSearch);
  }

  // Pack type radio buttons
  const packTypeRadios = document.querySelectorAll('input[name="packType"]');
  packTypeRadios.forEach((radio) => {
    radio.addEventListener("change", function () {
      console.log("Pack type changed to:", this.value);
      updateCostCalculations();
    });
  });

  // Category dropdown
  const categorySelect = document.querySelector(
    'select[class="ght-select"]'
  );
  if (categorySelect) {
    categorySelect.addEventListener("change", function () {
      console.log("Category changed to:", this.value);
    });
  }

  // Recipe inputs
  const recipeInputs = document.querySelectorAll(
    '.ght-textfield[type="number"]'
  );
  recipeInputs.forEach((input) => {
    input.addEventListener("change", function () {
      updateCostCalculations();
    });
  });

  // Flower table inputs
  const flowerInputs = document.querySelectorAll(
    '.ght-table tbody input[type="number"]'
  );
  flowerInputs.forEach((input) => {
    input.addEventListener("change", function () {
      calculateFlowerCosts();
      updateCostCalculations();
    });
  });

  // Flower table selects
  const flowerSelects = document.querySelectorAll(".ght-table tbody select");
  flowerSelects.forEach((select) => {
    select.addEventListener("change", function () {
      calculateFlowerCosts();
    });
  });
}

// Table action handlers
function initializeTableActions() {
  // Copy buttons
  const copyButtons = document.querySelectorAll(
    '.icon-btn .ght-icons-copy'
  );
  copyButtons.forEach((icon) => {
    const button = icon.closest("button");
    button.addEventListener("click", function (e) {
      e.preventDefault();
      const row = this.closest("tr");
      if (row) {
        console.log("Copying row data...");
        // Here you would implement the actual copy logic
        showNotification("Row copied successfully");
      }
    });
  });

  // Delete buttons
  const deleteButtons = document.querySelectorAll(
    '.icon-btn .ght-icons-delete'
  );
  deleteButtons.forEach((icon) => {
    const button = icon.closest("button");
    button.addEventListener("click", function (e) {
      e.preventDefault();
      const row = this.closest("tr");
      if (row && confirm("Are you sure you want to delete this item?")) {
        row.remove();
        updateCostCalculations();
        showNotification("Row deleted successfully");
      }
    });
  });

  // Edit buttons
  const editButtons = document.querySelectorAll(
    '.icon-btn .ght-icons-edit'
  );
  editButtons.forEach((icon) => {
    const button = icon.closest("button");
    button.addEventListener("click", function (e) {
      e.preventDefault();
      const row = this.closest("tr");
      if (row) {
        console.log("Editing row...");
        // Enable editing for the row
        const inputs = row.querySelectorAll("input, select");
        inputs.forEach((input) => {
          input.disabled = false;
          input.focus();
        });
      }
    });
  });

  // Recipe action buttons
  const addRecipeBtn = document.querySelector(
    '.ght-btn .ght-btn-text'
  );
  if (addRecipeBtn && addRecipeBtn.textContent.includes("Add new recipe")) {
    const button = addRecipeBtn.closest("button");
    button.addEventListener("click", handleAddRecipe);
  }

  const deleteRecipeBtn = Array.from(
    document.querySelectorAll(".ght-btn .ght-btn-text")
  ).find((btn) => btn.textContent.includes("Delete recipe"));
  if (deleteRecipeBtn) {
    const button = deleteRecipeBtn.closest("button");
    button.addEventListener("click", handleDeleteRecipe);
  }

  const copyRecipeBtn = Array.from(
    document.querySelectorAll(".ght-btn .ght-btn-text")
  ).find((btn) => btn.textContent.includes("Copy recipe"));
  if (copyRecipeBtn) {
    const button = copyRecipeBtn.closest("button");
    button.addEventListener("click", handleCopyRecipe);
  }
}

// Summary section toggles
function initializeSummaryToggles() {
  const expandIcons = document.querySelectorAll('.ght-icons-expand');
  
  expandIcons.forEach((icon) => {
    icon.addEventListener("click", function () {
      const section = this.closest(".summary-section");
      const content = section.querySelector("div");
      
      if (content.style.display === "none") {
        content.style.display = "block";
        this.classList.remove("ght-icons-expand");
        this.classList.add("ght-icons-collapse");
      } else {
        content.style.display = "none";
        this.classList.remove("ght-icons-collapse");
        this.classList.add("ght-icons-expand");
      }
    });
  });

  // Editable fields
  const editableFields = document.querySelectorAll('.editable');
  editableFields.forEach((field) => {
    field.addEventListener("click", function () {
      const currentValue = this.textContent.replace(/[^\d.]/g, "");
      const newValue = prompt("Enter new value:", currentValue);
      
      if (newValue !== null && !isNaN(newValue)) {
        const formatted = `$ ${parseFloat(newValue).toFixed(2)}`;
        this.innerHTML = `${formatted} <i class="ght-icons ght-icons-edit"></i>`;
        updateCostCalculations();
      }
    });
  });
}

// Event handler functions
function handleProductSearch() {
  const codeInput = document.querySelector('input[class="ght-textfield"]');
  const searchTerm = codeInput ? codeInput.value : "";
  
  console.log("Searching for product:", searchTerm);
  
  // Implement your search logic here
  // This could involve making an API call or filtering existing data
  
  showNotification("Searching for product: " + searchTerm);
}

function handleAddRecipe() {
  console.log("Adding new recipe...");
  
  // Get the flowers table
  const flowersTable = document.querySelector('.ght-table tbody');
  
  if (flowersTable) {
    // Create a new row
    const newRow = document.createElement("tr");
    newRow.innerHTML = `
      <td><button class="icon-btn"><i class="ght-icons ght-icons-edit"></i></button></td>
      <td></td>
      <td>
        <select class="ght-select" style="min-width: 120px;">
          <option value="">Select flower</option>
          <option value="rose-red">Rose-Red</option>
          <option value="rose-color">Rose-Color</option>
          <option value="gypsophila">Gypsophila</option>
        </select>
      </td>
      <td>
        <select class="ght-select" style="min-width: 100px;">
          <option value="">Select grade</option>
          <option value="60">60</option>
          <option value="50">50</option>
          <option value="bulk">Bulk</option>
        </select>
      </td>
      <td>
        <select class="ght-select" style="min-width: 100px;">
          <option value="">Select color</option>
        </select>
      </td>
      <td>
        <select class="ght-select" style="min-width: 120px;">
          <option value="">Select variety</option>
        </select>
      </td>
      <td><input type="number" class="ght-textfield" value="0" style="width: 60px;"></td>
      <td><input type="number" class="ght-textfield" value="0" style="width: 60px;"></td>
      <td>
        <button class="icon-btn"><i class="ght-icons ght-icons-copy"></i></button>
        <button class="icon-btn"><i class="ght-icons ght-icons-delete"></i></button>
      </td>
    `;
    
    // Insert before the last row (which is empty)
    const lastRow = flowersTable.querySelector("tr:last-child");
    flowersTable.insertBefore(newRow, lastRow);
    
    // Re-initialize event handlers for the new row
    initializeTableActions();
    
    showNotification("New recipe row added");
  }
}

function handleDeleteRecipe() {
  if (confirm("Are you sure you want to delete the entire recipe?")) {
    console.log("Deleting recipe...");
    // Implement recipe deletion logic
    showNotification("Recipe deleted");
  }
}

function handleCopyRecipe() {
  console.log("Copying recipe...");
  // Implement recipe copy logic
  showNotification("Recipe copied to clipboard");
}

// Calculation functions
function calculateFlowerCosts() {
  const flowerRows = document.querySelectorAll('.ght-table tbody tr');
  let totalCost = 0;
  
  flowerRows.forEach((row) => {
    const stemsInput = row.querySelector('input[type="number"]');
    const costInput = row.querySelectorAll('input[type="number"]')[1];
    
    if (stemsInput && costInput) {
      const stems = parseFloat(stemsInput.value) || 0;
      const unitCost = parseFloat(costInput.value) || 0;
      totalCost += stems * unitCost;
    }
  });
  
  return totalCost;
}

function updateCostCalculations() {
  console.log("Updating cost calculations...");
  
  // This is a simplified calculation
  // In a real application, you would fetch costs from your backend
  // or perform more complex calculations
  
  const flowersCost = calculateFlowerCosts();
  
  // Update the flowers cost in the summary
  // You would implement the actual DOM updates here
  
  console.log("Total flowers cost:", flowersCost);
}

// UI Helper functions
function showNotification(message) {
  // This is a simple notification implementation
  // You might want to use a more sophisticated notification system
  
  const notification = document.createElement("div");
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    background: #00b894;
    color: white;
    padding: 12px 20px;
    border-radius: 4px;
    z-index: 10000;
    animation: slideIn 0.3s ease-out;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease-out";
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Add animation styles
const style = document.createElement("style");
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);
