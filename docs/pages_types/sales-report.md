# Page Type: Sales Report

## Purpose
Display and filter sales order data with advanced filtering options, account manager assignment tracking, product categorization, and order status information.

## Description
The Sales Report page is a comprehensive data visualization interface that allows users to:
- Filter orders by multiple criteria (customer, account manager, products, etc.)
- View detailed order information in a structured table
- Select which columns to display dynamically
- Track execution time of the report
- Export or refresh report data

---

## Mandatory Section Order

### 1. Header Section
- Page title: "Reports - Sale"
- Banner info with execution time (format: HH:MM AM/PM)
- Header tools (notifications, help, settings)

### 2. Filter Section
Organized in 3 rows across 12-column grid:

**Row 1 (3 columns each):**
- Customer Group (dropdown)
- Customer (text input + select button)
- Account Manager (multi-select)

**Row 2 (4 columns each):**
- Products (multi-select)
- Columns (multi-select)
- Order Type (dropdown)

**Row 3 (3 columns each):**
- Date From (date input, default: 3/9/2026)
- Date To (date input, default: 3/9/2026)
- Grower (dropdown)
- Approval Status (dropdown)

### 3. Action Buttons Section
- Refresh button (primary)
- Additional buttons for export or other actions if needed

### 4. Data Table Section
Native HTML table with scrollable wrapper:
- Headers: Order, Order Ref., Item, Flex, Customer, Account Number, Carrier, Account Manager, Shipping Date, Due Date
- Multiple sample rows with representative order data
- Supports column visibility toggling

---

## Allowed Components

- `.ght-header` with `.ght-header-classic` layout
- `.ght-header-banner-info` for execution time display
- `.ght-textfield` for text and date inputs
- `.ght-textfield-wrapper` for input containers
- `.ght-select` for dropdown selections
- `.ght-multiple-select-*` for multi-select components (GHTMultiSelect)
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

2. **Multi-Select Components**:
   - Account Manager: 7 predefined names
   - Products: 5 product categories
   - Columns: 8 available table columns
   - All support filtering and select-all functionality
   - Utilize GHTMultiSelect JavaScript API (V4.0+)

3. **Date Range**:
   - Default both From and To dates to 3/9/2026
   - Allow custom date selection
   - Validate date range (From <= To)

4. **Dropdowns**:
   - Customer Group: Available groups from backend
   - Order Type: [All] default option
   - Grower: [All] default option
   - Approval Status: [All] default option

5. **Data Table**:
   - Display 10 sample rows on initial load
   - Column headers are fixed
   - Support row scrolling for many records
   - Striped rows for readability

6. **Refresh Button**:
   - Updates execution time
   - Triggers data refresh (if connected to backend)
   - Visual feedback while loading

---

## Sample Data Structure

### Account Managers (Multi-Select Options)
- Alex
- Andres Vareia - 1
- Jennifer Morris
- Marlon Pottinger
- Diego Castaneda
- Richard Perdomo
- Julie Gracia

### Products (Multi-Select Options)
- Mixed Bouquet
- Rose Bouquet
- Arrangement
- Consumer Bunch
- Bulk

### Table Columns (Multi-Select Options)
- Order Id
- Order Ref.
- Item
- Flex
- Customer
- Account Number
- Carrier
- Account Manager

### Sample Orders
```
Order | Ref | Item | Flex | Customer | Acc# | Carrier | Mgr | Ship Date | Due Date
487314 | REF-487314-001 | Mixed Bouquet | Yes | Blossom Boutique | ACC-12345 | FedEx | Alex | 3/9/2026 | 3/10/2026
488880 | REF-488880-002 | Rose Bouquet | No | The Flower Shop | ACC-12346 | UPS | Andres Vareia - 1 | 3/9/2026 | 3/11/2026
494117 | REF-494117-003 | Arrangement | Yes | Garden Paradise | ACC-12347 | DHL | Jennifer Morris | 3/9/2026 | 3/10/2026
... (additional rows)
```

---

## Validation Checklist

Before considering a page complete:
- [ ] Exactly two files generated: `index.html` and `index.js`
- [ ] Header section displays execution time in HH:MM AM/PM format
- [ ] All filters organized in 3 rows with proper grid columns
- [ ] All multi-select components initialized with GHTMultiSelect
- [ ] Account Manager options: 7 names (Alex, Andres Vareia - 1, Jennifer Morris, Marlon Pottinger, Diego Castaneda, Richard Perdomo, Julie Gracia)
- [ ] Products options: 5 categories (Mixed Bouquet, Rose Bouquet, Arrangement, Consumer Bunch, Bulk)
- [ ] Columns options: 8 columns (Order Id, Order Ref., Item, Flex, Customer, Account Number, Carrier, Account Manager)
- [ ] Date fields default to 3/9/2026
- [ ] Data table displays 10 sample rows with all order information
- [ ] Refresh button updates execution time and triggers data refresh
- [ ] No custom CSS classes used
- [ ] No inline styles
- [ ] All interactive components have proper IDs for JS hooks
- [ ] `index.js` initializes multi-select components
- [ ] Execution time updates every minute
- [ ] Responsive layout across all breakpoints (xs, sm, md, lg, xl, xxl)
- [ ] Icons use `ght-icons-*` classes only
- [ ] Layout uses `.ght-row` and `.ght-col-*` exclusively
