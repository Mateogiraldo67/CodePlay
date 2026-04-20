// WebFlowers - Product Process Management
// Gestión de procesos de productos

document.addEventListener("DOMContentLoaded", () => {
  console.log("Product Process Management initialized");
  
  initializeEventHandlers();
  loadProcessData();
});

// Process data structure
let processesData = [
  {
    id: 1,
    name: "Siembra",
    itemsCount: 5,
    unit: "Cama",
    sample: 80
  },
  {
    id: 2,
    name: "Formación",
    itemsCount: 0,
    unit: "Cama",
    sample: 80
  },
  {
    id: 3,
    name: "Corte",
    itemsCount: 0,
    unit: "Tallos",
    sample: 80
  },
  {
    id: 4,
    name: "Labores",
    itemsCount: 8,
    unit: "Cama",
    sample: 80
  },
  {
    id: 5,
    name: "Postcorte embalaje",
    itemsCount: 0,
    unit: "Cajas",
    sample: 80
  },
  {
    id: 6,
    name: "Postcorte calidad",
    itemsCount: 2,
    unit: "Tallos",
    sample: 80
  }
];

// Initialize all event handlers
function initializeEventHandlers() {
  // Save button
  const saveBtn = document.getElementById("saveBtn");
  if (saveBtn) {
    saveBtn.addEventListener("click", handleSave);
  }

  // Log button
  const logBtn = document.getElementById("logBtn");
  if (logBtn) {
    logBtn.addEventListener("click", handleLogView);
  }

  // Add process button
  const addBtn = document.getElementById("addBtn");
  if (addBtn) {
    addBtn.addEventListener("click", handleAddProcess);
  }

  // Product selection
  const productSelect = document.getElementById("productSelect");
  if (productSelect) {
    productSelect.addEventListener("change", handleProductChange);
  }

  // Initialize card event listeners
  attachCardEventListeners();
  
  // Initialize items panel event listeners
  initializeItemsPanelHandlers();
}

// Initialize items panel event handlers
function initializeItemsPanelHandlers() {
  // New item button
  const newItemBtn = document.getElementById("newItemBtn");
  if (newItemBtn) {
    newItemBtn.addEventListener("click", handleNewItem);
  }
  
  // Assign weight button
  const assignWeightBtn = document.getElementById("assignWeightBtn");
  if (assignWeightBtn) {
    assignWeightBtn.addEventListener("click", handleAssignWeight);
  }
  
  // Edit icons in items table
  attachItemsTableListeners();
}

// Attach event listeners to items table
function attachItemsTableListeners() {
  const tableBody = document.getElementById("itemsTableBody");
  if (!tableBody) return;
  
  const editIcons = tableBody.querySelectorAll(".ght-icons-edit");
  editIcons.forEach((icon, index) => {
    icon.addEventListener("click", () => {
      handleEditItem(index + 11); // Item numbers start at 11
    });
  });
  
  const checkboxes = tableBody.querySelectorAll(".ght-checkbox");
  checkboxes.forEach((checkbox, index) => {
    checkbox.addEventListener("change", (e) => {
      handleItemSelection(index + 11, e.target.checked);
    });
  });
}

// Load and display process data
function loadProcessData() {
  const container = document.getElementById("processCardsContainer");
  if (!container) return;

  // Cards are already in HTML, just attach event listeners
  console.log("Process data loaded:", processesData);
  
  // Show items panel for "Labores" by default (index 3)
  setTimeout(() => {
    handleViewItems(3); // Labores is at index 3
  }, 500);
}

// Attach event listeners to all cards
function attachCardEventListeners() {
  const cards = document.querySelectorAll(".ght-card");
  
  cards.forEach((card, index) => {
    // Edit button in header
    const editIcon = card.querySelector(".ght-card-header .ght-icons-edit");
    if (editIcon) {
      editIcon.addEventListener("click", (e) => {
        e.stopPropagation();
        handleEditProcess(index);
      });
    }

    // Create weighting button
    const createWeightBtn = card.querySelector(".ght-btn-tertiary");
    if (createWeightBtn) {
      createWeightBtn.addEventListener("click", () => {
        handleCreateWeighting(index);
      });
    }

    // View items button
    const viewItemsBtn = card.querySelector(".ght-btn-secondary");
    if (viewItemsBtn) {
      viewItemsBtn.addEventListener("click", () => {
        handleViewItems(index);
      });
    }
  });
}

