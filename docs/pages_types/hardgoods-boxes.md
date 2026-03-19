# Page Type: Hardgoods Boxes Report

## Purpose
Display and filter hardgoods associated with order line items to help users identify incomplete preventas and ensure complete data for farm fulfillment.

## Description
The Hardgoods Boxes Report page is a comprehensive data visualization interface that allows users to:
- Filter orders by customer group, customer, date ranges, and order reference
- Filter hardgoods by type (All, Cardboard, Other)
- Identify preventas that are missing hardgoods data
- View detailed hardgood assignment information in a structured table
- Track incomplete preventas and take corrective actions

---

## Mandatory Section Order

### 1. Header Section
- Page title: "Reports - Hardgoods Boxes"
- Banner info with execution time (format: HH:MM AM/PM)
- Header tools (notifications, help, settings)

### 2. Filter Section
Organized in 4 rows across 12-column grid:

**Row 1 (4 columns each):**
- Customer Group (dropdown)
- Customer (text input with select button)
- Order Reference (text input)

**Row 2 (6 columns each):**
- Due Date From (date input)
- Due Date To (date input)

**Row 3 (6 columns each):**
- Shipping Date From (date input)
- Shipping Date To (date input)

**Row 4 (3 columns, 4 columns, 5 columns):**
- Hardgood Type (dropdown: All, Cardboard, Other)
- Missing Hardgoods (checkbox)
- [Empty space for alignment]

### 3. Action Buttons Section
- Refresh button (primary)
- Additional buttons for export or other actions if needed

### 4. Data Table Section
Native HTML table with scrollable wrapper:
- Headers: Order, Order Reference, Item, Vendor Code, Product Name, BoxType, Boxes, Customer Group, Customer, DateCreated, Due Date, Hardgood Type, Hardgood Integration Code, Hardgood Name, Quantity (Hardgoods)
- Multiple sample rows showing both complete and incomplete hardgood assignments
- Support for rows with missing hardgoods (null values)
- Supports column visibility toggling

---

## Allowed Components

- `.ght-header` with `.ght-header-classic` layout
- `.ght-header-banner-info` for execution time display
- `.ght-textfield` for text and date inputs
- `.ght-textfield-wrapper` for input containers
- `.ght-select` for dropdown selections
- `.ght-checkbox` for boolean selections
- `.ght-table` and `.ght-table-wrapper` for data display
- `.ght-btn` (primary, secondary) for actions
- `.ght-row` and `.ght-col-*` for layout (responsive grid)
- GHTFramework icons (`ght-icons-*`)

---

## Behavior Rules

1. **Execution Time Display**:
   - Show in header banner info
   - Format: HH:MM AM/PM (24-hour to 12-hour conversion)
   - Update on page load and every 60 seconds
   - Display in `<span id="executionTime">` element

2. **Date Range Filters**:
   - Default both From and To date ranges to 2/10/2026
   - Allow custom date selection for both DueDate and ShippingDate
   - Validate each range (From <= To)

3. **Dropdowns**:
   - Customer Group: Available options from backend
   - Hardgood Type: [All, Cardboard, Other] options
   - All support filtering and selection functionality

4. **Missing Hardgoods Checkbox**:
   - When checked, filter to show only preventas without hardgood assignments
   - When unchecked, show all preventas regardless of hardgood status

5. **Data Table**:
   - Display sample rows showing both complete and incomplete hardgood data
   - Rows with missing hardgoods show empty/null values in hardgood-related columns
   - Column headers are fixed
   - Support row scrolling for many records
   - Striped rows for readability

6. **Incomplete Preventas Visibility**:
   - Preventas without hardgood information must always be visible (unless specifically filtered out)
   - Display null/empty values clearly for missing hardgoods
   - Highlight rows with missing hardgoods for easier identification
