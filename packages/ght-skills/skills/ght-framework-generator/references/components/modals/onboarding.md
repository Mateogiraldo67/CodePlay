# GHT Onboarding — Component Reference

## Overview

The onboarding component is used to guide the user through the application. It can be used to display a tutorial, a welcome message, or a list of features. It highlights specific page elements step by step and can be fully customized to fit the needs of the application. No HTML markup is required — it is fully JS-driven.

---

## Key Concepts

- **No HTML required** — the onboarding overlay is injected into the DOM automatically.
- **Steps highlight page elements** by their `id` selector — elements must have an `id` attribute.
- **Supports images and iframes** — each step can optionally show an image or reference an element inside an iframe.
- **Highest z-index** — onboarding renders at z-index 400 (above all other components).

---

## Usage — JavaScript

```javascript
var ghtOnboarding = null;

document.addEventListener("DOMContentLoaded", () => {

  ghtOnboarding = new GHTOnboarding({

    steps: [
      {
        title: "Onboarding",                  // Step title
        element: "#showOnboardingBtn",         // ID selector of the element to highlight
        description: "This is the onboarding button.", // Step description text
        image: null,                           // Optional image object { src, alt } or null
        iframe: "",                            // ID of the iframe if element is inside one, or ""
      },
      {
        title: "Menu",
        element: "#toggleMenu",
        description: "You can toggle the menu with this button.",
        image: {
          src: "https://example.com/image.png",
          alt: "Onboarding UI Menu",
        },
        iframe: "",
      },
      {
        title: "Information",
        element: "#pageInformation",
        description: "You can see the information page here.",
        image: null,
        iframe: "",
      },
    ],

    onComplete: () => {
      console.log("Onboarding completed");
    },

    onSkip: () => {
      console.log("Onboarding skipped");
    },

    showProgress: true,          // Show step progress counter
    currentStep: 0,              // Step index to start from (0-based)
    onboardingIndex: 400,        // z-index for the onboarding overlay (default: 400)
    overlayIndex: 350,           // z-index for the background overlay (default: 350)
    previousBtnText: "Previous", // Label for the Previous button
    nextBtnText: "Next",         // Label for the Next button
    finishBtnText: "Finish",     // Label for the Finish button (last step)
    skipBtnText: "Skip",         // Label for the Skip button

    onNextClick: (currentStep, step) => {
      // Callback fired when Next is clicked
      // currentStep = current step index, step = current step object
    },

    onPrevClick: (currentStep, step) => {
      // Callback fired when Previous is clicked
      // currentStep = current step index, step = current step object
    },

  });

});
```

---

## Constructor Parameters

### Top-level Options

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `steps` | `Array<Step>` | — | Array of step objects defining the onboarding flow |
| `onComplete` | `function` | — | Callback fired when the user completes or finishes the onboarding |
| `onSkip` | `function` | — | Callback fired when the user clicks Skip |
| `showProgress` | `boolean` | — | If `true`, shows a step counter (e.g. "2 / 5") |
| `currentStep` | `number` | `0` | Zero-based index of the step to start from |
| `onboardingIndex` | `number` | `400` | z-index of the onboarding tooltip box |
| `overlayIndex` | `number` | `350` | z-index of the background dimming overlay |
| `previousBtnText` | `string` | `"Previous"` | Label for the Previous button |
| `nextBtnText` | `string` | `"Next"` | Label for the Next button |
| `finishBtnText` | `string` | `"Finish"` | Label for the Finish button on the last step |
| `skipBtnText` | `string` | `"Skip"` | Label for the Skip button |
| `onNextClick` | `function(currentStep, step)` | — | Callback fired when Next is clicked. Receives current step index and step object |
| `onPrevClick` | `function(currentStep, step)` | — | Callback fired when Previous is clicked. Receives current step index and step object |

### Step Object

| Property | Type | Description |
|----------|------|-------------|
| `title` | `string` | Title displayed in the step tooltip |
| `element` | `string` | CSS `id` selector of the page element to highlight (e.g. `"#myButton"`) |
| `description` | `string` | Descriptive text shown in the step tooltip |
| `image` | `object \| null` | Optional image to display in the step. Object must have `{ src, alt }`. Pass `null` for no image |
| `iframe` | `string` | ID of the `<iframe>` if the target element lives inside one. Pass `""` if not applicable |

---

## Instance Methods

### `show()`
Starts and displays the onboarding from the configured `currentStep`.

```javascript
ghtOnboarding.show();
```

### `hide()`
Hides and dismisses the onboarding overlay.

```javascript
ghtOnboarding.hide();
```

---

## 🤖 Agent Rules

1. **No HTML needed** — never add onboarding markup to `index.html`. It is 100% JS-driven.
2. **`element` must be an `id` selector** (e.g. `"#myBtn"`) — class selectors or other CSS selectors are not supported for step targeting.
3. **Every element referenced in `steps` must exist in the DOM** when `show()` is called — non-existent elements will break the step.
4. **Declare `var ghtOnboarding = null` at the top of `index.js`** outside `DOMContentLoaded` for global scope access.
5. **Initialize inside `DOMContentLoaded`** — never before it.
6. **Do not change `onboardingIndex` or `overlayIndex`** unless there is a documented z-index conflict — default values match the framework z-index scale.
7. **Use `currentStep: 0`** to always start from the beginning, or set a higher value to resume from a specific step.
8. **`image` must be `null` if no image is needed** — never pass an empty object `{}`.
9. **`iframe`must be `""`** (empty string) when the element is not inside an iframe — never omit the property.
10. **Use `onComplete` and `onSkip`** to persist onboarding completion state (e.g. localStorage flag) so returning users are not shown the onboarding again.