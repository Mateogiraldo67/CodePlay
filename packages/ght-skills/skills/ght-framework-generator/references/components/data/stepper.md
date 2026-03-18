# Stepper

Component for performing sequential and dynamic steps, with the possibility of optional steps and with the possibility of using the component horizontally or vertically.

---

## Horizontal

### Structure (Horizontal)

The stepper is made up of a container that contains the steps. Each step is made up of a counter and a text that describes the step. The `data-ght-step` attribute must be unique for each step.

> **Note:** It is necessary to use the `data-ght-step` attribute which must be numeric and sequential, it must always go from 1 to N. If it is used in a non-sequential manner or with non-numeric values the component will have erroneous behavior.

> **Note:** For a step in the sequence to be optional, `<div class="ght-step-optional">(Optional)</div>` must be added. The text does not matter, what is important is the contained class `ght-step-optional`. Optional steps do not restrict the sequence, they can be skipped.

```html
<div id="stepper1" class="ght-stepper">
  <div data-ght-step="1" class="ght-stepper-item">
    <div class="ght-step-counter">1</div>
    <div data-ght-tooltip="Lorem ipsum dolor Lorem ipsum dolor" class="ght-step-text">
      Lorem ipsum dolor Lorem ipsum dolor
    </div>
  </div>
  <div data-ght-step="2" class="ght-stepper-item ght-error">
    <div class="ght-step-counter">2</div>
    <div class="ght-step-text">Lorem ipsum dolor Lorem ipsum dolor</div>
  </div>
  <div data-ght-step="3" class="ght-stepper-item">
    <div class="ght-step-counter">3</div>
    <div class="ght-step-text">Third</div>
  </div>
  <div data-ght-step="4" class="ght-stepper-item">
    <div class="ght-step-counter">4</div>
    <div class="ght-step-text">Forth</div>
    <div class="ght-step-optional">(Optional)</div>
  </div>
  <div data-ght-step="5" class="ght-stepper-item">
    <div class="ght-step-counter">5</div>
    <div class="ght-step-text">Five</div>
  </div>
  <div data-ght-step="6" class="ght-stepper-item">
    <div class="ght-step-counter">6</div>
    <div class="ght-step-text">Six</div>
  </div>
</div>
```

---

### Usage (V4.0)

An instance of the `GHTStepper` class must be created for each stepper component you want to use.

> **Note:** In V4.0 the `selector` parameter is used instead of `stepperId` and accepts any valid CSS selector. The `init` method is no longer necessary — all parameters are passed in the constructor.

```javascript
const stepper1 = new GHTStepper({
  selector: "#stepper1",
  activeStep: 4,
  secuential: false,
  errorIcon: "error",
  onStepChange: (info) => {
    console.log("Actual Step:", info.step);
    console.log("Total Steps:", info.totalSteps);
    console.log("element:", info.parentElement);
  },
});

// Use the next and prev methods to move between steps
document.getElementById("nextStep").addEventListener("click", () => {
  stepper1.next();
});

document.getElementById("prevStep").addEventListener("click", () => {
  stepper1.prev();
});

// Use the setError method to change error state in a step
let toggleStepBol = true;

document.getElementById("toggleStepperError").addEventListener("click", () => {
  stepper1.setError(3, toggleStepBol);
  toggleStepBol = !toggleStepBol;
});
```

---

## Vertical

### Structure (Vertical)

```html
<div class="ght-display-flex" style="height: 500px;">
  <div id="stepper1" class="ght-stepper-vertical">
    <div data-ght-step="1" class="ght-stepper-vertical-item">
      <div class="ght-step-vertical-counter">1</div>
      <div class="ght-step-vertical-content">
        <div class="ght-step-vertical-text">First Step</div>
      </div>
    </div>
    <div data-ght-step="2" class="ght-stepper-vertical-item">
      <div class="ght-step-vertical-counter">2</div>
      <div class="ght-step-vertical-content">
        <div class="ght-step-vertical-text">Second Step</div>
        <div class="ght-step-optional">(optional)</div>
      </div>
    </div>
    <div data-ght-step="3" class="ght-stepper-vertical-item">
      <div class="ght-step-vertical-counter">3</div>
      <div class="ght-step-vertical-content">
        <div class="ght-step-vertical-text">Third Step</div>
      </div>
    </div>
    <div data-ght-step="4" class="ght-stepper-vertical-item">
      <div class="ght-step-vertical-counter">4</div>
      <div class="ght-step-vertical-content">
        <div class="ght-step-vertical-text">Fourth Step</div>
      </div>
    </div>
  </div>
</div>
```

---

### Manual Mode (V4.0)

```javascript
// Note in V4.0 the selector parameter is used instead of stepperId and accepts any valid CSS selector,
// and the init method is no longer necessary, all the parameters are passed in the constructor.

const stepperManual = new GHTStepper({
  selector: "#stepperManual",
  activeStep: 1,
  secuential: false,
  errorIcon: "error",
  mode: "manual",
  onStepChange: (info) => {
    console.log("Actual Step:", info.step);
    console.log("Total Steps:", info.totalSteps);
    console.log("element:", info.parentElement);
  },
});
```