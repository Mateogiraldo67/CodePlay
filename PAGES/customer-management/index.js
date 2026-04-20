// GHT_Framework — Customer Management Page Logic

document.addEventListener("DOMContentLoaded", () => {
  // Initialize textarea character counters for all textareas
  const initializeTextAreaCounters = () => {
    const textareas = document.querySelectorAll(".ght-textarea");

    textareas.forEach((textarea) => {
      const wrapper = textarea.closest(".ght-textarea-wrapper");
      const counterLabel = wrapper?.querySelector(".ght-textarea-counter");

      if (counterLabel) {
        const maxLength = textarea.getAttribute("maxlength") || 500;

        // Initialize counter
        counterLabel.textContent = `0/${maxLength}`;

        // Update counter on input
        textarea.addEventListener("input", () => {
          const currentLength = textarea.value.length;
          counterLabel.textContent = `${currentLength}/${maxLength}`;
        });
      }
    });
  };

  // Collect all form data from all tabs
  const collectAllFormData = () => {
    const formData = {
      generalInfo: {
        customerName: document.getElementById("customerName")?.value || "",
        customerCode: document.getElementById("customerCode")?.value || "",
        customerEmail: document.getElementById("customerEmail")?.value || "",
        customerPhone: document.getElementById("customerPhone")?.value || "",
        customerWebsite:
          document.getElementById("customerWebsite")?.value || "",
        customerType:
          document.getElementById("customerType")?.value || "individual",
        customerStatus:
          document.getElementById("customerStatus")?.value || "active",
        customerNotes: document.getElementById("customerNotes")?.value || "",
      },
      shippingInfo: {
        shippingAddress1:
          document.getElementById("shippingAddress1")?.value || "",
        shippingAddress2:
          document.getElementById("shippingAddress2")?.value || "",
        shippingCity: document.getElementById("shippingCity")?.value || "",
        shippingState: document.getElementById("shippingState")?.value || "",
        shippingZip: document.getElementById("shippingZip")?.value || "",
        shippingCountry:
          document.getElementById("shippingCountry")?.value || "usa",
        shippingMethod:
          document.getElementById("shippingMethod")?.value || "standard",
        shippingInstructions:
          document.getElementById("shippingInstructions")?.value || "",
      },
      carrierInfo: {
        preferredCarrier:
          document.getElementById("preferredCarrier")?.value || "fedex",
        carrierAccount: document.getElementById("carrierAccount")?.value || "",
        carrierContact: document.getElementById("carrierContact")?.value || "",
        carrierPhone: document.getElementById("carrierPhone")?.value || "",
        carrierEmail: document.getElementById("carrierEmail")?.value || "",
        deliveryWindowStart:
          document.getElementById("deliveryWindowStart")?.value || "",
        deliveryWindowEnd:
          document.getElementById("deliveryWindowEnd")?.value || "",
        carrierNotes: document.getElementById("carrierNotes")?.value || "",
      },
    };

    return formData;
  };

  // Validate required fields
  const validateRequiredFields = () => {
    const requiredFields = [
      { id: "customerName", label: "Customer Name" },
      { id: "customerCode", label: "Customer Code" },
      { id: "customerEmail", label: "Email Address" },
      { id: "shippingAddress1", label: "Shipping Address Line 1" },
      { id: "shippingCity", label: "City" },
      { id: "shippingState", label: "State/Province" },
      { id: "shippingZip", label: "ZIP/Postal Code" },
      { id: "shippingCountry", label: "Country" },
    ];

    const missingFields = [];

    requiredFields.forEach((field) => {
      const element = document.getElementById(field.id);
      if (element && (!element.value || element.value.trim() === "")) {
        missingFields.push(field.label);
        element.style.borderColor = "#e74c3c";
      } else if (element) {
        element.style.borderColor = "";
      }
    });

    // Validate email format
    const emailElement = document.getElementById("customerEmail");
    if (emailElement && emailElement.value) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailElement.value)) {
        missingFields.push("Valid Email Address");
        emailElement.style.borderColor = "#e74c3c";
      }
    }

    return missingFields;
  };

  // Clear all form fields
  const clearAllFormFields = () => {
    // Clear text inputs
    const textInputs = document.querySelectorAll(
      'input[type="text"], input[type="email"], input[type="tel"], input[type="url"], input[type="time"]',
    );
    textInputs.forEach((input) => {
      input.value = "";
      input.style.borderColor = "";
    });

    // Reset select elements to first option
    const selectElements = document.querySelectorAll("select");
    selectElements.forEach((select) => {
      select.selectedIndex = 0;
    });

    // Clear textareas
    const textareas = document.querySelectorAll(".ght-textarea");
    textareas.forEach((textarea) => {
      textarea.value = "";
      const wrapper = textarea.closest(".ght-textarea-wrapper");
      const counterLabel = wrapper?.querySelector(".ght-textarea-counter");
      if (counterLabel) {
        const maxLength = textarea.getAttribute("maxlength") || 500;
        counterLabel.textContent = `0/${maxLength}`;
      }
    });

    console.log("All form fields cleared");
  };

  // Save Customer functionality
  const saveCustomerBtn = document.getElementById("saveCustomerBtn");
  if (saveCustomerBtn) {
    saveCustomerBtn.addEventListener("click", () => {
      console.log("Save Customer clicked");

      // Validate required fields
      const missingFields = validateRequiredFields();
      if (missingFields.length > 0) {
        alert(
          `Please fill in the following required fields:\n• ${missingFields.join("\n• ")}`,
        );
        return;
      }

      // Collect all form data
      const customerData = collectAllFormData();

      // Log the data (in a real application, this would be sent to a server)
      console.log("Customer data to save:", customerData);

      // Show success message
      alert(
        `Customer "${customerData.generalInfo.customerName}" saved successfully!\n\nCheck the console for full data details.`,
      );
    });
  }

  // New Customer functionality
  const newCustomerBtn = document.getElementById("newCustomerBtn");
  if (newCustomerBtn) {
    newCustomerBtn.addEventListener("click", () => {
      console.log("New Customer clicked");

      if (
        confirm(
          "This will clear all form fields. Are you sure you want to create a new customer?",
        )
      ) {
        clearAllFormFields();

        // Switch back to first tab
        const firstTab = document.querySelector(
          '.ght-tab-link[data-target="generalInfo"]',
        );
        if (firstTab) {
          firstTab.click();
        }

        // Focus on first field
        setTimeout(() => {
          const firstField = document.getElementById("customerName");
          if (firstField) {
            firstField.focus();
          }
        }, 100);
      }
    });
  }

  // Add form validation on blur for real-time feedback
  const addFieldValidation = () => {
    // Customer Name validation
    const customerName = document.getElementById("customerName");
    if (customerName) {
      customerName.addEventListener("blur", () => {
        if (customerName.value.trim().length < 2) {
          customerName.style.borderColor = "#e74c3c";
        } else {
          customerName.style.borderColor = "";
        }
      });
    }

    // Email validation
    const customerEmail = document.getElementById("customerEmail");
    if (customerEmail) {
      customerEmail.addEventListener("blur", () => {
        if (customerEmail.value) {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(customerEmail.value)) {
            customerEmail.style.borderColor = "#e74c3c";
          } else {
            customerEmail.style.borderColor = "";
          }
        }
      });
    }

    // Phone number formatting (basic)
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach((phone) => {
      phone.addEventListener("blur", () => {
        if (phone.value) {
          // Basic phone validation (at least 10 digits)
          const phonePattern = /\d{10,}/;
          const digitsOnly = phone.value.replace(/\D/g, "");
          if (!phonePattern.test(digitsOnly)) {
            phone.style.borderColor = "#e74c3c";
          } else {
            phone.style.borderColor = "";
          }
        }
      });
    });
  };

  // Initialize all functionality
  initializeTextAreaCounters();
  addFieldValidation();

  // Set initial focus on first field
  setTimeout(() => {
    const firstField = document.getElementById("customerName");
    if (firstField) {
      firstField.focus();
    }
  }, 100);

  console.log("Customer Management page initialized successfully");
});
