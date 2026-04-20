import { GHTStepper } from "../components/GHTStepper.js";

let attached = false;
let handler = null;

function onWindowResize() {
  setTimeout(() => {
    document.querySelectorAll(".ght-dropdown-menu").forEach((dropdown) => {
      dropdown.style.display = "none";
    });

    if (GHTStepper?.instances) {
      GHTStepper.instances.forEach((instance) => instance.calculateTextWidth());
    }

    document.querySelectorAll("[auto-resize]").forEach((element) => {
      const resizeValue = element.getAttribute("auto-resize");
      const numericValue = parseInt(resizeValue, 10);

      if (!isNaN(numericValue) && numericValue >= 0) {
        element.style.height = window.innerHeight - numericValue + "px";
        return;
      }

      if (resizeValue === "dynamic") {
        const rect = element.getBoundingClientRect();
        element.style.height = `${window.innerHeight - (rect.top + 10)}px`;
      }
    });
  }, 0);
}

export function initResizeSystem() {
  if (attached) {
    onWindowResize();
    return { destroy() {} };
  }

  handler = () => onWindowResize();
  window.addEventListener("resize", handler, { passive: true });

  attached = true;

  onWindowResize();

  return {
    destroy() {
      if (!attached) return;
      window.removeEventListener("resize", handler);
      attached = false;
      handler = null;
    },
  };
}