// Handle save action
function handleSave() {
  const productSelect = document.getElementById("productSelect");
  const selectedProduct = productSelect.value;
  
  if (!selectedProduct) {
    showNotification("Por favor seleccione un producto", "warning");
    return;
  }

  console.log("Guardando datos del producto:", selectedProduct);
  console.log("Procesos:", processesData);
  
  showNotification("Datos guardados correctamente", "success");
}

// Handle log view
function handleLogView() {
  console.log("Abriendo log de eventos");
  showNotification("Abriendo log de eventos...", "info");
  // Here you would typically open a modal or navigate to a log page
}

// Handle product change
function handleProductChange(event) {
  const selectedProduct = event.target.value;
  console.log("Producto seleccionado:", selectedProduct);
  
  // Here you would typically load process data for the selected product
  showNotification(`Producto cambiado a: ${selectedProduct}`, "info");
}

// Handle add new process
function handleAddProcess() {
  const processInput = document.getElementById("processInput");
  const unitSelect = document.getElementById("unitSelect");
  const sampleInput = document.getElementById("sampleInput");

  const processName = processInput.value.trim();
  const unit = unitSelect.value;
  const sample = parseInt(sampleInput.value) || 0;

  // Validation
  if (!processName) {
    showNotification("Por favor ingrese el nombre del proceso", "warning");
    processInput.focus();
    return;
  }

  if (!unit) {
    showNotification("Por favor seleccione una unidad", "warning");
    unitSelect.focus();
    return;
  }

  if (!sample || sample <= 0) {
    showNotification("Por favor ingrese una muestra válida", "warning");
    sampleInput.focus();
    return;
  }

  // Create new process
  const newProcess = {
    id: processesData.length + 1,
    name: processName,
    itemsCount: 0,
    unit: unit,
    sample: sample
  };

  processesData.push(newProcess);
  
  // Add card to DOM
  addProcessCard(newProcess);
  
  // Clear form
  processInput.value = "";
  unitSelect.value = "";
  sampleInput.value = "";
  
  showNotification(`Proceso "${processName}" agregado correctamente`, "success");
}

// Add a new process card to the DOM
function addProcessCard(process) {
  const container = document.getElementById("processCardsContainer");
  if (!container) return;

  const cardHTML = `
    <div class="ght-card">
      <div class="ght-card-header">
        <span class="ght-card-title">${process.name}</span>
        <i class="ght-icons ght-icons-edit" style="cursor: pointer;"></i>
      </div>
      <div class="ght-card-content">
        <div class="process-info">
          <span class="process-info-label">Ítems creados:</span>
          <span class="process-info-value">${process.itemsCount}</span>
        </div>
        <div class="process-info">
          <span class="process-info-label">Unidad:</span>
          <span class="process-info-value">${process.unit}</span>
        </div>
        <div class="process-info">
          <span class="process-info-label">Muestra:</span>
          <span class="process-info-value">${process.sample}</span>
        </div>
      </div>
      <div class="ght-card-footer">
        <div class="ght-display-flex ght-justify-between ght-width-100 ght-gap-8">
          <button type="button" class="ght-btn ght-btn-tertiary ght-btn-small">
            <i class="ght-icons ght-icons-add"></i>
            <span class="ght-btn-text">Crear ponderación</span>
          </button>
          <button type="button" class="ght-btn ght-btn-secondary ght-btn-small">
            <span class="ght-btn-text">Ver ítems</span>
          </button>
        </div>
      </div>
    </div>
  `;

  container.insertAdjacentHTML("beforeend", cardHTML);
  
  // Re-attach event listeners to the new card
  attachCardEventListeners();
}

