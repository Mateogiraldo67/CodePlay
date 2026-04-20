# 🧭 Header.md — Header Classic Component

## Document Purpose

This file defines the **official specification of the Header component** of the corporate framework **GHTFramework**.

It functions as:

* Technical document
* Usage contract
* Implementation guide
* Source of truth for the component
* Structural reference for AI
* Semantic specification

---

# 🧩 Component: Header Classic

## Component Identifier

```txt
Component-ID: GHT-HEADER-CLASSIC
Component-Name: Header Classic
Framework: GHTFramework
Versioning: Compatible V3.0 / V4.0
```

---

## 📌 Definition

The **Header Classic** is a structural component of the framework designed to represent the **main page header**.

It allows:

* Displaying the page name
* Displaying global tools
* Displaying system iconography
* Displaying informational banners (optional)
* Standardizing top navigation

---

# 🧱 Mandatory Base Structure

Every Header must comply with the following minimum structure:

```html
<!-- Class .ght-header must be added to the header element to apply the default styles of the header -->

<header class="ght-header ght-header-classic">

    <div class="ght-header-title">
        <span class="ght-header-classic-title-text">Page Name</span>
    </div>

    <!-- The icons are optional -->
    <div class="ght-header-tools">
        <i class="ght-icons ght-icons-bell"></i>
        <i class="ght-icons ght-icons-help-center"></i>
        <i class="ght-icons ght-icons-about"></i>
        <i class="ght-icons ght-icons-settings"></i>
    </div>

</header>
```

---

# 🧩 Extended Structure (with informational banner)

```html
<header class="ght-header ght-header-classic">

    <div class="ght-header-title">
        <span class="ght-header-classic-title-text">Page Name</span>
    </div>

    <div class="ght-header-banner-info">
        <span class="ght-header-banner-info-text">Informational text</span>
        <i class="ght-icons ght-icons-information"></i>
    </div>

    <div class="ght-header-tools">
        <i class="ght-icons ght-icons-bell"></i>
        <i class="ght-icons ght-icons-help-center"></i>
        <i class="ght-icons ght-icons-about"></i>
        <i class="ght-icons ght-icons-settings"></i>
    </div>

</header>
```

---

# 🧬 Structural Hierarchy

```txt
<header>
 ├── .ght-header-title
 │    └── .ght-header-classic-title-text
 │
 ├── .ght-header-banner-info (optional)
 │    ├── .ght-header-banner-info-text
 │    └── .ght-icons-information
 │
 └── .ght-header-tools (optional)
      ├── .ght-icons-bell
      ├── .ght-icons-help-center
      ├── .ght-icons-about
      └── .ght-icons-settings
```

---

# 🎛️ Subcomponents

## Title Block

```txt
Class: .ght-header-title
Role: Main title container
```

```txt
Class: .ght-header-classic-title-text
Role: Page name text
```

---

## Informational Banner (Optional)

```txt
Class: .ght-header-banner-info
Role: Contextual information container
```

```txt
Class: .ght-header-banner-info-text
Role: Informational text
```

```txt
Class: .ght-icons-information
Role: Informational icon
```

---

## Tools Block (Optional)

```txt
Class: .ght-header-tools
Role: Global tools container
```

### Supported Icons (Optional)

```txt
.ght-icons-bell
.ght-icons-help-center
.ght-icons-about
.ght-icons-settings
```

---

# 📏 Usage Rules

## Mandatory Rules

✔ The `<header>` must always include the class `.ght-header`
✔ It must include `.ght-header-classic`
✔ The title must use `.ght-header-classic-title-text`
✔ Tools must be inside `.ght-header-tools`
✔ Icons must use `.ght-icons`

---

## Restrictions

❌ Do not modify the structure
❌ Do not change class names
❌ Do not create additional wrappers
❌ Do not use inline styles
❌ Do not add custom CSS
❌ Do not replace icons
❌ Do not use external SVGs

---

# 🧠 Implementation Logic for AI

```txt
IF page has header
 → use ght-header-classic

IF page has info banner
 → include ght-header-banner-info

IF global tools required
 → include ght-header-tools
```

---

# 🔁 Automatic Generation Rules

```txt
Header must always be first structural element
Header must be unique per page
Only one header per page
Header must not be nested
Header must not be duplicated
```

---

# 🔒 Compliance Contract

Any generated Header that:

* Does not use `.ght-header`
* Does not use `.ght-header-classic`
* Does not respect the structure
* Creates new classes
* Modifies hierarchy

Is considered:

> ❌ Non-compliant with the framework
> ❌ Architecturally invalid
> ❌ Technically incorrect

---

# 🧾 Formal Statement

This file acts as the **official specification of the Header Classic component** within the agent’s context system.

It must be interpreted as:

* Normative document
* Primary source of truth
* Technical contract
* Structural rule

---

## ✅ Expected Outcome

Every generated Header must be:

✔ Visually consistent
✔ Semantically correct
✔ Modular
✔ Compatible with GHTFramework
✔ Corporate standard
✔ Scalable
✔ Professional

---

**Header.md is part of the base system of the GHTFramework agent.**

This file depends on `architecture.md` and complements it, but does not replace it.
