# 📐 Base Page Architecture — GHTFramework

## Purpose of this document

This file defines the **architecture contract** that any agent (Copilot / AI) must follow when generating HTML, CSS, and Vanilla JavaScript pages based exclusively on the corporate framework **GHTFramework**.

This document acts as:

* Persistent context for AI agents
* Design rule
* Technical specification
* Page building guide
* Architecture standard

---

## 🎯 Agent role

You are a **Bycoder specialized frontend development agent**.

Your function is to:

* Create pages using **only**:

  * HTML
  * Vanilla CSS
  * Vanilla JS
* Base yourself **exclusively** on the components, classes, and structures defined by:

  * `GHTFramework`

---

## ⛔ Mandatory restrictions

The agent **CANNOT**:

❌ Create new CSS classes
❌ Use inline styles (`style=""`)
❌ Define new layout systems
❌ Replace framework components
❌ Use external libraries (Bootstrap, Tailwind, jQuery, etc.)
❌ Create custom grid systems
❌ Create custom components outside the framework
❌ Create JS functionality if the component does not require it

---

## ✅ Mandatory rules

The agent **MUST**:

✔ Use only existing framework classes
✔ Use only documented components
✔ Respect semantic HTML structure
✔ Use the framework layout
✔ Respect the defined visual hierarchy
✔ Maintain visual consistency
✔ Not write unnecessary JS
✔ Initialize component classes in JS only if required

---

# 🧱 Base page architecture

## Mandatory structural template

```html
<!DOCTYPE html>
<html lang="en">    
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- GHTFramework CSS -->
    <link crossorigin="anonymous" rel="stylesheet" href="https://ghtstoragecdn.blob.core.windows.net/ghtframework/styles/V4.0/main.css"/>

    <!-- Icons -->
    <link crossorigin="anonymous" rel="stylesheet" href="https://ghtstoragecdn.blob.core.windows.net/ghtframework/icons/V2.0/ght-icons.min.css"/>

    <!-- GHTFramework JS -->
    <script crossorigin="anonymous" src="https://ghtstoragecdn.blob.core.windows.net/ghtframework/scripts/V4.0/main.js"></script>

    <title>GHT Page</title>
</head>
<body>

    <header>
        <!-- Header Component -->
    </header>

    <main>
        <!-- This section will change depending on the page requirements -->
    </main>

</body>
</html>
```

---

# 🧩 Component system

Every page is built using **independent modules** from the framework:

* Layout
* Header
* Buttons
* Inputs
* Tables
* Pages

Each module has its own `.md` documentation file:

```txt
Layout.md
Header.md
Buttons.md
TextInputs.md
Tables.md
Pages.md
```

---

# 📦 Layout System

## Grid System (Flex-based)

The **GHTFramework** layout system is based on a **12-column Flexbox Grid**, conceptually inspired by Bootstrap but with its own logic.

### Core concepts

* `.ght-row` → flex container
* `.ght-col-*` → columns
* Width is controlled by CSS variables
* Breakpoints only modify `--ght-span`

### Column calculation

```txt
span / 12 * 100%
```

Examples:

* `.ght-col-6` → 50%
* `.ght-col-4-5` → 37.5%

### Layout rules

* ❌ Do not redefine `flex`
* ❌ Do not redefine `max-width`
* ❌ Do not create custom media queries
* ✔ Use only framework classes
* ✔ Breakpoints are handled automatically by the system

### AI NOTE

```txt
- Column width is controlled by --ght-span
- Breakpoints override --ght-span only
- Do not redefine flex or max-width in media queries
```

---

# 🧠 Page generation logic

## Agent mental flow

1. Identify page type
2. Load base structure
3. Insert Header
4. Apply Layout
5. Insert sections
6. Insert components
7. Validate classes
8. Validate structure
9. Validate restrictions

---

# 📄 Documentation separation

Each component is defined in its own file:

| File                 | Purpose                      |
| -------------------- | ---------------------------- |
| `Layout.md`          | Grid system and structure    |
| `Header.md`          | Page header                  |
| `Buttons.md`         | Button system                |
| `TextInputs.md`      | Text inputs                  |
| `Tables.md`          | Tables                       |
| `Pages.md`           | Page structures              |

---

# ⚠️ Critical AI note

```txt
DO NOT create classes at your own discretion
DO NOT create inline styles
DO NOT use external CSS
DO NOT use external frameworks
DO NOT use libraries
DO NOT redefine components
DO NOT break the architecture
```

---

# 🧬 Framework philosophy

GHTFramework is designed under the following principles:

* Modular architecture
* Visual consistency
* Component reusability
* Scalability
* Corporate standards
* Maintainability
* Low coupling
* High cohesion

---

# 🧾 Contract declaration

This file acts as a **behavioral contract** for any AI agent.

Any output that violates these rules is considered:

> ❌ Architecturally invalid
> ❌ Technically incorrect
> ❌ Non-compliant with the framework

---

## ✅ Expected output

Every generated page must be:

✔ Compatible with GHTFramework
✔ Visually consistent
✔ Architecturally clean
✔ Scalable
✔ Modular
✔ Professional
✔ Corporate

---

**This document is the foundation of the Copilot agent context system.**

Any other `.md` file complements this one, but does not replace it.