// Handle edit process
function handleEditProcess(index) {
  if (index >= processesData.length) return;
  
  const process = processesData[index];
  console.log("Editando proceso:", process);
  
  showNotification(`Editando proceso: ${process.name}`, "info");
  
  // Here you would typically open a modal or form to edit the process
  // For now, we'll just populate the form fields
  const processInput = document.getElementById("processInput");
  const unitSelect = document.getElementById("unitSelect");
  const sampleInput = document.getElementById("sampleInput");
  
  if (processInput) processInput.value = process.name;
  if (unitSelect) unitSelect.value = process.unit.toLowerCase();
  if (sampleInput) sampleInput.value = process.sample;
}

// Handle create weighting
function handleCreateWeighting(index) {
  if (index >= processesData.length) return;
  
  const process = processesData[index];
  console.log("Creando ponderación para:", process);
  
  showNotification(`Creando ponderación para: ${process.name}`, "info");
  
  // Here you would typically open a modal or navigate to a weighting creation page
}

// Handle view items
function handleViewItems(index) {
  if (index >= processesData.length) return;
  
  const process = processesData[index];
  console.log("Ver ítems de:", process);
  
  const itemsPanel = document.getElementById("itemsPanel");
  const panelHeader = document.getElementById("panelHeader");
  
  if (!itemsPanel || !panelHeader) return;
  
  if (process.itemsCount === 0) {
    showNotification(`No hay ítems creados para: ${process.name}`, "warning");
    // Still show the panel but with empty table
    itemsPanel.style.display = "block";
    panelHeader.textContent = `${process.name} | ítems creados: ${process.itemsCount} | unidad: ${process.unit} | Cantidad: ${process.sample}`;
    
    // Clear table body
    const tableBody = document.getElementById("itemsTableBody");
    if (tableBody) {
      tableBody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 20px; color: #999;">No hay ítems para mostrar</td></tr>';
    }
  } else {
    // Show panel with items
    itemsPanel.style.display = "block";
    panelHeader.textContent = `${process.name} | ítems creados: ${process.itemsCount} | unidad: ${process.unit} | Cantidad: ${process.sample}`;
    
    showNotification(`Mostrando ${process.itemsCount} ítems de: ${process.name}`, "info");
    
    // Here you would typically load the actual items for this process
    // For now, we keep the default items in the HTML
  }
  
  // Scroll to panel
  itemsPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Handle new item
function handleNewItem() {
  console.log("Creando nuevo ítem");
  showNotification("Abriendo formulario para nuevo ítem", "info");
  // Here you would typically open a modal or form to create a new item
}

// Handle assign weight
function handleAssignWeight() {
  const tableBody = document.getElementById("itemsTableBody");
  if (!tableBody) return;
  
  const checkboxes = tableBody.querySelectorAll(".ght-checkbox:checked");
  const selectedCount = checkboxes.length;
  
  if (selectedCount === 0) {
    showNotification("Seleccione al menos un ítem para asignar ponderación", "warning");
    return;
  }
  
  console.log(`Asignando ponderación a ${selectedCount} ítems`);
  showNotification(`Asignando ponderación a ${selectedCount} ítem(s) seleccionado(s)`, "info");
  // Here you would typically open a modal to assign weights
}

// Handle edit item
function handleEditItem(itemNumber) {
  console.log(`Editando ítem #${itemNumber}`);
  showNotification(`Editando ítem #${itemNumber}`, "info");
  // Here you would typically open a modal or form to edit the item
}

// Handle item selection
function handleItemSelection(itemNumber, isChecked) {
  console.log(`Ítem #${itemNumber} ${isChecked ? 'seleccionado' : 'deseleccionado'}`);
}

// Show notification (simple implementation)
function showNotification(message, type = "info") {
  console.log(`[${type.toUpperCase()}] ${message}`);
  
  // If GHTToast is available in the framework, use it
  if (typeof GHTToast !== "undefined") {
    try {
      new GHTToast({
        type: type,
        message: message,
        duration: 3000
      });
    } catch (error) {
      alert(message);
    }
  } else {
    // Fallback to alert
    alert(message);
  }
}

// Export functions for external use
window.ProductProcessManager = {
  getProcesses: () => processesData,
  addProcess: handleAddProcess,
  editProcess: handleEditProcess,
  save: handleSave,
  viewItems: handleViewItems,
  newItem: handleNewItem,
  assignWeight: handleAssignWeight
};
