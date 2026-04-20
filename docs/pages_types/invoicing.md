# Page Type: Invoicing

## Purpose
Create and edit invoices for importers. Invoices allow charging clients for inventory, shipping, tariffs, management fees, and additional charges.

## Description
The Invoicing page is a form-based interface that allows users to:
- Create new invoices or edit existing ones
- Select billing source (inventory, purchase order, or other)
- Add line items with pricing
- View a summary of the invoice total, metadata (creator, modifier, status)
- Manage invoice-related charges (transport, tariffs, management, etc.)

---

## Mandatory Section Order

### 1. Header Section
- Page title: "Creación de Facturas" or "Editar Factura"
- Banner info with context
- Header tools (notifications, help, settings)

### 2. Basic Information Section
Form fields for core invoice data (3-column grid):
- **Client Name** (text input, required)
- **Shipping Date** (date input, required)
- **Carrier/Transporter** (text or select, required)
- **Invoice Type** (dropdown, required)
- **Bill To Client** (text or select, required)
- **Reference** (text input)
- **Carrier Account Number** (text input)
- **Purchase Order Number** (text input, required)
- **Creation Date** (date input, auto-filled)
- **Comments** (textarea)

### 3. Billing Source Section
Tab or radio button selection for billing source type:
- Inventory (default)
- Purchase Order Number
- Other

### 4. Line Items Section
Displays inventory items or line items to be billed:
- Dynamic table with columns: Description, Unit Price, Quantity, Total
- Add/Remove item buttons (if applicable)
- Show unit price to invoice

### 5. Additional Charges Section
Optional charges breakdown:
- Transport
- Tariffs
- Management Fee
- Other Charges (editable)

### 6. Invoice Summary Card
Displays:
- **Grand Total**: Sum of all line items + charges
- **Subtotal**: Line items only
- **Charges Total**: Transport + Tariffs + Management + Other
- **Tax** (if applicable)
- **Created By**: User name/ID
- **Modified By**: User name/ID (if edited)
- **Invoice Status**: Draft, Active, Cancelled, Paid, etc.

### 7. Action Buttons Section
- Save (primary button)
- Save as Draft (secondary button)
- Cancel (secondary button)
- Delete (danger button, only if editing)

---

## Allowed Components

- `.ght-header` with `.ght-header-classic` layout
- `.ght-textfield` for text inputs
- `.ght-textfield-wrapper` for input containers
- `.ght-select` for dropdowns
- `.ght-textarea` for multi-line text
- `.ght-table` for line items display
- `.ght-card` for summary sections
- `.ght-btn` (primary, secondary, danger) for actions
- `.ght-row` and `.ght-col-*` for layout
- `.ght-badge` for status indicators
- `.ght-tabs` or radio buttons for billing source selection
- Icons from GHTFramework (`ght-icons-*`)

---

## Behavior Rules

1. **Create vs Edit Mode**:
   - If creating: Show empty form with "Creación de Facturas" title
   - If editing: Pre-populate all fields, show "Editar Factura" title
   - Only allow Save and Cancel (no Delete) in create mode

2. **Billing Source**:
   - Default to Inventory
   - Switch reflects different UI for item selection
   - Inventory: Show product selector with pricing
   - PO Number: Show PO-linked items
   - Other: Free-form text entry

3. **Line Items**:
   - Must show unit price and total calculation
   - Grand total auto-updates when items change
   - Display table is read-only (no inline editing)

4. **Summary Card**:
   - Always visible at bottom
   - Totals update in real-time as items are added/modified
   - Show creator and modifier metadata
   - Display current invoice status

5. **Validation**:
   - Required fields: Client, Shipping Date, Carrier, Invoice Type, Bill To Client, PO Number
   - Grand Total must be > 0
   - Prevent save if validation fails

---

## Validation Checklist

Before considering a page complete:
- [ ] Exactly two files generated: `index.html` and `index.js`
- [ ] All input labels are in Spanish
- [ ] Header section uses `.ght-header-classic`
- [ ] All form fields use proper GHTFramework classes
- [ ] Line items display in a `.ght-table`
- [ ] Summary card shows totals, creator, modifier, status
- [ ] All buttons have appropriate `ght-btn-*` classes
- [ ] No custom CSS classes used
- [ ] No inline styles
- [ ] All interactive components have proper IDs for JS hooks
- [ ] `index.js` initializes components and handles form submission
- [ ] Form validation implemented in JS before save
- [ ] Icons use `ght-icons-*` classes only
